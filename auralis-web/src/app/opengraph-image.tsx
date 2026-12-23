import { OG_SIZE, renderOgImage } from "@/lib/og";

export const alt = "Auralis – Trạm Thanh Âm & Cảm Xúc";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({ scene: "calm-1", title: "Đọc chậm, nghe sâu, lòng dịu lại.", byline: "Trạm Thanh Âm & Cảm Xúc" });
}
