import rawPackages from "@/data/packages.json";
import type { PackageEntry } from "./types";

const packages = rawPackages as PackageEntry[];

export function getAllPackages(): PackageEntry[] {
  return packages;
}

export function getPackageBySlug(slug: string): PackageEntry | undefined {
  return packages.find((pkg) => pkg.slug === slug);
}

export function getAllTags(): { tag: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const pkg of packages) {
    for (const tag of pkg.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}

export function getPackagesByTag(tag: string): PackageEntry[] {
  return packages.filter((pkg) => pkg.tags.includes(tag));
}
