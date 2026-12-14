import { expect, test } from "@playwright/test"

test("desktop navigation reaches the main sections and privacy policy", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name.includes("mobile"), "Desktop navigation is checked separately")

  await page.goto("/")
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Soporte técnico")
  for (const image of await page.locator("img").all()) {
    await image.scrollIntoViewIfNeeded()
  }
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.screenshot({
    path: "docs/screenshots/desktop-home.png",
    fullPage: true,
    caret: "initial",
  })

  await page.getByRole("navigation", { name: "Navegación principal" })
    .getByRole("link", { name: "Servicios" })
    .click()
  await expect(page).toHaveURL(/#servicios$/)
  await expect(page.locator("#servicios")).toBeInViewport()

  await page.getByRole("link", { name: "Política de privacidad" }).click()
  await expect(page).toHaveURL(/\/privacidad$/)
  await expect(page.getByRole("heading", { name: "Política de privacidad" })).toBeVisible()

})

test("mobile menu opens, navigates and closes", async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.includes("mobile"), "Mobile interaction is checked separately")

  await page.goto("/")
  const menuButton = page.getByRole("button", { name: "Abrir menú" })
  await menuButton.click()

  const mobileNavigation = page.getByRole("navigation", { name: "Navegación móvil" })
  await expect(mobileNavigation).toBeVisible()
  await mobileNavigation.getByRole("link", { name: "Contacto" }).click()

  await expect(page).toHaveURL(/#contacto$/)
  await expect(page.locator("#contacto")).toBeInViewport()
  await expect(mobileNavigation).toBeHidden()

  await page.screenshot({
    path: "docs/screenshots/mobile-contact.png",
    fullPage: true,
    caret: "initial",
  })
})

test("unknown routes display the custom 404 page", async ({ page }) => {
  await page.goto("/ruta-que-no-existe")

  await expect(page.getByRole("heading", { name: "Página no encontrada" })).toBeVisible()
  await expect(page.getByRole("link", { name: "Ir al inicio" })).toHaveAttribute("href", "/")
})
