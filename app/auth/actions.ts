"use server";

import { z } from "zod";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { usuarios } from "@/db/schema";
import {
  crearCookieSesion,
  eliminarCookieSesion,
  hashPassword,
  obtenerSesion,
  TEMAS_VALIDOS,
  verifyPassword,
} from "@/lib/auth";

export type EstadoAuth = {
  error: string | null;
};

const esquemaAuth = z.object({
  nombre: z
    .string()
    .trim()
    .min(3, "El usuario debe tener al menos 3 caracteres")
    .max(100),
  password: z
    .string()
    .min(6, "La contraseña debe tener al menos 6 caracteres")
    .max(100),
});

export async function registrarAction(
  _estado: EstadoAuth,
  formData: FormData,
): Promise<EstadoAuth> {
  const resultado = esquemaAuth.safeParse({
    nombre: formData.get("nombre"),
    password: formData.get("password"),
  });
  if (!resultado.success) {
    return { error: resultado.error.issues[0].message };
  }

  const nombreNormalizado = resultado.data.nombre.toLowerCase();
  const [existente] = await db
    .select({ id: usuarios.id })
    .from(usuarios)
    .where(eq(usuarios.nombre, nombreNormalizado));

  if (existente) {
    return { error: "Ese nombre de usuario ya está registrado." };
  }

  const [nuevo] = await db
    .insert(usuarios)
    .values({
      nombre: nombreNormalizado,
      passwordHash: hashPassword(resultado.data.password),
      temaColor: "azul",
    })
    .returning({ id: usuarios.id });

  await crearCookieSesion(nuevo.id);
  revalidatePath("/", "layout");
  redirect("/notas");
}

export async function loginAction(
  _estado: EstadoAuth,
  formData: FormData,
): Promise<EstadoAuth> {
  const resultado = esquemaAuth.safeParse({
    nombre: formData.get("nombre"),
    password: formData.get("password"),
  });
  if (!resultado.success) {
    return { error: resultado.error.issues[0].message };
  }

  const nombreNormalizado = resultado.data.nombre.toLowerCase();
  const [usuario] = await db
    .select()
    .from(usuarios)
    .where(eq(usuarios.nombre, nombreNormalizado));

  if (!usuario || !verifyPassword(resultado.data.password, usuario.passwordHash)) {
    return { error: "Usuario o contraseña incorrectos." };
  }

  await crearCookieSesion(usuario.id);
  revalidatePath("/", "layout");
  redirect("/notas");
}

export async function logoutAction() {
  await eliminarCookieSesion();
  revalidatePath("/", "layout");
  redirect("/notas");
}

export async function cambiarTemaAction(tema: string) {
  const sesion = await obtenerSesion();
  if (!sesion) return;
  if (!TEMAS_VALIDOS.includes(tema as (typeof TEMAS_VALIDOS)[number])) return;

  await db
    .update(usuarios)
    .set({ temaColor: tema })
    .where(eq(usuarios.id, sesion.id));
  revalidatePath("/", "layout");
}
