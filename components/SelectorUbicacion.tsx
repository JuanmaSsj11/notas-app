"use client";

import { useState } from "react";

export function SelectorUbicacion({
  latitudInicial = null,
  longitudInicial = null,
}: {
  latitudInicial?: number | null;
  longitudInicial?: number | null;
}) {
  const [latitud, setLatitud] = useState<string>(
    latitudInicial !== null ? String(latitudInicial) : "",
  );
  const [longitud, setLongitud] = useState<string>(
    longitudInicial !== null ? String(longitudInicial) : "",
  );
  const [error, setError] = useState<string | null>(null);
  const [cargando, setCargando] = useState(false);

  function obtenerUbicacion() {
    if (!navigator.geolocation) {
      setError("Tu navegador no soporta geolocalización.");
      return;
    }
    setCargando(true);
    setError(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLatitud(pos.coords.latitude.toFixed(6));
        setLongitud(pos.coords.longitude.toFixed(6));
        setCargando(false);
      },
      (err) => {
        setError(`No se pudo obtener la ubicación: ${err.message}`);
        setCargando(false);
      },
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <input type="hidden" name="latitud" value={latitud} />
      <input type="hidden" name="longitud" value={longitud} />
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={obtenerUbicacion}
          disabled={cargando}
          className="rounded border px-3 py-1.5 text-sm hover:bg-zinc-100 disabled:opacity-50 dark:hover:bg-zinc-800"
        >
          {cargando ? "Obteniendo ubicación..." : "Capturar ubicación"}
        </button>
        {latitud && longitud && (
          <span className="text-sm text-zinc-500">
            Ubicación: {latitud}, {longitud}
          </span>
        )}
      </div>
      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  );
}
