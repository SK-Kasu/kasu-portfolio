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
          backgroundColor: "#000000",
          border: "1.5px solid #FFBD39",
          color: "#FFBD39",
          fontSize: 15,
          fontWeight: 700,
          fontFamily: "Georgia, serif",
          letterSpacing: "-0.04em",
          borderRadius: 6,
        }}
      >
        SK
      </div>
    ),
    {
      ...size,
    }
  );
}