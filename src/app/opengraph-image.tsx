import { ImageResponse } from "next/og";

import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/constants";

export const alt = `${SITE_NAME} social preview`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: "#f5f6fb",
        color: "#17172b",
        fontFamily: "Poppins",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 28, fontWeight: 700 }}>
        <div style={{ display: "flex", width: 56, height: 56, alignItems: "center", justifyContent: "center", borderRadius: 14, background: "#17172b", color: "white" }}>P</div>
        {SITE_NAME}
      </div>
      <div style={{ display: "flex", maxWidth: 930, flexDirection: "column", gap: 24 }}>
        <div style={{ fontSize: 72, fontWeight: 700, letterSpacing: "-0.05em", lineHeight: 1 }}>Professional work, clearly presented.</div>
        <div style={{ color: "#626579", fontSize: 30, lineHeight: 1.35 }}>{SITE_DESCRIPTION}</div>
      </div>
      <div style={{ width: 180, height: 8, borderRadius: 999, background: "#4f46e5" }} />
    </div>,
    size,
  );
}
