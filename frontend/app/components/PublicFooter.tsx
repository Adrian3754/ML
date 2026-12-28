
"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const getCurrentYear = () => new Date().getFullYear();
const getServerYear = () => null;

export default function PublicFooter() {
  const year = useSyncExternalStore(subscribe, getCurrentYear, getServerYear);

  // Reemplaza estos datos por los oficiales de tu empresa

  const facebook = "https://www.facebook.com/share/19wuoCL1N6/?mibextid=wwXIfr";
  const tikTok = "https://www.tiktok.com/@";
  const youtube = "https://www.youtube.com/@";
  const instagram = "https://www.instagram.com/";
  const email = "yacacolorada@gmail.com";

  const emailSubject = "Solicitud de información - M. López Fresh and Dried";

  const emailBody = `Buen día,

  Me gustaría obtener más información sobre sus productos y servicios.

  Quedo atento(a) a su respuesta.

  Saludos.`;

  const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    email
  )}&su=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
  return (
    <footer className="shrink-0 border-t border-emerald-900 bg-emerald-950 text-white">

      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4">

        {/* EMPRESA */}
        <div>
          <h3 className="text-lg font-black tracking-wide">
            M. LÓPEZ
          </h3>

          <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-amber-400">
            Fresh and Dried
          </p>

          <p className="mt-4 text-sm leading-relaxed text-emerald-100">
            Empresa agroexportadora comprometida con la calidad,
            la responsabilidad y la excelencia de nuestros productos.
          </p>
        </div>

        {/* NAVEGACIÓN */}
        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-amber-400">
            Explora
          </h3>

          <ul className="space-y-3 text-sm text-emerald-100">
            <li>
              <Link href="/" className="transition hover:text-amber-400">
                Inicio
              </Link>
            </li>

            <li>
              <Link href="/productos" className="transition hover:text-amber-400">
                Nuestros productos
              </Link>
            </li>

            <li>
              <Link href="/ubicacion" className="transition hover:text-amber-400">
                Ubicación
              </Link>
            </li>
          </ul>
        </div>

        {/* CONTACTO */}
        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-amber-400">
            Contacto
          </h3>

          <ul className="space-y-3 text-sm text-emerald-100">
            <li>
    <a
        href={gmailLink}
        target="_blank"
        rel="noopener noreferrer"
        className="transition hover:text-amber-400"
      >
        ✉ Correo electrónico
      </a>
            </li>

            <li>
              <Link
                href="/ubicacion"
                className="transition hover:text-amber-400"
              >
                📍 Nuestra ubicación
              </Link>
            </li>
          </ul>
        </div>

        {/* REDES SOCIALES */}
        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-amber-400">
            Síguenos
          </h3>

          <p className="mb-4 text-sm text-emerald-100">
            Conoce más sobre nuestra empresa y nuestros productos.
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href={facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-emerald-700 bg-emerald-900 text-sm font-bold transition hover:-translate-y-1 hover:bg-amber-400 hover:text-emerald-950"
            >
              f
            </a>

            <a
              href={instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-emerald-700 bg-emerald-900 text-sm font-bold transition hover:-translate-y-1 hover:bg-amber-400 hover:text-emerald-950"
            >
              ig
            </a>

      <a
        href={gmailLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Enviar correo por Gmail"
        className="flex h-11 w-11 items-center justify-center rounded-full border border-emerald-700 bg-emerald-900 text-lg transition hover:-translate-y-1 hover:bg-amber-400 hover:text-emerald-950"
      >
        ✉
      </a>
    <a
        href={youtube}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="YouTube"
        className="flex h-11 w-11 items-center justify-center rounded-full border border-emerald-700 bg-emerald-900 text-white transition hover:-translate-y-1 hover:bg-amber-400 hover:text-emerald-950"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-6 w-6"
          aria-hidden="true"
        >
          <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z" />
        </svg>
      </a>
      <a
        href={tikTok}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="TikTok"
        className="flex h-11 w-11 items-center justify-center rounded-full border border-emerald-700 bg-emerald-900 text-lg transition hover:-translate-y-1 hover:bg-amber-400 hover:text-emerald-950"
      >
        tk
      </a>

          </div>
        </div>
      </div>

      {/* DERECHOS RESERVADOS */}
      <div className="border-t border-emerald-800 px-6 py-5 text-center text-xs text-emerald-200">
        © {year ? `${year} ` : ""}Empresa M. López. Todos los derechos
        reservados.
      </div>
    </footer>
  );
}
