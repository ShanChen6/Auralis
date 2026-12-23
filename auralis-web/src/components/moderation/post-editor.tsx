"use client";

import { Check, Loader2 } from "lucide-react";
import { type FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { Field, Input, Select, Textarea } from "@/components/ui/input";
import type { PostEdit, ReviewPost } from "@/lib/moderation";
import { countWords } from "@/lib/studio";

const MAX_WORDS = 3000;

export function PostEditor({
  post,
  categories,
  onSave,
  onCancel,
}: {
  post: ReviewPost;
  categories: { slug: string; name: string }[];
  onSave: (edit: PostEdit) => Promise<boolean>;
  onCancel: () => void;
}) {
  const [title, setTitle] = useState(post.title);
  const [summary, setSummary] = useState(post.summary ?? "");
  const [category, setCategory] = useState(post.category?.slug ?? "");
  const [content, setContent] = useState(post.content?.content ?? "");
  const [busy, setBusy] = useState(false);
  const words = countWords(content);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    // Chỉ gửi nội dung khi có sửa, để giữ mốc thời gian của audio đang có
    const changed = content.trim() !== (post.content?.content ?? "").trim();
    const ok = await onSave({ title, summary, categorySlug: category || null, ...(changed ? { content } : {}) });
    setBusy(false);
    if (ok) onCancel();
  }

  return (
    <form onSubmit={submit} className="space-y-5 px-5 py-6 sm:px-6">
      <Field label="Tiêu đề" htmlFor="edit-title">
        <Input
          id="edit-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          minLength={3}
          maxLength={200}
          className="rounded-lg text-lg"
        />
      </Field>
      <div className="grid gap-5 sm:grid-cols-[1fr_200px]">
        <Field label="Tóm tắt" htmlFor="edit-summary">
          <Input id="edit-summary" value={summary} onChange={(e) => setSummary(e.target.value)} maxLength={500} className="rounded-lg" />
        </Field>
        <Field label="Chuyên mục" htmlFor="edit-category">
          <Select id="edit-category" value={category} onChange={(e) => setCategory(e.target.value)} className="rounded-lg">
            <option value="">Không có</option>
            {categories.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </Select>
        </Field>
      </div>
      <Field
        label="Nội dung"
        htmlFor="edit-content"
        hint={`${words} từ. Mỗi đoạn cách nhau bằng một dòng trống.`}
        error={words > MAX_WORDS ? `Nội dung tối đa ${MAX_WORDS} từ, hiện có ${words} từ` : null}
      >
        <Textarea
          id="edit-content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
          minLength={20}
          rows={20}
          className="rounded-lg font-serif text-lg"
        />
      </Field>
      <div className="flex gap-2">
        <Button type="submit" size="sm" disabled={busy || words > MAX_WORDS}>
          {busy ? <Loader2 className="size-3.5 animate-spin" /> : <Check className="size-3.5" />}
          Lưu thay đổi
        </Button>
        <Button type="button" size="sm" variant="ghost" onClick={onCancel}>
          Hủy
        </Button>
      </div>
    </form>
  );
}
