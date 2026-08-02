import Link from "next/link";
import SearchBox from "@/components/SearchBox";
import { getAllPackages } from "@/lib/packages";

export default function Home() {
  const packages = getAllPackages();

  return (
    <main className="flex-1 flex flex-col items-center justify-center px-6 py-16 gap-8">
      <div className="text-center space-y-3">
        <h1 className="text-4xl font-bold tracking-tight">PackageAtlas</h1>
        <p className="text-neutral-500 max-w-lg">
          ¿Ese paquete que tienes en package.json sigue vivo? Deprecaciones, fin de
          soporte y breaking changes reales — con reemplazo recomendado y fuente
          oficial, no un blog desactualizado.
        </p>
      </div>

      <SearchBox packages={packages} />

      <p className="text-xs text-neutral-400">
        {packages.length} paquetes documentados hasta ahora — sumando cada semana.{" "}
        <Link href="/browse" className="text-blue-600 hover:underline">
          Explorar todos →
        </Link>
      </p>
    </main>
  );
}
