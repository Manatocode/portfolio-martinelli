import assert from 'node:assert/strict'
import { mkdir } from 'node:fs/promises'
import { chromium } from 'playwright-core'
import { preview } from 'vite'
import axe from 'axe-core'

const host = '127.0.0.1'
const server = await preview({ preview: { host, port: 4174, strictPort: true } })
const origin = 'http://' + host + ':4174'
let browser
try {
  browser = await chromium.launch({ channel: 'msedge' })
  await mkdir('test-results', { recursive: true })
  for (const width of [320, 390, 768, 1440]) {
    const page = await browser.newPage({
      viewport: { width, height: 900 }, reducedMotion: 'reduce'
    })
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    await page.route('**/*', route => {
      if (new URL(route.request().url()).origin === origin) return route.continue()
      errors.push('Requisição externa')
      return route.abort()
    })
    await page.goto(origin)
    await page.locator('h1').waitFor({ timeout: 5000 })
    await page.screenshot({ path: 'test-results/' + width + '.png', fullPage: true })
    assert.equal(await page.locator('h1').count(), 1)
    assert.equal(await page.innerText('h1'), 'Gabriel Martinelli')
    assert.match(await page.innerText('footer'), /Gabriel de Ramos Martinelli/)
    assert.equal(await page.getByRole('link', { name: 'G Martinelli, início' }).count(), 1)
    assert.equal(await page.locator('#trajetoria p').first().evaluate(p => getComputedStyle(p).textAlign), 'justify')
    assert.match(await page.innerText('#competencias'), /em estudo/i)
    assert.equal(await page.locator('#projetos article').count(), 1)
    assert.equal(await page.locator('#projetos a, #projetos button').count(), 0)
    assert.equal(await page.innerText('#projetos h3'), 'Manato')
    assert.match(await page.innerText('body'), /em desenvolvimento/i)
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    const links = await page.locator('a').all()
    for (const link of links) {
      await page.keyboard.press('Tab')
      assert.ok(await link.evaluate(el => el === document.activeElement &&
        el.matches(':focus-visible') && parseFloat(getComputedStyle(el).outlineWidth) > 0))
    }
    await page.goto(origin + '/?skip')
    await page.keyboard.press('Tab')
    assert.equal(await page.locator(':focus').getAttribute('href'), '#conteudo')
    await page.keyboard.press('Enter')
    await page.waitForURL(origin + '/?skip#conteudo')
    assert.equal(await page.locator(':focus').getAttribute('id'), 'conteudo')
    await page.goto(origin)
    assert.ok(links.length >= 4)
    for (const link of links) {
      const href = await link.getAttribute('href')
      if (href?.startsWith('mailto:')) continue
      assert.match(href, /^#[a-z-]+$/)
      assert.equal(await page.locator(href).count(), 1)
      await link.focus()
      await page.keyboard.press('Enter')
      await page.waitForURL(origin + '/' + href, { timeout: 2000 })
    }
    await page.addScriptTag({ content: axe.source })
    const violations = await page.evaluate(async () =>
      (await window.axe.run()).violations.map(v => [v.id, v.nodes.map(n => n.target)]))
    console.log(width, links.length, 'links', JSON.stringify(violations), errors)
    assert.deepEqual(violations, [])
    assert.deepEqual(errors, [])
    await page.close()
  }
} finally {
  await browser?.close()
  await server.close()
}
