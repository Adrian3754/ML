
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PublicHeader from "@/app/components/PublicHeader";
import ScrollRevealSection from "@/app/components/ScrollRevealSection";

const products = {
  "yaca-natural": {
    name: "Yaca deshidratada natural",
    category: "Línea natural",
    description:
      "Una botana de yaca deshidratada con sabor natural, ideal para disfrutar en cualquier momento. Una alternativa práctica para quienes buscan nuevos sabores.",
    flavor: "Natural",
    presentation: "Bolsa de 125 g",
    images: [
      {
        src: "/yaca4.jpg",
        alt: "Presentación de yaca deshidratada natural Tender Land",
      },
    ],
    claims: ["Vegana", "Sin OGM", "Sin gluten"],
    warnings: ["Exceso calorías"],
    accent: "text-orange-700",
    badge: "bg-orange-50 text-orange-800",
    warningStyle: "border-amber-300 bg-amber-50 text-amber-950",
  },
  "yaca-con-chile": {
    name: "Yaca con chile",
    category: "Línea enchilada",
    description:
      "Una botana de yaca deshidratada con un toque de chile y un sabor picante. Una presentación pensada para quienes disfrutan los sabores intensos.",
    flavor: "Enchilada y picante",
    presentation: "Bolsa de 125 g",
    images: [
      {
        src: "/yaca5.jpg",
        alt: "Presentación de yaca deshidratada con chile Tender Land",
      },
    ],
    claims: ["Vegana", "Sin OGM", "Sin azúcar añadida", "Sin gluten"],
    warnings: ["Exceso calorías", "Exceso sodio"],
    accent: "text-red-700",
    badge: "bg-red-50 text-red-800",
    warningStyle: "border-red-300 bg-red-50 text-red-950",
  },
} as const;

type ProductSlug = keyof typeof products;

function isProductSlug(slug: string): slug is ProductSlug {
  return Object.prototype.hasOwnProperty.call(products, slug);
}

export function generateStaticParams() {
  return Object.keys(products).map((slug) => ({ slug }));
}

type ProductDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export default function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <PublicHeader />

      <Suspense
        fallback={
          <main className="flex-1 bg-slate-50 py-12">
            <div className="mx-auto max-w-7xl px-4 text-sm text-slate-500 sm:px-6">
              <p role="status">Cargando producto…</p>
            </div>
          </main>
        }
      >
        <ProductDetailContent params={params} />
      </Suspense>
    </div>
  );
}

async function ProductDetailContent({
  params,
}: ProductDetailPageProps) {
  const { slug } = await params;

  if (!isProductSlug(slug)) {
    notFound();
  }

  const product = products[slug];

  return (
    <main className="flex-1 bg-slate-50">
      {/* ENCABEZADO DEL PRODUCTO */}
      <ScrollRevealSection className="border-b border-emerald-100 bg-gradient-to-br from-emerald-950 via-emerald-900 to-emerald-800">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
          <Link
            href="/productos"
            className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-100 transition hover:text-white"
          >
            <span aria-hidden="true">←</span>
            Regresar a productos
          </Link>

          <div className="mt-8 max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-amber-300">
              Catálogo de productos
            </span>

            <h1 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
              Conoce nuestra selección
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-emerald-100 sm:text-base">
              Descubre nuestras presentaciones de yaca deshidratada,
              elaboradas para ofrecer diferentes experiencias de sabor.
            </p>
          </div>
        </div>
      </ScrollRevealSection>

      {/* CONTENIDO PRINCIPAL */}
      <ScrollRevealSection className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">

          <div className="grid items-start gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">

            {/* FOTOGRAFÍA DEL PRODUCTO */}
            <div className="lg:sticky lg:top-28">
              <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm">

                <div className="absolute left-5 top-5 z-10 rounded-full border border-emerald-100 bg-white/95 px-4 py-2 text-xs font-bold text-emerald-800 shadow-sm">
                  {product.category}
                </div>

                <div className="relative flex min-h-[420px] items-center justify-center bg-gradient-to-br from-white via-slate-50 to-emerald-50 p-6 sm:min-h-[550px] sm:p-10">
                  {product.images.map((image, index) => (
                    <div
                      key={image.src}
                      className="relative h-[380px] w-full sm:h-[490px]"
                    >
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        priority={index === 0}
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-contain"
                      />
                    </div>
                  ))}
                </div>

                <div className="border-t border-slate-100 bg-white px-5 py-4 text-center">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    M. LÓPEZ FRESH AND DRIED
                  </p>
                </div>
              </div>

              <p className="mt-4 text-center text-xs text-slate-400">
                Imagen de la presentación del producto.
              </p>
            </div>

            {/* INFORMACIÓN DEL PRODUCTO */}
            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-9">

              <span className="inline-flex rounded-full bg-emerald-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-emerald-800">
                {product.category}
              </span>

              <h2 className="mt-5 text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl">
                {product.name}
              </h2>

              <div className="mt-5 h-1 w-16 rounded-full bg-amber-400" />

              <p className="mt-6 text-base leading-8 text-slate-600">
                {product.description}
              </p>

              {/* DATOS DEL PRODUCTO */}
              <div className="mt-9">
                <h3 className="text-sm font-black uppercase tracking-wider text-slate-900">
                  Detalles del producto
                </h3>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl bg-slate-50 p-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Presentación
                    </p>
                    <p className="mt-2 text-base font-bold text-slate-800">
                      {product.presentation}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-slate-50 p-5">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Sabor
                    </p>
                    <p className="mt-2 text-base font-bold text-slate-800">
                      {product.flavor}
                    </p>
                  </div>
                </div>
              </div>

              {/* CARACTERÍSTICAS */}
              <div className="mt-9">
                <h3 className="text-sm font-black uppercase tracking-wider text-slate-900">
                  Características
                </h3>

                <div className="mt-4 flex flex-wrap gap-2">
                  {product.claims.map((claim) => (
                    <span
                      key={claim}
                      className={`rounded-full border border-current/10 px-4 py-2 text-xs font-bold ${product.accent} ${product.badge}`}
                    >
                      ✓ {claim}
                    </span>
                  ))}
                </div>
              </div>

              {/* ADVERTENCIAS */}
              {product.warnings.length > 0 && (
                <div className={`mt-9 rounded-2xl border p-5 ${product.warningStyle}`}>
                  <h3 className="text-sm font-black uppercase tracking-wider">
                    Sellos de advertencia
                  </h3>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {product.warnings.map((warning) => (
                      <span
                        key={warning}
                        className="rounded-lg border border-current/30 px-3 py-2 text-xs font-black uppercase"
                      >
                        {warning}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <p className="mt-7 text-xs leading-relaxed text-slate-400">
                Para consultar ingredientes e información nutrimental
                completa, revisa la etiqueta del empaque.
              </p>

              {/* NAVEGACIÓN */}
              <div className="mt-9 border-t border-slate-100 pt-6">
                <Link
                  href="/productos"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-800 px-6 py-4 text-sm font-bold text-white shadow-lg shadow-emerald-900/10 transition hover:-translate-y-0.5 hover:bg-emerald-900 sm:w-auto"
                >
                  Explorar otros productos
                  <span aria-hidden="true">→</span>
                </Link>
              </div>

            </div>
          </div>
        </div>
      </ScrollRevealSection>
    </main>
  );
}
