import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

import { siteConfig } from "@/configs/site.config";
import { locales } from "@/i18n/config";
import en from "@/i18n/dictionaries/en.json";

/**
 * Link preview shown when the site is shared (Messenger, Zalo, iMessage,
 * Slack, LinkedIn, X…). "Sky poster" design. Always in English, so the card
 * looks the same whichever language link is shared.
 */
export const alt = `${siteConfig.name} — ${siteConfig.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

/**
 * Read the portrait and fonts only when the image is actually drawn.
 * Pages import this module for its alt/size metadata (e.g. when a crawler
 * gets a fresh render); reading files at import time made those renders fail.
 * Fonts are full-charset TTFs (Latin + Vietnamese) kept in the repo, so there
 * is no node_modules symlink to resolve on the server.
 */
async function loadAssets() {
  // Cached (base64 strings are serializable) so the image is prerendered at
  // build time instead of being redrawn on every request.
  "use cache";
  const files = await Promise.all([
    readFile(join(process.cwd(), "src/assets/og/portrait.jpg")),
    readFile(join(process.cwd(), "src/assets/og/fonts/BeVietnamPro_500Medium.ttf")),
    readFile(join(process.cwd(), "src/assets/og/fonts/BeVietnamPro_800ExtraBold.ttf")),
  ]);
  return files.map((file) => file.toString("base64"));
}

const domain = new URL(siteConfig.url).host;

const STACK = ["React", "React Native", "TypeScript", "Next.js"];
const C = { ink: "#0b0d12", lime: "#d9f45a" };

/** Soft light drawn in SVG — CSS radial-gradients leave hard edges in the renderer. */
function Glow({ cx, cy, r, opacity }: { cx: number; cy: number; r: number; opacity: number }) {
  return (
    <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: "absolute", top: 0, left: 0 }}>
      <defs>
        <radialGradient id="glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity={opacity} />
          <stop offset="45%" stopColor="#ffffff" stopOpacity={opacity * 0.35} />
          <stop offset="100%" stopColor="#ffffff" stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle cx={cx} cy={cy} r={r} fill="url(#glow)" />
    </svg>
  );
}

function Cloud(style: Record<string, number>) {
  return (
    <div
      style={{
        position: "absolute",
        borderRadius: 9999,
        background:
          "radial-gradient(ellipse at center, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.6) 40%, rgba(255,255,255,0) 70%)",
        ...style,
      }}
    />
  );
}

export default async function OpengraphImage() {
  const [portrait, medium, extraBold] = await loadAssets();
  const portraitSrc = `data:image/jpeg;base64,${portrait}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          overflow: "hidden",
          fontFamily: "Be Vietnam Pro",
          color: "#ffffff",
          background: "linear-gradient(180deg, #2f74e3 0%, #5c9fef 50%, #bcdaf9 100%)",
        }}
      >
        <Glow cx={1050} cy={60} r={460} opacity={0.6} />

        {/* giant word with clouds drifting over it */}
        <div
          style={{
            position: "absolute",
            left: -40,
            right: -40,
            bottom: -48,
            display: "flex",
            justifyContent: "center",
            whiteSpace: "nowrap",
            fontSize: 232,
            fontWeight: 800,
            letterSpacing: -12,
            color: "rgba(255,255,255,0.3)",
          }}
        >
          FRONT-END
        </div>
        <Cloud bottom={-110} left={-160} width={760} height={300} />
        <Cloud bottom={-130} left={420} width={640} height={260} />
        <Cloud bottom={-120} right={-180} width={700} height={300} />

        {/* ---------- text ---------- */}
        <div style={{ display: "flex", flexDirection: "column", padding: "70px 0 0 76px", width: 720 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              fontSize: 22,
              fontWeight: 500,
              letterSpacing: 4,
              color: "rgba(255,255,255,0.88)",
            }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                background: C.ink,
                color: C.lime,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 18,
                fontWeight: 800,
                letterSpacing: 0,
              }}
            >
              {siteConfig.initials}
            </div>
            PORTFOLIO
          </div>

          <div
            style={{
              marginTop: 40,
              fontSize: 96,
              fontWeight: 800,
              letterSpacing: -3,
              lineHeight: 1.08,
              whiteSpace: "nowrap",
              textShadow: "0 6px 40px rgba(16,42,92,0.35)",
            }}
          >
            {siteConfig.name}
          </div>

          <div style={{ marginTop: 18, display: "flex", alignItems: "center", gap: 16, fontSize: 38, fontWeight: 800 }}>
            <div style={{ width: 44, height: 6, borderRadius: 9999, background: C.lime }} />
            {siteConfig.role}
          </div>

          <div style={{ marginTop: 34, display: "flex", gap: 12 }}>
            {STACK.map((tech) => (
              <div
                key={tech}
                style={{
                  display: "flex",
                  padding: "10px 20px",
                  borderRadius: 9999,
                  background: "rgba(255,255,255,0.22)",
                  border: "1.5px solid rgba(255,255,255,0.6)",
                  fontSize: 22,
                  fontWeight: 500,
                }}
              >
                {tech}
              </div>
            ))}
          </div>
        </div>

        {/* ---------- portrait ---------- */}
        <div
          style={{
            position: "absolute",
            top: 92,
            right: 92,
            display: "flex",
            padding: 10,
            borderRadius: 9999,
            background: "rgba(255,255,255,0.35)",
            border: "2px solid rgba(255,255,255,0.8)",
            boxShadow: "0 30px 70px -20px rgba(16,42,92,0.6)",
          }}
        >
          <img src={portraitSrc} alt="" width={320} height={320} style={{ borderRadius: 9999, objectFit: "cover" }} />
        </div>
        <div style={{ position: "absolute", top: 400, right: 92, width: 340, display: "flex", justifyContent: "center" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "12px 22px",
              borderRadius: 9999,
              background: "rgba(255,255,255,0.88)",
              color: C.ink,
              fontSize: 20,
              fontWeight: 800,
              boxShadow: "0 12px 30px -12px rgba(16,42,92,0.5)",
            }}
          >
            <div style={{ width: 12, height: 12, borderRadius: 9999, background: "#7cc23a" }} />
            {en.hero.badge}
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            left: 76,
            bottom: 44,
            display: "flex",
            fontSize: 22,
            fontWeight: 800,
            color: C.ink,
            letterSpacing: 1,
          }}
        >
          {domain}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Be Vietnam Pro", data: Buffer.from(medium, "base64"), weight: 500, style: "normal" },
        { name: "Be Vietnam Pro", data: Buffer.from(extraBold, "base64"), weight: 800, style: "normal" },
      ],
    },
  );
}
