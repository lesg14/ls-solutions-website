import { screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { Services } from "./services"
import { renderWithPreferences } from "@/test/render"

describe("Services", () => {
  it("renders all services and connects web development to the portfolio", () => {
    renderWithPreferences(<Services />)

    expect(screen.getAllByRole("article")).toHaveLength(8)
    expect(screen.getByRole("heading", { name: "Desarrollo de páginas web" })).toBeInTheDocument()
    expect(screen.getByRole("link", { name: "Ver proyectos" })).toHaveAttribute("href", "#proyectos")
    expect(screen.getByRole("link", { name: "Pedir asesoría gratis" })).toHaveAttribute(
      "href",
      expect.stringContaining("https://wa.me/"),
    )
  })
})
