"use client";

import { useEffect, useState } from "react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export function RegistrarSW() {
  const [eventoInstalacion, setEventoInstalacion] =
    useState<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }

    const manejarPrompt = (e: Event) => {
      e.preventDefault();
      setEventoInstalacion(e as BeforeInstallPromptEvent);
    };

    window.addEventListener("beforeinstallprompt", manejarPrompt);
    return () => window.removeEventListener("beforeinstallprompt", manejarPrompt);
  }, []);

  if (!eventoInstalacion) return null;

  async function instalar() {
    if (!eventoInstalacion) return;
    await eventoInstalacion.prompt();
    await eventoInstalacion.userChoice;
    setEventoInstalacion(null);
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <button
        type="button"
        onClick={instalar}
        className="btn-accent rounded-full px-4 py-2 text-xs font-semibold text-white shadow-lg"
      >
        Instalar app
      </button>
    </div>
  );
}
