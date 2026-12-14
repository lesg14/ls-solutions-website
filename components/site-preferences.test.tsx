import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"
import { SitePreferencesProvider, useSitePreferences } from "./site-preferences"

function PreferencesProbe() {
  const { locale, setLocale, theme, toggleTheme, t } = useSitePreferences()

  return (
    <div>
      <span>{locale}</span>
      <span>{theme}</span>
      <span>{t.nav.services}</span>
      <button onClick={() => setLocale("fr")}>Français</button>
      <button onClick={toggleTheme}>Theme</button>
    </div>
  )
}

describe("SitePreferencesProvider", () => {
  it("updates language, document metadata and theme", async () => {
    const user = userEvent.setup()
    render(
      <SitePreferencesProvider>
        <PreferencesProbe />
      </SitePreferencesProvider>,
    )

    await user.click(screen.getByRole("button", { name: "Français" }))
    await user.click(screen.getByRole("button", { name: "Theme" }))

    await waitFor(() => {
      expect(screen.getByText("Services")).toBeInTheDocument()
      expect(document.documentElement).toHaveAttribute("lang", "fr")
      expect(document.documentElement).toHaveClass("dark")
    })
  })
})
