import type { Metadata } from "next"
import { PrivacyContent } from "@/components/privacy-content"

export const metadata: Metadata = {
  title: "Política de privacidad | LS Solutions",
  description: "Conoce cómo LS Solutions trata la información recibida desde este sitio.",
  alternates: { canonical: "/privacidad" },
  robots: { index: true, follow: true },
}

export default function PrivacyPage() {
  return <PrivacyContent />
}
