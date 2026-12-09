import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { usuarios } from "@/db/schema";

export const TEMAS_VALIDOS = ["rojo", "verde", "azul", "rosa", "morado"] as const;
export type TemaColor = (typeof TEMAS_VALIDOS)[number];

export type SesionUsuario = {
  id: number;
  nombre: string;
  temaColor: TemaColor;
};

const COOKIE_NAME = "notas_session";

function obtenerSecret(): string {
  return process.env.AUTH_SECRET || "dev-secret-notas-app-cambiar-en-prod";
}

export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [salt, hashHex] = stored.split(":");
  if (!salt || !hashHex) return false;
  const hashBuffer = Buffer.from(hashHex, "hex");
  const derived = scryptSync(password, salt, 64);
  if (hashBuffer.length !== derived.length) return false;
  return timingSafeEqual(hashBuffer, derived);
}

function firmarToken(userId: number): string {
  const payload = String(userId);
  const sig = createHmac("sha256", obtenerSecret())
    .update(payload)
    .digest("hex");
  return `${payload}.${sig}`;
}

function verificarToken(token: string): number | null {
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;
  const expected = createHmac("sha256", obtenerSecret())
    .update(payload)
    .digest("hex");
  const sigBuf = Buffer.from(sig, "hex");
  const expBuf = Buffer.from(expected, "hex");
  if (sigBuf.length !== expBuf.length) return null;
  if (!timingSafeEqual(sigBuf, expBuf)) return null;
  const id = Number(payload);
  return Number.isInteger(id) && id > 0 ? id : null;
}

export async function crearCookieSesion(userId: number) {
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, firmarToken(userId), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 30,
  });
}

export async function eliminarCookieSesion() {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}

export async function obtenerSesion(): Promise<SesionUsuario | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;
  const userId = verificarToken(token);
  if (!userId) return null;

  const [usuario] = await db
    .select({
      id: usuarios.id,
      nombre: usuarios.nombre,
      temaColor: usuarios.temaColor,
    })
    .from(usuarios)
    .where(eq(usuarios.id, userId));

  if (!usuario) return null;
  const tema = TEMAS_VALIDOS.includes(usuario.temaColor as TemaColor)
    ? (usuario.temaColor as TemaColor)
    : "azul";

  return {
    id: usuario.id,
    nombre: usuario.nombre,
    temaColor: tema,
  };
}
