import Link from "next/link";
import { getAllPackages, getAllTags } from "@/lib/packages";
import StatusBadge from "@/components/StatusBadge";

export default function BrowsePage() {
  const tags = getAllTags();
  const packages = getAllPackages();

  return (
    <main className="flex-1 max-w-3xl w-full mx-auto px-6 py-12">
      <Link href="/" className="text-sm text-blue-600 hover:underline">
        ← Volver a la búsqueda
      </Link>

      <h1 className="text-2xl font-bold mt-4">Explorar por categoría</h1>
      <p className="text-neutral-500 mt-1">
        {packages.length} paquetes, agrupados por tag.
      </p>

      <div className="flex flex-wrap gap-2 mt-6">
        {tags.map(({ tag, count }) => (
          <Link
            key={tag}
            href={`/browse/${tag}`}
            className="text-sm px-3 py-1.5 rounded-full border border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-colors"
          >
            #{tag} <span className="text-neutral-400">({count})</span>
          </Link>
        ))}
      </div>

      <h2 className="text-lg font-semibold mt-10 mb-3">Todos los paquetes</h2>
      <ul className="divide-y divide-neutral-200 dark:divide-neutral-800 border border-neutral-200 dark:border-neutral-800 rounded-lg overflow-hidden">
        {packages.map((pkg) => (
          <li key={pkg.slug}>
            <Link
              href={`/package/${pkg.slug}`}
              className="flex items-start justify-between gap-3 px-4 py-3 hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-colors"
            >
              <div>
                <p className="font-medium text-sm">{pkg.title}</p>
                <p className="text-xs text-neutral-500 mt-0.5">{pkg.summary}</p>
              </div>
              <StatusBadge status={pkg.status} />
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
