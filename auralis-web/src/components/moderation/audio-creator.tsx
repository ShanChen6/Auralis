"use client";

import { Check, Loader2, Mic } from "lucide-react";
import { useState } from "react";
import {
  AudioChoice,
  type AudioChoiceValue,
  DEFAULT_AUDIO_CHOICE,
  audioPayload,
} from "@/components/studio/audio-choice";
import { AudioUpload } from "@/components/studio/audio-upload";
import { Button } from "@/components/ui/button";
import { AI_AUDIO_ENABLED } from "@/lib/studio";

export type AttachedAudio = NonNullable<ReturnType<typeof audioPayload>>;

/** Ban biên tập gắn (hoặc thay) giọng đọc cho bài: bản thu tải lên, hoặc Radio AI khi được bật */
export function AudioCreator({
  hasAudio,
  onSubmit,
}: {
  hasAudio: boolean;
  onSubmit: (audio: AttachedAudio) => Promise<boolean>;
}) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState<AudioChoiceValue>({
    ...DEFAULT_AUDIO_CHOICE,
    mode: AI_AUDIO_ENABLED ? "ai" : "upload",
  });
  const [busy, setBusy] = useState(false);
  const payload = audioPayload(value);

  if (!open) {
    return (
      <Button variant="outline" size="sm" onClick={() => setOpen(true)}>
        <Mic className="size-3.5" />
        {hasAudio ? "Thay âm thanh" : AI_AUDIO_ENABLED ? "Thêm giọng đọc" : "Đính kèm bản thu"}
      </Button>
    );
  }
  return (
    <div className="w-full space-y-3">
      {AI_AUDIO_ENABLED ? (
        <AudioChoice value={value} onChange={setValue} allowNone={false} />
      ) : (
        <AudioUpload value={value.upload} onChange={(upload) => setValue({ ...value, upload })} />
      )}
      <div className="flex gap-2">
        <Button
          size="sm"
          disabled={busy || !payload}
          onClick={async () => {
            if (!payload) return;
            setBusy(true);
            const ok = await onSubmit(payload);
            setBusy(false);
            if (ok) setOpen(false);
          }}
        >
          {busy ? <Loader2 className="size-3.5 animate-spin" /> : <Check className="size-3.5" />}
          {value.mode === "ai" ? "Tạo Radio AI" : "Lưu bản thu"}
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setOpen(false)}>
          Hủy
        </Button>
      </div>
    </div>
  );
}
