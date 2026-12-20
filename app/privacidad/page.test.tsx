import { screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import PrivacyPage, { metadata } from "./page"
import { renderWithPreferences } from "@/test/render"

describe("PrivacyPage", () => {
  it("explains contact, analytics, local preferences and third parties", () => {
    renderWithPreferences(<PrivacyPage />)

    expect(screen.getByRole("heading", { name: "Política de privacidad", level: 1 })).toBeInTheDocument()
    expect(screen.getByRole("heading", { name: "2. Datos del formulario de contacto" })).toBeInTheDocument()
    expect(screen.getByRole("heading", { name: "3. Analítica y preferencias" })).toBeInTheDocument()
    expect(screen.getByRole("heading", { name: "4. Catálogo y terceros" })).toBeInTheDocument()
    expect(screen.getByRole("heading", { name: "5. Reseñas de clientes" })).toBeInTheDocument()
  })

  it("uses the saved language", async () => {
    window.localStorage.setItem("ls-locale", "en")
    renderWithPreferences(<PrivacyPage />)

    expect(await screen.findByRole("heading", { name: "Privacy policy" })).toBeInTheDocument()
  })

  it("declares its own canonical URL", () => {
    expect(metadata.alternates?.canonical).toBe("/privacidad")
  })
})
