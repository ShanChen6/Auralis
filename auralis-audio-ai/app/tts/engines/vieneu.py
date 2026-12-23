import asyncio
import io
import logging
import wave
from pathlib import Path

import httpx

from app.tts.engines.base import AudioClip, EngineUnavailableError, TTSEngine, TTSEngineError
from app.tts.voices import VoicePreset

logger = logging.getLogger(__name__)

SAMPLE_RATE = 48_000


class VieNeuEngine(TTSEngine):
    """Giọng Studio đọc bằng VieNeu-TTS (giọng nhân bản tiếng Việt), chạy trên máy riêng.

    Máy chủ: `uv run python -m apps.openai_speech` trong repo VieNeu-TTS.
    Giọng thêm qua API chỉ nằm trong bộ nhớ của máy chủ đó, nên nếu có `ref_audio`
    thì tự đăng ký lại khi máy chủ báo chưa biết giọng (sau khi khởi động lại).
    """

    name = "vieneu"

    def __init__(
        self,
        *,
        base_url: str,
        api_key: str | None = None,
        ref_audio: str | None = None,
        timeout_s: float = 300.0,
        transport: httpx.AsyncBaseTransport | None = None,
    ) -> None:
        self._client = httpx.AsyncClient(
            base_url=base_url,
            timeout=timeout_s,
            transport=transport,
            trust_env=False,
            headers={"Authorization": f"Bearer {api_key}"} if api_key else {},
        )
        self._ref_audio = Path(ref_audio) if ref_audio else None
        # Bản CPU của VieNeu chỉ đọc một câu mỗi lúc, gửi dồn sẽ bị từ chối (429)
        self._limit = asyncio.Semaphore(1)

    async def synthesize(self, text: str, voice: VoicePreset, rate: str) -> AudioClip:
        name = voice.voicestudio_voice or voice.id
        # VieNeu bỏ qua tốc độ đọc: nhịp đọc theo clip mẫu.
        # Dùng PCM vì header WAV của VieNeu không ghi độ dài thật.
        payload = {
            "input": text,
            "voice": name,
            "response_format": "pcm",
            "sample_rate": SAMPLE_RATE,
        }
        async with self._limit:
            response = await self._post("/v1/audio/speech", json=payload)
            if self._ref_audio and self._unknown_voice(response):
                await self._enroll(name, self._ref_audio)
                response = await self._post("/v1/audio/speech", json=payload)
        self._raise_for_error(response)
        if not response.content:
            raise TTSEngineError("VieNeu không trả về audio")
        return AudioClip(_wav(response.content), "wav")

    async def _enroll(self, name: str, ref_audio: Path) -> None:
        try:
            data = await asyncio.to_thread(ref_audio.read_bytes)
        except OSError as error:
            raise TTSEngineError(f"Không đọc được clip giọng mẫu: {error}") from error
        logger.info("Đăng ký giọng '%s' với VieNeu", name)
        response = await self._post(
            "/v1/voices", data={"name": name}, files={"file": (ref_audio.name, data)}
        )
        self._raise_for_error(response)

    async def _post(self, path: str, **kwargs) -> httpx.Response:
        try:
            return await self._client.post(path, **kwargs)
        except httpx.TransportError as error:
            raise EngineUnavailableError(f"Không kết nối được VieNeu: {error!r}") from error

    @staticmethod
    def _unknown_voice(response: httpx.Response) -> bool:
        return response.status_code == 400 and "unknown voice" in response.text

    @staticmethod
    def _raise_for_error(response: httpx.Response) -> None:
        if response.status_code == 429 or response.status_code >= 500:
            raise EngineUnavailableError(f"VieNeu lỗi {response.status_code}")
        if response.status_code >= 400:
            raise TTSEngineError(f"VieNeu từ chối ({response.status_code}): {response.text[:300]}")

    async def aclose(self) -> None:
        await self._client.aclose()


def _wav(pcm: bytes) -> bytes:
    buffer = io.BytesIO()
    with wave.open(buffer, "wb") as out:
        out.setnchannels(1)
        out.setsampwidth(2)
        out.setframerate(SAMPLE_RATE)
        out.writeframes(pcm)
    return buffer.getvalue()
