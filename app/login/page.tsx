"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  clearEmployeeSession,
  EMPLOYEE_SESSION_DURATION_MS,
  getEmployeeSession,
  saveEmployeeSession,
} from "@/lib/employeeSession";
import { validateEmpleadoLoginAction } from "@/components/actions/auth.actions";

function JackfruitLoadingScreen() {
  const fruitShape =
    "M120 51 C108 47 94 51 84 60 L73 61 76 72 64 77 69 88 58 96 65 106 56 116 65 125 59 136 69 143 66 154 78 160 77 171 90 174 95 185 107 181 116 191 127 185 138 190 147 180 159 183 165 172 177 172 179 160 190 155 186 144 196 136 190 126 197 116 190 106 195 96 184 88 187 77 175 72 176 62 163 61 155 53 143 58 133 50 120 56 Z";

  return (
    <main
      role="status"
      aria-label="Iniciando sesión"
      aria-busy="true"
      className="flex min-h-screen items-center justify-center bg-gradient-to-br from-lime-50 via-emerald-50 to-amber-50"
    >
      <svg
        role="img"
        aria-label="Yaca"
        viewBox="0 0 240 240"
        className="h-56 w-56 animate-bounce motion-reduce:animate-none sm:h-72 sm:w-72"
        style={{ animationDuration: "2.4s" }}
      >
        <defs>
          <linearGradient id="jackfruit-body" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#c5d96a" />
            <stop offset="0.55" stopColor="#91b33e" />
            <stop offset="1" stopColor="#63862d" />
          </linearGradient>
          <pattern id="jackfruit-spikes" width="18" height="18" patternUnits="userSpaceOnUse">
            <path d="M9 2 12 7 9 12 6 7Z" fill="#d7e78a" opacity="0.8" />
          </pattern>
          <clipPath id="jackfruit-clip">
            <path d={fruitShape} />
          </clipPath>
        </defs>
        <path
          d="M116 59C99 31 66 24 43 39c18 20 42 29 73 29m11-8c17-28 50-35 73-20-18 20-42 29-72 29"
          fill="#236b3c"
          stroke="#174c2e"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="3"
        />
        <path
          d="M116 62 89 39m38 23 29-24"
          fill="none"
          stroke="#78a94e"
          strokeLinecap="round"
          strokeWidth="2"
        />
        <path d="M117 63c0-12 5-21 12-29" fill="none" stroke="#75512d" strokeLinecap="round" strokeWidth="8" />
        <path d={fruitShape} fill="url(#jackfruit-body)" stroke="#4d702b" strokeLinejoin="round" strokeWidth="3" />
        <path
          d={fruitShape}
          clipPath="url(#jackfruit-clip)"
          fill="url(#jackfruit-spikes)"
          opacity="0.75"
        />
        <path
          d="M88 83c-10 18-14 40-12 63m81-66c12 21 15 43 10 67"
          fill="none"
          stroke="#e0ed9e"
          strokeLinecap="round"
          strokeWidth="4"
          opacity="0.45"
        />
      </svg>
    </main>
  );
}

export default function LoginPage() {
  const router = useRouter();
  const [codigo, setCodigo] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const current = getEmployeeSession();
    if (!current) return;

    const sessionExpiresAt = Date.parse(current.loggedAt) + EMPLOYEE_SESSION_DURATION_MS;
    if (!Number.isFinite(sessionExpiresAt) || sessionExpiresAt <= Date.now()) {
      clearEmployeeSession();
      return;
    }

    let active = true;
    validateEmpleadoLoginAction(current.numero_empleado)
      .then(() => {
        if (active) router.replace("/inventario");
      })
      .catch((err: unknown) => {
        clearEmployeeSession();
        if (active) {
          setError(err instanceof Error ? err.message : "No se pudo validar la sesión.");
        }
      });

    return () => {
      active = false;
    };
  }, [router]);

  async function handleLogin() {
    if (loading) return;
    const empleadoCode = codigo.trim();

    if (!empleadoCode) {
      setError("Ingresa el código de empleado del gafete.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const perfil = await validateEmpleadoLoginAction(empleadoCode);
      saveEmployeeSession({
        numero_empleado: perfil.numero_empleado ?? empleadoCode,
        nombre: perfil.nombre ?? perfil.numero_empleado ?? empleadoCode,
        cargo: perfil.cargo ?? undefined,
        rol: perfil.rol ?? undefined,
        nivel_jerarquia: perfil.nivel_jerarquia ?? undefined,
        telefono: perfil.telefono ?? "",
        email: "",
        foto: "",
        loggedAt: new Date().toISOString(),
      });
      router.replace("/dashboard");
    } catch (err: unknown) {
      setLoading(false);
      setError(err instanceof Error ? err.message : "No se pudo iniciar sesión.");
    }
  }

  if (loading) {
    return <JackfruitLoadingScreen />;
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,#ecfdf5,#f8fafc_60%,#fffbeb)] px-4 py-8">
      <div className="w-full max-w-md rounded-[28px] border border-slate-200 bg-white/90 p-6 shadow-[0_20px_70px_rgba(15,23,42,0.12)] backdrop-blur sm:p-8">
        <div className="text-center">
          <Image
            src="/logo-mlopez.png"
            alt="Logotipo de M. López"
            width={80}
            height={80}
            className="mx-auto mb-4 h-20 w-20 rounded-2xl object-contain"
            priority
          />
          <h1 className="text-2xl font-semibold text-slate-900">Ingreso al Panel de control</h1>
          <p className="mt-2 text-sm text-slate-600">
            Escanea o escribe el código de la tarjeta del empleado para entrar.
          </p>
        </div>

        <div className="mt-8 space-y-4">
          <label className="block space-y-2">
            <span className="text-sm font-medium text-slate-700">Código de empleado</span>
            <input
              type="text"
              value={codigo}
              onChange={(event) => setCodigo(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") handleLogin();
              }}
              placeholder="Ej. EMP-001"
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
            />
          </label>

          {error ? (
            <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
              {error}
            </div>
          ) : null}

          <button
            type="button"
            onClick={handleLogin}
            disabled={loading}
            className="w-full rounded-full bg-emerald-800 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-900 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Entrando..." : "Entrar al sistema"}
          </button>
        </div>

        <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          Usa las credenciales creadas desde la sección de usuarios o un administrador directo.
        </div>
      </div>
    </main>
  );
}
