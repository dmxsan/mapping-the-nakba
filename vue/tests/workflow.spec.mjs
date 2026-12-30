import { test, expect } from '@playwright/test'
import { existsSync } from 'node:fs'
import { join } from 'node:path'

test.beforeEach(async ({ page }) => {
  await page.route('**/*', route => {
    const url = new URL(route.request().url())
    if (url.origin !== 'https://app.test') return route.abort()
    const file = join('dist', url.pathname, url.pathname.endsWith('/') ? 'index.html' : '')
    return existsSync(file) ? route.fulfill({ path: file }) : route.fulfill({ status: 404 })
  })
})

for (const missing of [false, true]) {
  test(`read a timeline event ${missing ? 'without' : 'with'} regional data`, async ({ page }) => {
    if (missing) await page.route('**/data/regions/**', route => route.fulfill({ status: 503 }))
    const region = page.waitForResponse("**/data/regions/**")
    await page.goto('https://app.test/')
    expect((await region).status()).toBe(missing ? 503 : 200)
    const title = page.locator('.summary-active .event-title')
    const initial = await title.innerText()
    await page.getByLabel('Next event', { exact: true }).click()
    await expect(title).not.toHaveText(initial)
    await page.getByRole('button', { name: 'Event details' }).click()
    await expect(page.locator('#event-panel-title')).toHaveText(await title.innerText())
    await expect(page.locator('.event-description')).toHaveText(/\S+/)
    await expect(page.locator('.source-link').first()).toHaveAttribute('href', /^https?:\/\//)
  })
}
