import { screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { Faq } from "./faq"
import { renderWithPreferences } from "@/test/render"

describe("Faq", () => {
  it("renders every question collapsed with its answer", () => {
    renderWithPreferences(<Faq />)

    const questions = document.querySelectorAll("details")
    expect(questions).toHaveLength(7)
    questions.forEach((question) => expect(question).not.toHaveAttribute("open"))
    expect(screen.getByText("¿Cómo solicito un servicio?")).toBeInTheDocument()
  })
})
