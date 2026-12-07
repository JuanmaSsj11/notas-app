"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export function BuscadorNotas() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const valorUrl = searchParams.get("q") ?? "";
  const [texto, setTexto] = useState(valorUrl);

  useEffect(() => {
    setTexto(valorUrl);
  }, [valorUrl]);

  useEffect(() => {
    const timer = setTimeout(() => {
      const limpio = texto.trim();
      if (limpio === valorUrl) return;
      if (limpio) {
        router.replace(`/notas?q=${encodeURIComponent(limpio)}`);
      } else {
        router.replace("/notas");
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [texto, valorUrl, router]);

  return (
    <input
      type="search"
      value={texto}
      onChange={(e) => setTexto(e.target.value)}
      placeholder="Buscar notas..."
      aria-label="Buscar notas"
      className="w-full max-w-xs rounded border px-3 py-2"
    />
  );
}
