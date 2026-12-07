"use client";

import { useActionState } from "react";
import Link from "next/link";
import { editarNotaAction } from "@/app/notas/actions";
import { SelectorUbicacion } from "@/components/SelectorUbicacion";

export function FormularioEditarNota({
  id,
  tituloInicial,
  contenidoInicial,
  latitudInicial,
  longitudInicial,
}: {
  id: number;
  tituloInicial: string;
  contenidoInicial: string;
  latitudInicial: number | null;
  longitudInicial: number | null;
}) {
  const editarConId = editarNotaAction.bind(null, id);
  const [estado, accion, pendiente] = useActionState(editarConId, {
    error: null,
    titulo: tituloInicial,
    contenido: contenidoInicial,
  });

  return (
    <form action={accion} className="mt-4 flex max-w-xl flex-col gap-4">
      {estado.error && (
        <p
          role="alert"
          className="rounded border border-red-500 p-3 text-red-500"
        >
          {estado.error}
        </p>
      )}
      <input
        name="titulo"
        required
        maxLength={255}
        defaultValue={estado.titulo ?? tituloInicial}
        placeholder="Título"
        className="rounded border p-2"
      />
      <textarea
        name="contenido"
        required
        rows={5}
        defaultValue={estado.contenido ?? contenidoInicial}
        placeholder="Contenido"
        className="rounded border p-2"
      />
      <SelectorUbicacion
        latitudInicial={latitudInicial}
        longitudInicial={longitudInicial}
      />
      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={pendiente}
          className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {pendiente ? "Guardando..." : "Guardar cambios"}
        </button>
        <Link
          href={`/notas/${id}`}
          className="rounded border px-4 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800"
        >
          Cancelar
        </Link>
      </div>
    </form>
  );
}
