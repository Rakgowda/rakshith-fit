import { site } from "@/content/site";

/** Shows the brand with the part after the last dot in the accent colour, e.g. rakshith.fit */
export function Logo() {
  const dot = site.brand.lastIndexOf(".");
  if (dot <= 0) return <>{site.brand}</>;
  return (
    <span className="normal-case">
      {site.brand.slice(0, dot)}
      <span className="text-accent">{site.brand.slice(dot)}</span>
    </span>
  );
}
