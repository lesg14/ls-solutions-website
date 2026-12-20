import { screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { Availability } from "./availability"
import { renderWithPreferences } from "@/test/render"

describe("Availability", () => {
  it("stays hidden without data", () => {
    const { container } = renderWithPreferences(
      <Availability info={{ coverage: null, hours: null }} />,
    )
    expect(container).toBeEmptyDOMElement()
  })

  it("shows only the values that are available", () => {
    const hours = { es: "Horario de prueba", en: "Test hours", fr: "Horaires de test" }
    renderWithPreferences(<Availability info={{ coverage: null, hours }} />)
    expect(screen.getByText("Horario de prueba")).toBeInTheDocument()
    expect(screen.getAllByRole("listitem")).toHaveLength(1)
  })
})
