import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", alignItems: "center", justifyContent: "center", borderRadius: 36, background: "#4f46e5", color: "white", fontSize: 94, fontWeight: 700 }}>P</div>,
    size,
  );
}
