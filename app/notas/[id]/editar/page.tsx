import { Suspense } from "react";
import { notFound } from "next/navigation";
import { obtenerNota } from "@/lib/notas";
import { obtenerUsuarioActual } from "@/lib/usuario";
import { FormularioEditarNota } from "@/components/FormularioEditarNota";

async function ContenedorEditar({
  params,
}: {
  params: PageProps<"/notas/[id]/editar">["params"];
}) {
  const { id } = await params;
  const usuarioId = await obtenerUsuarioActual();
  const nota = await obtenerNota(Number(id), usuarioId);

  if (!nota) {
    notFound();
  }

  return (
    <FormularioEditarNota
      key={nota.id}
      id={nota.id}
      tituloInicial={nota.titulo}
      contenidoInicial={nota.contenido}
      latitudInicial={nota.latitud}
      longitudInicial={nota.longitud}
    />
  );
}

export default function EditarNotaPage({
  params,
}: PageProps<"/notas/[id]/editar">) {
  return (
    <main className="p-4 md:p-8">
      <h1 className="text-3xl font-bold">Editar nota</h1>
      <Suspense fallback={<p className="mt-4">Cargando nota...</p>}>
        <ContenedorEditar params={params} />
      </Suspense>
    </main>
  );
}
