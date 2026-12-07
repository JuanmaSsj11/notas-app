import { Suspense } from "react";
import Link from "next/link";
import { obtenerNotas } from "@/lib/notas";
import { obtenerUsuarioActual } from "@/lib/usuario";
import { TablaNotas } from "@/components/TablaNotas";
import { BuscadorNotas } from "@/components/BuscadorNotas";

async function ListaNotas({
  searchParams,
}: {
  searchParams: PageProps<"/notas">["searchParams"];
}) {
  const { q } = await searchParams;
  const busqueda = typeof q === "string" ? q : undefined;
  const usuarioId = await obtenerUsuarioActual();
  const notas = await obtenerNotas(usuarioId, busqueda);

  return <TablaNotas notas={notas} busqueda={busqueda} />;
}

export default function NotasPage({ searchParams }: PageProps<"/notas">) {
  return (
    <main className="p-4 md:p-8">
      <h1 className="text-3xl font-bold">Mis notas</h1>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Link
          href="/notas/nueva"
          className="inline-block rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          Nueva nota
        </Link>
        <Suspense fallback={null}>
          <BuscadorNotas />
        </Suspense>
      </div>
      <Suspense fallback={<p className="mt-4">Cargando notas...</p>}>
        <ListaNotas searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
