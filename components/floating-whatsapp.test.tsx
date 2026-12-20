import { screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { FloatingWhatsApp } from "./floating-whatsapp"
import { renderWithPreferences } from "@/test/render"

describe("FloatingWhatsApp", () => {
  it("localizes its label and message", async () => {
    window.localStorage.setItem("ls-locale", "en")
    renderWithPreferences(<FloatingWhatsApp />)

    const link = await screen.findByRole("link", { name: "Contact us on WhatsApp" })
    expect(decodeURIComponent(link.getAttribute("href") ?? "")).toContain(
      "more information about your services",
    )
  })
})
