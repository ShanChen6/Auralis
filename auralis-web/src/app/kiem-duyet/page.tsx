import type { Metadata } from "next";
import { RequireAuth } from "@/components/auth/require-auth";
import { ModerationDashboard } from "@/components/moderation/moderation-dashboard";

export const metadata: Metadata = { title: "Kiểm duyệt" };

export default function ModerationPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
      <h1 className="mb-5 font-display text-3xl font-semibold text-balance text-foreground">Kiểm duyệt</h1>
      <RequireAuth roles={["EDITOR", "ADMIN"]}>
        <ModerationDashboard />
      </RequireAuth>
    </div>
  );
}
