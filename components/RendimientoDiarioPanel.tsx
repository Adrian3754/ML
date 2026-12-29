"use client";

import { startTransition, useEffect, useState, type FormEvent } from "react";
import Image from "next/image";
import {
  actualizarRendimientoDiarioAction,
  crearRendimientoDiarioAction,
  getRendimientosDiariosAction,
  type RendimientoDiario,
  type RendimientoDiarioInput,
} from "@/components/actions/produccion-fruta.actions";

type RendimientoNumericField = Exclude<keyof RendimientoDiarioInput, "fecha">;
type RendimientoDiarioForm = { [Field in keyof RendimientoDiarioInput]: string };

const categoriasAprovechables: { key: RendimientoNumericField; label: string }[] = [
  { key: "pulpa_kg", label: "Pulpa" },
  { key: "sobremaduro_kg", label: "Sobremaduro" },
  { key: "brilloso_kg", label: "Brilloso" },
  { key: "color_naranja_kg", label: "Color naranja" },
  { key: "manchada_kg", label: "Manchada" },
];

const categoriasExcluidas: { key: RendimientoNumericField; label: string }[] = [
  { key: "color_1_verde_kg", label: "Color 1 verde" },
  { key: "tierno_kg", label: "Tierno" },
  { key: "pulpa_piso_kg", label: "Pulpa tirada en el piso" },
];

const LIBRAS_POR_KG = 2.2046226218488;
const inputClass =
  "mt-1.5 min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-slate-900";

function fechaLocalValue() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

const emptyRendimientoDiario = (fecha: string): RendimientoDiarioForm => ({
  fecha,
  yaca_bola_kg: "",
  empacado_kg: "",
  pulpa_kg: "",
  sobremaduro_kg: "",
  brilloso_kg: "",
  color_naranja_kg: "",
  manchada_kg: "",
  color_1_verde_kg: "",
  tierno_kg: "",
  pulpa_piso_kg: "",
  inventario_inicial_lb: "",
  dump_produccion_lb: "",
  dump_storage_lb: "",
  recibido_lb: "",
  personal_produccion: "",
  staff: "",
  horas_totales: "",
  donado_deshidratado_lb: "",
});

function toRendimientoDiarioInput(form: RendimientoDiarioForm): RendimientoDiarioInput {
  return {
    fecha: form.fecha,
    yaca_bola_kg: Number(form.yaca_bola_kg),
    empacado_kg: Number(form.empacado_kg),
    pulpa_kg: Number(form.pulpa_kg),
    sobremaduro_kg: Number(form.sobremaduro_kg),
    brilloso_kg: Number(form.brilloso_kg),
    color_naranja_kg: Number(form.color_naranja_kg),
    manchada_kg: Number(form.manchada_kg),
    color_1_verde_kg: Number(form.color_1_verde_kg),
    tierno_kg: Number(form.tierno_kg),
    pulpa_piso_kg: Number(form.pulpa_piso_kg),
    inventario_inicial_lb: Number(form.inventario_inicial_lb),
    dump_produccion_lb: Number(form.dump_produccion_lb),
    dump_storage_lb: Number(form.dump_storage_lb),
    recibido_lb: Number(form.recibido_lb),
    personal_produccion: Number(form.personal_produccion),
    staff: Number(form.staff),
    horas_totales: Number(form.horas_totales),
    donado_deshidratado_lb: Number(form.donado_deshidratado_lb),
  };
}

