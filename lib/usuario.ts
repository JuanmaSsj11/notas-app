import { cookies } from "next/headers";

export const USUARIOS_VALIDOS = ["usuario1", "usuario2"] as const;
export type UsuarioId = (typeof USUARIOS_VALIDOS)[number];

export async function obtenerUsuarioActual(): Promise<UsuarioId> {
  const cookieStore = await cookies();
  const valor = cookieStore.get("usuario_id")?.value;
  if (valor === "usuario2") return "usuario2";
  return "usuario1";
}
