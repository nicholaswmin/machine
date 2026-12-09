import { once } from 'node:events'
import { JSDOM } from 'jsdom'

async function fixture(markup, { component = 'state-machine.html' } = {}) {
  const dom = new JSDOM(`<!doctype html>
    <script src="vendor/polymer/webcomponents.js" shadow="native"></script>
    <link rel="import" href="${component}">
    <body>${markup}</body>`, {
    url: new URL('../../../', import.meta.url).href,
    resources: 'usable',
    runScripts: 'dangerously'
  })
  const { window } = dom

  try {
    if (!window.CustomElements?.ready)
      await once(window, 'WebComponentsReady', { signal: AbortSignal.timeout(3000) })

    return window
  } catch (error) {
    window.close()
    throw error
  }
}

export { JSDOM, fixture }
