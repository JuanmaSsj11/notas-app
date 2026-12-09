import { Suspense } from "react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { obtenerNota } from "@/lib/notas";
import { obtenerSesion } from "@/lib/auth";

async function Detalle({
  params,
}: {
  params: PageProps<"/notas/[id]">["params"];
}) {
  const sesion = await obtenerSesion();
  if (!sesion) redirect("/notas");

  const { id } = await params;
  const nota = await obtenerNota(Number(id), sesion.id);

  if (!nota) {
    notFound();
  }

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
      <h1 className="text-3xl font-bold text-zinc-900">{nota.titulo}</h1>
      <p className="mt-3 whitespace-pre-wrap text-zinc-700">{nota.contenido}</p>
      <p className="mt-4 text-sm text-zinc-500">
        {nota.creadaEn.toLocaleDateString("es-MX", {
          day: "numeric",
          month: "long",
          year: "numeric",
        })}
      </p>
      {nota.latitud !== null && nota.longitud !== null && (
        <p className="mt-1 text-sm text-zinc-500">
          Ubicación: {nota.latitud}, {nota.longitud}
        </p>
      )}
      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          href={`/notas/${nota.id}/editar`}
          className="btn-accent rounded-xl px-4 py-2 text-sm font-medium text-white"
        >
          Editar
        </Link>
        <Link
          href={`/notas/${nota.id}/borrar`}
          className="rounded-xl border border-red-300 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
        >
          Borrar
        </Link>
        <Link
          href="/notas"
          className="rounded-xl border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
        >
          Volver
        </Link>
      </div>
    </div>
  );
}

export default function NotaPage({ params }: PageProps<"/notas/[id]">) {
  return (
    <main className="break-words p-4 md:p-8">
      <Suspense fallback={<p className="text-zinc-500">Cargando nota...</p>}>
        <Detalle params={params} />
      </Suspense>
    </main>
  );
}
