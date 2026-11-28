import { getWhatsAppUrl } from "@/shared/config/site"

export const homeContent = {
  seo: {
    title: "Ecuestriando · Escuela y club ecuestre en Palmira",
    description:
      "Club Deportivo Ecuestriando en Palmira. Educación, conexión y bienestar con caballos. Agenda tu clase por WhatsApp.",
  },
  hero: {
    title: "Conectando personas con caballos.",
    support:
      "Escuela y club ecuestre en Palmira. Formamos, acompañamos y cuidamos el vínculo entre personas y caballos.",
    primaryCta: {
      label: "Agenda tu clase",
      href: getWhatsAppUrl(),
      external: true,
    },
    secondaryCta: {
      label: "Conocer la escuela",
      href: "/school",
      external: false,
    },
    image: {
      src: "/images/socios.webp",
      alt: "Personas con caballos en Ecuestriando",
    },
    badges: [
      {
        src: "/images/fedeequinas.png",
        alt: "Fedequinas",
        widthClassName: "w-24 sm:w-28",
      },
      {
        src: "/images/asdeoccidente.png",
        alt: "Asdeoccidente — Fomento equino del Valle",
        widthClassName: "w-44 sm:w-52",
      },
    ],
  },
  quickLinks: [
    {
      label: "Escuela de Chalanería",
      href: "/school",
      icon: "horse" as const,
    },
    {
      label: "Equinoterapia",
      href: "/equinotherapy",
      icon: "heart" as const,
    },
    {
      label: "Monta recreativa",
      href: getWhatsAppUrl(
        "Hola Ecuestriando, me interesa monta recreativa."
      ),
      icon: "trees" as const,
    },
    {
      label: "Eventos",
      href: "/events",
      icon: "calendar" as const,
    },
  ],
  gallery: {
    title: "La vida en Ecuestriando",
    support:
      "Pista, competencia y comunidad: así se vive el día a día en nuestra sede de Palmira.",
    items: [
      {
        src: "/images/montador.webp",
        alt: "Montador en competencia ecuestre",
        title: "Chalanería",
        caption: "Formación en caballo criollo de paso con método y disciplina.",
      },
      {
        src: "/images/competencia.webp",
        alt: "Competencia de caballo de paso",
        title: "Competencia",
        caption: "Pista, presentación y espíritu deportivo en cada encuentro.",
      },
      {
        src: "/images/montador2.webp",
        alt: "Jinete y caballo en pista",
        title: "Formación",
        caption: "Acompañamiento cercano para niños, jóvenes y adultos.",
      },
      {
        src: "/images/competencia2.webp",
        alt: "Presentación en competencia",
        title: "Excelencia",
        caption: "Detalle, elegancia y respeto por el animal.",
      },
      {
        src: "/images/socios.webp",
        alt: "Comunidad Ecuestriando con caballos",
        title: "Comunidad",
        caption: "Una familia que vive la pasión por los caballos.",
      },
    ],
  },
  stats: {
    eyebrow: "Cifras",
    title: "Ecuestriando en el tiempo",
    support: "Formando, acompañando y conectando personas con caballos en Palmira.",
    items: [
      { value: 5, label: "Programas", icon: "medal" as const, suffix: "" },
      {
        value: 55,
        label: "Minutos por clase",
        icon: "clock" as const,
        suffix: "",
      },
      {
        value: 120,
        label: "Estudiantes",
        icon: "users" as const,
        suffix: "+",
      },
      {
        value: 18,
        label: "Campeonatos",
        icon: "trophy" as const,
        suffix: "+",
      },
    ],
  },
  programs: {
    eyebrow: "Nuestros programas",
    title: "Vive la experiencia ecuestre",
    support:
      "Programas para quienes quieren aprender, sanar o disfrutar con el caballo.",
    items: [
      {
        title: "Escuela de Chalanería",
        description:
          "Equitación en caballo criollo de paso para niños, jóvenes y adultos.",
        href: "/school",
        image: {
          src: "/images/montador.webp",
          alt: "Escuela de Chalanería",
        },
      },
      {
        title: "Equinoterapia",
        description: "Terapia asistida con caballos.",
        href: "/equinotherapy",
        image: {
          src: "/images/socios.webp",
          alt: "Equinoterapia",
        },
      },
      {
        title: "Estimulación adecuada ecuestre",
        description: "Desarrollo temprano y sensorial con el caballo.",
        href: getWhatsAppUrl(
          "Hola Ecuestriando, me interesa estimulación adecuada ecuestre."
        ),
        image: {
          src: "/images/montador2.webp",
          alt: "Estimulación adecuada ecuestre",
        },
      },
      {
        title: "Edad de oro",
        description: "Programa orientado al adulto mayor.",
        href: getWhatsAppUrl(
          "Hola Ecuestriando, me interesa el programa Edad de oro."
        ),
        image: {
          src: "/images/competencia.webp",
          alt: "Edad de oro",
        },
      },
      {
        title: "Monta recreativa",
        description: "Paseos y experiencias al aire libre.",
        href: getWhatsAppUrl(
          "Hola Ecuestriando, me interesa monta recreativa."
        ),
        image: {
          src: "/images/competencia2.webp",
          alt: "Monta recreativa",
        },
      },
    ],
  },
  reviews: {
    title: "Lo que dicen de nosotros",
    support: "Familias y alumnos que confían en Ecuestriando.",
    showGoogleBadge: true,
    video: {
      placeholder:
        "Pronto compartiremos un video de cómo se vive la escuela.",
    },
    items: [
      {
        quote:
          "Mi hijo llegó tímido y hoy monta con confianza. El método y el trato con los caballos se notan en cada clase.",
        name: "Carolina Mejía",
        source: "Google",
        rating: 5,
      },
      {
        quote:
          "Horarios flexibles, clases de verdad personalizadas y un equipo que explica todo con paciencia.",
        name: "Andrés Quintero",
        source: "Google",
        rating: 5,
      },
      {
        quote:
          "Empecé de adulta y nunca me sentí fuera de lugar. Indicaciones claras y mucho respeto por el animal.",
        name: "Laura Ríos",
        source: "Google",
        rating: 5,
      },
      {
        quote:
          "La sede se siente familiar. Mis hijos salen felices y nosotros tranquilos con la seguridad en pista.",
        name: "Felipe Ordóñez",
        source: "Google",
        rating: 5,
      },
      {
        quote:
          "Método Lupe se nota: disciplina sin perder la calidez. Recomendado para quien quiere aprender en serio.",
        name: "Daniela Vargas",
        source: "Google",
        rating: 5,
      },
      {
        quote:
          "Agendamos por WhatsApp en minutos. Claridad en tarifas y en cómo son las clases desde el primer día.",
        name: "Santiago López",
        source: "Google",
        rating: 5,
      },
      {
        quote:
          "Excelente acompañamiento. El vínculo con el caballo y el respeto por el animal son el centro de todo.",
        name: "Mariana Castaño",
        source: "Google",
        rating: 5,
      },
      {
        quote:
          "Competimos y seguimos formándonos aquí. Ambiente deportivo y humano a la vez.",
        name: "Julián Pérez",
        source: "Google",
        rating: 5,
      },
      {
        quote:
          "Palmira tiene una escuela seria. 55 minutos intensos y un equipo que realmente enseña.",
        name: "Natalia Gómez",
        source: "Google",
        rating: 5,
      },
      {
        quote:
          "Desde la matrícula hasta la pista, todo está bien explicado. Nos sentimos parte de la comunidad.",
        name: "Ricardo Suárez",
        source: "Google",
        rating: 5,
      },
    ],
  },
  faq: {
    title: "Preguntas frecuentes",
    items: [
      {
        question: "¿Dónde están ubicados?",
        answer:
          "En el km 1 vía a Pradera, Palmira, Valle del Cauca.",
      },
      {
        question: "¿Cómo agendo una clase?",
        answer:
          "Escríbenos por WhatsApp al 322 952 2069 o usa Agenda tu clase.",
      },
      {
        question: "¿Qué programas ofrecen?",
        answer:
          "Chalanería / equitación en caballo de paso, equinoterapia, estimulación adecuada ecuestre, edad de oro y monta recreativa.",
      },
      {
        question: "¿Qué días hay clases de caballo de paso?",
        answer:
          "Martes a sábado; día y hora a convenir. Cada clase dura 55 minutos.",
      },
      {
        question: "¿Qué edades pueden participar?",
        answer:
          "Atendemos niños, jóvenes y adultos. Cada programa tiene un enfoque según la edad y el objetivo.",
      },
      {
        question: "¿Qué metodología usan en caballo de paso?",
        answer:
          "Trabajamos con el método Lupe, con un equipo multidisciplinario para el acompañamiento deportivo.",
      },
    ],
  },
} as const
