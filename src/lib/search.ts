import Fuse from "fuse.js";
import type { PackageEntry } from "./types";

export function createPackageSearchIndex(packages: PackageEntry[]) {
  return new Fuse(packages, {
    keys: [
      { name: "packageName", weight: 0.5 },
      { name: "title", weight: 0.25 },
      { name: "summary", weight: 0.15 },
      { name: "tags", weight: 0.1 },
    ],
    threshold: 0.4,
    ignoreLocation: true,
  });
}

export function searchPackages(packages: PackageEntry[], query: string, limit = 8): PackageEntry[] {
  const trimmed = query.trim();
  if (!trimmed) return [];

  const index = createPackageSearchIndex(packages);
  return index
    .search(trimmed)
    .slice(0, limit)
    .map((result) => result.item);
}
