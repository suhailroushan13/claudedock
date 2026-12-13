// Pure helpers for the prompt queue, kept apart from the hooks so tests can
// reach them directly.

export type Submission = {
  text: string
  wait: boolean
  originKind: string
  hasAttachments: boolean
  isBusy: boolean
  queueLength: number
  isPaused: boolean
}

// What happens to a submitted prompt: run it as usual, or hold it in the queue.
// Only the person's own "wait your turn" submit (Ctrl+Z, chat:queueSubmit) is
// queued. Slash commands and prompts with images go to Claude Code's own queue,
// since a prompt resubmitted later loses its attachments.
export function decide(s: Submission): 'pass' | 'queue' {
  if (!s.wait || s.originKind !== 'composer') return 'pass'
  if (s.hasAttachments || s.text.trimStart().startsWith('/')) return 'pass'
  if (!s.isBusy && s.queueLength === 0 && !s.isPaused) return 'pass'
  return 'queue'
}

// The prompt on one line, for a queue row.
export function oneLine(text: string): string {
  return text.replace(/\s+/g, ' ').trim()
}

export function queuedNotice(position: number, isPaused: boolean): string {
  return isPaused
    ? `ClaudeDock queued it as #${position}. The queue is paused: press Resume above the prompt.`
    : `ClaudeDock queued it as #${position}. It runs when Claude finishes.`
}

export function statusText(count: number, isPaused: boolean, isWorking: boolean): string {
  const waiting = `${count} waiting`
  if (isPaused) return `${waiting} · paused, press Resume to go on`
  return isWorking ? `${waiting} · #1 runs when Claude finishes` : `${waiting} · #1 starts now`
}

// The label beside a row's number: what that prompt is waiting for.
export function rowLabel(index: number, isPaused: boolean): string {
  if (index > 0) return 'waiting'
  return isPaused ? 'paused' : 'next ▸'
}

export const HINT =
  'ctrl+z queues · tab accepts the suggestion · ctrl+enter sends now · ctrl+x tab picks a row'
