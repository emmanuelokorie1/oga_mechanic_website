import { ImageResponse } from "next/og";

export const alt = "Oga Mechanic Global - Your Ultimate Auto Hub in Nigeria";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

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
          background:
            "linear-gradient(135deg, #0a0a0a 0%, #1a0606 55%, #2b0808 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
          }}
        >
          <div
            style={{
              width: "16px",
              height: "16px",
              borderRadius: "9999px",
              background: "#D10000",
            }}
          />
          <span
            style={{
              fontSize: "24px",
              fontWeight: 700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#f87171",
            }}
          >
            Oga Mechanic Global
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "68px",
              fontWeight: 900,
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Never get stranded</span>
            <span style={{ color: "#D10000" }}>again.</span>
          </div>
          <div
            style={{
              fontSize: "28px",
              color: "#d1d5db",
              lineHeight: 1.4,
              maxWidth: "920px",
            }}
          >
            Verified Mechanics • 24/7 Towing • Car Marketplace • Genuine Parts •
            Rentals &amp; Rides
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.15)",
            paddingTop: "24px",
            fontSize: "22px",
            color: "#9ca3af",
          }}
        >
          <span>www.ogamechanic.org</span>
          <span style={{ color: "#ffffff", fontWeight: 700 }}>
            Nigeria&apos;s Complete Auto Ecosystem
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
