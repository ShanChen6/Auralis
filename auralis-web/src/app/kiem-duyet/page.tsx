import type { Metadata } from "next";
import { RequireAuth } from "@/components/auth/require-auth";
import { ModerationDashboard } from "@/components/moderation/moderation-dashboard";

export const metadata: Metadata = { title: "Kiểm duyệt" };

export default function ModerationPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <h1 className="mb-8 font-display font-semibold text-4xl text-balance text-foreground">Kiểm duyệt nội dung</h1>
      <RequireAuth roles={["EDITOR", "ADMIN"]}>
        <ModerationDashboard />
      </RequireAuth>
    </div>
  );
}
