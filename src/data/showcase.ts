export const showcaseId = "app-showcase";
export const screens = [
  { id: "home-feed", key: "feed", accent: "purple" },
  { id: "explore", key: "explore", accent: "blue" },
  { id: "code-sharing", key: "code", accent: "blue" },
  { id: "projects", key: "projects", accent: "purple" },
  { id: "devlogs", key: "devlogs", accent: "mint" },
  { id: "profile", key: "profile", accent: "mint" },
] as const;
export function chapterAt(tops: readonly number[], line: number) {
  for (let i = tops.length - 1; i > 0; i--) if (tops[i] <= line) return i;
  return 0;
}
