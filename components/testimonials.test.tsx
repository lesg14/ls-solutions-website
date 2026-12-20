import { screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { beforeEach, describe, expect, it, vi } from "vitest"
import { Testimonials } from "./testimonials"
import { messages } from "@/lib/i18n"
import { loadReviews, reviewServices, submitReview, type Review } from "@/lib/reviews"
import { renderWithPreferences } from "@/test/render"

vi.mock("@/lib/reviews", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/reviews")>()),
  loadReviews: vi.fn(),
  submitReview: vi.fn(),
}))

const review: Review = {
  id: "1",
  name: "Cliente de prueba",
  service: "web",
  rating: 4,
  comment: "Comentario de prueba",
  created_at: "2026-12-19T15:00:00Z",
}

async function fillForm(user: ReturnType<typeof userEvent.setup>, comment = review.comment) {
  await user.click(await screen.findByRole("radio", { name: "4/5" }))
  await user.type(screen.getByLabelText("Nombre"), review.name)
  await user.selectOptions(screen.getByLabelText("Servicio recibido"), "5")
  await user.type(screen.getByLabelText("Tu opinión"), comment)
  await user.click(screen.getByRole("checkbox"))
  await user.click(screen.getByRole("button", { name: "Publicar reseña" }))
}

describe("Testimonials", () => {
  beforeEach(() => {
    vi.mocked(loadReviews).mockReset().mockResolvedValue([])
    vi.mocked(submitReview).mockReset().mockResolvedValue(review)
  })

  it("has one review service per localized option", () => {
    for (const copy of Object.values(messages)) {
      expect(copy.contact.serviceOptions).toHaveLength(reviewServices.length)
    }
  })

  it("stays hidden when reviews are unavailable", async () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => undefined)
    vi.mocked(loadReviews).mockRejectedValue(new Error("Unavailable"))
    const { container } = renderWithPreferences(<Testimonials />)

    await waitFor(() => expect(errorSpy).toHaveBeenCalled())
    expect(container).toBeEmptyDOMElement()
  })

  it("shows published reviews with their service and rating", async () => {
    vi.mocked(loadReviews).mockResolvedValue([review])
    renderWithPreferences(<Testimonials />)

    expect(await screen.findByRole("figure")).toHaveTextContent("Desarrollo de página web")
    expect(screen.getByRole("img", { name: "Calificación: 4/5" })).toBeInTheDocument()
  })

  it("publishes a review and shows it immediately", async () => {
    const user = userEvent.setup()
    renderWithPreferences(<Testimonials />)
    await fillForm(user)

    expect(submitReview).toHaveBeenCalledWith({
      name: review.name,
      service: "web",
      rating: 4,
      comment: review.comment,
    })
    expect(await screen.findByRole("status")).toHaveTextContent("Gracias")
    expect(screen.getByRole("figure")).toHaveTextContent(review.comment)
    expect(screen.getByLabelText("Tu opinión")).toHaveValue("")
  })

  it("keeps the text when publishing fails", async () => {
    const user = userEvent.setup()
    vi.spyOn(console, "error").mockImplementation(() => undefined)
    vi.mocked(submitReview).mockRejectedValue(new Error("Failure"))
    renderWithPreferences(<Testimonials />)
    await fillForm(user)

    expect(await screen.findByRole("alert")).toBeInTheDocument()
    expect(screen.getByLabelText("Tu opinión")).toHaveValue(review.comment)
    expect(screen.queryByRole("figure")).not.toBeInTheDocument()
  })
})
