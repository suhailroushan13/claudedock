import type { On } from 'claude-code'
import { describe, expect, test } from 'claude-code/testing'

import { decide, oneLine, queuedNotice, rowLabel, statusText } from '../hooks/queue'
import type { Submission } from '../hooks/queue'

const TAB_WHILE_BUSY: Submission = {
  text: 'update the README',
  wait: true,
  originKind: 'composer',
  hasAttachments: false,
  isBusy: true,
  queueLength: 0,
  isPaused: false,
}

describe('decide', () => {
  test('Ctrl+Z while Claude works queues the prompt', () => {
    expect(decide(TAB_WHILE_BUSY)).toBe('queue')
  })

  test('Ctrl+Z behind a waiting queue queues, even when idle', () => {
    expect(decide({ ...TAB_WHILE_BUSY, isBusy: false, queueLength: 2 })).toBe('queue')
  })

  test('Ctrl+Z on a paused queue queues, so prompts can be stacked up', () => {
    expect(decide({ ...TAB_WHILE_BUSY, isBusy: false, isPaused: true })).toBe('queue')
  })

  test('Ctrl+Z with nothing running and nothing waiting runs at once', () => {
    expect(decide({ ...TAB_WHILE_BUSY, isBusy: false })).toBe('pass')
  })

  test('Enter and ctrl+enter are never queued', () => {
    expect(decide({ ...TAB_WHILE_BUSY, wait: false, queueLength: 3 })).toBe('pass')
  })

  test('prompts that are not typed by the person pass', () => {
    expect(decide({ ...TAB_WHILE_BUSY, originKind: 'plugin' })).toBe('pass')
    expect(decide({ ...TAB_WHILE_BUSY, originKind: 'task-notification' })).toBe('pass')
  })

  test('slash commands and images go to the native queue', () => {
    expect(decide({ ...TAB_WHILE_BUSY, text: '  /compact' })).toBe('pass')
    expect(decide({ ...TAB_WHILE_BUSY, hasAttachments: true })).toBe('pass')
  })
})

describe('text', () => {
  test('oneLine folds whitespace', () => {
    expect(oneLine('  fix the\n\n  tests\tplease ')).toBe('fix the tests please')
  })

  test('notices and status say what happens next', () => {
    expect(queuedNotice(2, false)).toBe('ClaudeDock queued it as #2. It runs when Claude finishes.')
    expect(queuedNotice(1, true)).toContain('paused')
    expect(statusText(3, false, true)).toBe('3 waiting · #1 runs when Claude finishes')
    expect(statusText(1, true, true)).toBe('1 waiting · paused, press Resume to go on')
    expect(statusText(1, false, false)).toBe('1 waiting · #1 starts now')
  })

  test('row labels mark the next prompt and the rest as waiting', () => {
    expect(rowLabel(0, false)).toBe('next ▸')
    expect(rowLabel(0, true)).toBe('paused')
    expect(rowLabel(1, false)).toBe('waiting')
    expect(rowLabel(4, true)).toBe('waiting')
  })
})

const BAND = {
  component: 'AbovePrompt',
  props: {
    hasSurvey: false,
    isWorking: true,
    maxRows: 20,
    bodyColumns: 100,
    scroll: { offset: 0, bodyRows: 19 },
    view: {},
  },
} as const

// Stands in for the engine beneath the plugin: an empty band.
const engineBand = (on: On) =>
  on('ui.render', { component: 'AbovePrompt' }, ($, e) => {
    const { Box } = $.ui.resolve(e)
    return <Box />
  })

// The queue itself lives in the plugin's session state, which only the plugin
// writes (a test can't seed it), so the filled band is checked in a live session.
describe('band', () => {
  test('draws nothing while the queue is empty', async ($, on) => {
    engineBand(on)
    for (const surface of ['terminal', 'desktop'] as const) {
      const ui = await $.ui.mount({ plugin: 'claudedock', surface, ...BAND })
      expect(await ui.find({ type: 'Text', text: /waiting/ })).toBeUndefined()
      await ui.unmount()
    }
  })
})
