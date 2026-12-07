import { obtenerUsuarioActual } from "@/lib/usuario";
import { cambiarUsuarioAction } from "@/app/notas/actions";

export async function SelectorUsuario() {
  const actual = await obtenerUsuarioActual();

  return (
    <form action={cambiarUsuarioAction} className="ml-auto flex items-center gap-2 text-sm">
      <button
        type="submit"
        name="usuario"
        value="usuario1"
        className={`rounded border px-2 py-1 ${
          actual === "usuario1" ? "bg-blue-600 text-white" : "hover:bg-zinc-100 dark:hover:bg-zinc-800"
        }`}
      >
        Usuario 1
      </button>
      <button
        type="submit"
        name="usuario"
        value="usuario2"
        className={`rounded border px-2 py-1 ${
          actual === "usuario2" ? "bg-blue-600 text-white" : "hover:bg-zinc-100 dark:hover:bg-zinc-800"
        }`}
      >
        Usuario 2
      </button>
    </form>
  );
}
