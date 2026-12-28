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

  return (
    <header className="sticky top-0 z-40 border-b border-emerald-100 bg-white/90 shadow-xs backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logo-mlopez.png"
            alt="Logotipo de M. López"
            width={48}
            height={48}
            priority
            className="h-12 w-12 rounded-2xl object-contain shadow-sm"
          />
          <span>
            <span className="block text-xl font-bold leading-none tracking-tight text-slate-900">M. LÓPEZ</span>
            <span className="mt-1 block text-[10px] font-semibold uppercase tracking-wider text-emerald-600">
              Empresa Exportadora de Yaca
            </span>
          </span>
        </Link>

        <nav aria-label="Navegación principal" className="hidden items-center gap-6 text-sm font-semibold text-slate-600 lg:flex">
          <Link href="/productos" className="transition hover:text-emerald-600">Productos</Link>
          <Link href={missionHref} className="transition hover:text-emerald-600">Misión y Visión</Link>
          <Link href={valuesHref} className="transition hover:text-emerald-600">Nuestros Valores</Link>
          <Link href={companyHref} className="transition hover:text-emerald-600">Sobre Nosotros</Link>
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <Link
            href="/login"
            className="flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-2.5 text-sm font-bold text-white shadow-md shadow-emerald-600/20 transition hover:bg-emerald-700 active:scale-95"
          >
            <span>Acceso Personal</span>
            <span className="text-amber-300">→</span>
          </Link>
        </div>

        <button
          type="button"
          aria-controls="public-mobile-navigation"
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setMobileMenuOpen((open) => !open)}
          className="rounded-2xl border border-emerald-200 bg-emerald-50 p-2.5 text-sm font-bold text-emerald-800 lg:hidden"
        >
          {mobileMenuOpen ? "✕" : "☰"}
        </button>
      </div>

      {mobileMenuOpen && (
        <nav
          id="public-mobile-navigation"
          aria-label="Navegación principal"
          className="space-y-4 border-b border-emerald-100 bg-white px-6 py-5 shadow-xl lg:hidden"
        >
          <Link href="/productos" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-semibold text-slate-700 hover:text-emerald-600">Productos</Link>
          <Link href={missionHref} onClick={() => setMobileMenuOpen(false)} className="block text-sm font-semibold text-slate-700 hover:text-emerald-600">Misión y Visión</Link>
          <Link href={valuesHref} onClick={() => setMobileMenuOpen(false)} className="block text-sm font-semibold text-slate-700 hover:text-emerald-600">Nuestros Valores</Link>
          <Link href={companyHref} onClick={() => setMobileMenuOpen(false)} className="block text-sm font-semibold text-slate-700 hover:text-emerald-600">Sobre Nosotros</Link>
          <div className="border-t border-slate-100 pt-3">
            <Link
              href="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-full bg-emerald-600 py-3 text-center text-sm font-bold text-white shadow-md shadow-emerald-600/20"
            >
              Acceso Personal M. López
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
