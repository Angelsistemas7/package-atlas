import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllPackages, getPackageBySlug } from "@/lib/packages";
import StatusBadge from "@/components/StatusBadge";

export function generateStaticParams() {
  return getAllPackages().map((pkg) => ({ slug: pkg.slug }));
}

const SOURCE_LABEL: Record<string, string> = {
  npm_registry: "npm registry",
  official_doc: "Documentación oficial",
  commit: "Commit",
  issue: "Issue",
  other: "Otro",
};

export default async function PackageDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pkg = getPackageBySlug(slug);

  if (!pkg) {
    notFound();
  }

  return (
    <main className="flex-1 max-w-3xl w-full mx-auto px-6 py-12">
      <Link href="/" className="text-sm text-blue-600 hover:underline">
        ← Volver a la búsqueda
      </Link>

      <div className="flex items-start justify-between gap-3 mt-4">
        <h1 className="text-2xl md:text-3xl font-bold leading-snug">{pkg.title}</h1>
        <StatusBadge status={pkg.status} />
      </div>

      <p className="text-xs text-neutral-500 mt-2 font-mono">{pkg.packageName}</p>

      {pkg.statusMessage && (
        <blockquote className="mt-4 border-l-2 border-neutral-300 dark:border-neutral-700 pl-4 text-sm text-neutral-600 dark:text-neutral-400 italic whitespace-pre-line">
          {pkg.statusMessage}
        </blockquote>
      )}

      <p className="text-neutral-600 dark:text-neutral-300 mt-4 whitespace-pre-line leading-relaxed">
        {pkg.description}
      </p>

      <div className="flex flex-wrap gap-2 mt-4">
        {pkg.affected.map((item) => (
          <span
            key={item}
            className="text-xs px-2 py-1 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300"
          >
            {item}
          </span>
        ))}
      </div>

      {pkg.replacement && (
        <section className="mt-10">
          <h2 className="text-lg font-semibold mb-3">Reemplazo recomendado</h2>
          <div className="flex flex-wrap gap-2">
            {pkg.replacement.map((item) => (
              <span
                key={item}
                className="text-sm px-3 py-1.5 rounded-full bg-green-50 dark:bg-green-950 text-green-700 dark:text-green-400 font-mono"
              >
                {item}
              </span>
            ))}
          </div>
        </section>
      )}

      <section className="mt-10">
        <h2 className="text-lg font-semibold mb-3">Causas comunes de por qué sigue en tu proyecto</h2>
        <ol className="space-y-2 list-decimal list-inside text-neutral-700 dark:text-neutral-300">
          {pkg.causes.map((cause) => (
            <li key={cause}>{cause}</li>
          ))}
        </ol>
      </section>

      <section className="mt-10">
        <h2 className="text-lg font-semibold mb-3">Cómo migrar</h2>
        <ol className="space-y-4">
          {pkg.solutions.map((solution, index) => (
            <li
              key={solution.title}
              className="border border-neutral-200 dark:border-neutral-800 rounded-lg p-4"
            >
              <p className="font-medium">
                {index + 1}. {solution.title}
              </p>
              <p className="text-sm text-neutral-500 mt-1">{solution.detail}</p>
            </li>
          ))}
        </ol>
      </section>

      {pkg.sources.length > 0 && (
        <section className="mt-10">
          <h2 className="text-lg font-semibold mb-3">Fuentes</h2>
          <ul className="space-y-2">
            {pkg.sources.map((source) => (
              <li key={source.url} className="text-sm">
                <span className="text-xs uppercase text-neutral-400 mr-2">
                  {SOURCE_LABEL[source.type] ?? source.type}
                </span>
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-10">
        <h2 className="text-lg font-semibold mb-3">Tags</h2>
        <div className="flex flex-wrap gap-2">
          {pkg.tags.map((tag) => (
            <Link
              key={tag}
              href={`/browse/${tag}`}
              className="text-xs px-2 py-1 rounded-full border border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-colors"
            >
              #{tag}
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
