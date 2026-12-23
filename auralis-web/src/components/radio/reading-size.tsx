"use client";

import { useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";
import { READING_SIZE_KEY, stepReadingSize, toReadingSize, type ReadingSize } from "@/lib/reading";

function subscribe(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-reading-size"] });
  return () => observer.disconnect();
}

/** Hai nút chỉnh cỡ chữ bài viết; lựa chọn được nhớ trên trình duyệt này */
export function ReadingSizeControl() {
  const size = useSyncExternalStore(
    subscribe,
    () => toReadingSize(document.documentElement.dataset.readingSize),
    () => "m" as ReadingSize,
  );
  const smaller = stepReadingSize(size, -1);
  const larger = stepReadingSize(size, 1);

  const apply = (next: ReadingSize | null) => {
    if (!next) return;
    document.documentElement.dataset.readingSize = next;
    try {
      localStorage.setItem(READING_SIZE_KEY, next);
    } catch {
      // trình duyệt chặn lưu trữ: vẫn đổi cỡ chữ trong phiên này
    }
  };

  return (
    <div role="group" aria-label="Cỡ chữ bài viết" className="flex items-center gap-2">
      <span className="mr-1 text-sm text-muted">Cỡ chữ</span>
      <Button variant="outline" size="icon" aria-label="Chữ nhỏ hơn" disabled={!smaller} onClick={() => apply(smaller)}>
        <span className="font-serif text-sm">A</span>
      </Button>
      <Button variant="outline" size="icon" aria-label="Chữ lớn hơn" disabled={!larger} onClick={() => apply(larger)}>
        <span className="font-serif text-xl">A</span>
      </Button>
    </div>
  );
}
