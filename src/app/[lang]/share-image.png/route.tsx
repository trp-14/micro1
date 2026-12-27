import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { homeContent } from "@/content/home";
import { siteContent } from "@/content/site";
import { languages } from "@/i18n/languages";
import { readLanguage } from "@/i18n/readLanguage";
import { shareImageSize } from "@/lib/pageMetadata";
import { routePath } from "@/lib/paymentRoute";

// The images are drawn once, during the build.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return languages.map((lang) => ({ lang }));
}

// CSS tokens do not reach this image. Keep these the same as src/styles/tokens.css.
const colors = {
  ink: "#12283d",
  muted: "#3b5064",
  water: "#dceef7",
  waterDeep: "#afd5e9",
  sand: "#f5df9b",
  route: "#b3126b",
};

/** The picture shown when a link to the site is shared: the Home heading above the payment route. */
export async function GET(
  _request: Request,
  { params }: RouteContext<"/[lang]/share-image.png">,
) {
  const lang = await readLanguage(params);
  const font = await readFile(
    join(process.cwd(), "src/assets/archivo/Archivo-SemiExpanded-SemiBold.ttf"),
  );

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        padding: "56px 64px",
        background: colors.water,
        color: colors.ink,
        fontFamily: "Archivo",
      }}
    >
      {/* The land from MapShapes.tsx, in the lower part of the map's space. */}
      <svg
        width="1200"
        height="630"
        viewBox="0 -210 1200 630"
        style={{ position: "absolute", left: 0, bottom: 0 }}
      >
        <path
          d="M0 200C100 185 200 215 235 285C260 335 235 385 250 420H0Z"
          fill={colors.waterDeep}
        />
        <path
          d="M-10 250C60 240 110 260 130 300C150 340 125 380 150 430H-10Z"
          fill={colors.sand}
          stroke={colors.ink}
          strokeWidth="2"
        />
        <path
          d="M1210 -320C1110 -300 1020 -100 970 0C940 60 950 150 1000 195C1060 245 1130 280 1210 275Z"
          fill={colors.waterDeep}
        />
        <path
          d="M1210 -230C1170 -200 1150 -75 1085 0C1050 40 1100 90 1080 140C1070 185 1130 225 1210 230Z"
          fill={colors.sand}
          stroke={colors.ink}
          strokeWidth="2"
        />
        <path
          d={routePath}
          fill="none"
          stroke={colors.route}
          strokeWidth="7"
          strokeLinecap="round"
        />
        <circle
          cx="1080"
          cy="140"
          r="15"
          fill={colors.route}
          stroke="#ffffff"
          strokeWidth="5"
        />
      </svg>
      <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 40 }}>
        <svg width="52" height="34" viewBox="0 0 34 22">
          <path
            d="M2 17C9 17 10 5 17 5S25 13 32 5"
            fill="none"
            stroke={colors.route}
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>
        Arus
      </div>
      <div
        style={{
          marginTop: 28,
          maxWidth: 860,
          fontSize: 64,
          lineHeight: 1.06,
          letterSpacing: "-0.025em",
          textWrap: "balance",
        }}
      >
        {homeContent[lang].hero.heading}
      </div>
      <div
        style={{
          position: "absolute",
          right: 64,
          bottom: 44,
          fontSize: 24,
          color: colors.muted,
        }}
      >
        {siteContent[lang].conceptNote}
      </div>
    </div>,
    {
      ...shareImageSize,
      fonts: [{ name: "Archivo", data: font, weight: 600, style: "normal" }],
    },
  );
}
