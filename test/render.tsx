import { render, type RenderOptions } from "@testing-library/react"
import type { ReactElement, ReactNode } from "react"
import { SitePreferencesProvider } from "@/components/site-preferences"

export function renderWithPreferences(ui: ReactElement, options?: RenderOptions) {
  function Wrapper({ children }: { children: ReactNode }) {
    return <SitePreferencesProvider>{children}</SitePreferencesProvider>
  }

  return render(ui, { wrapper: Wrapper, ...options })
}
