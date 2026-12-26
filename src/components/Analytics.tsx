import { site } from "@/content/site";

// Runs before the Umami script:
// - Removes everything after "?" or "#" from the addresses Umami receives.
//   Calculator links carry the visitor's weight, height and age there, and
//   the address of the page they came from can have them too.
// - Counts taps on WhatsApp links, with the part of the page they were in.
//   The form's own "didn't open?" link is skipped: that's counted as a form.
const setup = `window.umamiBeforeSend=function(type,p){if(p){["url","referrer"].forEach(function(k){if(typeof p[k]==="string")p[k]=p[k].split(/[?#]/)[0]})}return p};
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest('a[href^="https://wa.me/"]');if(!a||a.closest("form")||!window.umami)return;var s=a.closest("section[id],footer");try{window.umami.track("whatsapp-tap",{from:s?s.id||"footer":"corner-button"})}catch(x){}});`;

/**
 * Visitor counts with Umami (umami.is): no cookies. Off until
 * `site.analytics.umamiWebsiteId` is filled in. Only visits to the main
 * address (`site.url`) count, so previews and local runs don't.
 */
export function Analytics() {
  const id = site.analytics.umamiWebsiteId.trim();
  if (!id) return null;
  if (!/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(id))
    throw new Error(`umamiWebsiteId in site.ts doesn't look like a Umami Website ID: "${id}"`);

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: setup }} />
      <script
        defer
        src={site.analytics.umamiScript}
        data-website-id={id}
        data-domains={new URL(site.url).hostname}
        data-exclude-search="true"
        data-exclude-hash="true"
        data-before-send="umamiBeforeSend"
      />
    </>
  );
}
