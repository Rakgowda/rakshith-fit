/**
 * All of the website's text lives in this one file.
 *
 * Edit anything here and the site updates. Only publish real client
 * stories (see `testimonials` below).
 */

export const site = {
  brand: "rakshith.fit",
  // Where the site is hosted, with no slash at the end. Used for link
  // previews and search engines. After buying a domain, see "Deploy" in
  // the README.
  url: "https://rakshith-fit.vercel.app",
  coachName: "Coach Rakshith",
  city: "Bengaluru",
  tagline: "Online strength coaching for people who work at a desk.",
  description:
    "Online personal training for busy professionals. A custom plan, form feedback on your videos and weekly check-ins, from a coach who also works in IT.",

  contact: {
    // WhatsApp number with country code, digits only
    whatsapp: "918088557548",
    // Typed in for visitors who tap the WhatsApp button in the corner.
    whatsappMessage: "Hi Coach Rakshith! I found your website and I'd like to know more about online coaching.",
    email: "kvrakshithgowdakv@gmail.com",
    // Social profiles, or leave "" to hide one. Paste the plain profile
    // address, without the "?utm_source=..." part Instagram adds when sharing.
    instagram: "https://www.instagram.com/rakshith.fit/",
    youtube: "",
  },

  // Visitor counts (umami.is). Paste the Website ID from Umami, under
  // Settings > Websites. Leave "" to turn counting off.
  analytics: {
    umamiWebsiteId: "315dd36e-bb05-4eea-863a-6a4a2b3d43a2",
    umamiScript: "https://cloud.umami.is/script.js",
  },
};

// Menu links. "/#about" means the About section of the home page, so the
// links work from every page. "/macros" is its own page (the nutrition
// tools: protein, BMR and water calculators and the food macros table).
/** "@rakshith.fit" from the Instagram address, or "" if there isn't one. */
export const instagramHandle = site.contact.instagram
  ? `@${new URL(site.contact.instagram).pathname.split("/").filter(Boolean)[0] ?? ""}`
  : "";

export const nav = [
  { label: "About", href: "/#about" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "Programs", href: "/#programs" },
  { label: "Results", href: "/#results" },
  { label: "FAQ", href: "/#faq" },
  { label: "Nutrition", href: "/macros" },
];

export const hero = {
  eyebrow: "Online personal training",
  title: "Get strong around your work schedule, not in spite of it.",
  subtitle:
    "I coach busy professionals online with a plan built for your week, form checks on your training videos and a weekly check-in that keeps you on track.",
  primaryCta: { label: "Book a free consult", href: "#contact" },
  secondaryCta: { label: "See programs", href: "#programs" },
  highlights: ["100% online", "Plan built around your week", "Weekly check-ins"],
};

export const about = {
  title: "A coach who knows what a 10-hour workday does to your body.",
  paragraphs: [
    "I'm Rakshith. I work full-time in IT in Bengaluru, and I coach before and after my workday. I know the stiff back after a day of back-to-back calls, the release week that wipes out every plan you made, and how easy it is to skip training when your calendar is full.",
    "I've built my own strength around a desk job, not a free schedule. What works isn't more hours in the gym. It's a plan that fits the week you actually have, and keeps going when that week falls apart.",
    "That's how I coach. Sessions of 45 to 60 minutes, a plan that bends when work gets busy instead of breaking, and support on WhatsApp so you're never guessing what to do next. No crash diets and no two-hour workouts, just steady progress you can keep up for years.",
  ],
  credentials: [
    "Certified personal trainer",
    "Works full-time in IT, so I know desk life",
    "Strength, fat loss and posture focus",
  ],
};

export const steps = [
  {
    title: "Free consult call",
    body: "A 20-minute video call about your goals, schedule, injuries and what has or hasn't worked before.",
  },
  {
    title: "Your custom plan",
    body: "I build your training and nutrition guidelines around your week, your equipment and your experience.",
  },
  {
    title: "Train and send videos",
    body: "Follow the plan in a training app. Send me videos of your lifts and I reply with form feedback.",
  },
  {
    title: "Weekly check-in",
    body: "Every week we review progress, sleep and stress, and I adjust the plan so you keep moving forward.",
  },
];

