import { ImageResponse } from "next/og";
import { ogFonts } from "@/lib/og-fonts";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  const fonts = await ogFonts("BIG");
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#D4FF3A" }}>
        <span style={{ fontFamily: "Archivo", fontWeight: 900, fontSize: 70, letterSpacing: -2, color: "#141414" }}>BIG</span>
      </div>
    ),
    { ...size, fonts: fonts.length ? fonts : undefined },
  );
}
