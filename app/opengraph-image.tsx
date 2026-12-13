import { ImageResponse } from "next/og";
import { socialImage } from "@/app/social-metadata";

export const runtime = "nodejs";
export const alt = socialImage.alt;
export const size = { width: socialImage.width, height: socialImage.height };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#0B1F33",
          color: "#F4F1EA",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 40, fontWeight: 700 }}>
          Norte<span style={{ color: "#B87945" }}>One</span>
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 40,
            fontSize: 54,
            fontWeight: 700,
            lineHeight: 1.15,
            maxWidth: 900,
          }}
        >
          Soluções para empresas funcionarem melhor.
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 28,
            fontSize: 26,
            color: "#D8E1E8",
            maxWidth: 800,
          }}
        >
          Menos gargalos. Mais fôlego para crescer.
        </div>
      </div>
    ),
    { ...size }
  );
}
