import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// same "+" mark as icon.svg; iOS rounds the corners itself, so the square stays full-bleed
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0c0a09" }}>
        <div style={{ position: "absolute", width: 90, height: 17, background: "#fafaf9" }} />
        <div style={{ position: "absolute", width: 17, height: 90, background: "#fafaf9" }} />
      </div>
    ),
    size,
  );
}
