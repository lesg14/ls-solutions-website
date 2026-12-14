import { track } from "@vercel/analytics"

type WhatsAppSource =
  | "hero"
  | "header"
  | "services"
  | "portfolio"
  | "contact-form"
  | "contact-direct"
  | "footer"
  | "floating"
  | "product"

export function trackWhatsAppConversion(source: WhatsAppSource, detail?: string) {
  track("WhatsApp conversion", {
    source,
    ...(detail ? { detail } : {}),
  })
}

export function trackCatalogError(error: Error) {
  console.error("Catalog load failed", error)
  track("Catalog load failed", {
    error: error.message.slice(0, 120),
  })
}
