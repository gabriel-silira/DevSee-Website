import { currentMilestone } from "./roadmap.ts";
export const product = {
  version: currentMilestone.version,
  status: "prototype",
} as const;
