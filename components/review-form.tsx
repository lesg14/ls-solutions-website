"use client"

import Link from "next/link"
import { useState, type FormEvent } from "react"
import { ArrowRight, CircleCheck, Send, Star } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { useSitePreferences } from "@/components/site-preferences"
import { reviewServices, submitReview } from "@/lib/reviews"

const RATINGS = [1, 2, 3, 4, 5]
const MIN_NAME = 2
const MIN_COMMENT = 10

const fieldClass =
  "rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"

type Status = "idle" | "sending" | "sent" | "incomplete" | "failed"

export function ReviewForm() {
  const { t } = useSitePreferences()
  const copy = t.testimonials.form
  const [rating, setRating] = useState(0)
  const [status, setStatus] = useState<Status>("idle")

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get("name")).trim()
    const comment = String(data.get("comment")).trim()

    // Hidden field that people leave empty and bots tend to fill in.
    if (data.get("review-extra")) return

    if (!rating || name.length < MIN_NAME || comment.length < MIN_COMMENT) {
      setStatus("incomplete")
      return
    }

    setStatus("sending")
    try {
      await submitReview({
        name,
        comment,
        rating,
        service: reviewServices[Number(data.get("service"))],
      })
      setStatus("sent")
    } catch (error) {
      console.error("Review submission failed", error)
      setStatus("failed")
    }
  }

  if (status === "sent") {
    return (
      <div className="flex flex-col items-center gap-6 rounded-2xl border border-border bg-card p-8 text-center">
        <CircleCheck className="size-12 text-primary" aria-hidden="true" />
        <p role="status" className="font-heading text-xl font-semibold text-card-foreground">
          {copy.sent}
        </p>
        <Link href="/#testimonios" className={buttonVariants({ size: "lg" })}>
          {copy.view}
          <ArrowRight className="size-4" />
        </Link>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-5 rounded-2xl border border-border bg-card p-6 md:p-8"
    >
      <div>
        <h1 className="font-heading text-2xl font-bold text-card-foreground">{copy.title}</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{copy.description}</p>
      </div>

      <fieldset>
        <legend className="text-sm font-medium text-card-foreground">{copy.rating}</legend>
        <div className="mt-2 flex gap-1">
          {RATINGS.map((value) => (
            <label
              key={value}
              className="cursor-pointer rounded-md p-1 has-focus-visible:ring-2 has-focus-visible:ring-primary"
            >
              <input
                type="radio"
                name="rating"
                value={value}
                required
                checked={rating === value}
                onChange={() => setRating(value)}
                aria-label={`${value}/5`}
                className="sr-only"
              />
              <Star
                className={`size-7 ${value <= rating ? "fill-brand-orange text-brand-orange" : "text-muted-foreground"}`}
                aria-hidden="true"
              />
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="review-name" className="text-sm font-medium text-card-foreground">
            {copy.name}
          </label>
          <input
            id="review-name"
            name="name"
            type="text"
            required
            minLength={MIN_NAME}
            maxLength={60}
            className={fieldClass}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="review-service" className="text-sm font-medium text-card-foreground">
            {copy.service}
          </label>
          <select id="review-service" name="service" className={fieldClass}>
            {t.contact.serviceOptions.map((option, index) => (
              <option key={option} value={index}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="review-comment" className="text-sm font-medium text-card-foreground">
          {copy.comment}
        </label>
        <textarea
          id="review-comment"
          name="comment"
          rows={4}
          required
          minLength={MIN_COMMENT}
          maxLength={500}
          className={`resize-none ${fieldClass}`}
        />
      </div>

      <div className="hidden" aria-hidden="true">
        <input name="review-extra" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <label className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
        <input type="checkbox" name="consent" required className="mt-1 size-4 shrink-0 accent-primary" />
        <span>
          {copy.consent}{" "}
          <a href="/privacidad" className="font-medium text-primary underline underline-offset-4">
            {t.footer.privacy}
          </a>
        </span>
      </label>

      <button
        type="submit"
        disabled={status === "sending"}
        className={buttonVariants({ size: "lg", className: "w-full" })}
      >
        <Send className="size-4" />
        {status === "sending" ? copy.sending : copy.submit}
      </button>

      {(status === "incomplete" || status === "failed") && (
        <p role="alert" className="text-center text-sm font-medium text-destructive">
          {copy[status]}
        </p>
      )}
    </form>
  )
}
