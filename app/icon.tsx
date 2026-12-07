import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

/** The tab icon: the node, straw on the deep teal (scripts/draw-icons.mjs draws the same mark as files). */
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 32,
          height: 32,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#143F3B",
          borderRadius: 7,
        }}
      >
        <div style={{ width: 12, height: 12, borderRadius: 6, background: "#ECDCB0" }} />
      </div>
    ),
    { ...size }
  );
}
