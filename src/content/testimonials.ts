export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Sam is the rarest kind of operator — a designer who can ship to production and an engineer who can tell you why a shadow is wrong. Halcyon exists because of him.",
    name: "Maya Okafor",
    role: "CEO",
    company: "Halcyon Labs",
  },
  {
    quote:
      "Working with Sam felt like watching a director. He doesn't just make things — he makes them feel. Our product finally has a temperature.",
    name: "Jonas Linde",
    role: "Head of Product",
    company: "Aurora Financial",
  },
  {
    quote:
      "He taught our team to see motion as grammar. Every review since has been 90% faster because of it.",
    name: "Priya Rao",
    role: "Design Director",
    company: "Meridian",
  },
  {
    quote:
      "The craft is absurd, but what sets Sam apart is restraint. He'll remove the thing you thought you loved and the result will be better.",
    name: "Tomás Vega",
    role: "Creative Director",
    company: "Studio Isokon",
  },
  {
    quote:
      "A calm, opinionated collaborator. Our roadmap was a mess; he made it legible in a week.",
    name: "Hannah Sato",
    role: "VP Design",
    company: "Pearl",
  },
];
