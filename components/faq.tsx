"use client"

import { ChevronDown } from "lucide-react"
import { useSitePreferences } from "@/components/site-preferences"

export function Faq() {
  const { t } = useSitePreferences()

  return (
    <section id="preguntas" className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-4 md:px-6">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">{t.faq.eyebrow}</p>
          <h2 className="mt-2 text-balance font-heading text-3xl font-bold text-foreground md:text-4xl">
            {t.faq.title}
          </h2>
        </div>

        <div className="mt-12 flex flex-col gap-3">
          {t.faq.items.map(([question, answer]) => (
            <details key={question} className="group rounded-xl border border-border bg-card">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl p-5 font-medium text-card-foreground [&::-webkit-details-marker]:hidden">
                {question}
                <ChevronDown
                  className="size-5 shrink-0 text-primary transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
