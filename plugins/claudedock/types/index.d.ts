// ClaudeDock's session state: the prompt queue drawn above the prompt.

export type QueuedPrompt = { id: string; text: string }

declare module 'claude-code' {
  interface PluginState {
    claudedock: {
      // Prompts waiting their turn, first runs next.
      queue: QueuedPrompt[]
      // Paused queues don't start the next prompt when Claude finishes.
      isPaused: boolean
      // The main turn running now, or null when Claude is idle.
      turnId: string | null
      // A "Now" press stopped this turn; its prompt is already on the way.
      isJumping: boolean
    }
  }
}
