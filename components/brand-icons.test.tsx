import { render } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { FacebookIcon, InstagramIcon, WhatsappIcon } from "./brand-icons"

describe("brand icons", () => {
  it.each([
    ["WhatsApp", WhatsappIcon],
    ["Instagram", InstagramIcon],
    ["Facebook", FacebookIcon],
  ])("renders the %s icon as a decorative SVG", (_name, Icon) => {
    const { container } = render(<Icon className="icon-class" />)
    const icon = container.querySelector("svg")

    expect(icon).toHaveAttribute("aria-hidden", "true")
    expect(icon).toHaveClass("icon-class")
  })
})
