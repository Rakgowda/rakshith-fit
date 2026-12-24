import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

// The home screen icon when the site is installed as an app, and the
// iPhone bookmark icon: the brand's first letter and its accent dot, e.g.
// "r." for rakshith.fit. The letter stays inside the middle 60% so phones
// that crop icons into circles or squircles don't cut it off. Colours match
// the dark theme in src/app/globals.css.
export async function appIcon(size: number) {
  const oswald = await readFile(join(process.cwd(), "src/assets/fonts/oswald-latin-700-normal.woff"));
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        background: "#161616",
        fontFamily: "Oswald",
        fontSize: size * 0.56,
        lineHeight: 1,
        paddingBottom: size * 0.06,
      }}
    >
      <span style={{ color: "#fafaf7" }}>{site.brand.charAt(0).toLowerCase()}</span>
      <span style={{ color: "#5fc39a" }}>.</span>
    </div>,
    { width: size, height: size, fonts: [{ name: "Oswald", data: oswald, weight: 700, style: "normal" }] },
  );
}
