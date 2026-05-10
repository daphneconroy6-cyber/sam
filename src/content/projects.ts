export interface Project {
  slug: string;
  title: string;
  client: string;
  year: string;
  role: string;
  tagline: string;
  description: string;
  tags: string[];
  accent: string; // CSS color / gradient
  featured?: boolean;
  stack: string[];
  metrics: { label: string; value: string }[];
  externalUrl?: string;
  repoUrl?: string;
  hero: {
    title: string;
    subtitle: string;
  };
  sections: {
    heading: string;
    body: string;
  }[];
}

export const PROJECTS: Project[] = [
  {
    slug: "halcyon-os",
    title: "Halcyon OS",
    client: "Halcyon Labs",
    year: "2025",
    role: "Design & Front-End Lead",
    tagline:
      "A spatial operating system for creative teams, built around Liquid Glass surfaces and gesture-driven canvases.",
    description:
      "A unified workspace for creative directors — where video, type, code, and prototypes live on the same infinite, frosted canvas. Launched as the flagship product for Halcyon Labs.",
    tags: ["Product", "OS", "Motion", "Design System"],
    accent: "linear-gradient(135deg, #7c5cff, #00e5ff)",
    featured: true,
    stack: [
      "Next.js",
      "TypeScript",
      "WebGL",
      "Framer Motion",
      "tRPC",
      "Postgres",
    ],
    metrics: [
      { label: "Teams onboarded", value: "320+" },
      { label: "P99 frame time", value: "11 ms" },
      { label: "Series A raised", value: "$18M" },
    ],
    externalUrl: "https://halcyon.example.com",
    hero: {
      title: "An operating system that feels like water.",
      subtitle:
        "Surfaces that catch light. Panels that breathe. A canvas that remembers how you think.",
    },
    sections: [
      {
        heading: "Brief",
        body:
          "Halcyon needed a product that could contain every creative tool without drowning the user. We designed a spatial OS: every app is a frosted pane, every workspace is a reflective plane, and every transition preserves a sense of place.",
      },
      {
        heading: "Design language",
        body:
          "We invented Liquid Glass — a system of translucent surfaces, specular highlights, and aurora accents. Every element has mass, depth, and a soft memory of where it came from.",
      },
      {
        heading: "Engineering",
        body:
          "Rendering is GPU-composited. A custom layout engine reconciles window physics with React state, keeping p99 frame time under 12 ms on a 2019 MacBook Pro.",
      },
      {
        heading: "Outcome",
        body:
          "320+ teams onboarded in the first quarter. A $18M Series A led by Index. Halcyon is now the reference for what a creative OS can feel like.",
      },
    ],
  },
  {
    slug: "aurora-banking",
    title: "Aurora Banking",
    client: "Aurora Financial",
    year: "2024",
    role: "Lead Product Designer",
    tagline:
      "Re-imagining the banking app as a living dashboard — glass cards, predictive motion, and gentle intelligence.",
    description:
      "Aurora wanted to move beyond the transactional banking app. We re-built the experience around intent — a glassy feed that anticipates your next action and explains every number in plain language.",
    tags: ["Fintech", "Mobile", "Design System"],
    accent: "linear-gradient(135deg, #00e5ff, #9dff8c)",
    featured: true,
    stack: ["React Native", "Expo", "Swift", "Kotlin", "GraphQL"],
    metrics: [
      { label: "App Store rating", value: "4.9" },
      { label: "Task completion", value: "+42%" },
      { label: "Support tickets", value: "−31%" },
    ],
    hero: {
      title: "Your money, gently illuminated.",
      subtitle:
        "A banking surface that responds to context — frosted when you relax, crisp when you act.",
    },
    sections: [
      {
        heading: "Brief",
        body:
          "Aurora asked: can banking feel like a good studio app? We started by removing 40% of the chrome, then rebuilt it as glass.",
      },
      {
        heading: "Design",
        body:
          "A single vertical feed of frosted cards. Transactions, insights, and actions all share the same surface — but their depth, tint, and motion tell you what's urgent.",
      },
      {
        heading: "Outcome",
        body:
          "Rated 4.9 on both stores. Support tickets fell 31%. The app was featured as App of the Day in 23 countries.",
      },
    ],
  },
  {
    slug: "meridian-studio",
    title: "Meridian Studio",
    client: "Meridian",
    year: "2024",
    role: "Creative Director",
    tagline:
      "A real-time collaborative canvas for designers — like Figma made of weather.",
    description:
      "Meridian is an infinite canvas where every object is a lens, every cursor has a shadow, and collaboration feels like playing an instrument together.",
    tags: ["Collaboration", "Canvas", "Real-time"],
    accent: "linear-gradient(135deg, #ff5cad, #7c5cff)",
    featured: true,
    stack: ["Next.js", "Liveblocks", "Rust", "WebGPU"],
    metrics: [
      { label: "Latency", value: "28 ms" },
      { label: "Concurrent cursors", value: "120+" },
      { label: "Paying teams", value: "2,400" },
    ],
    hero: {
      title: "Collaboration, shaped like weather.",
      subtitle:
        "A canvas that understands presence — every cursor leaves a shimmer, every idea leaves a trace.",
    },
    sections: [
      {
        heading: "Brief",
        body:
          "Meridian wanted to ship a design canvas that felt alive. We treated presence as a first-class medium — shadows, shimmers, and breathing cursors.",
      },
      {
        heading: "Design",
        body:
          "Every element is a translucent pane. Layers are lenses. Selection is a ripple. The result is a canvas that behaves like weather — legible, but never static.",
      },
      {
        heading: "Outcome",
        body:
          "2,400 paying teams in year one. 28 ms end-to-end cursor latency on cross-continent sessions. Featured in A List Apart and Offscreen.",
      },
    ],
  },
  {
    slug: "pearl-health",
    title: "Pearl Health",
    client: "Pearl",
    year: "2023",
    role: "Product Designer",
    tagline:
      "A calm, glass-native health companion — telemetry, reminders, and moments.",
    description:
      "Pearl helps people with chronic conditions understand their day. We built a wearable-first product around soft surfaces, soft schedules, and soft language.",
    tags: ["Health", "Wearables", "AI"],
    accent: "linear-gradient(135deg, #9dff8c, #00e5ff)",
    stack: ["Swift", "watchOS", "Next.js", "Supabase"],
    metrics: [
      { label: "Adherence lift", value: "+36%" },
      { label: "7-day retention", value: "84%" },
      { label: "NPS", value: "72" },
    ],
    hero: {
      title: "A calmer kind of telemetry.",
      subtitle: "Soft glass, soft reminders, soft language.",
    },
    sections: [
      {
        heading: "Brief",
        body:
          "Pearl's users weren't looking for another quantified-self tool. They wanted a companion that could be quiet when it should be.",
      },
      {
        heading: "Design",
        body:
          "We designed for silence as much as for signal. Long press to reveal, breathe to confirm, soft haptics throughout.",
      },
      {
        heading: "Outcome",
        body:
          "+36% medication adherence across the 12-month cohort. Pearl is now covered by 14 US insurers.",
      },
    ],
  },
  {
    slug: "ember-music",
    title: "Ember",
    client: "Ember Records",
    year: "2023",
    role: "Interactive Director",
    tagline:
      "An interactive album — the cover art is the UI, the UI is the song.",
    description:
      "An immersive web release for an indie label. Every track has its own glass panel with reactive particles, lyric topography, and a playable score.",
    tags: ["Music", "WebGL", "Interactive"],
    accent: "linear-gradient(135deg, #ffd166, #ff5cad)",
    stack: ["Three.js", "GLSL", "Next.js", "Howler"],
    metrics: [
      { label: "Avg. session", value: "9m 12s" },
      { label: "Streams driven", value: "2.1M" },
      { label: "Awwwards", value: "SOTD" },
    ],
    hero: {
      title: "An album you can touch.",
      subtitle: "Ten tracks, ten weather systems.",
    },
    sections: [
      {
        heading: "Brief",
        body:
          "Ember wanted a release that couldn't exist on Spotify. We built a ten-movement web experience where the UI is the cover art.",
      },
      {
        heading: "Design",
        body:
          "Each track has its own liquid surface. Scroll changes the weather. Tap places a note.",
      },
      {
        heading: "Outcome",
        body:
          "Featured on Awwwards (SOTD), CSS Design Awards, and the FWA. 2.1M streams driven back to the DSPs.",
      },
    ],
  },
  {
    slug: "nebula-ide",
    title: "Nebula IDE",
    client: "Nebula Systems",
    year: "2022",
    role: "Principal Designer",
    tagline:
      "A glass-first IDE for the next generation of agentic coding.",
    description:
      "Nebula is a code editor where the assistant is not a sidebar but an atmosphere — suggestions rise from the glass like mist, and diffs are weather patterns.",
    tags: ["Dev tools", "AI", "Desktop"],
    accent: "linear-gradient(135deg, #7c5cff, #ff5cad)",
    stack: ["Tauri", "Rust", "React", "LSP"],
    metrics: [
      { label: "Active users", value: "48k" },
      { label: "Agent accept rate", value: "63%" },
      { label: "Keystrokes saved", value: "2.1B" },
    ],
    hero: {
      title: "The IDE, rendered in glass.",
      subtitle: "Where the assistant becomes atmosphere.",
    },
    sections: [
      {
        heading: "Brief",
        body:
          "Nebula wanted to rethink the IDE around agents. We started from the premise that AI should be ambient — not another panel fighting for space.",
      },
      {
        heading: "Design",
        body:
          "The agent lives in the margin as a soft glow. Suggestions rise from the baseline, diffs drift across the text like weather, and every action is reversible with a gesture.",
      },
      {
        heading: "Outcome",
        body:
          "48k active users at launch. 63% suggestion acceptance rate. Series B closed 5 months later.",
      },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