export type Program = {
  // Fixed id, used by the plan quiz's scoring in every language.
  id: string;
  name: string;
  price: string;
  period: string;
  summary: string;
  features: string[];
  featured?: boolean;
};

// Prices in rupees per month. Change them any time.
export const programs: Program[] = [
  {
    id: "starter",
    name: "Starter Plan",
    price: "₹2,499",
    period: "per month",
    summary: "For self-starters who want a solid plan to follow.",
    features: [
      "Custom training plan",
      "Nutrition guidelines",
      "Plan update every 4 weeks",
      "Day-by-day workout plan with sets and reps",
    ],
  },
  {
    id: "coaching",
    name: "Online Coaching",
    price: "₹4,999",
    period: "per month",
    summary: "The full coaching experience, and the best place to start.",
    features: [
      "Everything in Starter",
      "Weekly check-in and plan changes",
      "Form feedback on your videos",
      "Chat support on WhatsApp",
    ],
    featured: true,
  },
  {
    id: "live",
    name: "1:1 Live Sessions",
    price: "₹11,999",
    period: "per month",
    summary: "Train live with me over video call, 3 times a week.",
    features: [
      "Everything in Online Coaching",
      "12 live video sessions a month",
      "Real-time form correction",
      "Priority support",
    ],
  },
];

// The "find your plan" quiz under Programs. Each answer gives points to
// plans (by their id above: starter, coaching, live); the plan with the most points is
// suggested. A budget answer rules out plans that cost more than `maxBudget`
// rupees a month. Ties go to the "Most popular" plan.
export type QuizOption = { label: string; points?: Record<string, number>; maxBudget?: number };
const quizQuestions: { question: string; options: QuizOption[] }[] = [
  {
    question: "What's your main goal?",
    options: [
      { label: "Lose fat" },
      { label: "Build muscle and strength" },
      { label: "Fix posture or back pain", points: { coaching: 1 } },
      { label: "Get fitter and healthier" },
    ],
  },
  {
    question: "How much have you trained before?",
    options: [
      { label: "I'm new to training", points: { coaching: 1, live: 1 } },
      { label: "On and off", points: { coaching: 1 } },
      { label: "I train regularly", points: { starter: 1 } },
    ],
  },
  {
    question: "How much help do you want from me?",
    options: [
      { label: "Just a good plan to follow", points: { starter: 3 } },
      { label: "Weekly check-ins and feedback on my form", points: { coaching: 3 } },
      { label: "Train live with me on video calls", points: { live: 3 } },
    ],
  },
  {
    question: "What keeps you consistent?",
    options: [
      { label: "I stick to a plan on my own", points: { starter: 2 } },
      { label: "Someone checking in on me", points: { coaching: 2 } },
      { label: "Someone training alongside me", points: { live: 2 } },
    ],
  },
  {
    question: "What monthly budget works for you?",
    options: [
      { label: "Up to ₹3,000", maxBudget: 3000 },
      { label: "₹3,000 to ₹6,000", maxBudget: 6000 },
      { label: "Above ₹6,000" },
    ],
  },
];
export const programQuiz = {
  eyebrow: "Not sure which plan?",
  title: "Find your plan in 30 seconds",
  intro: "Five quick questions, and I'll suggest the plan that suits you best.",
  questions: quizQuestions,
  resultEyebrow: "Your best fit",
  askLabel: "Ask about this plan",
  bookLabel: "Book a free consult",
  restartLabel: "Start again",
  // {program} becomes the suggested plan's name.
  whatsappIntro: "Hi Coach Rakshith! I took the plan quiz on your website and it suggested the {program}. My answers:",
  whatsappOutro: "Can we talk about it?",
};

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  result: string;
  // Shows a "Sample" tag on the card. Set to false once the story is real.
  placeholder: boolean;
};

// Client stories. The "Results" section and its menu link stay hidden
// while this list is empty. Add real stories (with each client's
// permission) like this and the section appears by itself:
// { name: "Client name", role: "Software engineer", quote: "...", result: "Lost 8 kg", placeholder: false },
export const testimonials: Testimonial[] = [];

