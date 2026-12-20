import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ReviewForm } from "@/components/review-form"

export const metadata: Metadata = {
  title: "Califica nuestro servicio | LS Solutions",
  description: "Comparte tu experiencia con LS Solutions.",
  alternates: { canonical: "/calificar" },
  // Shared directly with customers, so it stays out of search results.
  robots: { index: false, follow: true },
}

export default function ReviewPage() {
  return (
    <main className="min-h-screen bg-background py-10 md:py-16">
      <div className="mx-auto flex max-w-2xl flex-col gap-8 px-4 md:px-6">
        <Link href="/" className="flex w-fit items-center gap-3 self-center">
          <span className="flex size-12 items-center justify-center overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-primary/15">
            <Image
              src="/images/ls-solutions-mark.png"
              alt=""
              width={475}
              height={430}
              className="h-full w-full object-contain p-0.5"
              priority
            />
          </span>
          <span className="font-heading text-xl font-extrabold tracking-tight">
            <span className="text-primary">LS</span> SOLUTIONS
          </span>
        </Link>
        <ReviewForm />
      </div>
    </main>
  )
}
