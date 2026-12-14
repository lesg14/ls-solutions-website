import { screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { SiteFooter } from "./site-footer"
import { renderWithPreferences } from "@/test/render"

describe("SiteFooter", () => {
  it("shows brand information and external social links", () => {
    renderWithPreferences(<SiteFooter />)

    expect(screen.getByRole("contentinfo")).toHaveTextContent(
      `© ${new Date().getFullYear()} LS Solutions`,
    )
    expect(screen.getByRole("link", { name: "WhatsApp" })).toHaveAttribute(
      "href",
      expect.stringContaining("https://wa.me/"),
    )
    expect(screen.getByRole("link", { name: "Instagram" })).toHaveAttribute(
      "href",
      "https://instagram.com/ls__solutions",
    )
    expect(screen.getByRole("link", { name: "Facebook" })).toHaveAttribute(
      "href",
      expect.stringContaining("facebook.com"),
    )
    expect(screen.getByRole("link", { name: "Política de privacidad" })).toHaveAttribute(
      "href",
      "/privacidad",
    )
  })
})
