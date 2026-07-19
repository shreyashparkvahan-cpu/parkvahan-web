import { ImageResponse } from "next/og"

export const alt = "ParkVahan — Find, reserve & pay for parking in real time"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

const AMBER = "#feae06"

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#000000",
          color: "#fefefe",
          fontFamily: "sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Amber glow accent */}
        <div
          style={{
            position: "absolute",
            right: -160,
            top: -160,
            width: 520,
            height: 520,
            borderRadius: 9999,
            background: "rgba(254,174,6,0.22)",
            filter: "blur(90px)",
          }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "0 90px",
            gap: 28,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 64,
                height: 64,
                borderRadius: 18,
                background: AMBER,
                color: "#000000",
                fontSize: 40,
                fontWeight: 800,
              }}
            >
              P
            </div>
            <div style={{ display: "flex", fontSize: 44, fontWeight: 700 }}>
              <span style={{ color: "#fefefe" }}>Park</span>
              <span style={{ color: AMBER }}>Vahan</span>
            </div>
          </div>

          <div style={{ display: "flex", fontSize: 68, fontWeight: 700, lineHeight: 1.1, maxWidth: 900 }}>
            Know where you&apos;ll park before you leave.
          </div>

          <div style={{ display: "flex", fontSize: 30, color: "#b5b0a6", maxWidth: 850, lineHeight: 1.4 }}>
            Find nearby parking, reserve a slot, pay in-app, and enter with a QR code.
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 10 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                padding: "14px 30px",
                borderRadius: 9999,
                background: AMBER,
                color: "#000000",
                fontSize: 26,
                fontWeight: 700,
              }}
            >
              Get it on Google Play
            </div>
            <div style={{ display: "flex", fontSize: 24, color: "#b5b0a6" }}>A product of AmbuGrid System</div>
          </div>
        </div>
      </div>
    ),
    { ...size },
  )
}
