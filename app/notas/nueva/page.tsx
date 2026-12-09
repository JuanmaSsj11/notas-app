import { Suspense } from "react";
import { redirect } from "next/navigation";
import { obtenerSesion } from "@/lib/auth";
import { FormularioCrearNota } from "@/components/FormularioCrearNota";

async function GuardCrear() {
  const sesion = await obtenerSesion();
  if (!sesion) redirect("/notas");
  return <FormularioCrearNota />;
}

export default function NuevaNotaPage() {
  return (
    <main className="p-4 md:p-8">
      <h1 className="text-3xl font-bold text-zinc-900">Nueva nota</h1>
      <Suspense fallback={<p className="mt-4 text-zinc-500">Cargando...</p>}>
        <GuardCrear />
      </Suspense>
    </main>
  );
}
