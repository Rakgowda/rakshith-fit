import { HomePage } from "@/components/HomePage";
import { pageMetadata } from "../seo";

export const metadata = pageMetadata("en", "/");

export default function Home() {
  return <HomePage lang="en" />;
}
