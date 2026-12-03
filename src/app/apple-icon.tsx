import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "36px",
          background: "linear-gradient(135deg, #0b1118 0%, #141e29 100%)",
          border: "6px solid #b8f36b",
          color: "#b8f36b",
          fontSize: "76px",
          fontWeight: 800,
          fontFamily: "system-ui, sans-serif",
        }}
      >
        UA
      </div>
    ),
    {
      ...size,
    }
  );
}
