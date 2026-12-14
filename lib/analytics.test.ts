import { describe, expect, it, vi } from "vitest"
import { track } from "@vercel/analytics"
import { trackCatalogError, trackWhatsAppConversion } from "./analytics"

vi.mock("@vercel/analytics", () => ({
  track: vi.fn(),
}))

describe("analytics", () => {
  it("tracks the WhatsApp source without collecting form contents", () => {
    trackWhatsAppConversion("contact-form", "Desarrollo de página web")

    expect(track).toHaveBeenCalledWith("WhatsApp conversion", {
      source: "contact-form",
      detail: "Desarrollo de página web",
    })
  })

  it("reports catalog errors to the console and analytics", () => {
    const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => undefined)
    const error = new Error("Supabase unavailable")

    trackCatalogError(error)

    expect(consoleSpy).toHaveBeenCalledWith("Catalog load failed", error)
    expect(track).toHaveBeenCalledWith("Catalog load failed", {
      error: "Supabase unavailable",
    })
  })
})
