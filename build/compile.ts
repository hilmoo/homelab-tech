/** Turns a validated year file into the nodes, edges and info the app renders. */
import { existsSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";

import { parse } from "yaml";
import * as z from "zod";

import { type Color, type NodeFile, type Side, yearSchema } from "./schema.ts";
import type { Handles, Icon, YearData } from "./types.ts";

const require = createRequire(import.meta.url);

type IconifySet = {
  width?: number;
  height?: number;
  icons: Record<string, { body: string; width?: number; height?: number }>;
  aliases?: Record<string, { parent: string }>;
};

function iconifyIcon(name: string): Icon {
  const [prefix, id] = name.split(":");
  let set: IconifySet;
  try {
    // The shape is fixed by the Iconify JSON format.
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion
    set = require(`@iconify-json/${prefix}/icons.json`) as IconifySet;
  } catch {
    throw new Error(`icon "${name}": run \`pnpm add -D @iconify-json/${prefix}\``);
  }
  const icon = set.icons[set.aliases?.[id]?.parent ?? id];
  if (!icon) throw new Error(`icon "${name}" does not exist`);
  const width = icon.width ?? set.width ?? 16;
  const height = icon.height ?? set.height ?? 16;
  return { type: "inline", body: icon.body, viewBox: `0 0 ${width} ${height}` };
}

/** For file icons, `light` and `dark` are file paths; the Vite plugin turns them into URLs. */
function resolveIcon(name: string, iconDir: string): Icon {
  if (name.includes(":")) return iconifyIcon(name);
  const light = path.join(iconDir, `${name}.svg`);
  if (!existsSync(light)) throw new Error(`icon "${name}": ${light} does not exist`);
  const dark = path.join(iconDir, `${name}.dark.svg`);
  return { type: "file", light, dark: existsSync(dark) ? dark : light };
}

export function compileYear(file: string, iconDir: string): YearData {
  const result = yearSchema.safeParse(parse(readFileSync(file, "utf8")));
  if (!result.success) throw new Error(`${file}\n${z.prettifyError(result.error)}`);
  const { nodes: tree, info } = result.data;

  const flat: { id: string; parentId?: string; node: NodeFile }[] = [];
  // Parents are pushed before their children, as React Flow requires.
  const walk = (nodes: Record<string, NodeFile>, parentId?: string) => {
    for (const [key, node] of Object.entries(nodes)) {
      const id = parentId ? `${parentId}.${key}` : key;
      flat.push({ id, parentId, node });
      if (node.nodes) walk(node.nodes, id);
    }
  };
  walk(tree);

  const handles = new Map<string, Handles>(flat.map(({ id }) => [id, {}]));
  const groups = new Set(flat.filter(({ node }) => node.nodes).map(({ id }) => id));
  const addHandle = (id: string, side: Side, type: "source" | "target") => {
    const sides = handles.get(id)!;
    sides[side] = { ...sides[side], [type]: true };
  };

  const errors: string[] = [];
  const edges = new Map<
    string,
    { source: string; target: string; from: Side; into: Side; color: Color }
  >();

  for (const { id, node } of flat) {
    if (node.nodes && !node.size) errors.push(`${id}: a group needs \`size\``);
    if (node.info && !(node.info in info)) errors.push(`${id}: no info entry "${node.info}"`);

    for (const { to, from, into, color = node.color } of node.connects ?? []) {
      if (!handles.has(to)) errors.push(`${id}: connects to unknown node "${to}"`);
      else if (groups.has(id) || groups.has(to))
        errors.push(`${id} -> ${to}: groups cannot be connected`);
      else {
        const edgeId = `${id}:${from}->${to}:${into}`;
        if (edges.has(edgeId)) errors.push(`${edgeId}: listed twice`);
        edges.set(edgeId, { source: id, target: to, from, into, color });
        addHandle(id, from, "source");
        addHandle(to, into, "target");
      }
    }
  }

  const nodes = flat.map(({ id, parentId, node }) => {
    let icon: Icon | undefined;
    try {
      icon = resolveIcon(node.icon, iconDir);
    } catch (error) {
      errors.push(`${id}: ${error instanceof Error ? error.message : String(error)}`);
    }
    return {
      id,
      type: "card" as const,
      position: { x: node.position[0], y: node.position[1] },
      ...(parentId && { parentId, extent: "parent" as const }),
      ...(node.nodes && node.size && { style: { width: node.size[0], height: node.size[1] } }),
      data: {
        text: node.name,
        mode: node.nodes ? ("badge" as const) : ("vertical" as const),
        color: node.color,
        icon: icon!,
        iconBg: node.iconBackground,
        infoId: node.info,
        handles: handles.get(id)!,
      },
    };
  });

  if (errors.length) throw new Error(`${file}\n${errors.join("\n")}`);

  return {
    nodes,
    edges: [...edges].map(([id, { source, target, from, into, color }]) => ({
      id,
      source,
      target,
      sourceHandle: `s-${from}`,
      targetHandle: `t-${into}`,
      type: "animatesmoothstep" as const,
      data: { color },
    })),
    info,
  };
}
