export interface Role {
  company: string;
  title: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  link?: string;
}

export const EXPERIENCE: Role[] = [
  {
    company: "Halcyon Labs",
    title: "Design & Front-End Lead",
    period: "2024 — Present",
    location: "Remote · Lisbon",
    summary:
      "Leading product design and front-end for Halcyon OS, a spatial operating system for creative teams.",
    highlights: [
      "Shipped the Halcyon Liquid Glass design system from zero to 120+ components.",
      "Reduced p99 frame time from 42 ms to 11 ms via a custom composited layout engine.",
      "Grew the design/eng team from 2 to 11 and led hiring across four time zones.",
    ],
    link: "https://halcyon.example.com",
  },
  {
    company: "Aurora Financial",
    title: "Lead Product Designer",
    period: "2022 — 2024",
    location: "New York, NY",
    summary:
      "Led the redesign of Aurora's consumer banking app, scaling the product from 200k to 4.2M users.",
    highlights: [
      "Re-imagined the core feed as a single glass surface, lifting task completion by 42%.",
      "Defined Aurora's motion language and wrote the public documentation used by 30+ engineers.",
      "Partnered with ML to ship the first consumer-facing explainable insights in US retail banking.",
    ],
  },
  {
    company: "Meridian",
    title: "Senior Interaction Designer",
    period: "2020 — 2022",
    location: "Amsterdam",
    summary:
      "Designed the first version of Meridian's collaborative canvas and its presence system.",
    highlights: [
      "Authored the 'weather-as-presence' interaction pattern adopted across the product.",
      "Reduced onboarding time from 9 minutes to 90 seconds through progressive disclosure.",
      "Led a working group on inclusive cursor design (WCAG AA+) across six languages.",
    ],
  },
  {
    company: "Studio Isokon",
    title: "Product Designer",
    period: "2018 — 2020",
    location: "London",
    summary:
      "Consulted on identity, product, and motion for fintech and consumer clients.",
    highlights: [
      "Shipped eight products in two years, three of which were featured by Apple.",
      "Designed the motion system used by a Series C fintech's mobile app.",
      "Wrote internal tooling used to automate cross-platform token sync.",
    ],
  },
];

export const EDUCATION = [
  {
    school: "Royal College of Art",
    degree: "MA, Visual Communication",
    period: "2016 — 2018",
    location: "London, UK",
  },
  {
    school: "École des Arts Décoratifs",
    degree: "BA, Interaction Design",
    period: "2013 — 2016",
    location: "Paris, FR",
  },
];

export const AWARDS = [
  { year: "2025", title: "Awwwards · Site of the Year (Nominee)", what: "Halcyon OS" },
  { year: "2024", title: "Apple App of the Day × 23", what: "Aurora Banking" },
  { year: "2024", title: "CSS Design Awards · UI of the Year", what: "Meridian" },
  { year: "2023", title: "FWA · FOTD", what: "Ember" },
  { year: "2023", title: "Offscreen Magazine · Feature", what: "On Liquid Glass" },
  { year: "2022", title: "The Webbys · People's Voice", what: "Nebula IDE" },
];
