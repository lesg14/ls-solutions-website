import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"
import { Button, buttonVariants } from "./button"

describe("Button", () => {
  it("forwards interactions and accessibility props", async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    render(
      <Button variant="secondary" size="lg" aria-label="Guardar" onClick={onClick}>
        Guardar cambios
      </Button>,
    )

    await user.click(screen.getByRole("button", { name: "Guardar" }))

    expect(onClick).toHaveBeenCalledOnce()
    expect(screen.getByRole("button", { name: "Guardar" })).toHaveAttribute(
      "data-slot",
      "button",
    )
  })

  it("creates stable variant classes", () => {
    const classes = buttonVariants({ variant: "destructive", size: "icon", className: "custom" })

    expect(classes).toContain("text-destructive")
    expect(classes).toContain("size-8")
    expect(classes).toContain("custom")
  })
})
