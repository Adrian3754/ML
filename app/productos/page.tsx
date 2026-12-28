import Link from "next/link";
import PublicHeader from "@/app/components/PublicHeader";
import ScrollRevealSection from "@/app/components/ScrollRevealSection";

export default function ProductsPage() {
  return (
    <div className="flex flex-1 flex-col bg-slate-50 text-slate-900">
      <PublicHeader />

      <main className="flex-1">
        <ScrollRevealSection className="bg-gradient-to-b from-emerald-50/60 via-slate-50 to-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-emerald-700">
                Presentaciones disponibles
              </span>
              <h1 className="mt-5 text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
                Nuestros productos
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Descubre nuestras dos presentaciones de yaca deshidratada, cada una con su propio sabor.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
              <Link href="/productos/yaca-natural" aria-label="Ver detalles de la yaca deshidratada natural" className="block rounded-[2rem] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700">
              <article className="group overflow-hidden rounded-[2rem] border border-orange-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <div className="relative flex aspect-[4/3] min-h-72 flex-col justify-between overflow-hidden bg-[#f45b32] p-6 text-white sm:p-8">
                  <div aria-hidden="true" className="absolute -right-10 -top-14 h-56 w-56 rounded-full border-[18px] border-white/10" />
                  <div aria-hidden="true" className="absolute -bottom-16 -left-10 h-48 w-48 rounded-full bg-[#70a94b]" />
                  <div aria-hidden="true" className="absolute bottom-10 right-10 h-20 w-20 rotate-45 rounded-[60%_0_60%_0] bg-[#70a94b] shadow-lg" />
                  <div className="relative z-10 flex items-start justify-between gap-4">
                    <span className="rounded-full bg-white/15 px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em]">Tender Land</span>
                    <span className="rounded-sm border border-white/70 px-2 py-1 text-[9px] font-black uppercase leading-tight tracking-wide">Sabor<br />natural</span>
                  </div>
                  <div className="relative z-10 py-5">
                    <p className="text-[clamp(3.5rem,10vw,6.5rem)] font-black uppercase leading-[0.78] tracking-[-0.08em] drop-shadow-sm">Yaca</p>
                    <p className="mt-3 text-2xl font-black uppercase leading-none tracking-[-0.04em] text-orange-100 sm:text-3xl">Deshidratada</p>
                    <p className="mt-4 inline-block rounded-md bg-[#f7c83d] px-3 py-1 text-xs font-black uppercase tracking-wide text-orange-950">El sabor de lo natural</p>
                  </div>
                  <div className="relative z-10 flex items-end justify-between">
                    <span className="text-xs font-extrabold uppercase tracking-widest text-white/90">Botana de fruta</span>
                    <span className="text-lg font-black">125 g</span>
                  </div>
                </div>
                <div className="p-6 sm:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-orange-600">Presentación natural</p>
                      <h2 className="mt-2 text-2xl font-black text-slate-900">Yaca deshidratada</h2>
                    </div>
                    <span className="shrink-0 rounded-full bg-amber-100 px-3 py-1.5 text-sm font-black text-amber-900">125 g</span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-600">
                    Botana deshidratada de yaca con un sabor natural, práctica y lista para compartir.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2 text-xs font-bold">
                    <span className="rounded-full border border-orange-200 bg-orange-50 px-3 py-1.5 text-orange-800">Sabor natural</span>
                    <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-slate-700">Presentación de 125 g</span>
                  </div>
                </div>
              </article>
              </Link>

              <Link href="/productos/yaca-con-chile" aria-label="Ver detalles de la yaca deshidratada con chile" className="block rounded-[2rem] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700">
              <article className="group overflow-hidden rounded-[2rem] border border-red-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <div className="relative flex aspect-[4/3] min-h-72 flex-col justify-between overflow-hidden bg-[#c92724] p-6 text-white sm:p-8">
                  <div aria-hidden="true" className="absolute -right-12 -top-16 h-64 w-64 rounded-full border-[22px] border-[#f15a35]/50" />
                  <div aria-hidden="true" className="absolute -bottom-20 -left-8 h-48 w-48 rounded-full bg-[#f15a35]" />
                  <div aria-hidden="true" className="absolute bottom-6 right-14 h-28 w-9 rotate-[32deg] rounded-full bg-[#e63222] shadow-lg" />
                  <div className="relative z-10 flex items-start justify-between gap-4">
                    <span className="rounded-full bg-white/15 px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em]">Tender Land</span>
                    <span className="rounded-md border-2 border-white/80 px-2 py-1 text-[9px] font-black uppercase leading-tight tracking-wide">Con<br />chile</span>
                  </div>
                  <div className="relative z-10 py-5">
                    <p className="text-[clamp(3.5rem,10vw,6.5rem)] font-black uppercase leading-[0.78] tracking-[-0.08em] drop-shadow-sm">Yaca</p>
                    <p className="mt-3 text-2xl font-black uppercase leading-none tracking-[-0.04em] text-red-100 sm:text-3xl">Deshidratada</p>
                    <p className="mt-4 inline-block -rotate-2 rounded-md bg-[#f7c83d] px-3 py-1 text-base font-black uppercase tracking-wide text-red-950 sm:text-lg">Con chile</p>
                  </div>
                  <div className="relative z-10 flex items-end justify-between">
                    <span className="text-xs font-extrabold uppercase tracking-widest text-white/90">Enchilada y picante</span>
                    <span className="text-lg font-black">125 g</span>
                  </div>
                </div>
                <div className="p-6 sm:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-red-600">Presentación enchilada</p>
                      <h2 className="mt-2 text-2xl font-black text-slate-900">Yaca con chile</h2>
                    </div>
                    <span className="shrink-0 rounded-full bg-red-100 px-3 py-1.5 text-sm font-black text-red-800">125 g</span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-600">
                    Botana enchilada y picante con yaca deshidratada, vegana y sin gluten.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2 text-xs font-bold">
                    <span className="rounded-full border border-red-200 bg-red-50 px-3 py-1.5 text-red-800">Enchilada y picante</span>
                    <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-emerald-800">Vegana</span>
                    <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-slate-700">Sin gluten</span>
                  </div>
                </div>
              </article>
              </Link>
            </div>
          </div>
        </ScrollRevealSection>
      </main>

    </div>
  );
}
