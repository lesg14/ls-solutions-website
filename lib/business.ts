import type { Locale } from "@/lib/i18n"

type LocalizedText = Record<Locale, string>

export interface BusinessInfo {
  coverage: LocalizedText | null
  hours: LocalizedText | null
}

// Each value stays hidden on the site while it is null.
export const businessInfo: BusinessInfo = {
  coverage: {
    es: "Cúcuta, Villa del Rosario, Los Patios y Sardinata (Norte de Santander)",
    en: "Cúcuta, Villa del Rosario, Los Patios, and Sardinata (Norte de Santander, Colombia)",
    fr: "Cúcuta, Villa del Rosario, Los Patios et Sardinata (Norte de Santander, Colombie)",
  },
  hours: {
    es: "Lunes a sábado, de 8:00 a. m. a 6:00 p. m., jornada continua",
    en: "Monday to Saturday, 8:00 a.m. to 6:00 p.m., with no midday break",
    fr: "Du lundi au samedi, de 8 h à 18 h, sans interruption",
  },
}
