"use client";

import { useActionState, useState } from "react";
import { loginAction, registrarAction } from "@/app/auth/actions";

export function AuthForm() {
  const [modo, setModo] = useState<"login" | "registro">("login");
  const [estadoLogin, accionLogin, pendienteLogin] = useActionState(loginAction, {
    error: null,
  });
  const [estadoReg, accionReg, pendienteReg] = useActionState(registrarAction, {
    error: null,
  });

  const esLogin = modo === "login";
  const estado = esLogin ? estadoLogin : estadoReg;
  const accion = esLogin ? accionLogin : accionReg;
  const pendiente = esLogin ? pendienteLogin : pendienteReg;

  return (
    <div className="mx-auto mt-8 max-w-md rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
      <div className="mb-6 flex rounded-xl bg-zinc-100 p-1">
        <button
          type="button"
          onClick={() => setModo("login")}
          className={`flex-1 rounded-lg py-2 text-sm font-medium transition ${
            esLogin ? "bg-white text-zinc-900 shadow-sm" : "text-zinc-500"
          }`}
        >
          Iniciar sesión
        </button>
        <button
          type="button"
          onClick={() => setModo("registro")}
          className={`flex-1 rounded-lg py-2 text-sm font-medium transition ${
            !esLogin ? "bg-white text-zinc-900 shadow-sm" : "text-zinc-500"
          }`}
        >
          Registrarse
        </button>
      </div>

      <h2 className="text-xl font-bold text-zinc-900">
        {esLogin ? "Bienvenido de nuevo" : "Crea tu cuenta"}
      </h2>
      <p className="mt-1 text-sm text-zinc-500">
        {esLogin
          ? "Ingresa tus credenciales para ver tus notas."
          : "Tus notas quedarán aisladas en tu propia cuenta."}
      </p>

      <form action={accion} className="mt-5 flex flex-col gap-4">
        {estado.error && (
          <p
            role="alert"
            className="rounded-xl border border-red-300 bg-red-50 p-3 text-sm text-red-600"
          >
            {estado.error}
          </p>
        )}
        <input
          name="nombre"
          required
          minLength={3}
          maxLength={100}
          placeholder="Usuario o correo"
          className="rounded-xl border border-zinc-200 px-3.5 py-2.5 text-sm outline-none focus:border-zinc-400"
        />
        <input
          name="password"
          type="password"
          required
          minLength={6}
          maxLength={100}
          placeholder="Contraseña (mín. 6 caracteres)"
          className="rounded-xl border border-zinc-200 px-3.5 py-2.5 text-sm outline-none focus:border-zinc-400"
        />
        <button
          type="submit"
          disabled={pendiente}
          className="btn-accent rounded-xl px-4 py-2.5 text-sm font-medium text-white disabled:opacity-50"
        >
          {pendiente
            ? "Procesando..."
            : esLogin
              ? "Entrar"
              : "Crear cuenta"}
        </button>
      </form>
    </div>
  );
}
