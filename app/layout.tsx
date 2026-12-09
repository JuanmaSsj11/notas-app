import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import { PanelDerecho } from "@/components/PanelDerecho";
import { RegistrarSW } from "@/components/RegistrarSW";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Notas App",
  description: "App de notas creada con Next.js",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Notas App",
  },
};

export const viewport: Viewport = {
  themeColor: "#2563eb",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-zinc-50 text-zinc-900">
        <div className="flex min-h-screen flex-col lg:flex-row">
          <aside className="flex items-center justify-between bg-[#0b0b0c] px-4 py-3 text-white lg:w-20 lg:flex-col lg:justify-start lg:gap-8 lg:py-6">
            <Link
              href="/"
              aria-label="Notas App"
              className="btn-accent flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold text-white"
            >
              N
            </Link>
            <nav className="flex items-center gap-4 lg:flex-col lg:gap-5">
              <Link
                href="/"
                title="Inicio"
                aria-label="Inicio"
                className="rounded-xl p-2 text-zinc-400 hover:bg-zinc-800 hover:text-white"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l9-9 9 9M4 10v10a1 1 0 001 1h5v-6h4v6h5a1 1 0 001-1V10" />
                </svg>
              </Link>
              <Link
                href="/notas"
                title="Mis notas"
                aria-label="Mis notas"
                className="rounded-xl p-2 text-zinc-400 hover:bg-zinc-800 hover:text-white"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </Link>
              <Link
                href="/notas/nueva"
                title="Nueva nota"
                aria-label="Nueva nota"
                className="rounded-xl p-2 text-zinc-400 hover:bg-zinc-800 hover:text-white"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                </svg>
              </Link>
              <Link
                href="/about"
                title="Acerca de"
                aria-label="Acerca de"
                className="rounded-xl p-2 text-zinc-400 hover:bg-zinc-800 hover:text-white"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M12 2a10 10 0 100 20 10 10 0 000-20z" />
                </svg>
              </Link>
            </nav>
          </aside>

          <div className="min-w-0 flex-1">{children}</div>

          <Suspense fallback={null}>
            <PanelDerecho />
          </Suspense>
        </div>
        <RegistrarSW />
      </body>
    </html>
  );
}
