export const roadmapId = "roadmap-preview";
export const roadmap = [
  {
    id: "beginning",
    version: "v0.1",
    status: "completed",
    home: true,
  },
  { id: "identity", version: "v0.2", status: "next", home: true },
  { id: "share", version: "v0.3", status: "planned", home: true },
  { id: "build", version: "v0.4", status: "planned", home: true },
  { id: "connect", version: "v0.5", status: "planned", home: false },
  { id: "discover", version: "v0.6", status: "planned", home: false },
  { id: "trust", version: "v0.7", status: "planned", home: false },
  { id: "refine", version: "v0.8", status: "planned", home: false },
  { id: "earlyAccess", version: "v0.9", status: "planned", home: false },
  { id: "launch", version: "v1.0", status: "planned", home: false },
] as const;
export const currentMilestone = roadmap[0];
export type Milestone = (typeof roadmap)[number] & { completedAt?: string };
export function selectedVersion(fragment: string) {
  return (
    roadmap.find((m) => "#" + m.version === fragment)?.version ??
    currentMilestone.version
  );
}
export const previewMilestones = roadmap.filter((m) => m.home);
