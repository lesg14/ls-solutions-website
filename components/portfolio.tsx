"use client"

import Image from "next/image"
import { ArrowRight, ExternalLink } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { useSitePreferences } from "@/components/site-preferences"
import { portfolioProjects } from "@/lib/portfolio"
import { whatsappLink } from "@/lib/site"
import { trackWhatsAppConversion } from "@/lib/analytics"

export function Portfolio() {
  const { locale, t } = useSitePreferences()

  return (
    <section id="proyectos" className="bg-muted/40 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">
            {t.portfolio.eyebrow}
          </p>
          <h2 className="mt-2 text-balance font-heading text-3xl font-bold text-foreground md:text-4xl">
            {t.portfolio.title}
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            {t.portfolio.description}
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {portfolioProjects.map((project) => {
            const copy = project.copy[locale]

            return (
              <article
                key={project.name}
                className="group overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl"
              >
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block aspect-video overflow-hidden bg-secondary"
                  aria-label={`${t.portfolio.visit} ${project.name}`}
                >
                  <Image
                    src={project.image}
                    alt={`${project.name}: ${copy.category}`}
                    width={1200}
                    height={675}
                    loading="eager"
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </a>

                <div className="flex flex-col gap-4 p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                        {copy.category}
                      </p>
                      <h3 className="mt-1 font-heading text-xl font-bold text-card-foreground">
                        {project.name}
                      </h3>
                    </div>
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${t.portfolio.visit} ${project.name}`}
                      className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                    >
                      <ExternalLink className="size-4" />
                    </a>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {copy.description}
                  </p>
                  <ul className="flex flex-wrap gap-2" aria-label={t.portfolio.technologies}>
                    {project.technologies.map((technology) => (
                      <li
                        key={technology}
                        className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground"
                      >
                        {technology}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            )
          })}

          <aside className="flex min-h-80 flex-col items-start justify-center rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/10 via-card to-accent p-8">
            <span className="flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <ArrowRight className="size-6" />
            </span>
            <h3 className="mt-6 font-heading text-2xl font-bold text-foreground">
              {t.portfolio.ctaTitle}
            </h3>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
              {t.portfolio.ctaDescription}
            </p>
            <a
              href={whatsappLink(t.portfolio.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppConversion("portfolio")}
              className={buttonVariants({ size: "lg", className: "mt-6" })}
            >
              {t.portfolio.ctaAction}
              <ArrowRight className="size-4" />
            </a>
          </aside>
        </div>
      </div>
    </section>
  )
}
