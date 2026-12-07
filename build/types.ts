/** What a compiled year looks like. Shared by the build step and the app. */
import type { Color, Info, Side } from "./schema.ts";

export type { Color, Info };

export type Icon =
  | { type: "file"; light: string; dark: string }
  | { type: "inline"; body: string; viewBox: string };

export type Handles = Partial<Record<Side, { source?: boolean; target?: boolean }>>;

export type CardData = {
  text: string;
  mode: "vertical" | "badge";
  color: Color;
  icon: Icon;
  iconBg?: string;
  infoId?: string;
  handles: Handles;
};

export type YearData = {
  nodes: {
    id: string;
    type: "card";
    position: { x: number; y: number };
    parentId?: string;
    extent?: "parent";
    style?: { width: number; height: number };
    data: CardData;
  }[];
  edges: {
    id: string;
    source: string;
    target: string;
    sourceHandle: string;
    targetHandle: string;
    type: "animatesmoothstep";
    data: { color: Color };
  }[];
  info: Record<string, Info>;
};
