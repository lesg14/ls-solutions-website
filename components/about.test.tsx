import { screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { About } from "./about"
import { renderWithPreferences } from "@/test/render"

describe("About", () => {
  it("presents the company information and differentiators", () => {
    renderWithPreferences(<About />)

    expect(screen.getByRole("heading", { name: "Tu aliado tecnológico de confianza" })).toBeInTheDocument()
    expect(screen.getAllByRole("listitem")).toHaveLength(4)
    expect(screen.getByRole("img", { name: /espacio de trabajo/i })).toHaveAttribute(
      "src",
      "/images/workspace.png",
    )
  })
})
