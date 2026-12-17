import Image from "next/image";
import Link from "next/link";
import { courses } from "@/content/courses";
import { courseMessage, waProps } from "@/lib/whatsapp";
import { HeroVideoButton } from "./HeroVideoButton";
import { IconArrow, IconCalendar } from "./Icons";

/**
 * Fotos de alumnos y Alex aplicando cerámico y PPF que se alternan en la portada.
 * Para cambiarlas, pon las imágenes en /public/hero/ (cada una dura 4 segundos).
 */
const slides: { src: string; pos: string; alt: string; portrait?: boolean }[] = [
  { src: "/hero/clase-explicacion.jpg", pos: "50% 55%", alt: "Alumnos escuchando la explicación de Alex en el taller" },
  { portrait: true, src: "/hero/ppf-practica-lamina.jpg", pos: "50% 40%", alt: "Instalando la lámina de PPF sobre el capó" },
  { portrait: true, src: "/hero/practica-capo.jpg", pos: "50% 62%", alt: "Alumno aplicando recubrimiento cerámico bajo las luces hexagonales" },
  { portrait: true, src: "/hero/ppf-practica-corte.jpg", pos: "50% 30%", alt: "Corte de PPF con la guía de Alex" },
  { portrait: true, src: "/hero/clase-dilucion.jpg", pos: "50% 38%", alt: "Alex explicando la dilución de productos a los alumnos" },
  { portrait: true, src: "/hero/ppf-practica-faro.jpg", pos: "50% 40%", alt: "Alumno instalando PPF en el faro" },
  { portrait: true, src: "/hero/ppf-practica-interior.jpg", pos: "50% 35%", alt: "Instalación de PPF en el interior del auto" },
];

export function Hero() {
  const upcoming = courses
    .filter((c) => c.status === "abierto" && c.startDate)
    .sort((a, b) => (a.startDate ?? "").localeCompare(b.startDate ?? ""));
  const next = upcoming[0];

  return (
    <section id="inicio" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink">
      {/* Fondo: fotos del taller con zoom lento */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        {slides.map((s, i) => (
          <div key={s.src} className="hero-slide absolute inset-0" style={{ animationDelay: `${i * 4}s` }}>
            {/* Fotos verticales en PC: fondo desenfocado y la foto completa a la derecha */}
            {s.portrait && (
              <Image src={s.src} alt="" fill sizes="100vw" className="hidden scale-110 object-cover blur-2xl brightness-50 lg:block" />
            )}
            <Image
              src={s.src}
              alt=""
              fill
              priority={i === 0}
              sizes={s.portrait ? "(min-width: 1024px) 50vw, 100vw" : "100vw"}
              className={`object-cover [object-position:var(--pos)] ${
                s.portrait ? "lg:object-contain lg:[object-position:88%_50%]" : ""
              }`}
              style={{ "--pos": s.pos } as React.CSSProperties}
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-[linear-gradient(0deg,#0a0a0a_6%,rgba(10,10,10,0.55)_55%,rgba(10,10,10,0.75)_100%)] lg:bg-[linear-gradient(90deg,rgba(10,10,10,0.93)_0%,rgba(10,10,10,0.72)_42%,rgba(10,10,10,0.25)_75%,rgba(10,10,10,0.45)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink to-transparent" />
      </div>

      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 pt-32 pb-16 sm:px-6 sm:pt-36 lg:px-8 lg:pb-24">
        <div className="max-w-5xl animate-fade-up">
          <p className="inline-flex items-center gap-3 text-xl font-semibold text-white sm:text-2xl">
            <span className="hero-dot size-2.5 rounded-full bg-[#ff2b2b]" />
            Academia de detailing profesional
          </p>
          <h1 className="font-display mt-3 text-[46px] leading-[0.9] font-extrabold tracking-[-0.01em] uppercase italic sm:text-[76px] lg:text-[88px]">
            Aprende PPF
            <br />y cerámico
            <br />
            <span className="text-outline [-webkit-text-stroke-width:1.5px]">como un profesional</span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
            Cursos presenciales 80% prácticos con Alex, CEO de AF Detailing. Desde cero o para perfeccionar tu técnica.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            {next ? (
              <a
                {...waProps(courseMessage(next.title, next.dateLabel))}
                className="group inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-bold tracking-[0.12em] text-black uppercase transition hover:bg-white/85 active:scale-[0.98]"
              >
                Inscríbete ahora
                <IconArrow className="size-4 transition-transform group-hover:translate-x-1" />
              </a>
            ) : (
              <Link
                href="/#prereserva"
                className="group inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-bold tracking-[0.12em] text-black uppercase transition hover:bg-white/85 active:scale-[0.98]"
              >
                Pre-reserva tu cupo
                <IconArrow className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            )}
            <Link
              href="/#cursos"
              className="inline-flex items-center gap-3 rounded-full border border-white/30 bg-white/5 px-7 py-4 text-sm font-bold tracking-[0.12em] uppercase backdrop-blur transition hover:border-white hover:bg-white/10"
            >
              Conoce los cursos
            </Link>
            <HeroVideoButton variant="inline" />
          </div>

          {upcoming.length > 0 && (
            <div className="mt-10 grid w-full gap-3 sm:w-fit">
              {upcoming.map((c) => (
                <Link
                  key={c.slug}
                  href={`/cursos/${c.slug}`}
                  className="group flex items-center gap-4 rounded-2xl border border-white/15 bg-ink/60 py-3 pr-5 pl-3 backdrop-blur transition hover:border-white/40"
                >
                  <span className="grid size-11 place-items-center rounded-xl bg-white text-black">
                    <IconCalendar className="size-5" />
                  </span>
                  <span className="flex-1 text-sm">
                    <span className="block text-[11px] font-semibold tracking-[0.18em] text-white/50 uppercase">
                      Próximo curso
                    </span>
                    <span className="font-semibold">
                      {c.title} · {c.dateLabel}
                    </span>
                  </span>
                  <IconArrow className="size-4 text-white/50 transition-transform group-hover:translate-x-1 group-hover:text-white" />
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
