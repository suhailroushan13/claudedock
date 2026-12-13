import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register } from 'claude-code'

import type { QueuedPrompt } from '../types'
import { HINT, decide, oneLine, queuedNotice, rowLabel, statusText } from './queue'

// Prompt queue. Ctrl+Z (bound to chat:queueSubmit by claudedock:setup) holds
// the prompt in a numbered queue drawn above the prompt box; Tab stays Claude
// Code's own "accept the suggestion". Each queued prompt runs as its
// own turn once Claude finishes the one before. Ctrl+Enter (chat:sendNow)
// still sends right away, skipping the queue.

type Engine = EngineInterface

const queue = atom({ plugin: 'claudedock', key: 'queue' } as const, [])
const isPaused = atom({ plugin: 'claudedock', key: 'isPaused' } as const, false)
const turnId = atom({ plugin: 'claudedock', key: 'turnId' } as const, null)
const isJumping = atom({ plugin: 'claudedock', key: 'isJumping' } as const, false)

// Removes one prompt from the queue (the first when no id is given) and
// returns it, or undefined when it was already gone.
async function take($: Engine, id?: string): Promise<QueuedPrompt | undefined> {
  let taken: QueuedPrompt | undefined
  await update($, queue, list => {
    taken = id === undefined ? list[0] : list.find(p => p.id === id)
    return taken ? list.filter(p => p !== taken) : list
  })
  return taken
}

// Never awaited: $.prompt.submit resolves when that turn starts, and a hook
// awaiting a turn from inside the current one would hang.
function submit($: Engine, prompt: QueuedPrompt): void {
  $.prompt.submit({ text: prompt.text, asUser: true }).catch(() => {
    $.ui.toast('ClaudeDock could not send the queued prompt. It is back in the queue.')
    void update($, queue, list => [prompt, ...list])
  })
}

async function runNext($: Engine): Promise<void> {
  const prompt = await take($)
  if (prompt) submit($, prompt)
}

// "Now": send it at once. If Claude is busy, stop the current turn first,
// the same as pressing Esc and sending it yourself.
async function runNow($: Engine, id: string): Promise<void> {
  const prompt = await take($, id)
  if (!prompt) return
  const running = await read($, turnId)
  if (running) await update($, isJumping, () => true)
  submit($, prompt)
  if (running) await $.turn.abort({ turnId: running })
}

// "Edit": move it back into the prompt box to change it.
async function edit($: Engine, id: string): Promise<void> {
  const box = await $.prompt.read()
  if (box.text.trim()) {
    $.ui.toast('Empty the prompt box first, then press Edit.')
    return
  }
  const prompt = await take($, id)
  if (!prompt) return
  const { isFilled } = await $.prompt.fill({ text: prompt.text })
  if (!isFilled) await update($, queue, list => [prompt, ...list])
}

// Claude Code hands a dropped prompt back to the prompt box. Take it out again
// once it lands, unless the person has already changed it.
function clearReturnedPrompt($: Engine, text: string): void {
  let tries = 0
  const timer = $.clock.every(50, () => {
    tries += 1
    void $.prompt.read().then(box => {
      if (box.text === text) {
        timer.cancel()
        void $.prompt.fill({ text: '' })
      } else if (tries >= 40) {
        timer.cancel()
      }
    })
  })
}

async function togglePause($: Engine): Promise<void> {
  const paused = await update($, isPaused, value => !value)
  if (!paused && (await read($, turnId)) === null) await runNext($)
}

export const register: Register = on => {
  on('prompt.submit', async ($, e, next) => {
    const [list, paused] = await Promise.all([read($, queue), read($, isPaused)])
    const action = decide({
      text: e.text,
      wait: e.wait,
      originKind: e.origin.kind,
      hasAttachments: (e.attachments?.length ?? 0) > 0,
      isBusy: e.turnId !== undefined,
      queueLength: list.length,
      isPaused: paused,
    })
    if (action === 'pass') return next(e)

    const prompt: QueuedPrompt = { id: crypto.randomUUID(), text: e.text }
    const updated = await update($, queue, current => [...current, prompt])
    clearReturnedPrompt($, e.text)
    return { drop: queuedNotice(updated.length, paused) }
  })

  on('turn.start', async ($, e, next) => {
    await update($, turnId, () => e.turnId)
    await update($, isJumping, () => false)
    return next(e)
  })

  on('turn.complete', async ($, e, next) => {
    const result = await next(e)
    if (e.agentId !== undefined) return result

    await update($, turnId, () => null)
    if (await read($, isJumping)) {
      await update($, isJumping, () => false)
      return result
    }
    if ((await read($, queue)).length === 0 || (await read($, isPaused))) return result

    if (e.reason !== 'answer') {
      await update($, isPaused, () => true)
      $.ui.toast(
        e.reason === 'aborted'
          ? 'Queue paused because you stopped Claude. Press Resume above the prompt to go on.'
          : 'Queue paused because the last turn failed. Press Resume above the prompt to go on.',
      )
      return result
    }

    await runNext($)
    return result
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    const list = await read($, queue)
    if (list.length === 0 || e.props.hasSurvey) return next(e)

    const paused = await read($, isPaused)
    const { Box, Button, Text } = $.ui.resolve(e)

    return (
      <Box flexDirection="column" width={e.props.bodyColumns}>
        <Box justifyContent="space-between" gap={1}>
          <Box flexShrink={1}>
            <Text bold color="claude">
              {`⏭ Queue (${list.length})`}
            </Text>
            <Text dimColor wrap="truncate-end">
              {' · '}
              {statusText(list.length, paused, e.props.isWorking)}
            </Text>
          </Box>
          <Box gap={1} flexShrink={0}>
            <Button key="pause" label={paused ? 'Resume' : 'Pause'} onPress={() => togglePause($)} />
            <Button key="clear" label="Clear" onPress={() => update($, queue, () => [])} />
          </Box>
        </Box>
        {list.map((prompt, i) => (
          <Box key={`row:${prompt.id}`} gap={1}>
            <Box width={4} flexShrink={0} justifyContent="flex-end">
              <Text bold={i === 0} color={i === 0 ? 'claude' : undefined} dimColor={i > 0}>
                {`#${i + 1}`}
              </Text>
            </Box>
            <Box width={8} flexShrink={0}>
              <Text color={i === 0 ? 'suggestion' : undefined} dimColor={i > 0}>
                {rowLabel(i, paused)}
              </Text>
            </Box>
            <Box flexGrow={1} flexShrink={1}>
              <Text wrap="truncate-end" dimColor={i > 0}>
                {oneLine(prompt.text)}
              </Text>
            </Box>
            <Box gap={1} flexShrink={0}>
              <Button key={`now:${prompt.id}`} label="Now" onPress={() => runNow($, prompt.id)} />
              <Button key={`edit:${prompt.id}`} label="Edit" onPress={() => edit($, prompt.id)} />
              <Button
                key={`remove:${prompt.id}`}
                label="✕"
                onPress={() => update($, queue, current => current.filter(p => p.id !== prompt.id))}
              />
            </Box>
          </Box>
        ))}
        <Text dimColor wrap="truncate-end">
          {HINT}
        </Text>
      </Box>
    )
  })
}
