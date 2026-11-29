import { getWhatsAppUrl } from "@/shared/config/site"

export const schoolContent = {
  seo: {
    title: "Escuela de Chalanería · Ecuestriando Palmira",
    description:
      "Escuela de chalanería y caballo criollo de paso en Palmira con método Lupe. Clases para niños, jóvenes y adultos. Tarifas, horarios y matrícula. Agenda por WhatsApp.",
  },
  hero: {
    title: "Escuela de Chalanería y caballo de paso",
    support:
      "Equitación del caballo criollo de paso para niños, jóvenes y adultos. Formamos con el método Lupe y un equipo multidisciplinario.",
    primaryCta: {
      label: "Agenda tu clase",
      href: getWhatsAppUrl(),
      external: true,
    },
    image: {
      src: "/images/montador.webp",
      alt: "Clase de caballo de paso en Ecuestriando",
    },
  },
  classSession: {
    eyebrow: "Cómo es la clase",
    headline: "Método Lupe en cada sesión",
    facts: [
      { label: "Duración", value: "55 minutos por clase" },
      {
        label: "Horario",
        value: "Martes a sábado · día y hora a convenir",
      },
      { label: "Avales", value: "Fedequinas · Asdeoccidente" },
    ],
    image: {
      src: "/images/socios.webp",
      alt: "Equipo y caballos en la pista de Ecuestriando",
    },
    topicsTitle: "Lo que trabajamos en cada clase",
    topics: [
      {
        title: "Equilibrio",
        description: "Asiento estable y control del cuerpo sobre el caballo.",
        icon: "equilibrio" as const,
      },
      {
        title: "Conducción",
        description: "Riendas y piernas para marcar el ritmo con claridad.",
        icon: "conduccion" as const,
      },
      {
        title: "Concentración",
        description: "Leer al caballo y seguir las indicaciones del maestro.",
        icon: "concentracion" as const,
      },
      {
        title: "Preparación",
        description: "Fuerza, técnica y hábitos de cada sesión.",
        icon: "preparacion" as const,
      },
    ],
  },
  gallery: {
    title: "La vida en Ecuestriando",
    support: "Momentos en la pista, la competencia y la sede.",
    items: [
      {
        src: "/images/montador.webp",
        alt: "Montador en competencia ecuestre",
        title: "Chalanería",
        caption:
          "Formación en caballo criollo de paso con método y disciplina.",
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
  horses: {
    eyebrow: "Nuestra caballeriza",
    title: "Nuestros caballos",
    support: "Compañeros de formación en pista y competencia.",
    items: [
      {
        title: "Lucero",
        description:
          "Caballo criollo de paso, equilibrado y paciente. Ideal para quienes empiezan y para afinar asiento.",
        image: {
          src: "/images/montador.webp",
          alt: "Lucero en pista",
        },
      },
      {
        title: "Canela",
        description:
          "Temperamento suave y ritmo constante. Excelente para niños y jóvenes en formación.",
        image: {
          src: "/images/montador2.webp",
          alt: "Canela en entrenamiento",
        },
      },
      {
        title: "Relámpago",
        description:
          "Firmeza y presencia en competencia. Acompaña a jinetes con más experiencia.",
        image: {
          src: "/images/competencia.webp",
          alt: "Relámpago en competencia",
        },
      },
      {
        title: "Estrella",
        description:
          "Elegante y atenta. Destaca en trabajo de pista y presentación.",
        image: {
          src: "/images/competencia2.webp",
          alt: "Estrella en presentación",
        },
      },
    ],
  },
  reviews: {
    title: "Lo que dicen de la escuela",
    support: "Familias y alumnos que viven la pista con nosotros.",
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
          "Horarios flexibles, clases de verdad personalizadas y un equipo que explica todo con paciencia. Palmira tiene una escuela seria.",
        name: "Andrés Quintero",
        source: "Google",
        rating: 5,
      },
      {
        quote:
          "Empecé de adulta y nunca me sentí fuera de lugar. 55 minutos intensos, con indicaciones claras para seguir mejorando.",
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
  teachers: {
    eyebrow: "Nuestro equipo",
    title: "Nuestros profesores",
    support: "Instructores que acompañan el proceso deportivo con método Lupe.",
    items: [
      {
        title: "Julián Vargas",
        description:
          "Instructor de caballo de paso. Enfoque en técnica, equilibrio y preparación para competencia.",
        image: {
          src: "/images/socios.webp",
          alt: "Julián Vargas, instructor",
        },
      },
      {
        title: "María Camila Soto",
        description:
          "Formación de niños y jóvenes. Prioriza seguridad, vínculo con el caballo y hábitos de sesión.",
        image: {
          src: "/images/montador2.webp",
          alt: "María Camila Soto, instructora",
        },
      },
      {
        title: "Diego Herrera",
        description:
          "Acompañamiento multidisciplinario: ritmo, conducción y lectura del animal en pista.",
        image: {
          src: "/images/montador.webp",
          alt: "Diego Herrera, instructor",
        },
      },
      {
        title: "Valentina Cruz",
        description:
          "Trabajo de detalle y presentación. Acompaña a quienes buscan excelencia en la modalidad.",
        image: {
          src: "/images/competencia2.webp",
          alt: "Valentina Cruz, instructora",
        },
      },
    ],
  },
  pricing: {
    title: "Mensualidades",
    support: "Valores en pesos colombianos (COP).",
    plans: [
      {
        label: "1 clase por semana",
        classes: "4 al mes",
        price: "$230.000",
      },
      {
        label: "2 clases por semana",
        classes: "8 al mes",
        price: "$420.000",
        featured: true,
      },
      {
        label: "3 clases por semana",
        classes: "12 al mes",
        price: "$600.000",
      },
    ],
    enrollment: {
      title: "Matrícula anual",
      price: "$150.000 COP",
      includes:
        "Pago único anual. Incluye póliza de seguro, materiales de trabajo y buzo del uniforme.",
    },
    cta: {
      label: "Agenda tu clase",
      href: getWhatsAppUrl(),
      external: true,
    },
  },
  faq: {
    title: "Preguntas sobre la escuela",
    items: [
      {
        question: "¿Cuánto cuesta la mensualidad?",
        answer:
          "Desde $230.000 COP (1 clase por semana / 4 al mes) hasta $600.000 COP (3 clases por semana / 12 al mes). También está el plan de 2 clases por semana a $420.000 COP.",
      },
      {
        question: "¿Qué incluye la matrícula?",
        answer:
          "$150.000 COP anuales: póliza de seguro, materiales de trabajo y buzo del uniforme.",
      },
      {
        question: "¿Cuánto dura cada clase?",
        answer: "55 minutos.",
      },
      {
        question: "¿Qué días hay clases?",
        answer:
          "Martes a sábado. Día y hora se acuerdan entre las partes.",
      },
      {
        question: "¿Puedo recuperar una clase si falto?",
        answer:
          "Sí, si cancelas con tiempo: se reprograma en el mismo mes. Sin aviso, la clase se da por vista.",
      },
      {
        question: "¿Hay edad mínima o cupos?",
        answer:
          "Atendemos niños, jóvenes y adultos. Cupos y edad mínima exacta: escríbenos por WhatsApp al 322 952 2069.",
      },
    ],
  },
} as const
