/**
 * CATÁLOGO DE CURSOS
 * ------------------------------------------------------------
 * Para agregar un curso, copia un bloque y cambia sus datos.
 * Para quitarlo, bórralo. La página se actualiza sola
 * (menú, tarjetas, anuncio de próximos cursos y página propia).
 *
 * Campos con `null`, "" o [] se ocultan automáticamente.
 */

export type Modality = "Presencial" | "Online" | "Híbrido";
export type CourseStatus = "abierto" | "proximamente" | "lleno" | "por-anunciar";

export type Kit = {
  title: string;
  /** Nombre corto que se muestra en «Bonos» (p. ej. «Kit Emprende Cerámico»). */
  label: string;
  /** Marca que provee el kit (debe existir en content/media.ts → brands). */
  brand: string;
  items: string[];
  /** Beneficios extra destacados (descuentos, regalos). */
  perks: string[];
  /** Valor referencial del kit en soles (se muestra «Valorizado en S/ …»). null = no se muestra. */
  value: number | null;
};

export type Course = {
  slug: string;
  title: string;
  /** Texto corto para menú y tarjetas. */
  short: string;
  description: string;
  modality: Modality;
  status: CourseStatus;
  /** Fecha visible, ej. "11 y 12 de diciembre". "" = por confirmar. */
  dateLabel: string;
  /** Fecha de inicio ISO (AAAA-MM-DD) para ordenar el anuncio. */
  startDate: string | null;
  duration: string;
  location: string;
  /** Precio normal en soles. null = "Consultar". */
  price: number | null;
  /** Precio con descuento en soles (opcional). Se muestra junto al precio normal tachado. */
  presalePrice: number | null;
  /** Nombre del precio con descuento (por defecto «Preventa»), p. ej. «Descuento exclusivo». */
  offerLabel?: string;
  audience: string;
  /** Lo que aprenderás (temario). */
  modules: string[];
  /** Lo que incluye el curso (sección «Incluye»). */
  incluye: string[];
  /** Bonos extra del curso (se muestran junto al kit y sus descuentos en «Bonos»). */
  includes: string[];
  /** Porcentaje de teoría y práctica. null = no se muestra. */
  split: { theory: number; practice: number } | null;
  kit: Kit | null;
  /** Imágenes en /public. "" = sin imagen. */
  images: { hero: string; kit: string; flyer: string };
  /** Mostrar en el anuncio de próximos cursos. */
  featured: boolean;
  seo?: { title?: string; description?: string };
};

const commonIncludes = [
  "Certificación",
  "Video de tus prácticas",
  "Asesoría grupal durante 1 mes",
  "Merch",
  "Tabla de costos y márgenes de ganancia",
];

/** Lo que incluyen los cursos presenciales. */
const commonIncluye = [
  "2 días · 20% teoría y 80% práctica",
  "Material informativo impreso",
  "Material de trabajo",
  "Herramientas de trabajo",
  "Refrigerio (desayuno, almuerzo y bebidas)",
  "Ambiente equipado de alto nivel",
];

