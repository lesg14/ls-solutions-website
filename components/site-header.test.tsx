import { screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"
import { SiteHeader } from "./site-header"
import { renderWithPreferences } from "@/test/render"

describe("SiteHeader", () => {
  it("opens and closes the mobile navigation", async () => {
    const user = userEvent.setup()
    renderWithPreferences(<SiteHeader />)

    await user.click(screen.getByRole("button", { name: "Abrir menú" }))
    expect(screen.getByRole("button", { name: "Cerrar menú" })).toHaveAttribute(
      "aria-expanded",
      "true",
    )
    expect(screen.getByRole("navigation", { name: "Navegación móvil" })).toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: "Cerrar menú" }))
    expect(screen.queryByRole("navigation", { name: "Navegación móvil" })).not.toBeInTheDocument()
  })

  it("persists language and theme preferences", async () => {
    const user = userEvent.setup()
    renderWithPreferences(<SiteHeader />)

    await user.selectOptions(screen.getByLabelText("Cambiar idioma"), "en")
    await user.click(screen.getByRole("button", { name: "Change theme" }))

    await waitFor(() => {
      expect(screen.getByText("Services")).toBeInTheDocument()
      expect(document.documentElement).toHaveClass("dark")
      expect(window.localStorage.getItem("ls-locale")).toBe("en")
      expect(window.localStorage.getItem("ls-theme")).toBe("dark")
    })
  })
})
