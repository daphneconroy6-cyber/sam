export interface SkillGroup {
  title: string;
  items: { name: string; level: number; note?: string }[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Design",
    items: [
      { name: "Product Design", level: 96 },
      { name: "Design Systems", level: 94 },
      { name: "Motion & Prototyping", level: 92 },
      { name: "Brand & Identity", level: 82 },
      { name: "Research & Synthesis", level: 80 },
    ],
  },
  {
    title: "Engineering",
    items: [
      { name: "TypeScript / React", level: 94 },
      { name: "Next.js / App Router", level: 92 },
      { name: "CSS, animations, shaders", level: 90 },
      { name: "Node.js / APIs", level: 78 },
      { name: "WebGL / GLSL", level: 72 },
    ],
  },
  {
    title: "Tools & Systems",
    items: [
      { name: "Figma", level: 96 },
      { name: "Rive / After Effects", level: 84 },
      { name: "Linear / Notion", level: 92 },
      { name: "Vercel / AWS", level: 78 },
      { name: "Postgres / tRPC", level: 74 },
    ],
  },
];

export const PRINCIPLES = [
  {
    title: "Clarity over cleverness.",
    body: "The interface is not the point — the user's intent is. Clever UI is a tax on attention.",
  },
  {
    title: "Motion is grammar.",
    body: "Every transition is a sentence. Bad motion is bad prose. We edit it as ruthlessly.",
  },
  {
    title: "Depth, not decoration.",
    body: "Glass, shadow, and blur earn their place only when they reveal hierarchy — never as ornament.",
  },
  {
    title: "Systems, then surfaces.",
    body: "A token you can rename is worth a thousand screens you can't.",
  },
  {
    title: "Ship like a studio.",
    body: "Craft in public, version in private, document everything, and hold a line on the details.",
  },
  {
    title: "Accessible by default.",
    body: "Contrast, motion, and language respect every reader. Beauty that excludes is not beautiful.",
  },
];