export type Food = {
  // Fixed id for saved meal plans and share links, made from the English
  // name and state (so it stays the same in every language).
  id: string;
  name: string;
  // Shown under the name: raw, cooked, dry and so on. Matters a lot:
  // 100 g of dry rice is about 3 times the calories of 100 g cooked.
  state: string;
  category: string;
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
};

// Macros per 100 g. Approximate reference values, mostly from USDA
// FoodData Central; poha, ragi and jaggery are from the National Institute
// of Nutrition's Indian food tables, and soya chunks from a typical pack
// label. Brands and recipes differ, so packaged foods should follow their
// label. Add, remove or edit rows freely.
const foodRows: Omit<Food, "id">[] = [
  // Protein
  { name: "Chicken breast", state: "raw, skinless", category: "Protein", kcal: 120, protein: 22.5, carbs: 0, fat: 2.6 },
  {
    name: "Chicken breast",
    state: "cooked, skinless",
    category: "Protein",
    kcal: 165,
    protein: 31,
    carbs: 0,
    fat: 3.6,
  },
  { name: "Chicken thigh", state: "raw, skinless", category: "Protein", kcal: 121, protein: 19.7, carbs: 0, fat: 4.1 },
  { name: "Mutton (goat meat)", state: "raw", category: "Protein", kcal: 109, protein: 20.6, carbs: 0, fat: 2.3 },
  { name: "Prawns", state: "raw", category: "Protein", kcal: 85, protein: 20.1, carbs: 0, fat: 0.5 },
  { name: "Salmon", state: "raw, farmed", category: "Protein", kcal: 208, protein: 20.4, carbs: 0, fat: 13.4 },
  {
    name: "Tuna",
    state: "canned in water, drained",
    category: "Protein",
    kcal: 116,
    protein: 25.5,
    carbs: 0,
    fat: 0.8,
  },
  {
    name: "Whole egg",
    state: "raw (about 2 eggs)",
    category: "Protein",
    kcal: 143,
    protein: 12.6,
    carbs: 0.7,
    fat: 9.5,
  },
  { name: "Egg white", state: "raw", category: "Protein", kcal: 52, protein: 10.9, carbs: 0.7, fat: 0.2 },
  { name: "Soya chunks", state: "dry", category: "Protein", kcal: 345, protein: 52, carbs: 33, fat: 0.5 },
  { name: "Tofu", state: "regular", category: "Protein", kcal: 76, protein: 8.1, carbs: 1.9, fat: 4.8 },
  // Dairy
  { name: "Paneer", state: "full-fat", category: "Dairy", kcal: 265, protein: 18.3, carbs: 1.2, fat: 20.8 },
  { name: "Curd (dahi)", state: "whole milk", category: "Dairy", kcal: 61, protein: 3.5, carbs: 4.7, fat: 3.3 },
  { name: "Greek yogurt", state: "plain, non-fat", category: "Dairy", kcal: 59, protein: 10.2, carbs: 3.6, fat: 0.4 },
  { name: "Milk", state: "whole (3.25% fat)", category: "Dairy", kcal: 61, protein: 3.2, carbs: 4.8, fat: 3.3 },
  { name: "Milk", state: "skimmed", category: "Dairy", kcal: 34, protein: 3.4, carbs: 5, fat: 0.1 },
  { name: "Buttermilk", state: "low-fat", category: "Dairy", kcal: 40, protein: 3.3, carbs: 4.8, fat: 0.9 },
  { name: "Cheddar cheese", state: "", category: "Dairy", kcal: 403, protein: 24.9, carbs: 1.3, fat: 33.1 },
  // Dals and beans
  { name: "Moong dal", state: "dry", category: "Dals & beans", kcal: 347, protein: 23.9, carbs: 62.6, fat: 1.2 },
  { name: "Moong dal", state: "cooked", category: "Dals & beans", kcal: 105, protein: 7, carbs: 19.2, fat: 0.4 },
  { name: "Moong sprouts", state: "raw", category: "Dals & beans", kcal: 30, protein: 3, carbs: 5.9, fat: 0.2 },
  { name: "Toor dal", state: "dry", category: "Dals & beans", kcal: 343, protein: 21.7, carbs: 62.8, fat: 1.5 },
  { name: "Toor dal", state: "cooked", category: "Dals & beans", kcal: 121, protein: 6.8, carbs: 23.3, fat: 0.4 },
  { name: "Masoor dal", state: "dry", category: "Dals & beans", kcal: 352, protein: 24.6, carbs: 63.4, fat: 1.1 },
  { name: "Masoor dal", state: "cooked", category: "Dals & beans", kcal: 116, protein: 9, carbs: 20.1, fat: 0.4 },
  { name: "Urad dal", state: "dry", category: "Dals & beans", kcal: 341, protein: 25.2, carbs: 59, fat: 1.6 },
  { name: "Chana (chickpeas)", state: "dry", category: "Dals & beans", kcal: 378, protein: 20.5, carbs: 62.9, fat: 6 },
  {
    name: "Chana (chickpeas)",
    state: "cooked",
    category: "Dals & beans",
    kcal: 164,
    protein: 8.9,
    carbs: 27.4,
    fat: 2.6,
  },
  {
    name: "Rajma (kidney beans)",
    state: "dry",
    category: "Dals & beans",
    kcal: 333,
    protein: 23.6,
    carbs: 60,
    fat: 0.8,
  },
  {
    name: "Rajma (kidney beans)",
    state: "cooked",
    category: "Dals & beans",
    kcal: 127,
    protein: 8.7,
    carbs: 22.8,
    fat: 0.5,
  },
  { name: "Soybeans", state: "dry", category: "Dals & beans", kcal: 446, protein: 36.5, carbs: 30.2, fat: 19.9 },
  // Grains and starches
  {
    name: "White rice",
    state: "cooked",
    category: "Grains & starches",
    kcal: 130,
    protein: 2.7,
    carbs: 28.2,
    fat: 0.3,
  },
  { name: "White rice", state: "dry", category: "Grains & starches", kcal: 365, protein: 7.1, carbs: 80, fat: 0.7 },
  { name: "Brown rice", state: "cooked", category: "Grains & starches", kcal: 111, protein: 2.6, carbs: 23, fat: 0.9 },
  {
    name: "Whole wheat flour (atta)",
    state: "dry",
    category: "Grains & starches",
    kcal: 340,
    protein: 13.2,
    carbs: 72,
    fat: 2.5,
  },
  {
    name: "Whole wheat bread",
    state: "",
    category: "Grains & starches",
    kcal: 247,
    protein: 13,
    carbs: 41.3,
    fat: 3.4,
  },
  {
    name: "Rava (semolina)",
    state: "dry",
    category: "Grains & starches",
    kcal: 360,
    protein: 12.7,
    carbs: 72.8,
    fat: 1.1,
  },
  {
    name: "Poha (flattened rice)",
    state: "dry",
    category: "Grains & starches",
    kcal: 346,
    protein: 6.6,
    carbs: 77.3,
    fat: 1.2,
  },
  { name: "Ragi flour", state: "dry", category: "Grains & starches", kcal: 328, protein: 7.3, carbs: 72, fat: 1.3 },
  { name: "Rolled oats", state: "dry", category: "Grains & starches", kcal: 379, protein: 13.2, carbs: 67.7, fat: 6.5 },
  { name: "Quinoa", state: "cooked", category: "Grains & starches", kcal: 120, protein: 4.4, carbs: 21.3, fat: 1.9 },
  { name: "Potato", state: "raw", category: "Grains & starches", kcal: 77, protein: 2, carbs: 17.5, fat: 0.1 },
  { name: "Sweet potato", state: "raw", category: "Grains & starches", kcal: 86, protein: 1.6, carbs: 20.1, fat: 0.1 },
  // Fruit and veg
  { name: "Banana", state: "raw", category: "Fruit & veg", kcal: 89, protein: 1.1, carbs: 22.8, fat: 0.3 },
  { name: "Apple", state: "raw, with skin", category: "Fruit & veg", kcal: 52, protein: 0.3, carbs: 13.8, fat: 0.2 },
  { name: "Mango", state: "raw", category: "Fruit & veg", kcal: 60, protein: 0.8, carbs: 15, fat: 0.4 },
  { name: "Papaya", state: "raw", category: "Fruit & veg", kcal: 43, protein: 0.5, carbs: 10.8, fat: 0.3 },
  { name: "Orange", state: "raw", category: "Fruit & veg", kcal: 47, protein: 0.9, carbs: 11.8, fat: 0.1 },
  { name: "Guava", state: "raw", category: "Fruit & veg", kcal: 68, protein: 2.6, carbs: 14.3, fat: 1 },
  { name: "Watermelon", state: "raw", category: "Fruit & veg", kcal: 30, protein: 0.6, carbs: 7.6, fat: 0.2 },
  { name: "Dates", state: "dried", category: "Fruit & veg", kcal: 277, protein: 1.8, carbs: 75, fat: 0.2 },
  { name: "Spinach (palak)", state: "raw", category: "Fruit & veg", kcal: 23, protein: 2.9, carbs: 3.6, fat: 0.4 },
  { name: "Broccoli", state: "raw", category: "Fruit & veg", kcal: 34, protein: 2.8, carbs: 6.6, fat: 0.4 },
  { name: "Cauliflower", state: "raw", category: "Fruit & veg", kcal: 25, protein: 1.9, carbs: 5, fat: 0.3 },
  { name: "Green peas", state: "raw", category: "Fruit & veg", kcal: 81, protein: 5.4, carbs: 14.5, fat: 0.4 },
  { name: "Carrot", state: "raw", category: "Fruit & veg", kcal: 41, protein: 0.9, carbs: 9.6, fat: 0.2 },
  { name: "Tomato", state: "raw", category: "Fruit & veg", kcal: 18, protein: 0.9, carbs: 3.9, fat: 0.2 },
  { name: "Onion", state: "raw", category: "Fruit & veg", kcal: 40, protein: 1.1, carbs: 9.3, fat: 0.1 },
  { name: "Cucumber", state: "raw, with peel", category: "Fruit & veg", kcal: 15, protein: 0.7, carbs: 3.6, fat: 0.1 },
  // Nuts, seeds and fats
  { name: "Peanuts", state: "raw", category: "Nuts & fats", kcal: 567, protein: 25.8, carbs: 16.1, fat: 49.2 },
  { name: "Peanut butter", state: "smooth", category: "Nuts & fats", kcal: 588, protein: 25.1, carbs: 19.6, fat: 50.4 },
  { name: "Almonds", state: "raw", category: "Nuts & fats", kcal: 579, protein: 21.2, carbs: 21.6, fat: 49.9 },
  { name: "Cashews", state: "raw", category: "Nuts & fats", kcal: 553, protein: 18.2, carbs: 30.2, fat: 43.9 },
  { name: "Walnuts", state: "raw", category: "Nuts & fats", kcal: 654, protein: 15.2, carbs: 13.7, fat: 65.2 },
  { name: "Chia seeds", state: "", category: "Nuts & fats", kcal: 486, protein: 16.5, carbs: 42.1, fat: 30.7 },
  { name: "Flaxseeds", state: "", category: "Nuts & fats", kcal: 534, protein: 18.3, carbs: 28.9, fat: 42.2 },
  { name: "Coconut", state: "fresh", category: "Nuts & fats", kcal: 354, protein: 3.3, carbs: 15.2, fat: 33.5 },
  { name: "Ghee", state: "", category: "Nuts & fats", kcal: 876, protein: 0.3, carbs: 0, fat: 99.5 },
  { name: "Butter", state: "salted", category: "Nuts & fats", kcal: 717, protein: 0.9, carbs: 0.1, fat: 81.1 },
  { name: "Cooking oil", state: "any kind", category: "Nuts & fats", kcal: 884, protein: 0, carbs: 0, fat: 100 },
  // Sweeteners
  { name: "Sugar", state: "white", category: "Sweeteners", kcal: 387, protein: 0, carbs: 100, fat: 0 },
  { name: "Jaggery", state: "", category: "Sweeteners", kcal: 383, protein: 0.4, carbs: 95, fat: 0.1 },
  { name: "Honey", state: "", category: "Sweeteners", kcal: 304, protein: 0.3, carbs: 82.4, fat: 0 },
];

