export const COMPANY = {
  name: "Reformas Integrales",
  legalName: "Reformas Integrales",
  // Datos de contacto de demostración (sitio demo, no pertenecen a ningún negocio real).
  phone: "600 000 000",
  phoneDisplay: "600 000 000",
  email: "info@example.com",
  region: "Bizkaia",
  country: "España",
  addressRegion: "País Vasco",
  foundingYear: 2011,
  yearsExperience: new Date().getFullYear() - 2011,
  serviceArea: [
    "Barakaldo",
    "Sestao",
    "Portugalete",
    "Santurtzi",
    "Bilbao",
    "Getxo",
    "Basauri",
    "Bizkaia",
  ],
  social: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
  },
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/servicios", label: "Servicios" },
  { href: "/proyectos", label: "Proyectos" },
  { href: "/empresa", label: "Empresa" },
  { href: "/contacto", label: "Contacto" },
] as const;

export const TRUST_STATS = [
  { value: 14, suffix: "+", label: "Años de experiencia" },
  { value: 320, suffix: "+", label: "Reformas entregadas" },
  { value: 98, suffix: "%", label: "Clientes satisfechos" },
  { value: 100, suffix: "%", label: "Presupuesto sin compromiso" },
] as const;
