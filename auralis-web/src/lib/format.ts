export type MoodTag =
  | "CALM"
  | "HEALING"
  | "NOSTALGIC"
  | "MELANCHOLY"
  | "ROMANTIC"
  | "HOPEFUL"
  | "LONELY"
  | "MOTIVATED";

/** Nhãn tiếng Việt; cảnh minh họa tương ứng nằm ở components/radio/mood-scene.tsx */
export const MOODS: Record<MoodTag, { label: string }> = {
  CALM: { label: "Bình yên" },
  HEALING: { label: "Chữa lành" },
  NOSTALGIC: { label: "Hoài niệm" },
  MELANCHOLY: { label: "Man mác" },
  ROMANTIC: { label: "Lãng mạn" },
  HOPEFUL: { label: "Hy vọng" },
  LONELY: { label: "Cô đơn" },
  MOTIVATED: { label: "Tiếp lửa" },
};

export const MUSIC_LABELS: Record<string, string> = {
  piano_rain: "Piano mưa",
  lofi_warm: "Lo-fi ấm áp",
  acoustic_night: "Guitar mộc",
};

const VOICE_LABELS: Record<string, string> = {
  "vi-VN-HoaiMyNeural": "Hoài My · Nữ trầm ấm",
  "vi-VN-NamMinhNeural": "Nam Minh · Nam sâu lắng",
  VoiceStudio: "Giọng Studio",
};

export function voiceLabel(voiceName: string | null, isAi: boolean): string {
  if (!voiceName) return "Chưa có giọng đọc";
  const label = VOICE_LABELS[voiceName] ?? voiceName;
  return isAi ? `Giọng AI · ${label}` : label;
}

export function musicLabel(id: string | null): string {
  return id ? (MUSIC_LABELS[id] ?? id) : "Không nhạc nền";
}

/** 83 → "1:23", 3725 → "1:02:05" */
export function formatTime(totalSeconds: number | null | undefined): string {
  if (totalSeconds == null || !Number.isFinite(totalSeconds) || totalSeconds < 0) return "0:00";
  const s = Math.floor(totalSeconds);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = String(s % 60).padStart(2, "0");
  return h > 0 ? `${h}:${String(m).padStart(2, "0")}:${sec}` : `${m}:${sec}`;
}

export function formatDurationLabel(seconds: number | null | undefined): string {
  if (!seconds) return "—";
  const minutes = Math.max(1, Math.round(seconds / 60));
  return `${minutes} phút`;
}

export function formatDate(iso: string | null): string {
  if (!iso) return "";
  return new Intl.DateTimeFormat("vi-VN", { day: "numeric", month: "long", year: "numeric" }).format(
    new Date(iso),
  );
}

/** "Radio đêm · Bình yên"; bỏ lặp khi tên chuyên mục trùng nhãn tâm trạng */
export function categoryMoodLabel(category: string | null | undefined, mood: MoodTag): string {
  const moodLabel = MOODS[mood]?.label ?? "";
  if (!category || category.toLowerCase() === moodLabel.toLowerCase()) return moodLabel;
  return `${category} · ${moodLabel}`;
}
