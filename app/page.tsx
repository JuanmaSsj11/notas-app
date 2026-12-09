import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-2xl flex-col justify-center p-6 md:p-10">
      <div className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm">
        <span className="bg-accent-soft text-accent inline-block rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider">
          Notas App
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl">
          Organiza tus notas en un solo lugar
        </h1>
        <p className="mt-3 text-base text-zinc-600">
          Crea, edita, busca y guarda tus notas con ubicación desde cualquier
          dispositivo.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/notas"
            className="btn-accent rounded-xl px-5 py-2.5 text-sm font-medium text-white"
          >
            Ir a mis notas
          </Link>
          <Link
            href="/notas/nueva"
            className="rounded-xl border border-zinc-200 bg-white px-5 py-2.5 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
          >
            + Nueva nota
          </Link>
        </div>
      </div>
    </main>
  );
}
