"use client"

import { WhatsappIcon } from "@/components/brand-icons"
import { useSitePreferences } from "@/components/site-preferences"
import { trackWhatsAppConversion } from "@/lib/analytics"
import { whatsappLink } from "@/lib/site"

export function FloatingWhatsApp() {
  const { t } = useSitePreferences()

  return (
    <a
      href={whatsappLink(t.whatsapp.servicesInfo)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppConversion("floating")}
      aria-label={t.actions.writeUsWhatsapp}
      className="fixed bottom-6 right-6 z-50 flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-105"
    >
      <WhatsappIcon className="size-7" />
    </a>
  )
}
