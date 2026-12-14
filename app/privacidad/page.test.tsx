import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import PrivacyPage from "./page"

describe("PrivacyPage", () => {
  it("explains contact, analytics, local preferences and third parties", () => {
    render(<PrivacyPage />)

    expect(screen.getByRole("heading", { name: "Política de privacidad", level: 1 })).toBeInTheDocument()
    expect(screen.getByRole("heading", { name: "2. Datos del formulario de contacto" })).toBeInTheDocument()
    expect(screen.getByRole("heading", { name: "3. Analítica y preferencias" })).toBeInTheDocument()
    expect(screen.getByRole("heading", { name: "4. Catálogo y terceros" })).toBeInTheDocument()
  })
})
