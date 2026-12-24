import { RootShell } from "../root-shell";
import { rootMetadata } from "../seo";

// English pages, at / and /macros. Kannada and Hindi are in ../[lang].
export const metadata = rootMetadata("en");
export { viewport } from "../root-shell";

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="en">{children}</RootShell>;
}
