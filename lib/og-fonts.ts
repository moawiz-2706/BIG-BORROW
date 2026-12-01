/**
 * Load Archivo for @vercel/og (next/og) images at build time.
 * Falls back to the default font if Google Fonts is unreachable, so builds never fail.
 */
async function loadGoogleFont(family: string, weight: number, text: string): Promise<ArrayBuffer | null> {
  try {
    const url = `https://fonts.googleapis.com/css2?family=${family}:wght@${weight}&text=${encodeURIComponent(text)}`;
    const css = await (await fetch(url, { signal: AbortSignal.timeout(5000) })).text();
    const src = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
    if (!src) return null;
    const res = await fetch(src, { signal: AbortSignal.timeout(5000) });
    return res.ok ? await res.arrayBuffer() : null;
  } catch {
    return null;
  }
}

export async function ogFonts(text: string) {
  const [regular, black] = await Promise.all([loadGoogleFont("Archivo", 400, text), loadGoogleFont("Archivo", 900, text)]);
  const fonts: { name: string; data: ArrayBuffer; weight: 400 | 900; style: "normal" }[] = [];
  if (regular) fonts.push({ name: "Archivo", data: regular, weight: 400, style: "normal" });
  if (black) fonts.push({ name: "Archivo", data: black, weight: 900, style: "normal" });
  return fonts;
}
