import { Suspense } from "react";
import Link from "next/link";
import { obtenerNotas } from "@/lib/notas";
import { obtenerSesion } from "@/lib/auth";
import { TablaNotas } from "@/components/TablaNotas";
import { BuscadorNotas } from "@/components/BuscadorNotas";
import { AuthForm } from "@/components/AuthForm";

async function ContenidoNotas({
  searchParams,
}: {
  searchParams: PageProps<"/notas">["searchParams"];
}) {
  const sesion = await obtenerSesion();
  if (!sesion) {
    return <AuthForm />;
  }

  const { q } = await searchParams;
  const busqueda = typeof q === "string" ? q : undefined;
  const notas = await obtenerNotas(sesion.id, busqueda);

  return (
    <>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Link
          href="/notas/nueva"
          className="btn-accent inline-block rounded-xl px-4 py-2 text-sm font-medium text-white"
        >
          Nueva nota
        </Link>
        <BuscadorNotas />
      </div>
      <TablaNotas notas={notas} busqueda={busqueda} />
    </>
  );
}

export default function NotasPage({ searchParams }: PageProps<"/notas">) {
  return (
    <main className="p-4 md:p-8">
      <h1 className="text-3xl font-bold text-zinc-900">Mis notas</h1>
      <Suspense fallback={<p className="mt-4 text-zinc-500">Cargando...</p>}>
        <ContenidoNotas searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
