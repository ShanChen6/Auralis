"use client";

import { X } from "lucide-react";
import { type ReactNode, useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/input";
import { splitParagraphs } from "@/lib/studio";

export function StoryText({ content }: { content: string }) {
  return (
    <div className="max-w-[68ch] space-y-5 font-serif text-lg leading-[1.8] text-foreground/90">
      {splitParagraphs(content).map((p, i) => (
        <p key={i} className="whitespace-pre-line">
          {p}
        </p>
      ))}
    </div>
  );
}

/** Một dòng trong cột thông tin */
export function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-2.5 text-sm">
      <dt className="shrink-0 text-muted">{label}</dt>
      <dd className="min-w-0 text-right text-foreground">{children}</dd>
    </div>
  );
}

export function RejectForm({
  busy,
  onReject,
  onCancel,
}: {
  busy: boolean;
  onReject: (reason: string) => void;
  onCancel: () => void;
}) {
  const [reason, setReason] = useState("");
  return (
    <div className="space-y-3 border-b border-border bg-danger/5 px-5 py-4 sm:px-6">
      <Textarea
        autoFocus
        rows={2}
        maxLength={500}
        value={reason}
        onChange={(e) => setReason(e.target.value)}
        placeholder="Lý do từ chối (người gửi sẽ thấy lời nhắn này)"
        aria-label="Lý do từ chối"
        className="rounded-lg"
      />
      <div className="flex gap-2">
        <Button size="sm" variant="outline" disabled={busy || reason.trim().length < 5} onClick={() => onReject(reason.trim())}>
          <X className="size-3.5" />
          Xác nhận từ chối
        </Button>
        <Button size="sm" variant="ghost" onClick={onCancel}>
          Hủy
        </Button>
      </div>
    </div>
  );
}
