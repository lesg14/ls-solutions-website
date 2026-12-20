"use client"

import Link from "next/link"
import { AlertTriangle, ArrowLeft, RotateCcw } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { useSitePreferences } from "@/components/site-preferences"

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  const { t } = useSitePreferences()

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-16">
      <section className="w-full max-w-xl rounded-3xl border border-border bg-card p-8 text-center shadow-xl md:p-12">
        <span className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
          <AlertTriangle className="size-8" />
        </span>
        <p className="mt-6 text-sm font-semibold uppercase tracking-widest text-primary">
          LS Solutions
        </p>
        <h1 className="mt-3 font-heading text-3xl font-bold md:text-4xl">
          {t.errorPage.title}
        </h1>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          {t.errorPage.description}
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button type="button" onClick={reset} className={buttonVariants({ size: "lg" })}>
            <RotateCcw className="size-4" />
            {t.errorPage.retry}
          </button>
          <Link
            href="/"
            className={buttonVariants({ size: "lg", variant: "outline" })}
          >
            <ArrowLeft className="size-4" />
            {t.actions.backHome}
          </Link>
        </div>
      </section>
    </main>
  )
}
