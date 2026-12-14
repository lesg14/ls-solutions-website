import { screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"
import { Portfolio } from "./portfolio"
import { portfolioProjects } from "@/lib/portfolio"
import { renderWithPreferences } from "@/test/render"
import { useSitePreferences } from "@/components/site-preferences"

describe("Portfolio", () => {
  it("renders every project with external links and technologies", () => {
    renderWithPreferences(<Portfolio />)

    for (const project of portfolioProjects) {
      expect(screen.getByRole("heading", { name: project.name })).toBeInTheDocument()
      expect(screen.getAllByRole("link", { name: `Visitar ${project.name}` })[0]).toHaveAttribute(
        "href",
        project.href,
      )
    }

    expect(screen.getAllByRole("listitem")).toHaveLength(
      portfolioProjects.reduce((total, project) => total + project.technologies.length, 0),
    )
    expect(screen.getByRole("link", { name: "Hablemos de tu proyecto" })).toHaveAttribute(
      "href",
      expect.stringContaining("https://wa.me/"),
    )
  })

  it("localizes project copy when the selected locale changes", async () => {
    const user = userEvent.setup()
    const { container } = renderWithPreferences(
      <div>
        <LocaleSwitch />
        <Portfolio />
      </div>,
    )

    await user.click(screen.getByRole("button", { name: "Cambiar a inglés" }))

    expect(screen.getByText("Completed projects")).toBeInTheDocument()
    expect(container).toHaveTextContent("School coexistence")
  })
})

function LocaleSwitch() {
  const { setLocale } = useSitePreferences()
  return <button onClick={() => setLocale("en")}>Cambiar a inglés</button>
}
