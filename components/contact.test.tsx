import { screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import { Contact } from "./contact"
import { renderWithPreferences } from "@/test/render"
import { trackWhatsAppConversion } from "@/lib/analytics"

vi.mock("@/lib/analytics", () => ({
  trackWhatsAppConversion: vi.fn(),
}))

describe("Contact", () => {
  it("builds and opens a WhatsApp request from the form", async () => {
    const user = userEvent.setup()
    const openSpy = vi.spyOn(window, "open").mockImplementation(() => null)
    renderWithPreferences(<Contact />)

    await user.type(screen.getByLabelText("Nombre"), "Luis")
    await user.selectOptions(screen.getByLabelText("Servicio de interés"), "5")
    await user.type(screen.getByLabelText("Mensaje (opcional)"), "Necesito una cotización")
    await user.click(screen.getByRole("button", { name: "Enviar por WhatsApp" }))

    await waitFor(() => expect(openSpy).toHaveBeenCalledOnce())
    const [url] = openSpy.mock.calls[0]
    expect(url).toContain("https://wa.me/")
    expect(decodeURIComponent(String(url))).toContain("soy Luis")
    expect(decodeURIComponent(String(url))).toContain("Desarrollo de página web")
    expect(decodeURIComponent(String(url))).toContain("Necesito una cotización")
    expect(trackWhatsAppConversion).toHaveBeenCalledWith(
      "contact-form",
      "Desarrollo de página web",
    )
  })

  it("exposes direct and social contact links", () => {
    renderWithPreferences(<Contact />)

    expect(screen.getAllByRole("link", { name: /WhatsApp/i }).length).toBeGreaterThan(0)
    expect(screen.getByRole("link", { name: /Instagram/ })).toHaveAttribute(
      "href",
      "https://instagram.com/ls__solutions",
    )
    expect(screen.getByRole("link", { name: /Facebook/ })).toHaveAttribute(
      "href",
      expect.stringContaining("facebook.com"),
    )
  })
})
