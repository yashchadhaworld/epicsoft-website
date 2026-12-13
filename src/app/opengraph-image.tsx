import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = "Custom software, SaaS and AI development";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Default social sharing image for every page. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background: "linear-gradient(160deg, #0c2048 0%, #071530 60%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div
            style={{
              width: "64px",
              height: "64px",
              borderRadius: "17px",
              background: "#2A5BFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "38px",
              fontWeight: 700,
            }}
          >
            E
          </div>
          <div style={{ fontSize: "40px", fontWeight: 700, letterSpacing: "-1px" }}>{siteConfig.companyName}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={{ fontSize: "68px", fontWeight: 700, lineHeight: 1.05, letterSpacing: "-2px", maxWidth: "980px" }}>
            We build software that moves your business forward.
          </div>
          <div style={{ fontSize: "30px", color: "#9DB6FF" }}>SaaS platforms, AI agents, custom business software and apps</div>
        </div>
      </div>
    ),
    size,
  );
}
