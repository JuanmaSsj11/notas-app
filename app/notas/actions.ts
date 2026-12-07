"use server";

import { z } from "zod";
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { actualizarNota, borrarNota, crearNota } from "@/lib/notas";
import { obtenerUsuarioActual, USUARIOS_VALIDOS } from "@/lib/usuario";

export type EstadoFormulario = {
  error: string | null;
  titulo?: string;
  contenido?: string;
};

const esquemaNota = z.object({
  titulo: z.string().trim().min(1, "El título es obligatorio").max(255),
  contenido: z.string().trim().min(1, "El contenido es obligatorio"),
});

export async function cambiarUsuarioAction(formData: FormData) {
  const usuario = formData.get("usuario");
  if (
    typeof usuario !== "string" ||
    !USUARIOS_VALIDOS.includes(usuario as (typeof USUARIOS_VALIDOS)[number])
  ) {
    throw new Error("Usuario inválido");
  }
  const cookieStore = await cookies();
  cookieStore.set("usuario_id", usuario, { path: "/" });
  revalidatePath("/", "layout");
}

function parsearCoordenada(valor: FormDataEntryValue | null): number | null {
  if (typeof valor !== "string" || valor.trim() === "") return null;
  const num = Number(valor);
  return Number.isFinite(num) ? num : null;
}

export async function crearNotaAction(
  _estado: EstadoFormulario,
  formData: FormData,
): Promise<EstadoFormulario> {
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
  const usuarioId = await obtenerUsuarioActual();
  await crearNota({ ...resultado.data, usuarioId, latitud, longitud });
  revalidatePath("/notas");
  redirect("/notas");
}

export async function editarNotaAction(
  id: number,
  _estado: EstadoFormulario,
  formData: FormData,
): Promise<EstadoFormulario> {
  if (!Number.isInteger(id)) {
    throw new Error("ID inválido");
  }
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
  const usuarioId = await obtenerUsuarioActual();
  await actualizarNota(id, usuarioId, { ...resultado.data, latitud, longitud });
  revalidatePath("/notas");
  revalidatePath(`/notas/${id}`);
  redirect(`/notas/${id}`);
}

export async function borrarNotaAction(id: number) {
  if (!Number.isInteger(id)) {
    throw new Error("ID inválido");
  }
  const usuarioId = await obtenerUsuarioActual();
  await borrarNota(id, usuarioId);
  revalidatePath("/notas");
  redirect("/notas");
}
