// ─── Single source of truth for all client content ───────────────────────────
// Edit this file to customize the site. All pages read from here.

export const siteConfig = {
  // Business info
  businessName: "Placeholder Fitness Studio",
  tagline: "Move Better. Feel Stronger. Live Well.",
  description:
    "A welcoming fitness studio for all levels — from first-timers to seasoned athletes. Expert coaches, small class sizes, and a community that keeps you coming back.",

  // Contact
  phone: "(000) 000-0000",
  email: "hello@example.com",
  address: "123 Main St",
  city: "Salt Lake City",
  state: "UT",
  zip: "84101",
  serviceArea: "Greater Salt Lake City area",

  // Services
  services: [
    {
      name: "Group Fitness Classes",
      description: "High-energy classes including HIIT, bootcamp, cycling, and more — scheduled throughout the day to fit your life.",
    },
    {
      name: "Personal Training",
      description: "One-on-one sessions with a certified personal trainer to build a program tailored to your specific goals.",
    },
    {
      name: "Yoga & Mindfulness",
      description: "Flow yoga, hot yoga, restorative sessions, and meditation classes for all levels and body types.",
    },
    {
      name: "Pilates",
      description: "Mat and reformer pilates to build core strength, improve posture, and increase flexibility at every fitness level.",
    },
    {
      name: "Nutrition Coaching",
      description: "Personalized nutrition guidance to complement your training, improve energy, and help you reach your goals faster.",
    },
    {
      name: "Kids & Teen Programs",
      description: "Age-appropriate fitness classes and sports conditioning to build healthy habits and confidence in young athletes.",
    },
  ],

  // Design
  primaryColor: "#7C3AED",

  // Social
  instagramUrl: "",
  facebookUrl: "",
  googleBusinessUrl: "",

  // Images
  logoFile: "logo.svg",
  heroFile: "hero.svg",
  galleryFiles: [] as string[],
};
