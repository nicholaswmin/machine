import { test } from 'node:test'
import { fixture } from './utils/jsdom/index.js'

test('<state-machine>', async t => {
  await t.beforeEach(async t => {
    t.window = await fixture(`
      <state-machine>
        <state-transition></state-transition>
      </state-machine>
    `)
  })

  await t.afterEach(t => t.window.close())

  await t.test('keeps its transition as a direct child', t => {
    const machine = t.window.document.querySelector('state-machine')
    const transition = t.window.Polymer.dom(machine).children.at(0)

    t.assert.strictEqual(machine.is, 'state-machine')
    t.assert.strictEqual(transition.is, 'state-transition')
  })
})
