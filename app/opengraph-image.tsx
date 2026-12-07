import { ImageResponse } from "next/og";
import { villageSvg } from "@/lib/village-art";

export const alt = "Churchtown Media: the company behind Institrace and Well Tendered.";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const DEEP = "#143F3B";
const STRAW = "#ECDCB0";
const LINE_1 = "The company behind";
const NAME_1 = "Institrace";
const AND = "and";
const NAME_2 = "Well Tendered.";
const MARK = "CHURCHTOWNMEDIA";

/**
 * The card's two faces, fetched from Google Fonts at build time with only the letters the card uses, as the Next.js
 * docs show (the site's own files are woff2, which the card's renderer cannot read). If a fetch fails the card falls
 * back to the default face rather than failing.
 */
async function loadFace(family: string, weight: number, text: string): Promise<ArrayBuffer | null> {
  try {
    const css = await (
      await fetch(
        `https://fonts.googleapis.com/css2?family=${family.replace(/ /g, "+")}:wght@${weight}&text=${encodeURIComponent(text)}`
      )
    ).text();
    const src = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/);
    if (!src) return null;
    const res = await fetch(src[1]);
    return res.ok ? await res.arrayBuffer() : null;
  } catch {
    return null;
  }
}

/**
 * The shared-link card in the site's dress (7 Dec 2026): the deep teal panel, the wordmark with its node, the home
 * page's own sentence with the two names on straw, and the drawing of Churchtown standing on the bottom edge.
 * Everything that matters sits inside the middle square, which is all some chat apps show.
 */
export default async function Image() {
  const [inter, bricolage] = await Promise.all([
    loadFace("Inter", 700, MARK),
    loadFace("Bricolage Grotesque", 800, LINE_1 + NAME_1 + AND + NAME_2),
  ]);
  const fonts = [
    inter && { name: "Inter", data: inter, weight: 700 as const, style: "normal" as const },
    bricolage && { name: "Bricolage Grotesque", data: bricolage, weight: 800 as const, style: "normal" as const },
  ].filter((f): f is NonNullable<typeof f> => Boolean(f));
  const village = `data:image/svg+xml;base64,${Buffer.from(villageSvg()).toString("base64")}`;
  /** The drawing is 800 by 300 with its ground at 252: at 560 wide the road is the bottom 34px. */
  const W = 560;
  const H = Math.round((W * 300) / 800);
  const ROAD = Math.round((W * 48) / 800);
  const name = { display: "flex", backgroundColor: STRAW, color: DEEP, padding: "0 16px 6px", borderRadius: 10 } as const;

  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          backgroundColor: DEEP,
          color: "#ffffff",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            marginTop: 64,
            fontFamily: inter ? "Inter" : undefined,
            fontSize: 30,
            fontWeight: 700,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
          }}
        >
          <span>Churchtown</span>
          <span style={{ width: 16, height: 16, borderRadius: 8, backgroundColor: STRAW, margin: "0 12px 0 9px" }} />
          <span>Media</span>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            marginTop: 44,
            fontFamily: bricolage ? "Bricolage Grotesque" : undefined,
            fontSize: 60,
            fontWeight: 800,
            lineHeight: 1.22,
            letterSpacing: "-0.012em",
          }}
        >
          <div style={{ display: "flex" }}>{LINE_1}</div>
          <div style={{ display: "flex", alignItems: "center", marginTop: 6 }}>
            <span style={name}>{NAME_1}</span>
            <span style={{ marginLeft: 18 }}>{AND}</span>
          </div>
          <div style={{ display: "flex", marginTop: 10 }}>
            <span style={name}>{NAME_2}</span>
          </div>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: ROAD, display: "flex", backgroundColor: "#0E322E", borderTop: "5px solid #1D534D" }} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={village} alt="" width={W} height={H} style={{ position: "absolute", left: (1200 - W) / 2, bottom: 0 }} />
      </div>
    ),
    {
      ...size,
      fonts,
    }
  );
}
