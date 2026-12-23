"use client";

import { Check, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { formatDate, formatTime } from "@/lib/format";
import type { ReviewNarration } from "@/lib/moderation";
import { RejectForm, StoryText } from "./review-parts";

export function NarrationReview({
  narration,
  onApprove,
  onReject,
}: {
  narration: ReviewNarration;
  onApprove: () => Promise<boolean>;
  onReject: (reason: string) => Promise<boolean>;
}) {
  const [rejecting, setRejecting] = useState(false);
  const [busy, setBusy] = useState(false);

  async function run(action: () => Promise<boolean>) {
    setBusy(true);
    await action();
    setBusy(false);
  }

  return (
    <article>
      <header className="flex flex-wrap items-start gap-4 border-b border-border px-5 py-5 sm:px-6">
        <div className="min-w-0 flex-1 basis-72">
          <p className="text-sm text-muted">
            Bản thu của <span className="text-foreground">{narration.narrator.displayName}</span>, {formatDate(narration.updatedAt)}
          </p>
          <h2 className="mt-1 font-display text-2xl leading-tight font-semibold text-balance text-foreground sm:text-3xl">
            {narration.post.title}
          </h2>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button size="sm" variant="outline" disabled={busy} onClick={() => setRejecting(true)}>
            <X className="size-3.5" />
            Từ chối
          </Button>
          <Button size="sm" disabled={busy} onClick={() => void run(onApprove)}>
            <Check className="size-3.5" />
            Chọn giọng đọc này
          </Button>
        </div>
      </header>
      {rejecting && (
        <RejectForm busy={busy} onReject={(reason) => void run(() => onReject(reason))} onCancel={() => setRejecting(false)} />
      )}
      <div className="px-5 py-6 sm:px-6">
        {narration.audioUrl && (
          <section aria-label="Âm thanh" className="mb-8 space-y-3 rounded-lg border border-border bg-background/50 p-4">
            <p className="text-sm text-muted">{formatTime(narration.duration)}</p>
            <audio src={narration.audioUrl} controls preload="metadata" className="w-full" />
          </section>
        )}
        {narration.note && <p className="mb-6 text-muted italic">“{narration.note}”</p>}
        {narration.post.content && <StoryText content={narration.post.content.content} />}
      </div>
    </article>
  );
}
