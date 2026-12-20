import { screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"
import Page from "./page"
import { renderWithPreferences } from "@/test/render"

vi.mock("@/lib/reviews", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/reviews")>()),
  loadReviews: vi.fn().mockResolvedValue([]),
}))

describe("Page", () => {
  it("composes all public landing-page sections and the floating contact action", async () => {
    renderWithPreferences(<Page />)

    expect(screen.getByRole("banner")).toBeInTheDocument()
    expect(document.querySelector("#servicios")).toBeInTheDocument()
    expect(document.querySelector("#proyectos")).toBeInTheDocument()
    expect(document.querySelector("#nosotros")).toBeInTheDocument()
    expect(await screen.findByRole("heading", { name: "Lo que dicen nuestros clientes" })).toBeInTheDocument()
    expect(screen.getByText(/Cúcuta, Villa del Rosario/)).toBeInTheDocument()
    expect(document.querySelector("#preguntas")).toBeInTheDocument()
    expect(document.querySelector("#productos")).not.toBeInTheDocument()
    expect(document.querySelector("#contacto")).toBeInTheDocument()
    expect(screen.getByRole("contentinfo")).toBeInTheDocument()
    expect(screen.getByRole("link", { name: "Escríbenos por WhatsApp" })).toHaveAttribute(
      "href",
      expect.stringContaining("https://wa.me/"),
    )
  })
})
