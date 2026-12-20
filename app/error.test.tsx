import { screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import ErrorPage from "./error"
import { renderWithPreferences } from "@/test/render"

describe("ErrorPage", () => {
  it("allows the user to retry or return home", async () => {
    const user = userEvent.setup()
    const reset = vi.fn()
    renderWithPreferences(<ErrorPage error={new Error("Failure")} reset={reset} />)

    expect(screen.getByRole("heading", { name: "No pudimos completar la carga" })).toBeInTheDocument()
    await user.click(screen.getByRole("button", { name: "Reintentar" }))
    expect(reset).toHaveBeenCalledOnce()
    expect(screen.getByRole("link", { name: "Volver al inicio" })).toHaveAttribute("href", "/")
  })
})