function fechaVisible(value: string) {
  return new Date(`${value}T00:00:00`).toLocaleDateString("es-MX", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function pesoVisible(value: number) {
  return `${value.toLocaleString("es-MX", { maximumFractionDigits: 3 })} kg`;
}

function porcentajeVisible(value: number) {
  return `${value.toLocaleString("es-MX", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`;
}

function librasVisible(value: number) {
  return `${value.toLocaleString("es-MX", { maximumFractionDigits: 2 })} lb`;
}

function librasDesdeKg(value: number) {
  return value * LIBRAS_POR_KG;
}

function numeroVisible(value: number) {
  return value.toLocaleString("es-MX", { maximumFractionDigits: 2 });
}

function kilosBuenos(registro: RendimientoDiario) {
  return registro.empacado_kg +
    categoriasAprovechables.reduce((total, categoria) => total + registro[categoria.key], 0);
}

function porcentajeBueno(registro: RendimientoDiario) {
  return (kilosBuenos(registro) / registro.yaca_bola_kg) * 100;
}

export default function RendimientoDiarioPanel() {
  const [registros, setRegistros] = useState<RendimientoDiario[]>([]);
  const [form, setForm] = useState<RendimientoDiarioForm>(() => emptyRendimientoDiario(""));
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    startTransition(() => {
      setForm((current) => current.fecha ? current : { ...current, fecha: fechaLocalValue() });
    });
    getRendimientosDiariosAction()
      .then((data) => {
        if (active) setRegistros(data);
      })
      .catch((loadError: unknown) => {
        if (active) {
          setError(
            loadError instanceof Error ? loadError.message : "No se pudieron cargar los rendimientos diarios."
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const yacaBolaKg = Number(form.yaca_bola_kg);
  const kgAprovechables = Number(form.empacado_kg) +
    categoriasAprovechables.reduce((total, categoria) => total + Number(form[categoria.key]), 0);
  const kgExcluidos = categoriasExcluidas.reduce(
    (total, categoria) => total + Number(form[categoria.key]),
    0
  );
  const kgSinClasificar = yacaBolaKg - kgAprovechables - kgExcluidos;
  const porcentajeActual = yacaBolaKg > 0 ? (kgAprovechables / yacaBolaKg) * 100 : 0;
  const yacaBolaLb = librasDesdeKg(yacaBolaKg);
  const empacadoLb = librasDesdeKg(Number(form.empacado_kg));
  const inventarioFinalLb =
    Number(form.inventario_inicial_lb) +
    Number(form.recibido_lb) +
    Number(form.dump_produccion_lb) -
    Number(form.dump_storage_lb) -
    yacaBolaLb;
  const personalProduccion = Number(form.personal_produccion);
  const totalPersonas = personalProduccion + Number(form.staff);
  const horasTotales = Number(form.horas_totales);
  const productividadPorPersonaHora =
    personalProduccion > 0 && horasTotales > 0
      ? empacadoLb / (personalProduccion * horasTotales)
      : 0;
  const rendimientoProduccion = yacaBolaLb > 0 ? (empacadoLb / yacaBolaLb) * 100 : 0;
  const rendimientoTotal =
    yacaBolaLb > 0
      ? ((empacadoLb + Number(form.donado_deshidratado_lb)) / yacaBolaLb) * 100
      : 0;

  async function guardarRendimiento(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const input = toRendimientoDiarioInput(form);
      const saved = editingId
        ? await actualizarRendimientoDiarioAction(editingId, input)
        : await crearRendimientoDiarioAction(input);
      setRegistros((current) =>
        [saved, ...current.filter((registro) => registro.id !== saved.id)]
          .sort((a, b) => b.fecha.localeCompare(a.fecha))
      );
      setForm(emptyRendimientoDiario(fechaLocalValue()));
      setEditingId(null);
      setSuccess(editingId ? "Rendimiento diario actualizado." : "Rendimiento diario guardado.");
    } catch (saveError: unknown) {
      setError(saveError instanceof Error ? saveError.message : "No se pudo guardar el rendimiento diario.");
    } finally {
      setSaving(false);
    }
  }

  function editarRendimiento(registro: RendimientoDiario) {
    setForm({
      fecha: registro.fecha,
      yaca_bola_kg: String(registro.yaca_bola_kg),
      empacado_kg: String(registro.empacado_kg),
      pulpa_kg: String(registro.pulpa_kg),
      sobremaduro_kg: String(registro.sobremaduro_kg),
      brilloso_kg: String(registro.brilloso_kg),
      color_naranja_kg: String(registro.color_naranja_kg),
      manchada_kg: String(registro.manchada_kg),
      color_1_verde_kg: String(registro.color_1_verde_kg),
      tierno_kg: String(registro.tierno_kg),
      pulpa_piso_kg: String(registro.pulpa_piso_kg),
      inventario_inicial_lb: String(registro.inventario_inicial_lb),
      dump_produccion_lb: String(registro.dump_produccion_lb),
      dump_storage_lb: String(registro.dump_storage_lb),
      recibido_lb: String(registro.recibido_lb),
      personal_produccion: String(registro.personal_produccion),
      staff: String(registro.staff),
      horas_totales: String(registro.horas_totales),
      donado_deshidratado_lb: String(registro.donado_deshidratado_lb),
    });
    setEditingId(registro.id);
    setError("");
    setSuccess("");
    document.getElementById("rendimiento-diario-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function cancelarEdicion() {
    setEditingId(null);
    setForm(emptyRendimientoDiario(fechaLocalValue()));
    setError("");
    setSuccess("");
  }

  function actualizarCampo(field: RendimientoNumericField, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  return (
    <main className="min-h-screen bg-transparent">
      <div className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6 lg:p-8">
        <section className="rounded-3xl border border-emerald-100 bg-gradient-to-br from-white to-emerald-50/60 p-5 shadow-sm sm:p-7">
          <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
            <Image
              src="/logo-mlopez.png"
              alt="M. López Fresh & Dried"
              width={112}
              height={112}
              className="h-24 w-24 shrink-0 object-contain"
            />
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-800">Control diario de fruta</p>
              <h1 className="mt-1 text-3xl font-semibold text-slate-900">Rendimiento diario</h1>
              <p className="mt-2 max-w-3xl text-slate-600">
                Registra los kg de yaca bola utilizada y su desglose. El resumen convierte usado y empacado a lb, y
                calcula los rendimientos del día.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-5 rounded-3xl border border-emerald-200 bg-white p-5 shadow-sm sm:p-7">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">
              {editingId ? "Editar rendimiento" : "Nuevo registro diario"}
            </h2>
            <p className="mt-1 text-sm text-slate-500">Solo se permite un registro por fecha; puedes corregirlo desde el historial.</p>
          </div>

          <form id="rendimiento-diario-form" onSubmit={guardarRendimiento} className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-3">
              <label className="text-sm font-medium text-slate-700">
                Fecha *
                <input
                  required
                  type="date"
                  value={form.fecha}
                  onChange={(event) => setForm((current) => ({ ...current, fecha: event.target.value }))}
                  className={inputClass}
                />
              </label>
              <label className="text-sm font-medium text-slate-700">
                Yaca bola utilizada (kg) *
                <input
                  required
                  type="number"
                  min="0.001"
                  step="0.001"
                  value={form.yaca_bola_kg}
                  onChange={(event) => actualizarCampo("yaca_bola_kg", event.target.value)}
                  className={inputClass}
                />
              </label>
              <label className="text-sm font-medium text-slate-700">
                Empacado (kg)
                <input
                  type="number"
                  min="0"
                  step="0.001"
                  value={form.empacado_kg}
                  onChange={(event) => actualizarCampo("empacado_kg", event.target.value)}
                  className={inputClass}
                />
              </label>
            </div>

            <section className="space-y-3 rounded-2xl border border-slate-200 p-4">
              <div>
                <h3 className="font-semibold text-slate-800">Inventario de materia prima (lb)</h3>
                <p className="text-xs text-slate-500">
                  Inventario final = inicial + recibido + Dump Production − Dump Storage − usado.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {([
                  ["inventario_inicial_lb", "Inventario inicial"],
                  ["dump_produccion_lb", "Dump Production"],
                  ["dump_storage_lb", "Dump Storage"],
                  ["recibido_lb", "Recibido"],
                ] as const).map(([field, label]) => (
                  <label key={field} className="text-sm font-medium text-slate-700">
                    {label} (lb)
                    <input
                      type="number"
                      min="0"
                      step="0.001"
                      value={form[field]}
                      onChange={(event) => actualizarCampo(field, event.target.value)}
                      className={inputClass}
                    />
                  </label>
                ))}
              </div>
            </section>

            <section className="space-y-3 rounded-2xl border border-slate-200 p-4">
              <div>
                <h3 className="font-semibold text-slate-800">Personal y resumen de producción</h3>
                <p className="text-xs text-slate-500">
                  Usado y empacado se convierten automáticamente de kg a lb. El rendimiento total incluye lo donado a deshidratado.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {([
                  ["personal_produccion", "Personal de producción", "1"],
                  ["staff", "Staff", "1"],
                  ["horas_totales", "Horas totales", "0.001"],
                  ["donado_deshidratado_lb", "Donado a deshidratado (lb)", "0.001"],
                ] as const).map(([field, label, step]) => (
                  <label key={field} className="text-sm font-medium text-slate-700">
                    {label}
                    <input
                      type="number"
                      min="0"
                      step={step}
                      value={form[field]}
                      onChange={(event) => actualizarCampo(field, event.target.value)}
                      className={inputClass}
                    />
                  </label>
                ))}
              </div>
              <div className="grid gap-3 rounded-xl bg-emerald-50 p-4 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <p className="text-xs text-slate-600">Total usado</p>
                  <p className="mt-1 font-bold text-slate-900">{librasVisible(yacaBolaLb)}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-600">Total empacado</p>
                  <p className="mt-1 font-bold text-slate-900">{librasVisible(empacadoLb)}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-600">Inventario final</p>
                  <p className={`mt-1 font-bold ${inventarioFinalLb < 0 ? "text-red-700" : "text-slate-900"}`}>
                    {librasVisible(inventarioFinalLb)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-600">Total de personas</p>
                  <p className="mt-1 font-bold text-slate-900">{numeroVisible(totalPersonas)}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-600">LB / PR / HR</p>
                  <p className="mt-1 font-bold text-slate-900">{numeroVisible(productividadPorPersonaHora)}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-600">Rendimiento de producción</p>
                  <p className="mt-1 font-bold text-emerald-900">{porcentajeVisible(rendimientoProduccion)}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-600">Rendimiento total</p>
                  <p className="mt-1 font-bold text-emerald-900">{porcentajeVisible(rendimientoTotal)}</p>
                </div>
              </div>
            </section>

            <div className="space-y-3">
              <div>
                <h3 className="font-semibold text-slate-800">Aprovechable</h3>
                <p className="text-xs text-slate-500">Estas categorías cuentan para el porcentaje bueno.</p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                {categoriasAprovechables.map((categoria) => (
                  <label key={categoria.key} className="text-sm font-medium text-slate-700">
                    {categoria.label} (kg)
                    <input
                      type="number"
                      min="0"
                      step="0.001"
                      value={form[categoria.key]}
                      onChange={(event) => actualizarCampo(categoria.key, event.target.value)}
                      className={inputClass}
                    />
                  </label>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <h3 className="font-semibold text-slate-800">Otras categorías</h3>
                <p className="text-xs text-slate-500">Se registran por separado y no cuentan como aprovechables.</p>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                {categoriasExcluidas.map((categoria) => (
                  <label key={categoria.key} className="text-sm font-medium text-slate-700">
                    {categoria.label} (kg)
                    <input
                      type="number"
                      min="0"
                      step="0.001"
                      value={form[categoria.key]}
                      onChange={(event) => actualizarCampo(categoria.key, event.target.value)}
                      className={inputClass}
                    />
                  </label>
                ))}
              </div>
            </div>

            <div className="grid gap-3 rounded-2xl bg-emerald-50 p-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <p className="text-xs text-slate-600">Kg aprovechables (incluye empacado)</p>
                <p className="mt-1 font-bold text-emerald-900">{pesoVisible(kgAprovechables)}</p>
              </div>
              <div>
                <p className="text-xs text-slate-600">Porcentaje bueno</p>
                <p className="mt-1 font-bold text-emerald-900">{porcentajeVisible(porcentajeActual)}</p>
              </div>
              <div>
                <p className="text-xs text-slate-600">Otras categorías</p>
                <p className="mt-1 font-bold text-slate-800">{pesoVisible(kgExcluidos)}</p>
              </div>
              <div>
                <p className="text-xs text-slate-600">Diferencia sin clasificar</p>
                <p className={`mt-1 font-bold ${kgSinClasificar < 0 ? "text-red-700" : "text-slate-800"}`}>
                  {pesoVisible(kgSinClasificar)}
                </p>
              </div>
            </div>

            {error && (
              <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800">
                {error}
              </p>
            )}
            {success && (
              <p role="status" className="rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
                {success}
              </p>
            )}

            <div className="flex flex-wrap justify-end gap-2">
              {editingId && (
                <button
                  type="button"
                  onClick={cancelarEdicion}
                  className="min-h-11 rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Cancelar edición
                </button>
              )}
              <button
                type="submit"
                disabled={saving || loading}
                className="min-h-11 rounded-xl bg-emerald-800 px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-900 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving ? "Guardando..." : editingId ? "Actualizar rendimiento" : "Guardar rendimiento"}
              </button>
            </div>
          </form>

          <div className="border-t border-slate-200 pt-5">
            <h2 className="text-lg font-semibold text-slate-900">Historial de rendimiento diario</h2>
            {loading ? (
              <p className="py-6 text-center text-sm text-slate-500">Cargando rendimientos...</p>
            ) : registros.length === 0 ? (
              <p className="py-6 text-center text-sm text-slate-500">Aún no hay rendimientos diarios registrados.</p>
            ) : (
              <div className="mt-3 overflow-x-auto">
                <table className="min-w-[1300px] divide-y divide-slate-200 text-left text-sm">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="px-3 py-3 font-medium text-slate-600">Fecha</th>
                      <th className="px-3 py-3 font-medium text-slate-600">Yaca usada</th>
                      <th className="px-3 py-3 font-medium text-slate-600">Empacado</th>
                      <th className="px-3 py-3 font-medium text-slate-600">Detalle aprovechable</th>
                      <th className="px-3 py-3 font-medium text-slate-600">Kg buenos</th>
                      <th className="px-3 py-3 font-medium text-slate-600">% bueno</th>
                      <th className="px-3 py-3 font-medium text-slate-600">Otras categorías</th>
                      <th className="px-3 py-3 font-medium text-slate-600">Resumen lb y personal</th>
                      <th className="px-3 py-3 font-medium text-slate-600">Acción</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {registros.map((registro) => (
                      <tr key={registro.id} className="hover:bg-slate-50">
                        <td className="whitespace-nowrap px-3 py-3 font-medium text-slate-800">
                          {fechaVisible(registro.fecha)}
                        </td>
                        <td className="whitespace-nowrap px-3 py-3">{pesoVisible(registro.yaca_bola_kg)}</td>
                        <td className="whitespace-nowrap px-3 py-3">{pesoVisible(registro.empacado_kg)}</td>
                        <td className="min-w-56 px-3 py-3 text-xs text-slate-600">
                          {categoriasAprovechables.map((categoria) => (
                            <div key={categoria.key}>
                              {categoria.label}: {pesoVisible(registro[categoria.key])}
                            </div>
                          ))}
                        </td>
                        <td className="whitespace-nowrap px-3 py-3 font-semibold text-emerald-800">
                          {pesoVisible(kilosBuenos(registro))}
                        </td>
                        <td className="whitespace-nowrap px-3 py-3 font-semibold text-emerald-800">
                          {porcentajeVisible(porcentajeBueno(registro))}
                        </td>
                        <td className="min-w-48 px-3 py-3 text-xs text-slate-600">
                          {categoriasExcluidas.map((categoria) => (
                            <div key={categoria.key}>
                              {categoria.label}: {pesoVisible(registro[categoria.key])}
                            </div>
                          ))}
                          <div className="mt-1 font-semibold text-slate-700">
                            Total: {pesoVisible(
                              categoriasExcluidas.reduce((total, categoria) => total + registro[categoria.key], 0)
                            )}
                          </div>
                        </td>
                        <td className="min-w-56 px-3 py-3 text-xs text-slate-600">
                          <div>Usado: {librasVisible(librasDesdeKg(registro.yaca_bola_kg))}</div>
                          <div>Empacado: {librasVisible(librasDesdeKg(registro.empacado_kg))}</div>
                          <div>
                            Movimientos: inicial {librasVisible(registro.inventario_inicial_lb)}, producción{" "}
                            {librasVisible(registro.dump_produccion_lb)}, storage {librasVisible(registro.dump_storage_lb)},
                            recibido {librasVisible(registro.recibido_lb)}
                          </div>
                          <div>
                            Inventario final:{" "}
                            {librasVisible(
                              registro.inventario_inicial_lb +
                                registro.recibido_lb +
                                registro.dump_produccion_lb -
                                registro.dump_storage_lb -
                                librasDesdeKg(registro.yaca_bola_kg)
                            )}
                          </div>
                          <div>Personas: {registro.personal_produccion + registro.staff}</div>
                          <div>Horas: {numeroVisible(registro.horas_totales)}</div>
                          <div>
                            LB / PR / HR:{" "}
                            {numeroVisible(
                              registro.personal_produccion > 0 && registro.horas_totales > 0
                                ? librasDesdeKg(registro.empacado_kg) /
                                    (registro.personal_produccion * registro.horas_totales)
                                : 0
                            )}
                          </div>
                          <div>Donado: {librasVisible(registro.donado_deshidratado_lb)}</div>
                          <div>
                            Producción:{" "}
                            {porcentajeVisible(
                              registro.yaca_bola_kg > 0
                                ? (registro.empacado_kg / registro.yaca_bola_kg) * 100
                                : 0
                            )}
                          </div>
                          <div>
                            Total:{" "}
                            {porcentajeVisible(
                              registro.yaca_bola_kg > 0
                                ? ((registro.empacado_kg +
                                    registro.donado_deshidratado_lb / LIBRAS_POR_KG) /
                                    registro.yaca_bola_kg) *
                                    100
                                : 0
                            )}
                          </div>
                        </td>
                        <td className="px-3 py-3">
                          <button
                            type="button"
                            onClick={() => editarRendimiento(registro)}
                            disabled={saving}
                            className="min-h-9 rounded-lg border border-emerald-700 px-3 py-1.5 font-semibold text-emerald-800 hover:bg-emerald-50 disabled:opacity-50"
                          >
                            Editar
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
