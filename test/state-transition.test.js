import { test } from 'node:test'
import { fixture } from './utils/jsdom/index.js'

test('<state-transition>', async t => {
  await t.beforeEach(async t => {
    t.window = await fixture('<state-transition></state-transition>', {
      component: 'state-transition.html'
    })
  })

  await t.afterEach(t => t.window.close())

  await t.test('registers when imported on its own', t => {
    const transition = t.window.document.querySelector('state-transition')

    t.assert.strictEqual(transition.is, 'state-transition')
  })
})
