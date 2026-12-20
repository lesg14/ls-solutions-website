"use client"

import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { useSitePreferences } from "@/components/site-preferences"
import { privacyCopy } from "@/lib/privacy"
import { siteConfig } from "@/lib/site"

export function PrivacyContent() {
  const { locale, t } = useSitePreferences()
  const copy = privacyCopy[locale]

  return (
    <main className="min-h-screen bg-background py-12 md:py-20">
      <article className="mx-auto max-w-3xl px-4 md:px-6">
        <Link href="/" className={buttonVariants({ variant: "outline" })}>
          <ArrowLeft className="size-4" />
          {t.actions.backHome}
        </Link>

        <header className="mt-10 border-b border-border pb-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">LS Solutions</p>
          <h1 className="mt-2 font-heading text-4xl font-bold">{copy.title}</h1>
          <p className="mt-3 text-sm text-muted-foreground">{copy.updated}</p>
        </header>

        <div className="mt-8 space-y-8 leading-relaxed text-muted-foreground">
          {copy.sections.map((section) => (
            <section key={section.title} className="space-y-3">
              <h2 className="font-heading text-2xl font-semibold text-foreground">{section.title}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}
          <a
            href={siteConfig.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block font-medium text-primary underline underline-offset-4"
          >
            {copy.contactLink}
          </a>
        </div>
      </article>
    </main>
  )
}
