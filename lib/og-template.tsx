import { ImageResponse } from "next/og";
import { ogFonts } from "@/lib/og-fonts";

export const ogSize = { width: 1200, height: 630 };

/** Brand OG card: ink background, wordmark, headline, rising bars, disclosure line. */
export async function renderOg({ eyebrow, title, tag }: { eyebrow: string; title: string; tag?: string }) {
  const text = `TheBIGBorrow${eyebrow}${title}Independent introducer. We don't lend.£500k–£10m+`;
  const fonts = await ogFonts(text + text.toUpperCase());
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#141414", color: "#F3F0E8", padding: 64, fontFamily: "Archivo" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", fontSize: 40, letterSpacing: -1.5 }}>
            <span style={{ fontWeight: 400 }}>The</span>
            <span style={{ fontWeight: 900, color: "#D4FF3A" }}>BIG</span>
            <span style={{ fontWeight: 400 }}>Borrow</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 22, color: tag ?? "#BDB6A8" }}>
            {tag && <div style={{ width: 32, height: 2, background: tag }} />}
            {eyebrow}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
          <div style={{ display: "flex", fontSize: title.length > 40 ? 76 : 96, fontWeight: 900, textTransform: "uppercase", lineHeight: 0.92, letterSpacing: -2, maxWidth: 880 }}>
            {title}
          </div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 10, height: 180 }}>
            {[0.25, 0.5, 0.75, 1].map((h) => (
              <div key={h} style={{ width: 36, height: 180 * h, background: "#D4FF3A" }} />
            ))}
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 20, color: "#A39D92", borderTop: "1px solid #34363B", paddingTop: 20 }}>
          <span>Independent introducer. We don&apos;t lend.</span>
          <span>thebigborrow.com</span>
        </div>
      </div>
    ),
    { ...ogSize, fonts: fonts.length ? fonts : undefined },
  );
}
