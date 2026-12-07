/** Shape of `years/<year>.yaml`. Run `pnpm schema` after changing it. */
import * as z from "zod";

export const COLORS = ["gray", "blue", "red", "amber", "green", "teal", "purple", "pink"] as const;
export const SIDES = ["top", "bottom", "left", "right"] as const;

const color = z.enum(COLORS);
const side = z.enum(SIDES);
const pair = z.tuple([z.number(), z.number()]);
const key = z.string().regex(/^[A-Za-z0-9_-]+$/, "use only letters, numbers, - and _");

const connection = z.strictObject({
  to: z.string().describe("Path of the target node, e.g. vps.caddy"),
  from: side.describe("Side of this node the line leaves from"),
  into: side.describe("Side of the target node the line enters"),
  color: color.optional().describe("Defaults to this node's color"),
});

const node = z.strictObject({
  name: z.string().describe("Label shown on the node"),
  icon: z.string().describe("File name in icons/ without .svg, or an Iconify name like mdi:cloud"),
  iconBackground: z.string().optional(),
  color: color.default("gray"),
  position: pair.describe("[x, y], relative to the parent group"),
  size: pair.optional().describe("[width, height]; required for groups"),
  info: z.string().optional().describe("Key under `info` shown when the node is clicked"),
  connects: z.array(connection).optional(),
  get nodes() {
    return z.record(key, node).optional().describe("Children; makes this node a group");
  },
});

const info = z.strictObject({
  title: z.string(),
  description: z.string(),
  story: z.string().optional().describe("Supports [label](url) links"),
  details: z.record(z.string(), z.string()).optional(),
  repo: z.url().optional(),
  website: z.url().optional(),
});

export const yearSchema = z.strictObject({
  nodes: z.record(key, node),
  info: z.record(key, info),
});

export type YearFile = z.infer<typeof yearSchema>;
export type NodeFile = YearFile["nodes"][string];
export type Info = YearFile["info"][string];
export type Color = (typeof COLORS)[number];
export type Side = (typeof SIDES)[number];
