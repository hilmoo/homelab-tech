import type { YearData } from "../../build/types.ts";

export type { YearData };

// Every years/<year>.yaml is picked up automatically.
const files = import.meta.glob<YearData>("../../years/*.yaml", { import: "default" });

const loaders = new Map(
  Object.entries(files).map(([file, load]) => [
    file.slice(file.lastIndexOf("/") + 1, -".yaml".length),
    load,
  ]),
);

/** Newest first. */
export const YEARS = [...loaders.keys()].toSorted().toReversed();

/** The year in the URL (/2025), or the newest one. */
export const currentYear =
  YEARS.find((year) => year === location.pathname.split("/")[1]) ?? YEARS[0];

export const loadYear = () => loaders.get(currentYear)!();
