import Link from "next/link";
import { obtenerSesion } from "@/lib/auth";
import { obtenerNotas } from "@/lib/notas";
import { logoutAction } from "@/app/auth/actions";
import { SelectorTema } from "@/components/SelectorTema";

export async function PanelDerecho() {
  const sesion = await obtenerSesion();
  const notas = sesion ? await obtenerNotas(sesion.id) : [];

  return (
    <aside className="w-full shrink-0 border-t border-[#eedcd8] bg-[#fbf2f0] p-5 lg:w-72 lg:border-l lg:border-t-0">
      <div className="flex flex-col gap-4">
        <div className="rounded-2xl border border-[#eedcd8] bg-white/80 p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
            Sesión
          </p>
          {sesion ? (
            <>
              <p className="mt-1 text-base font-bold text-zinc-900">
                {sesion.nombre}
              </p>
              <p className="mt-1 text-sm text-zinc-600">
                {notas.length} {notas.length === 1 ? "nota activa" : "notas activas"}
              </p>
              <form action={logoutAction} className="mt-3">
                <button
                  type="submit"
                  className="w-full rounded-xl border border-zinc-200 bg-white px-3 py-1.5 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
                >
                  Cerrar sesión
                </button>
              </form>
            </>
          ) : (
            <p className="mt-1 text-sm text-zinc-600">
              Inicia sesión o regístrate en{" "}
              <Link href="/notas" className="text-accent font-medium underline">
                Mis notas
              </Link>
              .
            </p>
          )}
        </div>

        {sesion && (
          <div className="rounded-2xl border border-[#eedcd8] bg-white/80 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Acciones rápidas
            </p>
            <div className="mt-3 flex flex-col gap-2">
              <Link
                href="/notas/nueva"
                className="btn-accent rounded-xl px-3 py-2 text-center text-sm font-medium text-white"
              >
                + Nueva nota
              </Link>
              <Link
                href="/notas"
                className="rounded-xl border border-zinc-200 bg-white px-3 py-2 text-center text-sm font-medium text-zinc-700 hover:bg-zinc-50"
              >
                Ver todas
              </Link>
            </div>
          </div>
        )}

        <SelectorTema temaInicial={sesion?.temaColor ?? "azul"} />
      </div>
    </aside>
  );
}
