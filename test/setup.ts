import "@testing-library/jest-dom/vitest"
import { cleanup } from "@testing-library/react"
import { afterEach, vi } from "vitest"
import { createElement, type ImgHTMLAttributes } from "react"

vi.mock("next/image", () => ({
  default: (imageProps: ImgHTMLAttributes<HTMLImageElement> & {
    priority?: boolean
    fill?: boolean
  }) => {
    const { priority, fill, ...props } = imageProps
    void priority
    void fill
    // The test environment intentionally uses a native image because Next's loader is not available.
    return createElement("img", props)
  },
}))

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  window.localStorage.clear()
  document.documentElement.className = ""
})
