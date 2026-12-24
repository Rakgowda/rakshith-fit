import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { hero, site } from "@/content/site";
import { ogImage } from "../og";

// Colours match src/app/globals.css.
// The picture shown when the site is shared on WhatsApp, Instagram, LinkedIn
// and so on (linked from the metadata in layout.tsx). It's built once at
// build time from the text in site.ts and the coach photo, so it updates by
// itself when either changes. It's a route named og.png, rather than the
// opengraph-image convention, so static hosts get a file ending in .png and
// serve it as an image.

// Needed for STATIC_EXPORT builds.
export const dynamic = "force-static";


const assets = join(process.cwd(), "src/assets");

export async function GET() {
  const [photo, oswald, inter] = await Promise.all([
    readFile(join(assets, "coach.jpg")),
    readFile(join(assets, "fonts/oswald-latin-700-normal.woff")),
    readFile(join(assets, "fonts/inter-latin-500-normal.woff")),
  ]);
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;
  const dot = site.brand.lastIndexOf(".");

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#fafaf7", color: "#161616" }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: 720,
            padding: "64px 56px 64px 72px",
          }}
        >
          <div style={{ display: "flex", fontFamily: "Oswald", fontSize: 44 }}>
            <span>{dot > 0 ? site.brand.slice(0, dot) : site.brand}</span>
            {dot > 0 ? <span style={{ color: "#1d6b4f" }}>{site.brand.slice(dot)}</span> : null}
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                fontFamily: "Oswald",
                fontSize: 64,
                lineHeight: 1.05,
                textTransform: "uppercase",
              }}
            >
              {hero.title}
            </div>
            <div style={{ marginTop: 24, fontFamily: "Inter", fontSize: 26, color: "#66655f" }}>
              {`${hero.eyebrow} · ${site.coachName}`}
            </div>
          </div>
          <div
            style={{
              display: "flex",
              alignSelf: "flex-start",
              padding: "12px 28px",
              borderRadius: 999,
              background: "#161616",
              color: "#fafaf7",
              fontFamily: "Inter",
              fontSize: 26,
            }}
          >
            {hero.primaryCta.label}
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element -- drawn into a PNG, not shown on the page */}
        <img src={photoSrc} alt="" width={480} height={630} style={{ objectFit: "cover" }} />
      </div>
    ),
    {
      ...ogImage.size,
      fonts: [
        { name: "Oswald", data: oswald, weight: 700, style: "normal" },
        { name: "Inter", data: inter, weight: 500, style: "normal" },
      ],
    },
  );
}
