export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readingTime: string;
  tags: string[];
}

export const POSTS: Post[] = [
  {
    slug: "liquid-glass-manifesto",
    title: "The Liquid Glass Manifesto",
    excerpt:
      "On why interfaces should feel like weather: a short treatise on translucence, depth, and the quiet discipline of not adding another panel.",
    date: "2025-09-14",
    readingTime: "7 min",
    tags: ["Design", "Philosophy"],
  },
  {
    slug: "motion-is-grammar",
    title: "Motion is grammar",
    excerpt:
      "How to edit transitions like prose — with a rhythm, a subject, and a verb. With 14 before/afters.",
    date: "2025-06-02",
    readingTime: "11 min",
    tags: ["Motion", "Craft"],
  },
  {
    slug: "shipping-a-design-system-in-public",
    title: "Shipping a design system in public",
    excerpt:
      "Lessons from releasing the Halcyon Liquid Glass system — versioning, docs, and the courage to ship at 0.2.",
    date: "2025-03-19",
    readingTime: "9 min",
    tags: ["Systems", "Process"],
  },
  {
    slug: "frosted-math",
    title: "Frosted math — the physics of a good blur",
    excerpt:
      "A technical deep-dive into stacking backdrop filters, saturation, and specular highlights without killing the GPU.",
    date: "2024-11-08",
    readingTime: "14 min",
    tags: ["Engineering", "CSS"],
  },
  {
    slug: "on-restraint",
    title: "On restraint",
    excerpt:
      "The hardest thing in craft is not adding. A short note on when to leave the highlight off.",
    date: "2024-08-21",
    readingTime: "4 min",
    tags: ["Craft"],
  },
  {
    slug: "weather-as-presence",
    title: "Weather as presence",
    excerpt:
      "How Meridian's cursors learned to shimmer — notes on designing multiplayer as an atmospheric medium.",
    date: "2024-02-03",
    readingTime: "10 min",
    tags: ["Interaction", "Multiplayer"],
  },
];

export function getPost(slug: string): Post | undefined {
  return POSTS.find((p) => p.slug === slug);
}