export const courses: Course[] = [
  {
    slug: "curso-tratamiento-ceramico",
    title: "Tratamiento Cerámico",
    short: "Descontaminación, pulido (corrección y abrillantado) y recubrimiento cerámico",
    description:
      "Curso intensivo de detailing: aprende el proceso completo, desde la descontaminación y el pulido hasta la aplicación del recubrimiento cerámico, y amplía tus servicios.",
    modality: "Presencial",
    status: "por-anunciar",
    dateLabel: "",
    startDate: null,
    duration: "2 días",
    location: "San Miguel",
    price: 1500,
    presalePrice: null,
    audience: "",
    modules: [
      "Distinguir los distintos pH de shampoos",
      "Prelavado acorde a cada superficie",
      "Descontaminación química y manual",
      "Eliminación de imperfecciones de la pintura",
      "Pulido (corrección y abrillantado)",
      "Preparación de la superficie",
      "Aplicación de recubrimiento cerámico",
    ],
    incluye: commonIncluye,
    includes: commonIncludes,
    split: { theory: 20, practice: 80 },
    kit: {
      title: "Kit Alcance Pro para tus primeros servicios",
      label: "Kit Emprende Cerámico",
      brand: "Alcance Pro",
      items: [
        "Aquo Alcalino 500 ml",
        "Aquo Neutro 500 ml",
        "Ziox 500 ml",
        "Lae36 500 ml",
        "Claybar 75 g",
        "VX45 20 ml × 2",
      ],
      perks: ["20% de descuento en tu primera compra de productos Alcance Pro"],
      value: 520,
    },
    images: {
      hero: "/cursos/ceramico-portada.jpg",
      kit: "/cursos/ceramico-kit.jpg",
      flyer: "/flyers/flyer-curso-tratamiento-ceramico.jpg",
    },
    featured: true,
    seo: {
      title: "Curso de Tratamiento Cerámico presencial",
      description:
        "Curso intensivo de tratamiento cerámico con AlexAF: descontaminación, pulido (corrección y abrillantado) y aplicación de recubrimiento cerámico. Incluye kit Alcance Pro y certificación.",
    },
  },
  {
    slug: "curso-ppf",
    title: "Instalación de PPF",
    short: "Precortes manuales y con plotter, piezas complejas e interior",
    description:
      "Curso intensivo de instalación de Paint Protection Film: precortes a mano y con plotter, manejo del software e instalación en piezas complejas, interior y exterior.",
    modality: "Presencial",
    status: "por-anunciar",
    dateLabel: "",
    startDate: null,
    duration: "2 días",
    location: "San Miguel",
    price: 3300,
    presalePrice: null,
    audience: "",
    modules: [
      "Precortes de manera manual",
      "Precortes utilizando plotter",
      "Capacitación en el uso del software y el plotter",
      "Instalación de PPF en piezas complejas",
      "Instalación de PPF interior y exterior",
    ],
    incluye: commonIncluye,
    includes: commonIncludes,
    split: { theory: 20, practice: 80 },
    kit: {
      title: "Kit PPF para tus primeros servicios",
      label: "Kit Emprende PPF",
      brand: "Película Da Vida",
      items: ["2.5 metros lineales de PPF de regalo", "Magic Gel 1 L", "Magic Activator 1 L", "Kit de paletas", "Cuchilla"],
      perks: ["10% de descuento en PPF", "20% de descuento en gel + activador"],
      value: 850,
    },
    images: {
      hero: "/cursos/ppf-portada.jpg",
      kit: "/cursos/ppf-kit.jpg",
      flyer: "/flyers/flyer-curso-ppf.jpg",
    },
    featured: true,
    seo: {
      title: "Curso de Instalación de PPF presencial",
      description:
        "Curso intensivo de instalación de PPF con AlexAF: precortes manuales y con plotter, piezas complejas, interior y exterior. Incluye kit PPF y certificación.",
    },
  },
  {
    slug: "academia-online",
    title: "AF Academy Online",
    short: "Aprende desde casa a tu ritmo",
    description:
      "Muy pronto: cursos online con lecciones en video, módulos y acompañamiento.",
    modality: "Online",
    status: "proximamente",
    dateLabel: "",
    startDate: null,
    duration: "",
    location: "",
    price: null,
    presalePrice: null,
    audience: "",
    modules: [],
    incluye: [],
    includes: [],
    split: null,
    kit: null,
    images: { hero: "", kit: "", flyer: "" },
    featured: false,
  },
];

export const getCourse = (slug: string) => courses.find((c) => c.slug === slug);

/** Cursos sin inscripción abierta: agotados o con la próxima fecha por anunciar. Muestran «Avísame». */
export const isWaitlist = (c: Course) => c.status === "lleno" || c.status === "por-anunciar";

/** Nombre del precio con descuento del curso. */
export const offerLabelOf = (c: Course) => c.offerLabel ?? "Preventa";

/** Cuánto se ahorra con el precio con descuento frente al precio normal (0 si no hay descuento). */
export const savingsOf = (c: Course) => (c.price && c.presalePrice ? c.price - c.presalePrice : 0);

/** Promoción por llevar ambos cursos presenciales. */
const bundleCourses = ["curso-tratamiento-ceramico", "curso-ppf"];
const bundlePrice = 3900;
/** Suma de los precios normales de los cursos del paquete (S/ 1,500 + S/ 3,300). */
const bundleNormal = bundleCourses.reduce((t, s) => t + (getCourse(s)?.price ?? 0), 0);

export const bundle = {
  /** Solo se muestra si todos los cursos del paquete tienen inscripciones abiertas. */
  enabled: bundleCourses.every((s) => getCourse(s)?.status === "abierto"),
  title: "Lleva ambos cursos",
  courses: bundleCourses,
  price: bundlePrice,
  /** Precio normal de ambos cursos por separado. */
  normalPrice: bundleNormal,
  /** Ahorro frente al precio normal (se calcula solo). */
  savings: bundleNormal - bundlePrice,
};

/** Bonos de un curso: su kit, los descuentos del kit y los bonos comunes. */
export const bonosOf = (c: Course) => [...(c.kit ? [c.kit.label, ...c.kit.perks] : []), ...c.includes];

export const statusLabel: Record<CourseStatus, string> = {
  abierto: "Inscripciones abiertas",
  proximamente: "Próximamente",
  lleno: "Cupos agotados",
  "por-anunciar": "Próxima fecha por anunciar",
};

export const soles = (n: number) => `S/ ${n.toLocaleString("es-PE")}`;
