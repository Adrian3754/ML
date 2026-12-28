"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState, type TouchEvent } from "react";
import PublicHeader from "@/app/components/PublicHeader";
import FloatingContactButtons from "@/app/components/FloatingContactButtons";
import ScrollRevealSection from "@/app/components/ScrollRevealSection";

const imagenesCarrusel = [
  { src: "/yaca1.png", alt: "Yaca fresca de alta calidad" },
  { src: "/yaca2.png", alt: "Cosecha de yaca" },
  { src: "/yaca3.png", alt: "Procesamiento de yaca" },
];

export default function Home() {
  const [slideActual, setSlideActual] = useState(0);
  const inicioDeslizamiento = useRef<number | null>(null);

  useEffect(() => {
    const intervalo = window.setInterval(() => {
      setSlideActual((actual) => (actual + 1) % imagenesCarrusel.length);
    }, 5000);

    return () => window.clearInterval(intervalo);
  }, []);

  const handleTouchStart = (event: TouchEvent<HTMLElement>) => {
    inicioDeslizamiento.current = event.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLElement>) => {
    const inicio = inicioDeslizamiento.current;
    const fin = event.changedTouches[0]?.clientX;
    inicioDeslizamiento.current = null;

    if (inicio === null || fin === undefined || Math.abs(inicio - fin) < 40) {
      return;
    }

    const direccion = inicio > fin ? 1 : -1;
    setSlideActual(
      (actual) =>
        (actual + direccion + imagenesCarrusel.length) %
        imagenesCarrusel.length,
    );
  };

  return (
    <div className="flex flex-1 flex-col justify-between bg-slate-50 font-sans text-slate-900 selection:bg-amber-200 selection:text-amber-900">
      <PublicHeader />
      <main className="flex-1">
        {/* CARRUSEL PRINCIPAL */}
        <ScrollRevealSection
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={() => {
            inicioDeslizamiento.current = null;
          }}
          className="relative h-[300px] touch-pan-y overflow-hidden bg-slate-900 sm:h-[400px] lg:h-[500px]"
        >
          {imagenesCarrusel.map((imagen, index) => (
            <div
              key={imagen.src}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                slideActual === index ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={imagen.src}
                alt={imagen.alt}
                fill
                priority={index === 0}
                sizes="100vw"
               className="object-cover" 
              />
            </div>
          ))}

          <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/10 to-black/75" />
          <div className="absolute inset-x-0 bottom-12 z-10 mx-auto max-w-5xl px-6 text-center sm:bottom-14">
          
          </div>

          <div className="absolute bottom-4 left-0 right-0 z-20 flex justify-center gap-2">
            {imagenesCarrusel.map((imagen, index) => (
              <button
                key={imagen.src}
                type="button"
                onClick={() => setSlideActual(index)}
                aria-label={`Mostrar imagen ${index + 1}`}
                aria-current={slideActual === index ? "true" : undefined}
                className={`h-2.5 rounded-full transition-all ${
                  slideActual === index
                    ? "w-8 bg-amber-400"
                    : "w-2.5 bg-white/70 hover:bg-white"
                }`}
              />
            ))}
          </div>
        </ScrollRevealSection>
        {/* HERO SECTION */}
        <ScrollRevealSection className="scroll-mt-28 relative overflow-hidden bg-gradient-to-b from-emerald-50/60 via-slate-50 to-white py-20 md:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center relative z-10">
            <span className="inline-flex items-center gap-2 bg-amber-100/80 text-amber-900 border border-amber-300 px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider mb-6 shadow-xs">
              <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse"></span>
              Exportación de Yaca de Alta Calidad a EE. UU. 🇺🇸🇲🇽
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-900 tracking-tight max-w-4xl mx-auto leading-tight">
              Calidad internacional y excelencia en la agroexportación de Yaca
            </h1>
            <p className="mt-6 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
              En <strong className="text-slate-900">M. López</strong> estamos comprometidos con llevar la mejor fruta de México al mercado internacional, garantizando los más altos estándares de calidad, frescura e inocuidad en cada envío.
            </p>
            <div className="mt-9 flex flex-col sm:flex-row justify-center items-center gap-4">
              <Link 
                href="/productos" 
                className="w-full sm:w-auto rounded-full bg-emerald-600 px-8 py-4 text-base font-bold text-white shadow-lg shadow-emerald-600/25 transition hover:bg-emerald-700 active:scale-95"
              >
                Nuestros productos
              </Link>

            </div>

          </div>
        </ScrollRevealSection>

        {/* MISIÓN Y VISIÓN */}
        <ScrollRevealSection id="mision" className="scroll-mt-28 bg-white border-y border-slate-200/80 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            <div className="rounded-3xl border border-emerald-100 bg-gradient-to-br from-emerald-50/40 to-white p-8 sm:p-10 shadow-sm relative">
              <span className="text-4xl mb-4 block">🎯</span>
              <h2 className="text-2xl font-black text-slate-900 mb-3">Nuestra Misión</h2>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                Ofrecer una alternativa saludable y sostenible a las botanas tradicionales, aprovechando los recursos naturales locales para crear una experiencia única de sabor, al tiempo que contribuimos al desarrollo económico de las comunidades de Nayarit.
              </p>
            </div>
            <div className="rounded-3xl border border-amber-100 bg-gradient-to-br from-amber-50/40 to-white p-8 sm:p-10 shadow-sm relative">
              <span className="text-4xl mb-4 block">🌍</span>
              <h2 className="text-2xl font-black text-slate-900 mb-3">Nuestra Visión</h2>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                Ser líderes en el mercado de botanas y agroexportadores a nivel estatal, reconocidos por nuestro compromiso con la sostenibilidad, la innovación y el bienestar de nuestros consumidores, impulsando el crecimiento económico local y el respeto por la tradición.
              </p>
            </div>
          </div>
        </ScrollRevealSection>

        {/* VALORES */}
        <ScrollRevealSection id="valores" className="scroll-mt-28 bg-slate-100/80 border-b border-slate-200 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-xl mx-auto mb-12">
              <h2 className="text-3xl font-black text-slate-900">Nuestros Valores</h2>
              <p className="text-slate-600 mt-2 text-sm">Los principios éticos y profesionales que guían a la gran familia M. López.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="rounded-3xl bg-white border border-slate-200/80 p-6 shadow-xs">
                <span className="text-3xl block mb-3">🏅</span>
                <h3 className="text-lg font-bold text-slate-900 mb-1">Calidad </h3>
                <p className="text-xs text-slate-600 leading-relaxed">Buscamos superar siempre los requerimientos internacionales en cada producto que entregamos.</p>
              </div>
              <div className="rounded-3xl bg-white border border-slate-200/80 p-6 shadow-xs">
                <span className="text-3xl block mb-3">🤝</span>
                <h3 className="text-lg font-bold text-slate-900 mb-1">Sostenibilidad</h3>
                <p className="text-xs text-slate-600 leading-relaxed">Actuamos con seriedad, transparencia y dedición constante con nuestros clientes y equipo.</p>
              </div>
              <div className="rounded-3xl bg-white border border-slate-200/80 p-6 shadow-xs">
                <span className="text-3xl block mb-3">🌿</span>
                <h3 className="text-lg font-bold text-slate-900 mb-1">Inocuidad </h3>
                <p className="text-xs text-slate-600 leading-relaxed">Cuidamos la salud de los consumidores finales asegurando estándares sanitarios estrictos.</p>
              </div>
              <div className="rounded-3xl bg-white border border-slate-200/80 p-6 shadow-xs">
                <span className="text-3xl block mb-3">👥</span>
                <h3 className="text-lg font-bold text-slate-900 mb-1">Trabajo en Equipo</h3>
                <p className="text-xs text-slate-600 leading-relaxed">Fomentamos un ambiente colaborador donde el talento humano es nuestro activo más valioso.</p>
              </div>
            </div>
          </div>
        </ScrollRevealSection>

        {/* SOBRE LA EMPRESA */}
        <ScrollRevealSection id="empresa" className="scroll-mt-28 py-20 max-w-7xl mx-auto px-4 sm:px-6">
          <div className="bg-gradient-to-br from-emerald-900 to-green-950 text-white rounded-3xl p-8 sm:p-12 shadow-xl relative overflow-hidden">
            <div className="relative z-10 grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]">
              <div className="mx-auto flex h-48 w-48 items-center justify-center rounded-3xl bg-white p-3 shadow-xl md:h-56 md:w-56">
                <Image
                  src="/logo-mlopez.png"
                  alt="Logotipo de M. López"
                  width={512}
                  height={512}
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="max-w-3xl">
              <span className="text-amber-400 text-xs font-bold uppercase tracking-wider bg-amber-400/10 px-3 py-1 rounded-md border border-amber-400/20">
                Empresa Agroexportadora
              </span>
              <h2 className="text-3xl sm:text-4xl font-black mt-4 mb-4">En M LÓPEZ FRESH AND DRIED </h2>
              <p className="text-emerald-100 text-sm sm:text-base leading-relaxed mb-6">
               Estamos comprometidos con la calidad, el crecimiento y la mejora continua. Nuestro trabajo se distingue por la dedicación, responsabilidad y colaboración de un equipo que busca ofrecer productos de calidad y satisfacer las expectativas de nuestros clientes.

                Creemos que el compromiso, el trabajo en equipo y la confianza son la base para fortalecer nuestros procesos y construir un crecimiento sólido y constante.
              </p>
              <div className="flex flex-wrap gap-4 text-xs font-semibold text-emerald-200">
                <span className="bg-white/10 px-3 py-1.5 rounded-full">✓ Exportación a EE. UU.</span>
                <span className="bg-white/10 px-3 py-1.5 rounded-full">✓ Calidad Internacional</span>
                <span className="bg-white/10 px-3 py-1.5 rounded-full">✓ Desarrollo Sostenible</span>
              </div>
              </div>
            </div>
          </div>
        </ScrollRevealSection>

      </main>

      <FloatingContactButtons />
    </div>
  );
}
