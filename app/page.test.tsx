import { screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import Page from "./page"
import { renderWithPreferences } from "@/test/render"

describe("Page", () => {
  it("composes all public landing-page sections and the floating contact action", () => {
    renderWithPreferences(<Page />)

    expect(screen.getByRole("banner")).toBeInTheDocument()
    expect(document.querySelector("#servicios")).toBeInTheDocument()
    expect(document.querySelector("#proyectos")).toBeInTheDocument()
    expect(document.querySelector("#nosotros")).toBeInTheDocument()
    expect(document.querySelector("#contacto")).toBeInTheDocument()
    expect(screen.getByRole("contentinfo")).toBeInTheDocument()
    expect(screen.getByRole("link", { name: "Escríbenos por WhatsApp" })).toHaveAttribute(
      "href",
      expect.stringContaining("https://wa.me/"),
    )
  })
})
