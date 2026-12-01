import { ImageResponse } from "next/og";
import { ogFonts } from "@/lib/og-fonts";

export const size = { width: 512, height: 512 };
export const contentType = "image/png";

/** BIG block: lime square, BIG in ink. */
export default async function Icon() {
  const fonts = await ogFonts("BIG");
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#D4FF3A" }}>
        <span style={{ fontFamily: "Archivo", fontWeight: 900, fontSize: 200, letterSpacing: -6, color: "#141414" }}>BIG</span>
      </div>
    ),
    { ...size, fonts: fonts.length ? fonts : undefined },
  );
}
