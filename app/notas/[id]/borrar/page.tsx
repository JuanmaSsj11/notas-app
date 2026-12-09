import { Suspense } from "react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { obtenerNota } from "@/lib/notas";
import { obtenerSesion } from "@/lib/auth";
import { borrarNotaAction } from "@/app/notas/actions";

async function ConfirmarBorrado({
  params,
}: {
  params: PageProps<"/notas/[id]/borrar">["params"];
}) {
  const sesion = await obtenerSesion();
  if (!sesion) redirect("/notas");

  const { id } = await params;
  const nota = await obtenerNota(Number(id), sesion.id);

  if (!nota) {
    notFound();
  }

  const borrarConId = borrarNotaAction.bind(null, nota.id);

  return (
    <div className="mt-4 max-w-xl rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
      <p className="text-zinc-700">
        ¿Seguro que deseas borrar la nota{" "}
        <strong className="font-semibold text-zinc-900">{nota.titulo}</strong>?
      </p>
      <form action={borrarConId} className="mt-6 flex flex-wrap gap-3">
        <button
          type="submit"
          className="rounded-xl bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
        >
          Confirmar borrado
        </button>
        <Link
          href={`/notas/${nota.id}`}
          className="rounded-xl border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
        >
          Cancelar
        </Link>
      </form>
    </div>
  );
}

export default function BorrarNotaPage({
  params,
}: PageProps<"/notas/[id]/borrar">) {
  return (
    <main className="p-4 md:p-8">
      <h1 className="text-3xl font-bold text-zinc-900">Borrar nota</h1>
      <Suspense fallback={<p className="mt-4 text-zinc-500">Cargando nota...</p>}>
        <ConfirmarBorrado params={params} />
      </Suspense>
    </main>
  );
}