export const foods: Food[] = foodRows.map((f) => ({
  ...f,
  id: `${f.name} ${f.state}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, ""),
}));

export type ProteinGoal = {
  label: string;
  // Grams of protein per kg of body weight per day.
  min: number;
  max: number;
};

// The protein calculator at the top of the /macros page. Ranges follow
// common sports-nutrition guidance (the RDA of about 0.8 g/kg for people
// who don't train, and 1.4 to 2.2 g/kg for people who do).
export const proteinCalculator = {
  eyebrow: "Protein calculator",
  title: "How much protein do you need?",
  intro:
    "Enter your weight and goal (and your height and age, if you like) to get a daily target, split across your meals, with what one meal's worth looks like in real food.",
  goals: [
    { label: "Lose fat and keep muscle", min: 1.8, max: 2.2 },
    { label: "Build muscle", min: 1.6, max: 2.2 },
    { label: "Train to stay fit", min: 1.4, max: 1.6 },
    { label: "General health, not training", min: 0.8, max: 1 },
  ] satisfies ProteinGoal[],
  // Foods shown under "One meal's worth". Each must match a row in `foods`
  // by name and state. `piece` shows a count too, like "about 5 eggs".
  examples: [
    { name: "Chicken breast", state: "cooked, skinless" },
    { name: "Whole egg", state: "raw (about 2 eggs)", piece: { singular: "egg", plural: "eggs", grams: 50 } },
    { name: "Paneer", state: "full-fat" },
    { name: "Soya chunks", state: "dry" },
    { name: "Greek yogurt", state: "plain, non-fat" },
    { name: "Moong dal", state: "cooked" },
  ],
  // Optional height: above `adjustAboveBmi`, the target is based on the
  // weight at `referenceBmi` for that height, because protein needs follow
  // muscle, not body fat. These are WHO's lower cut-offs for Asian adults
  // (overweight from BMI 23, obese from 27.5).
  height: {
    adjustAboveBmi: 27.5,
    referenceBmi: 23,
    hint: "Optional. If you have a lot of weight to lose, the target uses a healthy weight for your height.",
  },
  // Optional age: from `olderFrom`, every goal gets at least `olderMin` to
  // `olderMax` g/kg (ESPEN's advice for older adults). Under `adultFrom`
  // the calculator shows `underAgeMessage` instead of a number.
  age: {
    adultFrom: 18,
    olderFrom: 65,
    olderMin: 1,
    olderMax: 1.2,
    hint: "Optional. People 65 and over need a little more.",
    underAgeMessage:
      "This calculator is for adults. Teenagers' protein needs depend on growth, so ask a doctor or sports dietitian for a target.",
  },
  note: "A general guide, not medical advice. If you have kidney disease or another medical condition, check with your doctor before eating more protein.",
};

// The BMR and daily calories calculator on the /macros page. BMR uses the
// Mifflin-St Jeor formula; maintenance calories multiply it by the chosen
// activity level (the standard multipliers).
export const bmrCalculator = {
  eyebrow: "BMR calculator",
  title: "How many calories do you burn?",
  intro:
    "Your BMR is the energy your body uses at complete rest. Add your activity level to see the calories that keep your weight steady, and rough targets for losing fat or building muscle.",
  activityLevels: [
    { label: "Mostly sitting", description: "Desk job, little or no exercise", factor: 1.2 },
    { label: "Lightly active", description: "Exercise 1 to 3 days a week", factor: 1.375 },
    { label: "Moderately active", description: "Exercise 3 to 5 days a week", factor: 1.55 },
    { label: "Very active", description: "Hard exercise 6 to 7 days a week", factor: 1.725 },
    { label: "Extra active", description: "Physical job plus training", factor: 1.9 },
  ],
  // Calorie targets shown under maintenance, as a change from maintenance.
  // A fat-loss target is never set below BMR.
  goals: [
    { label: "Lose fat", change: -0.2 },
    { label: "Maintain", change: 0 },
    { label: "Build muscle", change: 0.1 },
  ],
  note: "These are estimates, usually within about 10% for most people. Eat at your target for 2 to 3 weeks, watch your weight, and adjust by 100 to 200 kcal if it isn't moving the way you want.",
};

// The water intake calculator on the /macros page. Daily water is
// `mlPerKg` (a range) times body weight, plus extra for exercise and hot
// weather. It counts all drinks; food adds roughly another fifth on top.
export const waterCalculator = {
  eyebrow: "Water calculator",
  title: "How much water should you drink?",
  intro:
    "Your daily water target from your weight, how much you exercise and the weather where you live, in litres and glasses.",
  mlPerKg: { min: 30, max: 35 },
  exercise: {
    mlPer30Min: 350,
    options: [
      { label: "None", minutes: 0 },
      { label: "30 min", minutes: 30 },
      { label: "1 hour", minutes: 60 },
      { label: "1.5 hours", minutes: 90 },
      { label: "2 hours+", minutes: 120 },
    ],
  },
  climate: [
    { label: "Mild", extraMl: 0 },
    { label: "Hot or humid", extraMl: 500 },
  ],
  glassMl: 250,
  note: "A general guide. Tea, coffee, milk and buttermilk count towards it, and food like dal, fruit and curd adds more. Pale yellow urine means you're drinking enough. If you have kidney, heart or liver problems, ask your doctor how much to drink.",
};

// The meal builder on the /macros page: add foods from the list and see the
// day's totals against the targets from the calculators.
export const mealBuilder = {
  eyebrow: "Meal builder",
  title: "Plan a day of eating",
  intro:
    "Add what you eat in a day and watch the calories, protein, carbs and fat add up against your targets from the calculators above.",
  defaultGrams: 100,
  note: "Weigh food the way it's listed: cooked rice and dal weigh far more than raw. Oil and ghee used in cooking count too, so add them.",
};

// The /macros page.
export const macrosPage = {
  metaTitle: "Protein, BMR and water calculators, food macros per 100 g",
  metaDescription:
    "Work out your daily protein target, your BMR and daily calories and how much water to drink, then look up calories, protein, carbs and fat per 100 g for 70+ everyday foods: dals, paneer, rice, atta, poha, chicken, eggs and more.",
  eyebrow: "Food macros",
  title: "Protein, carbs and fat per 100 g",
  intro:
    "A quick reference for everyday Indian foods. Weigh your food raw or cooked to match the row you use, because cooking changes the numbers a lot.",
  note: "Approximate values, mostly from USDA FoodData Central, with a few Indian staples from the National Institute of Nutrition's food tables. Brands and recipes vary, so for packaged food go by the label.",
  cta: {
    title: "Want a nutrition plan built around these?",
    body: "On coaching I set your calorie and protein targets and build them from the food you already eat.",
    label: "Book a free consult",
  },
};

export const faqs = [
  {
    q: "Do I need a gym membership?",
    a: "No. I can write your plan for a full gym, a home setup with dumbbells, or just your bodyweight.",
  },
  {
    q: "I only have 3 to 4 hours a week. Is that enough?",
    a: "Yes. Most of my clients train 3 or 4 times a week for 45 to 60 minutes. The plan is built around the time you actually have.",
  },
  {
    q: "How does online coaching work day to day?",
    a: "You follow your plan in a training app, log your sessions and send videos of key lifts. I review them, reply with feedback and adjust your plan at each weekly check-in.",
  },
  {
    q: "I'm a complete beginner. Can I still join?",
    a: "Absolutely. We start with the basics, focus on good form and build up step by step.",
  },
  {
    q: "What about diet?",
    a: "You get simple nutrition guidelines that fit Indian food and your routine. No crash diets.",
  },
  {
    q: "Can I pause or cancel?",
    a: "Plans are paid monthly. You can pause for up to 2 weeks once every 3 months for travel or illness, and you can cancel any time before your next month starts. The month you've already paid for isn't refunded.",
  },
];

export const contactSection = {
  title: "Book your free consult",
  subtitle:
    "Tell me a little about yourself and your goal. The form opens WhatsApp with your details filled in, and I usually reply within a day.",
  goals: [
    "Build muscle and strength",
    "Lose fat",
    "Fix posture and back pain",
    "Get fit for a sport or event",
    "Something else",
  ],
};
