
import PublicHeader from "@/app/components/PublicHeader";
import ScrollRevealSection from "@/app/components/ScrollRevealSection";

const PLANT_ADDRESS = "Carr. a Reforma Agraria, 63760 Nay.";
const PLANT_COORDINATES = `21°39'47.2"N 105°11'29.4"W`;


const plantMap = `https://www.google.com/maps?q=${encodeURIComponent(
  PLANT_COORDINATES
)}&output=embed`;

const DESTINATION_ADDRESS = "San Diego, California, Estados Unidos";

const routeMap = `https://www.google.com/maps?saddr=${encodeURIComponent(
  PLANT_COORDINATES
)}&daddr=${encodeURIComponent(
  DESTINATION_ADDRESS
)}&output=embed`;

export default function UbicacionPage() {
  return (
    <>
      <PublicHeader />

      <main className="flex-1 bg-slate-50 text-slate-800">
      {/* ENCABEZADO */}
      <ScrollRevealSection className="bg-emerald-950 px-6 py-16 text-center text-white">
        <span className="text-sm font-bold uppercase tracking-[0.25em] text-amber-400">
          M. López Fresh and Dried
        </span>

        <h1 className="mt-4 text-4xl font-black sm:text-5xl">
          Nuestra ubicación
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-emerald-100">
          Conoce dónde se encuentra nuestra planta y cómo nuestros
          productos llegan a nuevos destinos.
        </p>
      </ScrollRevealSection>

      {/* UBICACIÓN DE LA PLANTA */}
      <ScrollRevealSection className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-8">
          <span className="text-sm font-bold uppercase tracking-widest text-emerald-700">
            Nuestras instalaciones
          </span>

          <h2 className="mt-2 text-3xl font-black text-slate-900">
            ¿Dónde nos encontramos?
          </h2>

          <p className="mt-3 max-w-2xl text-slate-600">
            Nuestra planta es el punto de origen de nuestros procesos
            de selección, preparación y distribución de productos.
          </p>
        </div>

        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
          <iframe
            src={plantMap}
            width="100%"
            height="450"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            title="Ubicación de la planta M. López Fresh and Dried"
          />

          <div className="p-6">
            <h3 className="text-lg font-bold text-slate-900">
              Dirección de nuestra planta
            </h3>

            <p className="mt-2 text-slate-600">
              {PLANT_ADDRESS}
            </p>

            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                PLANT_COORDINATES
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex rounded-full bg-emerald-800 px-6 py-3 text-sm font-bold text-white transition hover:bg-emerald-700"
            >
              Ver ubicación en Google Maps →
            </a>
          </div>
        </div>
      </ScrollRevealSection>

      {/* RUTA DE DISTRIBUCIÓN */}
      <ScrollRevealSection className="bg-white px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-amber-600">
              Distribución y exportación
            </span>

            <h2 className="mt-2 text-3xl font-black text-slate-900">
              De nuestra planta a su destino
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-slate-600">
              Mostramos un ejemplo del recorrido que realizan
              nuestros productos desde nuestras instalaciones
              hasta su destino.
            </p>
          </div>

          <div className="grid items-center gap-8 lg:grid-cols-5">
            {/* INFORMACIÓN DE LA RUTA */}
            <div className="lg:col-span-2">
              <div className="rounded-3xl bg-emerald-950 p-8 text-white">
                <div className="mb-7">
                  <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                    Punto de origen
                  </span>

                  <h3 className="mt-2 text-xl font-bold">
                    Nuestra planta
                  </h3>

                  <p className="mt-2 text-sm text-emerald-100">
                    {PLANT_ADDRESS}
                  </p>
                </div>

                <div className="mb-7 h-px bg-emerald-800" />

                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                    Destino de ejemplo
                  </span>

                  <h3 className="mt-2 text-xl font-bold">
                    Destino de exportación
                  </h3>

                  <p className="mt-2 text-sm text-emerald-100">
                    {DESTINATION_ADDRESS}
                  </p>
                </div>

                <a
                  href={`https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(
                    PLANT_COORDINATES
                  )}&destination=${encodeURIComponent(
                    DESTINATION_ADDRESS
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 block rounded-full bg-amber-400 px-6 py-3 text-center text-sm font-bold text-emerald-950 transition hover:bg-amber-300"
                >
                  Consultar recorrido →
                </a>
              </div>
            </div>

            {/* MAPA DE LA RUTA */}
            <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-lg lg:col-span-3">
              <iframe
                src={routeMap}
                width="100%"
                height="350"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                title="Ruta de distribución del producto"
              />
            </div>
          </div>
        </div>
      </ScrollRevealSection>

      </main>
    </>
  );
}
