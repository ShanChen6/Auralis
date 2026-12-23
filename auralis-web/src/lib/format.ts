export type MoodTag =
  | "CALM"
  | "HEALING"
  | "NOSTALGIC"
  | "MELANCHOLY"
  | "ROMANTIC"
  | "HOPEFUL"
  | "LONELY"
  | "MOTIVATED";

/** Nhãn tiếng Việt, đường dẫn /kham-pha/<slug> và lời dẫn; ảnh bìa tương ứng nằm ở public/scenes */
export const MOODS: Record<MoodTag, { label: string; slug: string; intro: string }> = {
  CALM: { label: "Bình yên", slug: "binh-yen", intro: "Những trang viết cho lúc bạn muốn ngồi yên một chút." },
  HEALING: { label: "Chữa lành", slug: "chua-lanh", intro: "Cho những ngày bạn cần được dịu dàng với chính mình." },
  NOSTALGIC: { label: "Hoài niệm", slug: "hoai-niem", intro: "Chuyện cũ, người cũ và những nơi mình từng đi qua." },
  MELANCHOLY: { label: "Man mác", slug: "man-mac", intro: "Nỗi buồn rất nhẹ, không cần gọi tên." },
  ROMANTIC: { label: "Lãng mạn", slug: "lang-man", intro: "Cho người đang yêu, từng yêu, hoặc sắp yêu." },
  HOPEFUL: { label: "Hy vọng", slug: "hy-vong", intro: "Để nhớ rằng ngày mai vẫn còn điều hay đang chờ." },
  LONELY: { label: "Cô đơn", slug: "co-don", intro: "Khi bạn một mình và muốn có ai đó ngồi cạnh." },
  MOTIVATED: { label: "Tiếp lửa", slug: "tiep-lua", intro: "Thêm một chút sức để bạn đi tiếp." },
};

export const MOOD_LIST = (Object.keys(MOODS) as MoodTag[]).map((tag) => ({ tag, ...MOODS[tag] }));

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

/** Thời gian đọc thầm, khoảng 220 tiếng mỗi phút */
export function readingTimeLabel(words: number): string {
  return `${Math.max(1, Math.round(words / 220))} phút đọc`;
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
