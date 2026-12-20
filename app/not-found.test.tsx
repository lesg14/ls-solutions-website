import { screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import NotFound from "./not-found"
import { renderWithPreferences } from "@/test/render"

describe("NotFound", () => {
  it("provides recovery links for an unknown route", () => {
    renderWithPreferences(<NotFound />)

    expect(screen.getByRole("heading", { name: "Página no encontrada" })).toBeInTheDocument()
    expect(screen.getByRole("link", { name: "Ir al inicio" })).toHaveAttribute("href", "/")
    expect(screen.getByRole("link", { name: "Ver servicios" })).toHaveAttribute(
      "href",
      "/#servicios",
    )
  })

  it("uses the saved language", async () => {
    window.localStorage.setItem("ls-locale", "en")
    renderWithPreferences(<NotFound />)

    expect(await screen.findByRole("heading", { name: "Page not found" })).toBeInTheDocument()
  })
})
