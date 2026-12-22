import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Ayush Kumar";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#faf9f7",
        color: "#1c1917",
        fontFamily: "Arial, Helvetica, sans-serif",
        fontSize: 100,
        fontWeight: 500,
        letterSpacing: "-5px",
      }}
    >
      Ayush Kumar
    </div>,
    {
      ...size,
    },
  );
}
