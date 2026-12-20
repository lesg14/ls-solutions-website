"use client"

import { useEffect, useRef, useState } from "react"
import { Star } from "lucide-react"
import { ReviewForm } from "@/components/review-form"
import { useSitePreferences } from "@/components/site-preferences"
import { loadReviews, reviewServices, type Review } from "@/lib/reviews"

export function Testimonials() {
  const { locale, t } = useSitePreferences()
  // null until the reviews load; the section stays hidden if they are unavailable.
  const [reviews, setReviews] = useState<Review[] | null>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const isReady = reviews !== null

  useEffect(() => {
    let cancelled = false

    loadReviews()
      .then((loaded) => {
        if (!cancelled) setReviews(loaded)
      })
      .catch((error) => console.error("Reviews load failed", error))

    return () => {
      cancelled = true
    }
  }, [])

  // The section does not exist when the browser resolves a shared /#testimonios link.
  useEffect(() => {
    if (isReady && window.location.hash === "#testimonios") {
      sectionRef.current?.scrollIntoView()
    }
  }, [isReady])

  if (!reviews) return null

  const dateFormatter = new Intl.DateTimeFormat(locale, {
    dateStyle: "long",
    timeZone: "America/Bogota",
  })

  return (
    <section
      ref={sectionRef}
      id="testimonios"
      className="scroll-mt-16 bg-background py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">
            {t.testimonials.eyebrow}
          </p>
          <h2 className="mt-2 text-balance font-heading text-3xl font-bold text-foreground md:text-4xl">
            {t.testimonials.title}
          </h2>
          {reviews.length === 0 && (
            <p className="mt-4 text-muted-foreground">{t.testimonials.empty}</p>
          )}
        </div>

        {reviews.length > 0 && (
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review) => (
              <figure
                key={review.id}
                className="flex min-w-0 flex-col gap-4 rounded-2xl border border-border bg-card p-6"
              >
                <div
                  role="img"
                  aria-label={`${t.testimonials.form.rating}: ${review.rating}/5`}
                  className="flex gap-0.5"
                >
                  {[1, 2, 3, 4, 5].map((value) => (
                    <Star
                      key={value}
                      className={`size-5 ${value <= review.rating ? "fill-brand-orange text-brand-orange" : "text-muted-foreground/40"}`}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <blockquote className="flex-1 whitespace-pre-line text-sm leading-relaxed text-card-foreground wrap-anywhere">
                  {review.comment}
                </blockquote>
                <figcaption className="text-sm wrap-anywhere">
                  <span className="block font-semibold text-card-foreground">{review.name}</span>
                  <span className="block text-muted-foreground">
                    {t.contact.serviceOptions[reviewServices.indexOf(review.service)]}
                  </span>
                  <time dateTime={review.created_at} className="text-xs text-muted-foreground">
                    {dateFormatter.format(new Date(review.created_at))}
                  </time>
                </figcaption>
              </figure>
            ))}
          </div>
        )}

        <ReviewForm onPublished={(review) => setReviews((current) => [review, ...(current ?? [])])} />
      </div>
    </section>
  )
}
