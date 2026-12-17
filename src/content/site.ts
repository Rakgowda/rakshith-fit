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

export const nav = [
  { label: "About", href: "#about" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Programs", href: "#programs" },
  { label: "Results", href: "#results" },
  { label: "FAQ", href: "#faq" },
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
export const menu = nav.filter((item) => item.href !== "#results" || testimonials.length > 0);
