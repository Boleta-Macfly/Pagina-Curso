import { courses, isWaitlist } from "@/content/courses";
import { LeadForm } from "./LeadForm";

/** Cursos presenciales que aún no tienen fecha: se pueden pre-reservar. */
export const preReservable = courses.filter((c) => c.location && isWaitlist(c));

const BOTH = "Ambos cursos";

/** Pre-reserva de cupo (pestaña «Pre-reservas» del Google Sheets). */
export function PreReserveForm({ course, tone = "dark" }: { course?: string; tone?: "dark" | "light" }) {
  const options = [...preReservable.map((c) => c.title), ...(preReservable.length > 1 ? [BOTH] : [])];
  return (
    <LeadForm
      tipo="prereserva"
      tone={tone}
      title="Pre-reserva tu cupo"
      subtitle="Sin pagar nada todavía. Te avisamos primero por WhatsApp cuando abramos la próxima fecha, antes que al público."
      submitLabel="Pre-reservar mi cupo"
      successTitle="¡Pre-reserva lista!"
      successText="Te escribiremos por WhatsApp apenas abramos la próxima fecha para confirmar tu cupo."
      consentAbout="sobre la próxima fecha de sus cursos"
      courseOptions={options}
      defaultCourse={course}
      fromUrl={Object.fromEntries(preReservable.map((c) => [c.slug, c.title]))}
      fallbackIntro="¡Hola, {asesor}! Quiero pre-reservar mi cupo para la próxima fecha."
    />
  );
}
