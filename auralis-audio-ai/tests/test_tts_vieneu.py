import asyncio
import json

import httpx
import pytest

from app.config import get_settings
from app.tts.engines.base import AudioClip, EngineUnavailableError, TTSEngineError
from app.tts.engines.vieneu import VieNeuEngine
from app.tts.synthesizer import VoiceSynthesizer, _decode, build_default_synthesizer
from app.tts.voices import resolve_voice

VOICE = resolve_voice("auralis-studio")
PCM = b"\x10\x00" * 48_000


def engine(handler, **kwargs) -> VieNeuEngine:
    return VieNeuEngine(
        base_url="http://vieneu.test", transport=httpx.MockTransport(handler), **kwargs
    )


def speak(vieneu: VieNeuEngine) -> AudioClip:
    return asyncio.run(vieneu.synthesize("Đêm nay, trời lại mưa.", VOICE, "-5%"))


def test_requests_pcm_and_returns_playable_wav() -> None:
    seen: list[httpx.Request] = []

    def handler(request: httpx.Request) -> httpx.Response:
        seen.append(request)
        return httpx.Response(200, content=PCM, headers={"content-type": "audio/pcm"})

    clip = speak(engine(handler, api_key="bi-mat"))

    assert seen[0].url.path == "/v1/audio/speech"
    assert seen[0].headers["authorization"] == "Bearer bi-mat"
    body = json.loads(seen[0].content)
    assert body["input"] == "Đêm nay, trời lại mưa."
    assert body["voice"] == "auralis-studio"
    assert body["response_format"] == "pcm"
    assert len(_decode(clip)) == 1000


def test_enrolls_voice_once_when_server_forgot_it(tmp_path) -> None:
    ref = tmp_path / "giong.wav"
    ref.write_bytes(b"clip-mau")
    known = False
    calls: list[str] = []

    def handler(request: httpx.Request) -> httpx.Response:
        nonlocal known
        calls.append(request.url.path)
        if request.url.path == "/v1/voices":
            assert b"auralis-studio" in request.content and b"clip-mau" in request.content
            known = True
            return httpx.Response(200, json={"id": "auralis-studio"})
        if not known:
            return httpx.Response(400, json={"error": {"message": "unknown voice 'x'"}})
        return httpx.Response(200, content=PCM)

    speak(engine(handler, ref_audio=str(ref)))
    assert calls == ["/v1/audio/speech", "/v1/voices", "/v1/audio/speech"]


def test_unknown_voice_without_ref_is_a_clear_error() -> None:
    def handler(_: httpx.Request) -> httpx.Response:
        return httpx.Response(400, json={"error": {"message": "unknown voice 'x'"}})

    with pytest.raises(TTSEngineError, match="unknown voice") as error:
        speak(engine(handler))
    assert not isinstance(error.value, EngineUnavailableError)


@pytest.mark.parametrize("status", [429, 503])
def test_busy_or_down_server_triggers_fallback(status: int) -> None:
    with pytest.raises(EngineUnavailableError):
        speak(engine(lambda _: httpx.Response(status)))


def test_connection_error_triggers_fallback() -> None:
    def handler(request: httpx.Request) -> httpx.Response:
        raise httpx.ConnectError("refused", request=request)

    with pytest.raises(EngineUnavailableError):
        speak(engine(handler))


def test_reads_one_clip_at_a_time_with_pauses_between() -> None:
    active = peak = 0

    async def handler(_: httpx.Request) -> httpx.Response:
        nonlocal active, peak
        active += 1
        peak = max(peak, active)
        await asyncio.sleep(0.01)
        active -= 1
        return httpx.Response(200, content=PCM)

    synth = VoiceSynthesizer({"edge": engine(handler), "voicestudio": engine(handler)})
    result = asyncio.run(
        synth.synthesize(
            "Đêm nay trời mưa, gió thổi qua hiên nhà. Tôi ngồi nghe mưa rơi.",
            engine="voicestudio",
            voice="auralis-studio",
        )
    )

    assert peak == 1
    assert result.engine == "voicestudio"
    # Ba cụm 1 giây, nghỉ dấu phẩy và dấu chấm
    assert len(result.audio) >= 3000 + 250 + 600 - 100


def test_provider_setting_selects_vieneu(monkeypatch) -> None:
    monkeypatch.setenv("STUDIO_PROVIDER", "vieneu")
    get_settings.cache_clear()
    try:
        assert isinstance(build_default_synthesizer()._engines["voicestudio"], VieNeuEngine)
    finally:
        get_settings.cache_clear()
