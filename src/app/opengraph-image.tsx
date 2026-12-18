import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

/**
 * Image de partage (Open Graph / Twitter) générée au build.
 * Satori ne lit pas les variables CSS : les couleurs reprennent ici les
 * valeurs des tokens de src/app/globals.css (ink, paper, mineral, electric-soft, line-strong).
 * Police : Geist, fournie par défaut par next/og.
 */

const ink = "#08090c";
const paper = "#f5f5f7";
const mineral = "#9699a3";
const electricSoft = "#7b8bff";
const line = "rgba(245, 245, 247, 0.18)"; // --color-line-strong

export const alt = `${siteConfig.name} — agence digitale, création de sites internet`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Graduations du cadran « Kairos », rappel du visuel de l'accueil. */
function ticks() {
  const items = [];
  for (let i = 0; i < 60; i++) {
    const major = i % 5 === 0;
    items.push(
      <div
        key={i}
        style={{
          position: "absolute",
          left: 249,
          top: 0,
          width: 2,
          height: 500,
          display: "flex",
          justifyContent: "center",
          transform: `rotate(${i * 6}deg)`,
        }}
      >
        <div style={{ width: major ? 2 : 1, height: major ? 26 : 12, background: major ? mineral : line }} />
      </div>,
    );
  }
  return items;
}

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: ink,
          color: paper,
          padding: "72px 80px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div style={{ position: "absolute", right: -170, top: 65, width: 500, height: 500, display: "flex" }}>
          {ticks()}
          <div
            style={{
              position: "absolute",
              left: 60,
              top: 60,
              width: 380,
              height: 380,
              borderRadius: 9999,
              border: `1px solid ${line}`,
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 250,
              top: 248,
              width: 150,
              height: 2,
              background: paper,
              transform: "rotate(-24deg)",
              transformOrigin: "0 50%",
            }}
          />
          <div
            style={{ position: "absolute", left: 243, top: 242, width: 14, height: 14, borderRadius: 9999, background: electricSoft }}
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 720 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30, letterSpacing: 8 }}>
            <div style={{ width: 12, height: 12, borderRadius: 9999, background: electricSoft }} />
            {siteConfig.name}
          </div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 72, lineHeight: 1.06, letterSpacing: -2 }}>
            <div style={{ display: "flex", color: mineral }}>Nous ne créons pas</div>
            <div style={{ display: "flex", color: mineral }}>simplement des sites.</div>
            <div style={{ display: "flex" }}>Nous construisons</div>
            <div style={{ display: "flex", gap: 18 }}>
              <span>votre avantage</span>
              <span style={{ color: electricSoft }}>digital.</span>
            </div>
          </div>
          <div style={{ display: "flex", fontSize: 24, color: mineral, letterSpacing: 3 }}>
            AGENCE DIGITALE · CRÉATION DE SITES INTERNET
          </div>
        </div>
      </div>
    ),
    size,
  );
}
