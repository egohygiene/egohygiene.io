import { type ComponentType, lazy } from "react";

export const phases = ["idea", "active", "stable", "archived"] as const;
export type Experiment = {
  id: string;
  title: string;
  summary: string;
  tags: readonly string[];
  phase: (typeof phases)[number];
  source: string;
  controls: string;
  constraints: string;
  findings: string;
  destination: string;
  decision: "retain" | "archive" | "delete";
  View: ComponentType;
};

export const experiments: readonly Experiment[] = [
  {
    id: "color-proof",
    title: "Ink and paper",
    summary: "Try a pair of colors against the normal text threshold.",
    tags: ["color", "themes", "contrast"],
    phase: "stable",
    source: "Design tokens and shared theme tests",
    controls: "Two opaque sample colors and a swap button.",
    constraints: "Native inputs with a text result. Flat colors only, no sampled artwork.",
    findings: "A rounded ratio can conceal a failing pair. Evaluate before rounding.",
    destination: "@egohygiene/themes · flatContrastRatio",
    decision: "retain",
    View: lazy(() => import("./contrast")),
  },
  {
    id: "orbit-size",
    title: "Orbit scale",
    summary: "Explore how much room the balance mark needs.",
    tags: ["layout", "visualization", "size"],
    phase: "active",
    source: "Shared OrbitVisualization",
    controls: "A sample diameter from 180 to 360 px.",
    constraints: "Keyboard slider and a static CSS drawing. No canvas or frame loop.",
    findings: "The diameter needs a container limit on narrow screens.",
    destination: "Visualizations package after narrow-screen review",
    decision: "retain",
    View: lazy(() => import("./orbit")),
  },
  {
    id: "wraparound-mug",
    title: "Wraparound mug",
    summary: "Follow a sunrise around a fictional ceramic cup. Find the crescent on the back.",
    tags: ["merch", "inspection", "3D"],
    phase: "active",
    source: "Original vector landscape and a procedural ceramic shape. No catalog item.",
    controls: "Drag, press the arrow keys, or turn in 30° steps. Reset to compare the front.",
    constraints: "Still only on small screens, with reduced motion or without WebGL 2.",
    findings:
      "The still shows the front. Rotation reveals the night sky and the join behind the handle.",
    destination: "Private playground only, pending device and cost review",
    decision: "retain",
    View: lazy(() => import("./mug")),
  },
];
