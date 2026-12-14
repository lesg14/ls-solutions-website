import { screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { Hero } from "./hero"
import { renderWithPreferences } from "@/test/render"

describe("Hero", () => {
  it("renders the main offer and primary actions", () => {
    renderWithPreferences(<Hero />)

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Soporte técnico y soluciones digitales para tu equipo y tu negocio",
      }),
    ).toBeInTheDocument()
    expect(screen.getByRole("link", { name: "Solicitar servicio" })).toHaveAttribute(
      "href",
      expect.stringContaining("https://wa.me/"),
    )
    expect(screen.getByRole("link", { name: "Ver servicios" })).toHaveAttribute(
      "href",
      "#servicios",
    )
    expect(screen.getByText("8+")).toBeInTheDocument()
  })
})
