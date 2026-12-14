import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import NotFound from "./not-found"

describe("NotFound", () => {
  it("provides recovery links for an unknown route", () => {
    render(<NotFound />)

    expect(screen.getByRole("heading", { name: "Página no encontrada" })).toBeInTheDocument()
    expect(screen.getByRole("link", { name: "Ir al inicio" })).toHaveAttribute("href", "/")
    expect(screen.getByRole("link", { name: "Ver servicios" })).toHaveAttribute(
      "href",
      "/#servicios",
    )
  })
})
