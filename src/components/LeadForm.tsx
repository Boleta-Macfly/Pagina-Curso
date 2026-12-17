"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { site } from "@/config/site";
import { openAdvisorChooser } from "@/lib/whatsapp";
import { IconArrow } from "./Icons";

type Status = "idle" | "sending" | "sent" | "error";

type Props = {
  /** Pestaña del Google Sheets donde se guarda (ver scripts/google-sheets/registros.gs). */
  tipo: "online" | "prereserva";
  title: string;
  subtitle: string;
  submitLabel: string;
  successTitle: string;
  successText: string;
  /** Texto del permiso de contacto («…sobre sus cursos online»). */
  consentAbout: string;
  /** Cursos que se pueden elegir (sin lista = no se pregunta el curso). */
  courseOptions?: string[];
  /** Curso elegido de inicio. «fromUrl» lo toma de ?curso= en la dirección. */
  defaultCourse?: string;
  fromUrl?: Record<string, string>;
  /** Mensaje de WhatsApp de respaldo si no se puede guardar. */
  fallbackIntro: string;
  /** "light": fondo blanco (sección clara); "dark": fondo oscuro. */
  tone?: "dark" | "light";
};

/**
 * Formulario que guarda en el Google Sheets de la academia (Apps Script en
 * site.leadsSheetUrl). Si falla, abre WhatsApp con los datos para no perder al interesado.
 */
