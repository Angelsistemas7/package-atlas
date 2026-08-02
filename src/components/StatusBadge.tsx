import type { PackageStatus } from "@/lib/types";

const STATUS_STYLES: Record<PackageStatus, string> = {
  deprecated: "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400",
  maintenance: "bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-400",
  eol: "bg-neutral-200 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300",
};

const STATUS_LABEL: Record<PackageStatus, string> = {
  deprecated: "Deprecado",
  maintenance: "Modo mantenimiento",
  eol: "Fin de soporte (EOL)",
};

export default function StatusBadge({ status }: { status: PackageStatus }) {
  return (
    <span
      className={`text-xs font-medium px-2 py-1 rounded-full ${STATUS_STYLES[status]}`}
    >
      {STATUS_LABEL[status]}
    </span>
  );
}
