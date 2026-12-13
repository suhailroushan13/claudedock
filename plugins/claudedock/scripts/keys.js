'use strict';
// Claude Code keybindings for the prompt queue, in ~/.claude/keybindings.json:
//   Ctrl+Z      (Chat)        chat:queueSubmit   puts the prompt in the queue
//   Meta+M      (Chat)        chat:cycleMode     permission modes (Shift+Tab, Claude
//                                                Code's default, still cycles them too)
//   Ctrl+Enter  (AbovePrompt) abovePrompt:press  presses the picked queue button
// Ctrl+Z normally suspends Claude Code (SIGTSTP) in macOS/Linux terminals; this
// binding replaces that inside the prompt box.
// Tab stays Claude Code's own: it accepts the dim suggestion and autocomplete.
// Ctrl+Enter in the prompt box is Claude Code's own chat:sendNow (send right away).
// A key you already bound yourself is left alone, and remove() only takes out
// bindings that still say what we put there.

const L = require('./lib');
const { fs, path, CLAUDE_DIR } = L;

const KEYBINDINGS_FILE = path.join(CLAUDE_DIR, 'keybindings.json');
const OURS = [
  { context: 'Chat', key: 'ctrl+z', action: 'chat:queueSubmit' },
  { context: 'Chat', key: 'meta+m', action: 'chat:cycleMode' },
  { context: 'AbovePrompt', key: 'ctrl+enter', action: 'abovePrompt:press' },
];
// Bindings older ClaudeDock versions wrote: taken out on setup and on remove.
const LEGACY = [
  { context: 'Chat', key: 'tab', action: 'chat:queueSubmit' },
  { context: 'Chat', key: 'shift+tab', action: 'chat:queueSubmit' },
];

const has = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);

// Throws (instead of starting over) when the file exists but can't be read as
// keybindings, so we never overwrite someone's shortcuts.
function readKeybindings() {
  const fresh = {
    $schema: 'https://www.schemastore.org/claude-code-keybindings.json',
    $docs: 'https://code.claude.com/docs/en/keybindings',
    bindings: [],
  };
  if (!fs.existsSync(KEYBINDINGS_FILE)) return fresh;
  const raw = fs.readFileSync(KEYBINDINGS_FILE, 'utf8');
  if (!raw.trim()) return fresh;
  let data;
  try {
    data = JSON.parse(raw);
  } catch (err) {
    throw new Error(`${KEYBINDINGS_FILE} is not valid JSON (${err.message})`);
  }
  if (!data || !Array.isArray(data.bindings)) throw new Error(`${KEYBINDINGS_FILE} has no "bindings" array`);
  return data;
}

// Written in place (not tmp+rename) so a symlinked keybindings.json stays a symlink.
function writeKeybindings(data) {
  fs.mkdirSync(CLAUDE_DIR, { recursive: true });
  fs.writeFileSync(KEYBINDINGS_FILE, JSON.stringify(data, null, 2) + '\n');
}

const blocksFor = (data, context) =>
  data.bindings.filter((b) => b && b.context === context && b.bindings && typeof b.bindings === 'object');

// Deletes the listed bindings where they still say what we put there, and any
// block left empty by that. Returns whether anything changed.
function dropBindings(data, list) {
  const touched = new Set();
  for (const { context, key, action } of list) {
    for (const block of blocksFor(data, context)) {
      if (block.bindings[key] === action) {
        delete block.bindings[key];
        touched.add(block);
      }
    }
  }
  data.bindings = data.bindings.filter((b) => !(touched.has(b) && !Object.keys(b.bindings).length));
  return touched.size > 0;
}

function install() {
  let data;
  try {
    data = readKeybindings();
  } catch (err) {
    return `skipped, ${err.message}. Fix it and run claudedock:setup again`;
  }

  let changed = dropBindings(data, LEGACY);
  const kept = [];
  for (const { context, key, action } of OURS) {
    const blocks = blocksFor(data, context);
    const bound = blocks.find((b) => has(b.bindings, key));
    if (bound) {
      if (bound.bindings[key] !== action) kept.push(`${key} (you bound it to ${bound.bindings[key]})`);
      continue;
    }
    if (blocks.length) blocks[0].bindings[key] = action;
    else data.bindings.push({ context, bindings: { [key]: action } });
    changed = true;
  }
  if (changed) writeKeybindings(data);

  // chat:queueSubmit keeps Claude Code's default ctrl+x enter either way.
  const chat = blocksFor(data, 'Chat');
  const queueKey = chat.some((b) => b.bindings['ctrl+z'] === 'chat:queueSubmit') ? 'Ctrl+Z' : 'Ctrl+X Enter';
  const modeKey = chat.some((b) => b.bindings['meta+m'] === 'chat:cycleMode') ? ', Alt/Option+M cycles modes' : '';
  const summary = `${queueKey} queues a prompt, Tab accepts suggestions, Ctrl+Enter sends now${modeKey}`;
  return kept.length ? `${summary}. Left alone: ${kept.join(', ')}` : summary;
}

function remove() {
  let data;
  try {
    data = readKeybindings();
  } catch {
    return false;
  }

  if (!dropBindings(data, [...OURS, ...LEGACY])) return false;
  if (data.bindings.length) writeKeybindings(data);
  else fs.rmSync(KEYBINDINGS_FILE, { force: true });
  return true;
}

module.exports = { install, remove, KEYBINDINGS_FILE };