export function LeadForm({
  tipo,
  title,
  subtitle,
  submitLabel,
  successTitle,
  successText,
  consentAbout,
  courseOptions,
  defaultCourse,
  fromUrl,
  fallbackIntro,
  tone = "dark",
}: Props) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [picked, setCurso] = useState("");
  // Curso que viene en la dirección si se llegó desde el botón de una tarjeta (?curso=slug).
  const urlSlug = useSyncExternalStore(
    noop,
    () => new URLSearchParams(window.location.search).get("curso"),
    () => null,
  );
  const curso = picked || (urlSlug && fromUrl?.[urlSlug]) || defaultCourse || "";

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const nombre = String(data.get("nombre") ?? "").trim();
    const ubicacion = String(data.get("ubicacion") ?? "").trim();
    const whatsapp = String(data.get("whatsapp") ?? "").trim();
    const next: Record<string, string> = {};
    if (nombre.split(/\s+/).length < 2 || nombre.length < 4) next.nombre = "Escribe tu nombre y apellido.";
    if (ubicacion.length < 2) next.ubicacion = "Cuéntanos desde dónde nos escribes.";
    if (!/^\+?[\d\s-]{9,16}$/.test(whatsapp)) next.whatsapp = "Escribe un número de WhatsApp válido.";
    if (courseOptions && !curso) next.curso = "Elige el curso que te interesa.";
    if (!data.get("acepto")) next.acepto = "Necesitamos tu autorización para contactarte.";
    setErrors(next);
    if (Object.keys(next).length) return;

    setStatus("sending");
    const body = new URLSearchParams();
    body.set("tipo", tipo);
    body.set("nombre", nombre);
    body.set("ubicacion", ubicacion);
    body.set("whatsapp", whatsapp);
    if (courseOptions) body.set("curso", curso);
    body.set("acepto", "Sí");
    body.set("bot-field", String(data.get("bot-field") ?? ""));
    try {
      if (!site.leadsSheetUrl) throw new Error("Sin URL de Google Sheets");
      // Google Apps Script no permite leer la respuesta desde otro dominio (no-cors):
      // si la petición sale sin error de red, el registro se guardó.
      await fetch(site.leadsSheetUrl, { method: "POST", mode: "no-cors", body });
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
      openAdvisorChooser(
        `${fallbackIntro}\n\nNombre: ${nombre}\nDesde: ${ubicacion}\nWhatsApp: ${whatsapp}${courseOptions ? `\nCurso: ${curso}` : ""}`,
      );
    }
  }

  const dark = tone === "dark";
  const box = dark
    ? "border-white/15 bg-white/[0.04] text-white backdrop-blur"
    : "border-black/10 bg-white text-black shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)]";
  const field = `w-full rounded-2xl border px-5 py-4 text-base outline-none transition ${
    dark
      ? "border-white/15 bg-white/[0.04] text-white placeholder:text-white/45 focus:border-white"
      : "border-black/15 bg-white text-black placeholder:text-black/40 focus:border-black"
  }`;
  const muted = dark ? "text-white/60" : "text-black/60";

  if (status === "sent") {
    return (
      <div role="status" className={`rounded-[28px] border p-8 text-center ${box}`}>
        <p className="font-display text-3xl font-extrabold uppercase italic">{successTitle}</p>
        <p className={`mt-3 ${muted}`}>{successText}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className={`grid gap-3 rounded-[28px] border p-6 sm:p-8 ${box}`}>
      <p className="font-display text-2xl font-extrabold uppercase italic sm:text-3xl">{title}</p>
      <p className={`-mt-1 mb-2 text-sm ${muted}`}>{subtitle}</p>

      {/* Campo trampa contra spam: las personas no lo ven. */}
      <p className="hidden" aria-hidden="true">
        <label>
          No llenar: <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      {courseOptions && (
        <fieldset>
          <legend className={`mb-2 text-[11px] font-semibold tracking-[0.2em] uppercase ${muted}`}>Curso que te interesa</legend>
          <div className="flex flex-wrap gap-2">
            {courseOptions.map((o) => {
              const on = curso === o;
              return (
                <button
                  key={o}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setCurso(o)}
                  className={`rounded-full border px-4 py-2.5 text-sm font-semibold transition ${
                    on
                      ? dark
                        ? "border-white bg-white text-black"
                        : "border-black bg-black text-white"
                      : dark
                        ? "border-white/20 text-white/80 hover:border-white"
                        : "border-black/15 text-black/70 hover:border-black"
                  }`}
                >
                  {o}
                </button>
              );
            })}
          </div>
          {errors.curso && <span className="mt-1.5 block pl-2 text-sm font-medium text-red-500">{errors.curso}</span>}
        </fieldset>
      )}

      <Field label="Nombre y apellido" error={errors.nombre}>
        <input name="nombre" autoComplete="name" placeholder="Nombre y apellido" className={field} aria-invalid={!!errors.nombre} />
      </Field>
      <Field label="¿Desde dónde nos escribes?" error={errors.ubicacion}>
        <input
          name="ubicacion"
          autoComplete="address-level2"
          placeholder="¿Desde dónde nos escribes?"
          className={field}
          aria-invalid={!!errors.ubicacion}
        />
      </Field>
      <Field label="Número de WhatsApp" error={errors.whatsapp}>
        <input
          name="whatsapp"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="Tu número de WhatsApp"
          className={field}
          aria-invalid={!!errors.whatsapp}
        />
      </Field>

      <label className={`mt-1 flex items-start gap-3 text-sm ${muted}`}>
        <input
          name="acepto"
          type="checkbox"
          className={`mt-0.5 size-4 shrink-0 ${dark ? "accent-white" : "accent-black"}`}
          aria-invalid={!!errors.acepto}
        />
        <span>
          Acepto que AF Academy me contacte por WhatsApp {consentAbout}, según la{" "}
          <Link href="/privacidad" className={`underline underline-offset-2 ${dark ? "hover:text-white" : "hover:text-black"}`}>
            política de privacidad
          </Link>
          .
        </span>
      </label>
      {errors.acepto && <span className="pl-7 text-sm font-medium text-red-500">{errors.acepto}</span>}

      <button
        type="submit"
        disabled={status === "sending"}
        className={`group mt-2 inline-flex items-center justify-center gap-2 rounded-full px-6 py-4 text-sm font-bold tracking-[0.12em] uppercase transition active:scale-[0.98] disabled:opacity-60 ${
          dark ? "bg-white text-black hover:bg-white/85" : "bg-black text-white hover:bg-black/80"
        }`}
      >
        {status === "sending" ? "Enviando…" : submitLabel}
        <IconArrow className="size-4 transition-transform group-hover:translate-x-1" />
      </button>
      <p role="status" aria-live="polite" className="min-h-5 text-sm text-red-500">
        {status === "error" && "No pudimos guardar tus datos. Envíanoslos por WhatsApp con el asesor que elijas."}
      </p>
    </form>
  );
}

const noop = () => () => {};

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="grid gap-1.5">
      <span className="sr-only">{label}</span>
      {children}
      {error && <span className="pl-2 text-sm font-medium text-red-500">{error}</span>}
    </label>
  );
}
