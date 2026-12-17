import { Reveal } from "../Reveal";
import { PreReserveForm, preReservable } from "../PreReserveForm";

/** Sección del inicio para pre-reservar cupo mientras no hay fechas abiertas. */
export function PreReserve() {
  if (preReservable.length === 0) return null;
  return (
    <section id="prereserva" className="scroll-mt-20 bg-paper-2 py-24 text-black sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_minmax(0,500px)] lg:gap-16 lg:px-8">
        <Reveal>
          <p className="text-[11px] font-semibold tracking-[0.28em] text-black/60 uppercase">Próxima fecha</p>
          <h2 className="font-display mt-3 text-5xl leading-[0.9] font-extrabold uppercase italic sm:text-7xl">
            Aparta tu
            <br />
            <span className="text-outline-dark">cupo</span>
          </h2>
          <p className="mt-6 max-w-md text-lg text-black/65">
            Los cupos de diciembre se agotaron. Pre-reserva hoy, sin pagar nada, y sé de los primeros en enterarte cuando abramos
            la próxima fecha.
          </p>
          <ul className="mt-8 space-y-3 text-black/80">
            {[
              "Te avisamos antes que al público",
              "Prioridad para separar tu cupo",
              "Sin compromiso: confirmas cuando haya fecha",
            ].map((t) => (
              <li key={t} className="flex items-center gap-3">
                <span className="grid size-6 place-items-center rounded-full bg-black text-white">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="size-3.5" aria-hidden="true">
                    <path d="m5 12.5 4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                {t}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={120}>
          <PreReserveForm tone="light" />
        </Reveal>
      </div>
    </section>
  );
}
