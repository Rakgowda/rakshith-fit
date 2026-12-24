import { NutritionPage } from "@/components/NutritionPage";
import { en } from "@/content/en";
import { pageMetadata } from "../../seo";

export const metadata = pageMetadata("en", "/macros", {
  title: en.macrosPage.metaTitle,
  description: en.macrosPage.metaDescription,
});

export default function MacrosPage() {
  return <NutritionPage lang="en" />;
}
