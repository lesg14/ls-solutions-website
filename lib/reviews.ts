// Same order as `contact.serviceOptions` in lib/i18n.ts and same values as supabase/reviews.sql.
export const reviewServices = [
  "maintenance",
  "operating-system",
  "office",
  "components",
  "upgrade",
  "web",
  "automation",
  "advice",
] as const

export type ReviewService = (typeof reviewServices)[number]

export interface NewReview {
  name: string
  service: ReviewService
  rating: number
  comment: string
}

export interface Review extends NewReview {
  id: string
  created_at: string
}

const COLUMNS = "id, name, service, rating, comment, created_at"
const MAX_REVIEWS = 9

// Loaded on demand so that Supabase does not delay the first render of the landing page.
async function getClient() {
  const { getSupabaseBrowserClient } = await import("@/lib/supabase")
  return getSupabaseBrowserClient()
}

export async function loadReviews(): Promise<Review[]> {
  const supabase = await getClient()
  const { data, error } = await supabase
    .from("reviews")
    .select(COLUMNS)
    .order("created_at", { ascending: false })
    .limit(MAX_REVIEWS)

  if (error) throw new Error(error.message)
  return data as Review[]
}

export async function submitReview(review: NewReview): Promise<Review> {
  const supabase = await getClient()
  const { data, error } = await supabase.from("reviews").insert(review).select(COLUMNS).single()

  if (error) throw new Error(error.message)
  return data as Review
}
