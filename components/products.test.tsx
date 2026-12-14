import { screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { beforeEach, describe, expect, it, vi } from "vitest"
import ProductsSection from "./products"
import { getSupabaseBrowserClient } from "@/lib/supabase"
import { renderWithPreferences } from "@/test/render"

vi.mock("@/lib/supabase", () => ({
  getSupabaseBrowserClient: vi.fn(),
}))

const products = [
  {
    id: "1",
    name: "Auriculares Lenovo RS106",
    category: "Audio",
    price: 89900,
    image_url: "/products/lenovo-rs106.svg",
    in_stock: true,
    description: "Auriculares inalámbricos",
  },
  {
    id: "2",
    name: "Tablet Lenovo M11",
    category: "Equipos",
    price: 899900,
    image_url: "/products/lenovo-tablet.svg",
    in_stock: false,
    description: "Tablet para estudio",
  },
]

function mockProductQuery(result: { data: typeof products | null; error: { message: string } | null }) {
  vi.mocked(getSupabaseBrowserClient).mockReturnValue({
    from: vi.fn(() => ({
      select: vi.fn(() => ({
        order: vi.fn().mockResolvedValue(result),
      })),
    })),
  } as never)
}

describe("ProductsSection", () => {
  beforeEach(() => {
    mockProductQuery({ data: products, error: null })
  })

  it("loads products and filters by category", async () => {
    const user = userEvent.setup()
    renderWithPreferences(<ProductsSection />)

    expect(screen.getByText("Cargando catálogo...")).toBeInTheDocument()
    expect(await screen.findByText("Auriculares Lenovo RS106")).toBeInTheDocument()
    expect(screen.getByText("Tablet Lenovo M11")).toBeInTheDocument()

    await user.click(screen.getByRole("button", { name: "Audio" }))

    expect(screen.getByText("Auriculares Lenovo RS106")).toBeInTheDocument()
    expect(screen.queryByText("Tablet Lenovo M11")).not.toBeInTheDocument()
  })

  it("opens WhatsApp for available products and disables sold-out products", async () => {
    const user = userEvent.setup()
    const openSpy = vi.spyOn(window, "open").mockImplementation(() => null)
    renderWithPreferences(<ProductsSection />)

    await user.click(await screen.findByRole("button", { name: "Consultar" }))

    expect(openSpy).toHaveBeenCalledOnce()
    expect(decodeURIComponent(String(openSpy.mock.calls[0][0]))).toContain(
      "Auriculares Lenovo RS106",
    )
    expect(screen.getByRole("button", { name: "Sin stock" })).toBeDisabled()
  })

  it("shows an explicit error when Supabase cannot load the catalog", async () => {
    const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => undefined)
    mockProductQuery({ data: null, error: { message: "connection failed" } })
    renderWithPreferences(<ProductsSection />)

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "No se pudo cargar el catálogo: connection failed",
    )
    expect(consoleSpy).toHaveBeenCalledWith("Catalog load failed", expect.any(Error))
  })

  it("shows an empty state when there are no products", async () => {
    mockProductQuery({ data: [], error: null })
    renderWithPreferences(<ProductsSection />)

    await waitFor(() => {
      expect(screen.getByText("No hay productos disponibles en esta categoría.")).toBeInTheDocument()
    })
  })
})
