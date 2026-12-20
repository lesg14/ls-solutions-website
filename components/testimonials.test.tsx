import { screen, waitFor } from "@testing-library/react"
import { beforeEach, describe, expect, it, vi } from "vitest"
import { Testimonials } from "./testimonials"
import { loadReviews } from "@/lib/reviews"
import { renderWithPreferences } from "@/test/render"

vi.mock("@/lib/reviews", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/reviews")>()),
  loadReviews: vi.fn(),
}))

describe("Testimonials", () => {
  beforeEach(() => {
    vi.mocked(loadReviews).mockReset()
  })

  it("stays hidden when reviews are unavailable", async () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => undefined)
    vi.mocked(loadReviews).mockRejectedValue(new Error("Unavailable"))
    const { container } = renderWithPreferences(<Testimonials />)

    await waitFor(() => expect(errorSpy).toHaveBeenCalled())
    expect(container).toBeEmptyDOMElement()
  })

  it("shows published reviews with their service and rating", async () => {
    vi.mocked(loadReviews).mockResolvedValue([
      {
        id: "1",
        name: "Cliente de prueba",
        service: "web",
        rating: 4,
        comment: "Comentario de prueba",
        created_at: "2026-12-19T15:00:00Z",
      },
    ])
    renderWithPreferences(<Testimonials />)

    expect(await screen.findByRole("figure")).toHaveTextContent("Desarrollo de página web")
    expect(screen.getByRole("img", { name: "Calificación: 4/5" })).toBeInTheDocument()
  })
})
