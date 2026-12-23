import "server-only";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };

/** ImageResponse không hỗ trợ `inset` */
const FILL = { position: "absolute", top: 0, left: 0, width: OG_SIZE.width, height: OG_SIZE.height } as const;

const asset = (path: string) => readFile(join(process.cwd(), "assets", path));

/** Ảnh xem trước khi chia sẻ link: tranh theo tâm trạng, tiêu đề và tên trạm */
export async function renderOgImage({ scene, eyebrow, title, byline }: {
  scene: string;
  eyebrow?: string;
  title: string;
  byline?: string;
}) {
  const [font, image] = await Promise.all([asset("BricolageGrotesque-SemiBold.ttf"), asset(`og/${scene}.jpg`)]);
  // Tiêu đề tối đa 200 ký tự: dài thì chữ nhỏ lại, vẫn dài nữa thì cắt ở 3 dòng
  const titleSize = title.length <= 28 ? 104 : title.length <= 60 ? 80 : 60;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", fontFamily: "Bricolage", color: "white" }}>
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text -- ImageResponse chỉ vẽ được thẻ img */}
        <img src={`data:image/jpeg;base64,${image.toString("base64")}`} width={1200} height={630} style={{ ...FILL }} />
        <div
          style={{
            ...FILL,
            backgroundImage: "linear-gradient(to top, rgba(6,14,18,0.92), rgba(6,14,18,0.62) 55%, rgba(6,14,18,0.15))",
          }}
        />
        <div style={{ ...FILL, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "52px 64px" }}>
          <div style={{ display: "flex", alignSelf: "flex-start", padding: "8px 24px", borderRadius: 999, background: "#f5a524", color: "#1c1300", fontSize: 32 }}>
            Auralis
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            {eyebrow && <div style={{ fontSize: 34, opacity: 0.9 }}>{eyebrow}</div>}
            <div style={{ display: "block", lineClamp: 3, textWrap: title.length <= 60 ? "balance" : "wrap", fontSize: titleSize, lineHeight: 1.15, marginTop: 10 }}>{title}</div>
            {byline && <div style={{ fontSize: 34, marginTop: 20, opacity: 0.9 }}>{byline}</div>}
          </div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [{ name: "Bricolage", data: font, weight: 600, style: "normal" }],
      headers: { "cache-control": "public, max-age=3600, s-maxage=86400" },
    },
  );
}
