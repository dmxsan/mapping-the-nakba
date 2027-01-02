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

test('timeline camera retains its flight when the browser reports reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.route('**/styles/positron', route => route.fulfill({
    json: { version: 8, sources: {}, layers: [], glyphs: 'https://app.test/fonts/{fontstack}/{range}.pbf' }
  }))
  await page.goto('https://app.test/')
  await page.locator('.region-label').first().waitFor()
  const next = page.getByLabel('Next event', { exact: true })
  await next.click() // Nakba to Six-Day War

  const positions = await page.locator('.region-label').first().evaluate(async label => {
    const samples = new Set()
    const start = performance.now()
    while (performance.now() - start < 1500) {
      const { x, y } = label.getBoundingClientRect()
      samples.add([Math.round(x), Math.round(y)].join(','))
      await new Promise(requestAnimationFrame)
    }
    return samples.size
  })
  expect(positions).toBeGreaterThan(3)
})

test('show regional outlines and follow the timeline without WebGL', async ({ page }) => {
  await page.addInitScript(() => {
    const getContext = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      return type.startsWith('webgl') ? null : getContext.call(this, type, ...args)
    }
  })
  await page.goto('https://app.test/')
  const map = page.getByRole('img', { name: 'Regional map of Palestine' })
  await expect(map.locator('path')).toHaveCount(2)
  const point = map.locator('circle').last()
  const initial = await point.getAttribute('cx')
  await page.getByLabel('Next event', { exact: true }).click()
  await expect(map.locator('path')).toHaveCount(3)
  await expect(point).not.toHaveAttribute('cx', initial)
})
