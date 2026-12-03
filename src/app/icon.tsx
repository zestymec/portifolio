import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "8px",
          background: "#0b1118",
          border: "2px solid #b8f36b",
          color: "#b8f36b",
          fontSize: "14px",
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
