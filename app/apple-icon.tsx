import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** The home-screen icon: the node, straw on the deep teal, square to the edge (the phone rounds it). */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 180,
          height: 180,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#143F3B",
        }}
      >
        <div style={{ width: 68, height: 68, borderRadius: 34, background: "#ECDCB0" }} />
      </div>
    ),
    { ...size }
  );
}
