import { screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { beforeEach, describe, expect, it, vi } from "vitest"
import ReviewPage, { metadata } from "./page"
import { messages } from "@/lib/i18n"
import { reviewServices, submitReview } from "@/lib/reviews"
import { renderWithPreferences } from "@/test/render"

vi.mock("@/lib/reviews", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/reviews")>()),
  submitReview: vi.fn(),
}))

const comment = "Comentario de prueba"

async function fillForm() {
  const user = userEvent.setup()
  await user.click(screen.getByRole("radio", { name: "4/5" }))
  await user.type(screen.getByLabelText("Nombre"), "Cliente de prueba")
  await user.selectOptions(screen.getByLabelText("Servicio recibido"), "5")
  await user.type(screen.getByLabelText("Tu opinión"), comment)
  await user.click(screen.getByRole("checkbox"))
  await user.click(screen.getByRole("button", { name: "Publicar reseña" }))
}

describe("ReviewPage", () => {
  beforeEach(() => {
    vi.mocked(submitReview).mockReset().mockResolvedValue(undefined)
  })

  it("stays out of search results", () => {
    expect(metadata.robots).toMatchObject({ index: false })
  })

  it("has one review service per localized option", () => {
    for (const copy of Object.values(messages)) {
      expect(copy.contact.serviceOptions).toHaveLength(reviewServices.length)
    }
  })

  it("publishes the review and links to it on the landing page", async () => {
    renderWithPreferences(<ReviewPage />)
    await fillForm()

    expect(submitReview).toHaveBeenCalledWith({
      name: "Cliente de prueba",
      service: "web",
      rating: 4,
      comment,
    })
    expect(await screen.findByRole("status")).toHaveTextContent("Gracias")
    expect(screen.getByRole("link", { name: "Ver mi reseña en el sitio" })).toHaveAttribute(
      "href",
      "/#testimonios",
    )
  })

  it("keeps the text when publishing fails", async () => {
    vi.spyOn(console, "error").mockImplementation(() => undefined)
    vi.mocked(submitReview).mockRejectedValue(new Error("Failure"))
    renderWithPreferences(<ReviewPage />)
    await fillForm()

    expect(await screen.findByRole("alert")).toBeInTheDocument()
    expect(screen.getByLabelText("Tu opinión")).toHaveValue(comment)
  })
})
