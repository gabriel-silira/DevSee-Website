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
export const sectionIds = {
  about: "about",
  features: "core-features",
} as const;
