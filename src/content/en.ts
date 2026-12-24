import * as s from "./site";
import { uiEn } from "./ui";

/**
 * Everything shown on the site in English, gathered from site.ts and ui.ts.
 * kn.ts and hi.ts have the same shape with the text translated; numbers
 * (prices, calories, formulas) come from here so they never drift apart.
 */
export const en = {
  meta: {
    title: `${s.site.brand} | Online Personal Training`,
    description: s.site.description,
  },
  text: {
    coachName: s.site.coachName,
    city: s.site.city,
    tagline: s.site.tagline,
    whatsappMessage: s.site.contact.whatsappMessage,
  },
  nav: s.nav,
  hero: s.hero,
  about: s.about,
  steps: s.steps,
  programs: s.programs,
  testimonials: s.testimonials,
  programQuiz: s.programQuiz,
  foods: s.foods,
  // Names shown for the food groups in the table's filter buttons.
  categories: {
    Protein: "Protein",
    Dairy: "Dairy",
    "Dals & beans": "Dals & beans",
    "Grains & starches": "Grains & starches",
    "Fruit & veg": "Fruit & veg",
    "Nuts & fats": "Nuts & fats",
    Sweeteners: "Sweeteners",
  } as Record<string, string>,
  proteinCalculator: s.proteinCalculator,
  bmrCalculator: s.bmrCalculator,
  waterCalculator: s.waterCalculator,
  mealBuilder: s.mealBuilder,
  macrosPage: s.macrosPage,
  faqs: s.faqs,
  contactSection: s.contactSection,
  ui: uiEn,
};

export type Content = typeof en;
