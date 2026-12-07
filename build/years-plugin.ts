import { readdirSync } from "node:fs";
import path from "node:path";

import type { Plugin } from "vite";

import { compileYear } from "./compile.ts";
import type { Icon } from "./types.ts";

const YEAR_FILE = /^(\d{4})\.yaml$/;

/**
 * Imports `years/<year>.yaml` as render-ready data, and emits `<year>.html`
 * so that /<year> works on static hosting (Cloudflare Pages).
 */
export function yearsPlugin(): Plugin {
  let root = "";

  return {
    name: "homelab-years",
    configResolved(config) {
      root = config.root;
    },
    transform(_code, id) {
      const file = path.normalize(id);
      const inYears = path.dirname(file) === path.join(root, "years");
      if (!inYears || !YEAR_FILE.test(path.basename(file))) return null;

      const iconDir = path.join(root, "icons");
      const data = compileYear(file, iconDir);
      this.addWatchFile(file);

      // Replace icon file paths with imports so Vite fingerprints the assets.
      const imports = new Map<string, string>();
      const reference = (iconFile: string) => {
        this.addWatchFile(iconFile);
        if (!imports.has(iconFile)) imports.set(iconFile, `__icon${imports.size}`);
        return `@@${imports.get(iconFile)}@@`;
      };
      for (const node of data.nodes) {
        const icon: Icon = node.data.icon;
        if (icon.type === "file") {
          node.data.icon = {
            type: "file",
            light: reference(icon.light),
            dark: reference(icon.dark),
          };
        }
      }

      const header = [...imports].map(
        ([iconFile, name]) =>
          `import ${name} from ${JSON.stringify(iconFile.replaceAll("\\", "/"))};`,
      );
      const body = JSON.stringify(data).replace(/"@@(__icon\d+)@@"/g, "$1");
      return { code: `${header.join("\n")}\nexport default ${body};`, map: null, moduleType: "js" };
    },
    generateBundle: {
      order: "post",
      handler(_options, bundle) {
        const index = bundle["index.html"];
        if (index?.type !== "asset") this.error("index.html is missing from the bundle");

        const template = String(index.source);
        const withTitle = (year: string) =>
          template.replace(/<title>.*<\/title>/, `<title>${year} Homelab | Hilmo</title>`);
        const years = readdirSync(path.join(root, "years"))
          .flatMap((name) => YEAR_FILE.exec(name)?.[1] ?? [])
          .toSorted();

        for (const year of years) {
          this.emitFile({ type: "asset", fileName: `${year}.html`, source: withTitle(year) });
        }
        index.source = withTitle(years.at(-1)!);
      },
    },
  };
}
