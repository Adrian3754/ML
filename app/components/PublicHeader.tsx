  "use client";

  import Image from "next/image";
  import Link from "next/link";
  import { usePathname } from "next/navigation";
  import { useState } from "react";

  export default function PublicHeader() {
    const pathname = usePathname();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const missionHref = pathname === "/" ? "#mision" : "/#mision";
    const valuesHref = pathname === "/" ? "#valores" : "/#valores";
    const companyHref = pathname === "/" ? "#empresa" : "/#empresa";
    const isProductsPage = pathname.startsWith("/productos");
    const isConocenosPage = pathname === "/conocenos";
    const isLocationPage = pathname === "/ubicacion";

    return (
      <header className="sticky top-0 z-40 border-b border-emerald-100/80 bg-white/95 shadow-[0_8px_30px_-18px_rgba(6,78,59,0.35)] backdrop-blur-xl">
        <div className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-500/70 to-transparent" />
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:h-24 sm:px-6">
          <Link href="/" className="group flex min-w-0 items-center gap-3 rounded-2xl" aria-label="Ir al inicio">
            <Image
              src="/logo-mlopez.png"
              alt="Logotipo de M. López"
              width={48}
              height={48}
              priority
              className="h-12 w-12 flex-none rounded-2xl border border-emerald-100 bg-emerald-50 object-contain p-1 shadow-sm transition-transform duration-300 group-hover:-translate-y-0.5 sm:h-14 sm:w-14"
            />
            <span className="min-w-0">
              <span className="block text-lg font-black leading-none tracking-[0.08em] text-slate-900 sm:text-xl">
                M. LÓPEZ
              </span>
              <span className="mt-1.5 block text-[8px] font-bold uppercase leading-tight tracking-[0.16em] text-emerald-700 sm:text-[10px]">
                Empresa Exportadora de Yaca
              </span>
            </span>
          </Link>

          <nav aria-label="Navegación principal" className="hidden items-center gap-1 rounded-full border border-slate-200/80 bg-slate-50/80 p-1.5 text-sm font-semibold text-slate-600 shadow-sm lg:flex">
            <Link
              href="/productos"
              className={`rounded-full px-4 py-2.5 transition-all ${
                isProductsPage
                  ? "bg-emerald-700 text-white shadow-md shadow-emerald-700/20"
                  : "hover:bg-white hover:text-emerald-700"
              }`}
            >
              Productos
            </Link>
            <Link href={missionHref} className="rounded-full px-4 py-2.5 transition-all hover:bg-white hover:text-emerald-700">Misión y Visión</Link>
            <Link href={valuesHref} className="rounded-full px-4 py-2.5 transition-all hover:bg-white hover:text-emerald-700">Nuestros Valores</Link>
            <Link href={companyHref} className="rounded-full px-4 py-2.5 transition-all hover:bg-white hover:text-emerald-700">Sobre Nosotros</Link>
            <Link
              href="/conocenos"
              className={`rounded-full px-4 py-2.5 transition-all ${
                isConocenosPage
                  ? "bg-emerald-700 text-white shadow-md shadow-emerald-700/20"
                  : "hover:bg-white hover:text-emerald-700"
              }`}
            >
              Conócenos
            </Link>
            <Link
              href="/ubicacion"
              className={`rounded-full px-4 py-2.5 transition-all ${
                isLocationPage
                  ? "bg-emerald-700 text-white shadow-md shadow-emerald-700/20"
                  : "hover:bg-white hover:text-emerald-700"
              }`}
            >
              Ubicación
            </Link>
          </nav>

          <button
            type="button"
            aria-controls="public-mobile-navigation"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="ml-3 flex h-11 w-11 flex-none items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 text-xl leading-none text-emerald-800 shadow-sm transition-colors hover:bg-emerald-100 lg:hidden"
          >
            {mobileMenuOpen ? "✕" : "☰"}
          </button>
        </div>

        {mobileMenuOpen && (
          <nav
            id="public-mobile-navigation"
            aria-label="Navegación principal"
            className="border-b border-emerald-100 bg-white px-4 py-4 shadow-[0_18px_30px_-20px_rgba(6,78,59,0.45)] lg:hidden"
          >
            <div className="mx-auto max-w-7xl space-y-1">
              <Link
                href="/productos"
                onClick={() => setMobileMenuOpen(false)}
                className={`block rounded-xl px-4 py-3 text-sm font-bold ${
                  isProductsPage ? "bg-emerald-700 text-white" : "text-slate-700 hover:bg-emerald-50 hover:text-emerald-700"
                }`}
              >
                Productos
              </Link>
              <Link href={missionHref} onClick={() => setMobileMenuOpen(false)} className="block rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-700">Misión y Visión</Link>
              <Link href={valuesHref} onClick={() => setMobileMenuOpen(false)} className="block rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-700">Nuestros Valores</Link>
              <Link href={companyHref} onClick={() => setMobileMenuOpen(false)} className="block rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-700">Sobre Nosotros</Link>
              <Link
                href="/conocenos"
                onClick={() => setMobileMenuOpen(false)}
                className={`block rounded-xl px-4 py-3 text-sm font-semibold ${
                  isConocenosPage
                    ? "bg-emerald-700 text-white"
                    : "text-slate-700 hover:bg-emerald-50 hover:text-emerald-700"
                }`}
              >
                Conócenos
              </Link>
              <Link
                href="/ubicacion"
                onClick={() => setMobileMenuOpen(false)}
                className={`block rounded-xl px-4 py-3 text-sm font-semibold ${
                  isLocationPage
                    ? "bg-emerald-700 text-white"
                    : "text-slate-700 hover:bg-emerald-50 hover:text-emerald-700"
                }`}
              >
                Ubicación
              </Link>
            </div>
          </nav>
        )}
      </header>
    );
  }
