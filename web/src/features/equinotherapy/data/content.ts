import { getWhatsAppUrl } from "@/shared/config/site"

export const equinotherapyWhatsAppMessage =
  "Hola Ecuestriando, me interesa equinoterapia."

export const equinotherapyContent = {
  seo: {
    title: "Equinoterapia · Ecuestriando Palmira",
    description:
      "Terapia asistida con caballos en Club Deportivo Ecuestriando, Palmira. Contáctanos por WhatsApp para orientarte.",
  },
  hero: {
    eyebrow: "Bienestar · Conexión",
    title: "Equinoterapia",
    support:
      "Terapia asistida con caballos en un entorno cercano y seguro.",
    highlights: [
      "Vínculo con el caballo en un espacio calmado",
      "Acompañamiento personal por WhatsApp",
      "Sede en km 1 vía a Pradera, Palmira",
    ],
    primaryCta: {
      label: "Hablar por WhatsApp",
      href: getWhatsAppUrl(equinotherapyWhatsAppMessage),
      external: true,
      message: equinotherapyWhatsAppMessage,
    },
    image: {
      src: "/images/socios.webp",
      alt: "Persona y caballo en un momento de conexión en Ecuestriando",
    },
  },
  editorial: {
    eyebrow: "Conexión · Bienestar",
    headline: "El caballo como compañero de bienestar",
    body: "En Ecuestriando ofrecemos equinoterapia: terapia asistida con caballos. Acompañamos procesos de bienestar a través del vínculo con el animal, en coherencia con nuestros pilares de educación, conexión y bienestar.",
    pulses: [
      {
        label: "Llegar",
        text: "Buscar calma y un espacio donde sentirse acompañado.",
      },
      {
        label: "Conectar",
        text: "El caballo ofrece presencia y ritmo sin prisa.",
      },
      {
        label: "Crecer",
        text: "El bienestar se construye encuentro a encuentro.",
      },
    ],
    cta: {
      label: "Escribir por WhatsApp",
      href: getWhatsAppUrl(equinotherapyWhatsAppMessage),
      message: equinotherapyWhatsAppMessage,
    },
    images: [
      {
        src: "/images/socios.webp",
        alt: "Personas junto a caballos en Ecuestriando",
      },
      {
        src: "/images/montador2.webp",
        alt: "Vínculo entre persona y caballo",
      },
      {
        src: "/images/montador.webp",
        alt: "Persona con caballo en la pista",
      },
      {
        src: "/images/competencia2.webp",
        alt: "Caballos en la sede de Ecuestriando",
      },
    ],
  },
  forWhom: {
    title: "¿Para quién pensamos este espacio?",
    support: "Sede en km 1 vía a Pradera, Palmira, Valle del Cauca.",
    items: [
      {
        label: "Familias",
        value:
          "Familias que buscan un acompañamiento terapéutico con caballos.",
        icon: "users" as const,
      },
      {
        label: "Bienestar",
        value:
          "Personas que encuentran en el caballo un camino de bienestar y conexión.",
        icon: "heart" as const,
      },
      {
        label: "Orientación",
        value:
          "Metodología, perfiles, tarifas y equipo te los orientamos por WhatsApp.",
        icon: "message" as const,
      },
    ],
  },
  gallery: {
    title: "En sesión",
    support:
      "Fotos de la sede y del vínculo con el caballo. Las imágenes propias de las sesiones terapéuticas las compartiremos pronto.",
    items: [
      {
        src: "/images/socios.webp",
        alt: "Personas junto a caballos en Ecuestriando",
        title: "Compañía",
        caption: "El caballo como presencia calmada y cercana.",
      },
      {
        src: "/images/montador.webp",
        alt: "Persona con caballo en la pista",
        title: "Presencia",
        caption: "Un encuentro a ritmo humano, con cuidado y atención.",
      },
      {
        src: "/images/montador2.webp",
        alt: "Vínculo entre jinete y caballo",
        title: "Vínculo",
        caption: "Conexión que acompaña el bienestar, paso a paso.",
      },
      {
        src: "/images/competencia2.webp",
        alt: "Caballos en la sede de Ecuestriando",
        title: "Espacio",
        caption: "Un entorno cercano en Palmira para acompañarte.",
      },
    ],
  },
  reviews: {
    title: "Lo que dicen las familias",
    support: "Familias que confían en Ecuestriando.",
    showGoogleBadge: true,
    video: {
      placeholder: "Pronto compartiremos un video de equinoterapia.",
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
          "La sede se siente familiar. Mis hijos salen felices y nosotros tranquilos con la seguridad en pista.",
        name: "Felipe Ordóñez",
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
          "Empecé de adulta y nunca me sentí fuera de lugar. Indicaciones claras y mucho respeto por el animal.",
        name: "Laura Ríos",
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
        question: "¿Qué es la equinoterapia en Ecuestriando?",
        answer:
          "Terapia asistida con caballos. Es uno de nuestros programas principales y tiene esta página dedicada.",
      },
      {
        question: "¿Cuáles son las tarifas?",
        answer:
          "Tarifas por confirmar. Contáctanos al 322 952 2069 para orientación.",
      },
      {
        question: "¿Quiénes conforman el equipo terapéutico?",
        answer: "Equipo y bios por confirmar. Te orientamos por WhatsApp.",
      },
      {
        question: "¿Dónde se realizan las sesiones?",
        answer:
          "En nuestra sede: km 1 vía a Pradera, Palmira, Valle del Cauca.",
      },
      {
        question: "¿Cómo agendo?",
        answer:
          "Por WhatsApp al 322 952 2069 o desde el bloque de contacto al final de la página.",
      },
    ],
  },
} as const
