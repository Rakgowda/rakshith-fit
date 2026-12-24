import { notFound } from "next/navigation";
import { NutritionPage } from "@/components/NutritionPage";
import { getContent, isLocale } from "@/content/i18n";
import { pageMetadata } from "../../seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/macros">) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { macrosPage } = getContent(lang);
  return pageMetadata(lang, "/macros", { title: macrosPage.metaTitle, description: macrosPage.metaDescription });
}

export default async function MacrosPage({ params }: PageProps<"/[lang]/macros">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <NutritionPage lang={lang} />;
}
