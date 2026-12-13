import { ImageResponse } from "next/og";
import { site } from "@/lib/site";
export const alt = `${site.name}, software developer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "#08090b", color: "#f4f5f7" }}>
        <div style={{ fontSize: 84 }}>{site.name}</div>
        <div style={{ fontSize: 32, color: "#6ea8fe", marginTop: 20 }}>{site.headline}</div>
        <div style={{ fontSize: 28, color: "#9aa1ad", marginTop: 40 }}>{site.location}</div>
      </div>
    ),
    size,
  );
}
