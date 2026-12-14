"use client"

import { WhatsappIcon } from "@/components/brand-icons"
import { trackWhatsAppConversion } from "@/lib/analytics"
import { whatsappLink } from "@/lib/site"

export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink("Hola LS Solutions, quiero más información sobre sus servicios.")}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppConversion("floating")}
      aria-label="Escríbenos por WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-105"
    >
      <WhatsappIcon className="size-7" />
    </a>
  )
}
