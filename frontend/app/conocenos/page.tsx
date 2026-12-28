import PublicHeader from "@/app/components/PublicHeader";
import ScrollRevealSection from "@/app/components/ScrollRevealSection";

const videoDeMuestra =
  "https://www.youtube.com/embed/51tBFXFYoXo?autoplay=1&playsinline=1&loop=1&playlist=51tBFXFYoXo";

export default function ConocenosPage() {
  return (
    <div className="flex flex-1 flex-col bg-slate-50 text-slate-900">
      <PublicHeader />

      <main className="flex-1">
        <ScrollRevealSection className="bg-gradient-to-b from-emerald-50 via-white to-slate-50 py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-14">
              <span className="inline-flex rounded-full border border-emerald-200 bg-white px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-emerald-700 shadow-sm">
                Empresa M. López
              </span>
              <h1 className="mt-5 text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
                Conoce nuestra empresa y planta
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                Te invitamos a conocer más sobre nuestro trabajo, nuestras
                instalaciones y el compromiso que ponemos en cada producto.
              </p>
            </div>

            <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
              <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">
                  Nuestra historia
                </span>
                <h2 className="mt-3 text-2xl font-black text-slate-900 sm:text-3xl">
                  Calidad y compromiso en cada etapa
                </h2>
                <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Integer vitae magna sed erat tincidunt varius. Sed
                  condimentum, arcu non faucibus consequat, justo neque
                  pellentesque sapien, a facilisis lectus erat vitae nibh.
                  Praesent at velit sed lorem interdum consequat. Esta
                  descripción es provisional y podrás reemplazarla por la
                  información de la empresa y sus instalaciones.
                </p>
              </div>

              <div>
                <div className="overflow-hidden rounded-3xl border border-emerald-100 bg-slate-950 shadow-xl shadow-emerald-950/10">
                  <iframe
                    src={videoDeMuestra}
                    title="Video de presentación de la empresa y su planta"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                    className="aspect-video w-full"
                  />
                </div>
                <p className="mt-3 text-center text-xs text-slate-500">
                  Video temporal de muestra. Sustitúyelo por el video de la
                  empresa y la planta.
                </p>
              </div>
            </div>
          </div>
        </ScrollRevealSection>
      </main>

    </div>
  );
}