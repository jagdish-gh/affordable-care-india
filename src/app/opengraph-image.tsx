import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

// Social share image (1200 x 630). Used for OpenGraph and Twitter/X cards.
export const alt = `${siteConfig.name} - Affordable, quality surgery in India`;
export const size = { width: 1200, height: 630 };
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
          position: "relative",
          overflow: "hidden",
          padding: "64px 76px",
          color: "#ffffff",
          background: "linear-gradient(135deg, #072726 0%, #126460 52%, #0e5c84 100%)",
          fontFamily: "sans-serif",
        }}
      >
        {/* Decorative circles */}
        <div
          style={{
            position: "absolute",
            right: -140,
            top: -150,
            width: 460,
            height: 460,
            borderRadius: 9999,
            background: "rgba(117, 210, 201, 0.16)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 80,
            bottom: -190,
            width: 420,
            height: 420,
            borderRadius: 9999,
            background: "rgba(27, 143, 194, 0.22)",
            display: "flex",
          }}
        />

        {/* Brand */}
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 66,
              height: 66,
              borderRadius: 20,
              background: "linear-gradient(135deg, #229a94, #0f73a3)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 44,
              fontWeight: 800,
              color: "#ffffff",
            }}
          >
            +
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 30, fontWeight: 800, letterSpacing: -0.5 }}>
              {siteConfig.name}
            </div>
            <div
              style={{
                marginTop: 4,
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: 3,
                textTransform: "uppercase",
                color: "#a9e6df",
              }}
            >
              {siteConfig.tagline}
            </div>
          </div>
        </div>

        {/* Headline */}
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 990 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              fontSize: 21,
              fontWeight: 700,
              color: "#a9e6df",
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: 9999,
                background: "#75d2c9",
                display: "flex",
              }}
            />
            FREE TREATMENT PLAN · NO OBLIGATION
          </div>
          <div
            style={{
              marginTop: 18,
              fontSize: 82,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: -2.5,
            }}
          >
            Affordable, quality surgery in India.
          </div>
          <div style={{ marginTop: 18, fontSize: 28, lineHeight: 1.35, color: "#d4f3ee" }}>
            Get a free quote. We reply within 24 hours.
          </div>
        </div>

        {/* Bottom highlights */}
        <div style={{ display: "flex", gap: 26, fontSize: 20, fontWeight: 600, color: "#d4f3ee" }}>
          <div style={{ display: "flex" }}>Accredited hospitals</div>
          <div style={{ display: "flex", color: "#75d2c9" }}>•</div>
          <div style={{ display: "flex" }}>English-speaking doctors</div>
          <div style={{ display: "flex", color: "#75d2c9" }}>•</div>
          <div style={{ display: "flex" }}>Free, no-obligation quote</div>
        </div>
      </div>
    ),
    size,
  );
}
