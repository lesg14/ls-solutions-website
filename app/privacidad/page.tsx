import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { siteConfig } from "@/lib/site"

export const metadata: Metadata = {
  title: "Política de privacidad | LS Solutions",
  description: "Conoce cómo LS Solutions trata la información recibida desde este sitio.",
  robots: { index: true, follow: true },
}

const updatedAt = "13 de diciembre de 2026"

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-background py-12 md:py-20">
      <article className="mx-auto max-w-3xl px-4 md:px-6">
        <Link href="/" className={buttonVariants({ variant: "outline" })}>
          <ArrowLeft className="size-4" />
          Volver al inicio
        </Link>

        <header className="mt-10 border-b border-border pb-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">LS Solutions</p>
          <h1 className="mt-2 font-heading text-4xl font-bold">Política de privacidad</h1>
          <p className="mt-3 text-sm text-muted-foreground">Última actualización: {updatedAt}</p>
        </header>

        <div className="mt-8 space-y-8 leading-relaxed text-muted-foreground">
          <section className="space-y-3">
            <h2 className="font-heading text-2xl font-semibold text-foreground">1. Información general</h2>
            <p>
              LS Solutions utiliza este sitio para presentar servicios, proyectos y futuras ofertas
              de productos. Esta política explica qué información se procesa cuando navegas o
              utilizas los canales de contacto disponibles.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-heading text-2xl font-semibold text-foreground">2. Datos del formulario de contacto</h2>
            <p>
              El formulario prepara un mensaje con el nombre, servicio de interés y texto que
              escribas. El sitio no envía ni almacena esos datos en un servidor propio: abre
              WhatsApp para que revises el mensaje y decidas si deseas enviarlo.
            </p>
            <p>
              Una vez enviado, WhatsApp procesa la información conforme a sus propias políticas.
              Utilizamos el contenido recibido únicamente para atender tu consulta, preparar
              cotizaciones o prestar el servicio solicitado.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-heading text-2xl font-semibold text-foreground">3. Analítica y preferencias</h2>
            <p>
              El sitio usa Vercel Web Analytics para medir visitas, navegación y eventos de
              conversión, como la intención de abrir WhatsApp o fallos al cargar el catálogo.
              Estos eventos no incluyen el nombre ni el contenido escrito en el formulario.
            </p>
            <p>
              El idioma y el tema visual se guardan en el almacenamiento local de tu navegador
              para recordar tus preferencias. Puedes eliminarlos desde la configuración de tu
              navegador. No usamos cookies propias con fines publicitarios.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-heading text-2xl font-semibold text-foreground">4. Catálogo y terceros</h2>
            <p>
              Cuando el catálogo esté habilitado, la información pública de productos se cargará
              desde Supabase. El sitio permite enlaces a WhatsApp, Instagram, Facebook y proyectos
              externos; cada tercero aplica sus propias políticas de privacidad.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-heading text-2xl font-semibold text-foreground">5. Derechos y contacto</h2>
            <p>
              Puedes solicitar acceso, corrección o eliminación de información que nos hayas
              proporcionado directamente por WhatsApp. También puedes retirar tu consentimiento
              para futuras comunicaciones.
            </p>
            <a
              href={siteConfig.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary underline underline-offset-4"
            >
              Contactar a LS Solutions en Instagram
            </a>
          </section>
        </div>
      </article>
    </main>
  )
}
