import type { Metadata } from "next";
import { RequireAuth } from "@/components/auth/require-auth";
import { NarrationBoard } from "@/components/narration/narration-board";
import { AI_AUDIO_ENABLED } from "@/lib/studio";

export const metadata: Metadata = { title: "Lồng tiếng cộng đồng" };

export default function NarrationPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <h1 className="font-display font-semibold text-4xl text-balance text-foreground">Những trang viết đang chờ giọng đọc</h1>
      <p className="mt-3 mb-8 max-w-2xl text-muted">
        Những bài đã xuất bản nhưng chỉ có chữ. Thành viên ban biên tập có thể nhận một bài, thu âm và nộp bản thu –
        bản được chọn sẽ trở thành giọng đọc chính thức của số Radio đó.{AI_AUDIO_ENABLED && " Cũng có thể tạo Radio AI ngay trong trang kiểm duyệt."}
      </p>
      <RequireAuth roles={["EDITOR", "ADMIN"]}>
        <NarrationBoard />
      </RequireAuth>
    </div>
  );
}
