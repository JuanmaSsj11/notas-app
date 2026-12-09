"use client";

import { useEffect, useState, useTransition } from "react";
import { cambiarTemaAction } from "@/app/auth/actions";
import type { TemaColor } from "@/lib/auth";

const OPCIONES: { id: TemaColor; label: string; hex: string }[] = [
  { id: "rojo", label: "Rojo", hex: "#dc2626" },
  { id: "verde", label: "Verde", hex: "#16a34a" },
  { id: "azul", label: "Azul", hex: "#2563eb" },
  { id: "rosa", label: "Rosa", hex: "#db2777" },
  { id: "morado", label: "Morado", hex: "#7c3aed" },
];

export function SelectorTema({ temaInicial }: { temaInicial: TemaColor }) {
  const [tema, setTema] = useState<TemaColor>(temaInicial);
  const [, startTransition] = useTransition();

  useEffect(() => {
    const guardado = localStorage.getItem("tema_color") as TemaColor | null;
    const activo =
      guardado && OPCIONES.some((o) => o.id === guardado)
        ? guardado
        : temaInicial;
    setTema(activo);
    document.documentElement.dataset.tema = activo;
  }, [temaInicial]);

  function seleccionar(nuevo: TemaColor) {
    setTema(nuevo);
    document.documentElement.dataset.tema = nuevo;
    localStorage.setItem("tema_color", nuevo);
    startTransition(() => {
      cambiarTemaAction(nuevo);
    });
  }

  return (
    <div className="rounded-2xl border border-[#eedcd8] bg-white/80 p-4">
      <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
        Color de tema
      </p>
      <div className="mt-3 flex flex-wrap gap-2.5">
        {OPCIONES.map((op) => {
          const activo = tema === op.id;
          return (
            <button
              key={op.id}
              type="button"
              onClick={() => seleccionar(op.id)}
              title={op.label}
              aria-label={`Tema ${op.label}`}
              className={`h-7 w-7 rounded-full border-2 transition-transform ${
                activo
                  ? "scale-110 border-zinc-900 ring-2 ring-zinc-300"
                  : "border-white hover:scale-105"
              }`}
              style={{ backgroundColor: op.hex }}
            />
          );
        })}
      </div>
    </div>
  );
}
