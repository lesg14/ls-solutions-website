import Link from "next/link"
import { ArrowLeft, Home, SearchX } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-16">
      <section className="w-full max-w-xl rounded-3xl border border-border bg-card p-8 text-center shadow-xl md:p-12">
        <span className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <SearchX className="size-8" />
        </span>
        <p className="mt-6 font-heading text-7xl font-extrabold text-primary">404</p>
        <h1 className="mt-3 font-heading text-3xl font-bold">Página no encontrada</h1>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          La dirección puede haber cambiado o ya no existe. Puedes volver al inicio para encontrar nuestros servicios.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className={buttonVariants({ size: "lg" })}>
            <Home className="size-4" />
            Ir al inicio
          </Link>
          <Link href="/#servicios" className={buttonVariants({ size: "lg", variant: "outline" })}>
            <ArrowLeft className="size-4" />
            Ver servicios
          </Link>
        </div>
      </section>
    </main>
  )
}
