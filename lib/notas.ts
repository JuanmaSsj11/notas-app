import { and, eq, ilike, or } from "drizzle-orm";
import { db } from "@/db";
import { notas } from "@/db/schema";

export type Nota = typeof notas.$inferSelect;

function escaparLike(texto: string): string {
  return texto.replace(/[\\%_]/g, "\\$&");
}

export async function obtenerNotas(
  usuarioId: string,
  busqueda?: string,
): Promise<Nota[]> {
  const termino = busqueda?.trim();
  const condiciones = [eq(notas.archivada, false), eq(notas.usuarioId, usuarioId)];

  if (termino) {
    const patron = `%${escaparLike(termino)}%`;
    condiciones.push(or(ilike(notas.titulo, patron), ilike(notas.contenido, patron))!);
  }

  return db
    .select()
    .from(notas)
    .where(and(...condiciones))
    .orderBy(notas.id);
}

export async function obtenerNota(
  id: number,
  usuarioId: string,
): Promise<Nota | undefined> {
  if (!Number.isInteger(id)) return undefined;
  const [nota] = await db
    .select()
    .from(notas)
    .where(and(eq(notas.id, id), eq(notas.usuarioId, usuarioId)));
  return nota;
}

export async function crearNota(datos: {
  titulo: string;
  contenido: string;
  usuarioId: string;
  latitud?: number | null;
  longitud?: number | null;
}) {
  await db.insert(notas).values(datos);
}

export async function actualizarNota(
  id: number,
  usuarioId: string,
  datos: {
    titulo: string;
    contenido: string;
    latitud?: number | null;
    longitud?: number | null;
  },
) {
  if (!Number.isInteger(id)) return;
  await db
    .update(notas)
    .set(datos)
    .where(and(eq(notas.id, id), eq(notas.usuarioId, usuarioId)));
}

export async function borrarNota(id: number, usuarioId: string) {
  if (!Number.isInteger(id)) return;
  await db
    .delete(notas)
    .where(and(eq(notas.id, id), eq(notas.usuarioId, usuarioId)));
}
