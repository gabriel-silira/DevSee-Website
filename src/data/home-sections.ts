export const audiences = ["developers", "makers", "learners"] as const;
export type Audience = (typeof audiences)[number];
export const features = [
  "projects",
  "devlogs",
  "code",
  "feed",
  "explore",
  "community",
] as const;
export type Feature = (typeof features)[number];
export const experiences = [
  {
    id: "projects",
    key: "projects",
    screens: ["projects"],
    milestones: ["build"],
  },
  {
    id: "devlogs",
    key: "devlogs",
    screens: ["devlogs"],
    milestones: ["build"],
  },
  {
    id: "code-sharing",
    key: "code",
    screens: ["code-sharing"],
    milestones: ["share"],
  },
  {
    id: "discover",
    key: "explore",
    screens: ["home-feed", "explore"],
    milestones: ["share", "discover"],
  },
  {
    id: "community",
    key: "community",
    screens: ["profile"],
    milestones: ["identity", "connect"],
  },
] as const satisfies readonly {
  id: string;
  key: Feature;
  screens: readonly (typeof import("./showcase.ts").screens)[number]["id"][];
  milestones: readonly (typeof import("./roadmap.ts").roadmap)[number]["id"][];
}[];
export type Experience = (typeof experiences)[number];
export const sectionIds = {
  about: "about",
  features: "core-features",
} as const;
