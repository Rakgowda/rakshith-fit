/**
 * All of the website's text lives in this one file.
 *
 * Edit anything here and the site updates. Only publish real client
 * stories (see `testimonials` below).
 */

export const site = {
  brand: "rakshith.fit",
  url: "https://rakshith.fit",
  coachName: "Coach Rakshith",
  city: "Bengaluru",
  tagline: "Online strength coaching for people who work at a desk.",
  description:
    "Online personal training for busy professionals. A custom plan, form feedback on your videos and weekly check-ins, from a coach who also works in IT.",

  contact: {
    // WhatsApp number with country code, digits only
    whatsapp: "918088557548",
    email: "kvrakshithgowdakv@gmail.com",
    // Social profiles, or leave "" to hide one
    instagram: "https://www.instagram.com/rakshith.fit/",
    youtube: "",
  },
};

// Menu links. "/#about" means the About section of the home page, so the
// links work from every page. "/macros" is its own page.
export const nav = [
  { label: "About", href: "/#about" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "Programs", href: "/#programs" },
  { label: "Results", href: "/#results" },
  { label: "FAQ", href: "/#faq" },
  { label: "Food macros", href: "/macros" },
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
    name: "Starter Plan",
    price: "₹2,499",
    period: "per month",
    summary: "For self-starters who want a solid plan to follow.",
    features: [
      "Custom training plan",
      "Nutrition guidelines",
      "Plan update every 4 weeks",
      "Exercise video library",
    ],
  },
  {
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
// FoodData Central; brands and recipes differ, so packaged foods should
// follow their label. Add, remove or edit rows freely.
export const foods: Food[] = [
  // Protein
  { name: "Chicken breast", state: "raw, skinless", category: "Protein", kcal: 120, protein: 22.5, carbs: 0, fat: 2.6 },
  { name: "Chicken breast", state: "cooked, skinless", category: "Protein", kcal: 165, protein: 31, carbs: 0, fat: 3.6 },
  { name: "Whole egg", state: "raw (about 2 eggs)", category: "Protein", kcal: 143, protein: 12.6, carbs: 0.7, fat: 9.5 },
  { name: "Egg white", state: "raw", category: "Protein", kcal: 52, protein: 10.9, carbs: 0.7, fat: 0.2 },
  { name: "Soya chunks", state: "dry", category: "Protein", kcal: 345, protein: 52, carbs: 33, fat: 0.5 },
  // Dairy
  { name: "Paneer", state: "full-fat", category: "Dairy", kcal: 265, protein: 18.3, carbs: 1.2, fat: 20.8 },
  { name: "Curd (dahi)", state: "whole milk", category: "Dairy", kcal: 61, protein: 3.5, carbs: 4.7, fat: 3.3 },
  { name: "Greek yogurt", state: "plain, non-fat", category: "Dairy", kcal: 59, protein: 10.2, carbs: 3.6, fat: 0.4 },
  { name: "Milk", state: "whole (3.25% fat)", category: "Dairy", kcal: 61, protein: 3.2, carbs: 4.8, fat: 3.3 },
  // Dals and beans
  { name: "Moong dal", state: "dry", category: "Dals & beans", kcal: 347, protein: 23.9, carbs: 62.6, fat: 1.2 },
  { name: "Toor dal", state: "dry", category: "Dals & beans", kcal: 343, protein: 21.7, carbs: 62.8, fat: 1.5 },
  { name: "Masoor dal", state: "dry", category: "Dals & beans", kcal: 352, protein: 24.6, carbs: 63.4, fat: 1.1 },
  { name: "Masoor dal", state: "cooked", category: "Dals & beans", kcal: 116, protein: 9, carbs: 20.1, fat: 0.4 },
  { name: "Chana (chickpeas)", state: "cooked", category: "Dals & beans", kcal: 164, protein: 8.9, carbs: 27.4, fat: 2.6 },
  { name: "Rajma (kidney beans)", state: "cooked", category: "Dals & beans", kcal: 127, protein: 8.7, carbs: 22.8, fat: 0.5 },
  // Grains and starches
  { name: "White rice", state: "cooked", category: "Grains & starches", kcal: 130, protein: 2.7, carbs: 28.2, fat: 0.3 },
  { name: "White rice", state: "dry", category: "Grains & starches", kcal: 365, protein: 7.1, carbs: 80, fat: 0.7 },
  { name: "Whole wheat flour (atta)", state: "dry", category: "Grains & starches", kcal: 340, protein: 13.2, carbs: 72, fat: 2.5 },
  { name: "Rolled oats", state: "dry", category: "Grains & starches", kcal: 379, protein: 13.2, carbs: 67.7, fat: 6.5 },
  { name: "Potato", state: "raw", category: "Grains & starches", kcal: 77, protein: 2, carbs: 17.5, fat: 0.1 },
  { name: "Sweet potato", state: "raw", category: "Grains & starches", kcal: 86, protein: 1.6, carbs: 20.1, fat: 0.1 },
  // Fruit and veg
  { name: "Banana", state: "raw", category: "Fruit & veg", kcal: 89, protein: 1.1, carbs: 22.8, fat: 0.3 },
  { name: "Apple", state: "raw, with skin", category: "Fruit & veg", kcal: 52, protein: 0.3, carbs: 13.8, fat: 0.2 },
  { name: "Spinach (palak)", state: "raw", category: "Fruit & veg", kcal: 23, protein: 2.9, carbs: 3.6, fat: 0.4 },
  // Nuts and fats
  { name: "Peanuts", state: "raw", category: "Nuts & fats", kcal: 567, protein: 25.8, carbs: 16.1, fat: 49.2 },
  { name: "Almonds", state: "raw", category: "Nuts & fats", kcal: 579, protein: 21.2, carbs: 21.6, fat: 49.9 },
  { name: "Ghee", state: "", category: "Nuts & fats", kcal: 876, protein: 0.3, carbs: 0, fat: 99.5 },
];

// The /macros page.
export const macrosPage = {
  metaTitle: "Food macros per 100 g",
  metaDescription:
    "Calories, protein, carbs and fat per 100 g for everyday Indian foods: dals, paneer, rice, atta, chicken, eggs and more.",
  eyebrow: "Food macros",
  title: "Protein, carbs and fat per 100 g",
  intro:
    "A quick reference for everyday Indian foods. Weigh your food raw or cooked to match the row you use, because cooking changes the numbers a lot.",
  note: "Approximate values, mostly from USDA FoodData Central. Brands and recipes vary, so for packaged food go by the label.",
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

// Menu links, without "Results" while there are no client stories.
export const menu = nav.filter((item) => item.href !== "/#results" || testimonials.length > 0);
