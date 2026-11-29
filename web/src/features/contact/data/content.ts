import { getWhatsAppUrl } from "@/shared/config/site"

export const contactWhatsAppMessage =
  "Hola Ecuestriando, quiero información sobre sus programas."

export const contactContent = {
  seo: {
    title: "Contacto · Ecuestriando Palmira",
    description:
      "WhatsApp 322 952 2069 · Ecuestriando@gmail.com · km 1 vía a Pradera, Palmira. Agenda tu clase de caballo de paso o equinoterapia.",
  },
  hero: {
    eyebrow: "Contacto",
    title: "Hablemos",
    support:
      "Estamos en Palmira. Escríbenos por WhatsApp o correo; también puedes usar el bloque de ubicación más abajo.",
    primaryCta: {
      label: "Agenda tu clase",
      href: getWhatsAppUrl(contactWhatsAppMessage),
      external: true,
      message: contactWhatsAppMessage,
    },
    secondaryCta: {
      label: "Ver ubicación",
      href: "#ubicacion",
    },
    image: {
      src: "/images/socios.webp",
      alt: "Sede de Club Deportivo Ecuestriando en Palmira",
    },
  },
  channels: {
    title: "Canales",
    helpCopy:
      "Cuéntanos si buscas clases de caballo de paso, equinoterapia u otra experiencia. Si puedes, indica días preferidos y si es para niño, joven o adulto. Te respondemos por WhatsApp o correo.",
    hoursNote:
      "Clases de caballo de paso: martes a sábado (otros programas: consultar).",
    whatsappMessage: contactWhatsAppMessage,
  },
  faq: {
    title: "Antes de escribirnos",
    items: [
      {
        question: "¿Cuál es el camino más rápido?",
        answer: "WhatsApp al 322 952 2069.",
      },
      {
        question: "¿Dónde están ubicados?",
        answer: "km 1 vía a Pradera, Palmira, Valle del Cauca.",
      },
      {
        question: "¿Tienen video de cómo llegar?",
        answer:
          "Cuando esté disponible lo verás en la sección de ubicación. Por ahora: km 1 vía a Pradera, Palmira.",
      },
    ],
  },
} as const
