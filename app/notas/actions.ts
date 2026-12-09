"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { actualizarNota, borrarNota, crearNota } from "@/lib/notas";
import { obtenerSesion } from "@/lib/auth";

export type EstadoFormulario = {
  error: string | null;
  titulo?: string;
  contenido?: string;
};

const esquemaNota = z.object({
  titulo: z.string().trim().min(1, "El título es obligatorio").max(255),
  contenido: z.string().trim().min(1, "El contenido es obligatorio"),
});

function parsearCoordenada(valor: FormDataEntryValue | null): number | null {
  if (typeof valor !== "string" || valor.trim() === "") return null;
  const num = Number(valor);
  return Number.isFinite(num) ? num : null;
}

export async function crearNotaAction(
  _estado: EstadoFormulario,
  formData: FormData,
): Promise<EstadoFormulario> {
  const sesion = await obtenerSesion();
  if (!sesion) redirect("/notas");

  const titulo = String(formData.get("titulo") ?? "");
  const contenido = String(formData.get("contenido") ?? "");
  const resultado = esquemaNota.safeParse({ titulo, contenido });
  if (!resultado.success) {
    return {
      error: resultado.error.issues[0].message,
      titulo,
      contenido,
    };
  }
  const latitud = parsearCoordenada(formData.get("latitud"));
  const longitud = parsearCoordenada(formData.get("longitud"));
  await crearNota({
    ...resultado.data,
    usuarioId: sesion.id,
    latitud,
    longitud,
  });
  revalidatePath("/notas");
  redirect("/notas");
}

export async function editarNotaAction(
  id: number,
  _estado: EstadoFormulario,
  formData: FormData,
): Promise<EstadoFormulario> {
  const sesion = await obtenerSesion();
  if (!sesion) redirect("/notas");
  if (!Number.isInteger(id)) throw new Error("ID inválido");

  const titulo = String(formData.get("titulo") ?? "");
  const contenido = String(formData.get("contenido") ?? "");
  const resultado = esquemaNota.safeParse({ titulo, contenido });
  if (!resultado.success) {
    return {
      error: resultado.error.issues[0].message,
      titulo,
      contenido,
    };
  }
  const latitud = parsearCoordenada(formData.get("latitud"));
  const longitud = parsearCoordenada(formData.get("longitud"));
  await actualizarNota(id, sesion.id, {
    ...resultado.data,
    latitud,
    longitud,
  });
  revalidatePath("/notas");
  revalidatePath(`/notas/${id}`);
  redirect(`/notas/${id}`);
}

export async function borrarNotaAction(id: number) {
  const sesion = await obtenerSesion();
  if (!sesion) redirect("/notas");
  if (!Number.isInteger(id)) throw new Error("ID inválido");

  await borrarNota(id, sesion.id);
  revalidatePath("/notas");
  redirect("/notas");
}
