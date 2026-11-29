export const aboutContent = {
  seo: {
    title: "Nosotros · Ecuestriando Palmira",
    description:
      "Conoce Club Deportivo Ecuestriando en km 1 vía a Pradera, Palmira. Educación, conexión y bienestar con caballos. Avalados por Fedequinas y Asdeoccidente. Transformando vidas.",
  },
  hero: {
    eyebrow: "Nosotros",
    title: "Transformando vidas",
    support:
      "Club Deportivo Ecuestriando. Una escuela y club ecuestre en Palmira que une educación, conexión y bienestar.",
    highlights: [
      "Educación, conexión y bienestar con caballos",
      "Sede en km 1 vía a Pradera, Palmira",
      "Avalados por Fedequinas y Asdeoccidente",
    ],
    image: {
      src: "/images/socios.webp",
      alt: "Comunidad Ecuestriando con caballos en Palmira",
    },
  },
  whoWeAre: {
    eyebrow: "Sobre Ecuestriando",
    headline: "Quiénes somos",
    body: [
      "Somos **Club Deportivo Ecuestriando**, ubicados en el *km 1 vía a Pradera, Palmira*, Valle del Cauca. Estamos avalados por *Fedequinas* y *Asdeoccidente*.",
      "Acompañamos a quienes quieren aprender *equitación y chalanería*, a familias que buscan **equinoterapia**, y a quienes viven experiencias de estimulación, edad de oro o monta recreativa.",
    ],
    bullets: [
      "*Educación, conexión y bienestar*: nuestros pilares en cada encuentro con el caballo.",
      "Acompañamiento cercano en Palmira, con el slogan *Transformando vidas*.",
    ],
    image: {
      src: "/images/montador.webp",
      alt: "Persona y caballo en la pista de Ecuestriando",
    },
  },
  family: {
    title: "Una sede donde el vínculo se vive",
    support:
      "En Palmira formamos, acompañamos y cuidamos el encuentro entre personas y caballos. Nuestro slogan lo dice en pocas palabras: *Transformando vidas*.",
    images: [
      {
        src: "/images/socios.webp",
        alt: "Comunidad Ecuestriando con caballos",
      },
      {
        src: "/images/montador2.webp",
        alt: "Vínculo entre jinete y caballo",
      },
      {
        src: "/images/competencia.webp",
        alt: "Competencia de caballo de paso",
      },
      {
        src: "/images/competencia2.webp",
        alt: "Presentación en la sede de Ecuestriando",
      },
    ],
    pillars: [
      {
        title: "Educación",
        description:
          "Enseñamos con método y respeto: desde el caballo de paso hasta el acompañamiento deportivo.",
      },
      {
        title: "Conexión",
        description:
          "Creemos en el vínculo entre personas y caballos como experiencia humana, no solo técnica.",
      },
      {
        title: "Bienestar",
        description:
          "Cuidamos procesos de terapia, estimulación y actividades para todas las edades.",
      },
    ],
  },
  avales: {
    title: "Avalados por",
    support: "Respaldados por federaciones del sector ecuestre en Palmira.",
    items: [
      {
        src: "/images/fedeequinas.png",
        alt: "Fedequinas",
      },
      {
        src: "/images/asdeoccidente.jpg",
        alt: "Asdeoccidente",
        label: "ASDEOCCIDENTE",
      },
    ],
    stats: [
      {
        value: 8,
        label: "Años acompañando",
        icon: "medal" as const,
        suffix: "+",
      },
      {
        value: 120,
        label: "Estudiantes",
        icon: "users" as const,
        suffix: "+",
      },
      {
        value: 15,
        label: "Personas en el equipo",
        icon: "clock" as const,
        suffix: "",
      },
      {
        value: 80,
        label: "Familias",
        icon: "trophy" as const,
        suffix: "+",
      },
    ],
  },
  reviews: {
    title: "Lo que dicen las familias",
    support: "Familias que confían en Ecuestriando.",
    showGoogleBadge: true,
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
} as const
