import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllTags, getPackagesByTag } from "@/lib/packages";
import StatusBadge from "@/components/StatusBadge";

export function generateStaticParams() {
  return getAllTags().map(({ tag }) => ({ tag }));
}

export default async function TagPage({
  params,
}: {
  params: Promise<{ tag: string }>;
}) {
  const { tag } = await params;
  const packages = getPackagesByTag(tag);

  if (packages.length === 0) {
    notFound();
  }

  return (
    <main className="flex-1 max-w-3xl w-full mx-auto px-6 py-12">
      <Link href="/browse" className="text-sm text-blue-600 hover:underline">
        ← Todas las categorías
      </Link>

      <h1 className="text-2xl font-bold mt-4">#{tag}</h1>
      <p className="text-neutral-500 mt-1">
        {packages.length} paquete{packages.length === 1 ? "" : "s"}
      </p>

      <ul className="divide-y divide-neutral-200 dark:divide-neutral-800 border border-neutral-200 dark:border-neutral-800 rounded-lg overflow-hidden mt-6">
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
