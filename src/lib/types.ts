export type PackageSolution = {
  title: string;
  detail: string;
};

export type PackageSource = {
  type: "npm_registry" | "official_doc" | "commit" | "issue" | "other";
  url: string;
  label: string;
};

export type PackageStatus = "deprecated" | "maintenance" | "eol";

export type PackageEntry = {
  slug: string;
  title: string;
  summary: string;
  description: string;

  packageName: string;
  ecosystem: "npm" | "pip" | "other";
  /** Estado real reportado por la fuente (registro npm, docs oficiales) — nunca inferido. */
  status: PackageStatus;
  /** Texto de deprecación tal como lo publicó el mantenedor/registro, sin resumir. */
  statusMessage: string | null;
  /** Reemplazo recomendado por la fuente oficial, o null si no hay uno único. */
  replacement: string[] | null;

  causes: string[];
  solutions: PackageSolution[];

  affected: string[];
  tags: string[];

  sources: PackageSource[];
};
