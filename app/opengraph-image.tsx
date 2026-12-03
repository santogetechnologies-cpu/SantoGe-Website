import { ImageResponse } from "next/og"

export const alt = "SantoGe Technologies — Web Applications, Custom Software & AI Systems"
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
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#FAFAF7",
          color: "#111111",
          fontFamily: "system-ui, -apple-system, sans-serif",
          borderBottom: "10px solid #E01E1E",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "22px",
                height: "22px",
                borderRadius: "999px",
                backgroundColor: "#E01E1E",
              }}
            />
            <span style={{ fontSize: "26px", fontWeight: 700, letterSpacing: "-0.02em" }}>
              SANTOGE TECHNOLOGIES
            </span>
          </div>
          <span
            style={{
              fontSize: "18px",
              color: "#E01E1E",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              border: "1px solid rgba(224,30,30,0.3)",
              padding: "8px 18px",
              borderRadius: "999px",
            }}
          >
            SANTOGE.COM
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "960px" }}>
          <div style={{ fontSize: "68px", fontWeight: 700, lineHeight: 1.02, letterSpacing: "-0.04em" }}>
            We engineer software that thinks.
          </div>
          <div style={{ fontSize: "28px", color: "#4A4A4A", lineHeight: 1.35 }}>
            Web Applications · Custom Software · AI Agents &amp; Automation
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(17,17,17,0.12)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#555555",
          }}
        >
          <span>Thiruvananthapuram · United Kingdom · 24/7 Operations</span>
          <span style={{ color: "#111111", fontWeight: 600 }}>hello@santoge.com · +91 7708807942</span>
        </div>
      </div>
    ),
    { ...size },
  )
}
