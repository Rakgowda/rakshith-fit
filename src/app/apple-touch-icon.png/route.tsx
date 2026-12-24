import { appIcon } from "../app-icon";

// A route named apple-touch-icon.png, so static hosts serve it as an image.
export const dynamic = "force-static";

export function GET() {
  return appIcon(180);
}
