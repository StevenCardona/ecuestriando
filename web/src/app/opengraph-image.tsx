import { ImageResponse } from "next/og"
import { siteConfig } from "@/shared/config/site"

export const alt = `${siteConfig.longName} · Palmira`
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: 64,
          background:
            "linear-gradient(135deg, #1B1B1B 0%, #3E1F00 55%, #F57C00 100%)",
          color: "#FFFAF1",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 28,
            letterSpacing: 4,
            textTransform: "uppercase",
            opacity: 0.85,
          }}
        >
          Palmira · Valle del Cauca
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 72,
            fontWeight: 700,
            marginTop: 12,
            lineHeight: 1.05,
          }}
        >
          {siteConfig.longName}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 32,
            marginTop: 18,
            opacity: 0.92,
            maxWidth: 900,
          }}
        >
          Educación, conexión y bienestar con caballos. {siteConfig.slogan}.
        </div>
      </div>
    ),
    { ...size }
  )
}
