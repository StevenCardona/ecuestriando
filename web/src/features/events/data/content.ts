import type { EventItem } from "@/shared/components/sections/event-card"

/** Maqueta provisional — no calendario oficial hasta confirmar en KB. */
export const demoEvents: EventItem[] = [
  {
    id: "cabalgata-navideña-2026",
    title: "Cabalgata Navideña",
    date: "2026-12-15",
    location: "Palmira, Valle",
    image: {
      src: "/images/montador.webp",
      alt: "Jinetes en cabalgata al aire libre",
    },
  },
  {
    id: "encuentro-ecuestre-diciembre",
    title: "Encuentro Ecuestre",
    date: "2026-12-21",
    location: "Club Ecuestriando, Palmira",
    image: {
      src: "/images/competencia.webp",
      alt: "Encuentro ecuestre en la pista",
    },
  },
  {
    id: "paseo-familiar-fin-de-año",
    title: "Paseo Familiar de Fin de Año",
    date: "2026-12-28",
    location: "Vía a Pradera, Palmira",
    image: {
      src: "/images/socios.webp",
      alt: "Familias y caballos en un paseo recreativo",
    },
  },
  {
    id: "cabalgata-octubre",
    title: "Cabalgata de Octubre",
    date: "2026-10-18",
    location: "Palmira, Valle",
    image: {
      src: "/images/montador2.webp",
      alt: "Cabalgata por caminos rurales",
    },
  },
  {
    id: "dia-del-caballo",
    title: "Día del Caballo",
    date: "2026-11-08",
    location: "Club Ecuestriando, Palmira",
    image: {
      src: "/images/competencia2.webp",
      alt: "Celebración del día del caballo",
    },
  },
  {
    id: "encuentro-paso-fino",
    title: "Encuentro de Paso Fino",
    date: "2026-11-22",
    location: "Palmira, Valle",
    image: {
      src: "/images/montador.webp",
      alt: "Caballos de paso en exhibición",
    },
  },
  {
    id: "cabalgata-solidaria",
    title: "Cabalgata Solidaria",
    date: "2026-11-29",
    location: "km 1 vía a Pradera",
    image: {
      src: "/images/socios.webp",
      alt: "Comunidad reunida en cabalgata solidaria",
    },
  },
  {
    id: "taller-iniciacion",
    title: "Taller de Iniciación Ecuestre",
    date: "2026-12-06",
    location: "Club Ecuestriando, Palmira",
    image: {
      src: "/images/montador2.webp",
      alt: "Taller de iniciación con caballos",
    },
  },
  {
    id: "recorrido-atardecer",
    title: "Recorrido al Atardecer",
    date: "2027-01-10",
    location: "Vía a Pradera, Palmira",
    image: {
      src: "/images/competencia.webp",
      alt: "Paseo a caballo al atardecer",
    },
  },
  {
    id: "encuentro-verano",
    title: "Encuentro de Verano",
    date: "2027-01-24",
    location: "Palmira, Valle",
    image: {
      src: "/images/competencia2.webp",
      alt: "Encuentro ecuestre de verano",
    },
  },
  {
    id: "cabalgata-febrero",
    title: "Cabalgata de Febrero",
    date: "2027-02-14",
    location: "Club Ecuestriando, Palmira",
    image: {
      src: "/images/montador.webp",
      alt: "Cabalgata comunitaria en febrero",
    },
  },
]

export const eventsContent = {
  seo: {
    title: "Eventos · Ecuestriando Palmira",
    description:
      "Cabalgatas, encuentros ecuestres y actividades en Club Deportivo Ecuestriando, Palmira. Consulta por WhatsApp al 322 952 2069.",
  },
  hero: {
    eyebrow: "Eventos",
    title: "Eventos",
    support:
      "Vive experiencias únicas en cabalgatas, encuentros y actividades de la comunidad Ecuestriando.",
    highlights: [
      "Sede en km 1 vía a Pradera, Palmira",
      "Cabalgatas y encuentros publicados aquí",
      "Escríbenos por WhatsApp si te interesa alguno",
    ],
    image: {
      src: "/images/competencia.webp",
      alt: "Jinetes en un encuentro ecuestre al aire libre",
    },
  },
  list: {
    title: "Próximos eventos",
    support:
      "Cabalgatas y encuentros cercanos. Pregunta por WhatsApp si te interesa alguno.",
    events: demoEvents,
  },
}
