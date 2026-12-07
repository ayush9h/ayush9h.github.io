import { ImageResponse } from "next/og";

export const alt = "AYUAR — Ayush Kumar, Backend Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const line = "1px solid #e7e5e4"; // stone-200, matches the site's grid borders
// same "+" pattern as --bg-hero-light in globals.css
const hero =
  "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23dddddd' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")";

export default function Image() {
  return new ImageResponse(
    (
      // mirrors the hero: patterned center column with hairline side rails
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#fff", color: "#1c1917" }}>
        <div style={{ width: 200, borderRight: line }} />
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            borderTop: line,
            borderBottom: line,
            margin: "48px 0",
            backgroundImage: hero,
            backgroundSize: "60px 60px",
            backgroundRepeat: "repeat",
          }}
        >
          <div style={{ fontSize: 132, fontWeight: 500, letterSpacing: "-0.02em", lineHeight: 1 }}>AYUAR</div>
          <div style={{ width: 48, height: 1, background: "#d6d3d1", margin: "36px 0" }} />
          <div style={{ fontSize: 30, color: "#57534e", lineHeight: 1 }}>Ayush Kumar · Backend Engineer</div>
          <div style={{ fontSize: 22, color: "#78716c", marginTop: 20, lineHeight: 1 }}>ayuar.dev</div>
        </div>
        <div style={{ width: 200, borderLeft: line }} />
      </div>
    ),
    size,
  );
}
