# ClaudeDock

**Four tools for [Claude Code](https://code.claude.com) in one plugin:**

- 📊 **Status bar:** model, effort, git branch, session usage and context health, always visible
- ☕ **Keep-awake:** your Claude session keeps running when you close the laptop lid
- 📺 **Side browser:** watch Shorts or Reels, or play Subway Surfers, on the right side while Claude works
- ⏭️ **Prompt queue:** press Ctrl+Z to line up your next prompts while Claude works. They run one after another, and you can see what's next

```
Opus 5.5 xhigh │ ⎇ main │ Session ██████░░░░ 58% ↻ 2h13m │ Context ████████░░ 82% (820k/1M) ⚠ │ claudedock:help
```

---

## Quick start

You need **Claude Code** (run `claude update` to get the latest) and **Node.js 18 or newer** (check with `node -v`, get it from [nodejs.org](https://nodejs.org)). Works on macOS, Windows and Linux.

### Step 1: Go to your project repo

Open a terminal and move into the project you want Claude to work on:

```bash
cd ~/path/to/your-project
```

### Step 2: Start Claude Code

```bash
claude
```

Everything from here on is typed **inside Claude Code**.

### Step 3: Add the ClaudeDock marketplace

```
/plugin marketplace add suhailroushan13/claudedock
```

You should see: `Successfully added marketplace: claudedock`.

### Step 4: Install the plugin

```
/plugin install claudedock@claudedock
```

Choose **Install** in the panel that opens. Pick **User** scope so ClaudeDock works in every project, not only this one.

### Step 5: Reload plugins

```
/reload-plugins
```

This loads the new `claudedock:` commands without restarting Claude Code.

### Step 6: Run setup

```
claudedock:setup
```

This turns on the status bar, creates the keep-awake hotkey and binds **Ctrl+Z** for the prompt queue (Tab still accepts suggestions). You'll see a short summary when it's done.

### Step 7: Send any message

Type `hi`. The status bar appears at the bottom of Claude Code after Claude replies. 🎉

### Step 8: See every command

```
claudedock:help
```

You don't need to remember this one: it's always shown at the right end of the status bar. Type it, or **Cmd+click** (macOS) / **Ctrl+click** (Windows, Linux) it to open the command list in your browser.

### Step 9 (macOS only, recommended)

```
claudedock:awake nopass
```

Keep-awake needs admin rights on macOS. This asks for your password **once**, so toggling it never asks again.

**Done.** Because you installed with User scope, ClaudeDock is now on in every project. You only do these steps once.

---

## Change anything with `claudedock:`

Every ClaudeDock action is a `claudedock:` command. Type it straight into Claude Code like a normal message, **no `/` in front**:

```
claudedock:awake on
claudedock:browse shorts
claudedock:browse default reels
```

> Only Claude Code's own built-in commands, like `/plugin` and `/reload-plugins`, need the `/`. If you like the autocomplete menu, `/claudedock:...` works too.

| Command | What it does |
| --- | --- |
| `claudedock:help` | Show every command with a short description |
| `claudedock:setup` | Install or refresh the status bar and hotkey. Run it again after updating |
| `claudedock:awake` | Toggle keep-awake |
| `claudedock:awake on` / `off` | Turn keep-awake on / off |
| `claudedock:awake status` | Show whether keep-awake is on |
| `claudedock:awake nopass` | macOS: stop asking for your password when toggling |
| `claudedock:browse` | Open your default page (Subway Surfers) on the right side |
| `claudedock:browse <preset>` | `subway`, `games`, `shorts`, `reels`, `youtube`, `tiktok` |
| `claudedock:browse <url>` | Open any website, like `claudedock:browse example.com` |
| `claudedock:browse <x> --pane` / `--window` | Force the terminal pane or the docked window this time |
| `claudedock:browse default <preset or url>` | Change the default page |
| `claudedock:browse mode <auto, pane or window>` | Change the default mode |
| `claudedock:browse list` | Show presets and your current settings |
| `claudedock:remove` | Remove the status bar, hotkey, password rule, browser profile and files |

Built-in Claude Code commands you'll use with it:

| Command | What it does |
| --- | --- |
| `/reload-plugins` | Reload plugins in the current session |
| `/plugin` | Open the plugin manager (browse, enable, disable, uninstall) |

---

## Status bar

| Segment | What it shows |
| --- | --- |
| **Model** | The model you're using, like `Opus 5.5`, `Sonnet 5.5` or `Haiku 4.5` |
| **Effort** | Current effort level: `low` · `medium` · `high` · `xhigh` · `max` (plus `fast` when fast mode is on) |
| **Branch** | Current git branch, like `⎇ main`, when you're inside a git repo. Shows a short commit hash on a detached HEAD, and is hidden outside repos |
| **Session** | How much of your current 5-hour usage session you've used, as a progress bar, plus the time until it resets (`↻ 2h13m`). Green below 50%, yellow below 80%, red above |
| **Context** | Context health: a bar plus the percentage of the context window used, then used/total tokens like `(820k/1M)`. **Green** below 50%, **yellow** below 80%, **red with ⚠** at 80% and above, so you know when to `/compact` or start fresh. Especially handy with 1M context windows |
| **AWAKE** | A yellow badge while keep-awake is on, so you never forget it |
| **Help** | `claudedock:help` at the right end, so anyone can see how to list every command. Type it, or Cmd/Ctrl+click it to open the [command list](#change-anything-with-claudedock) in your browser. Hidden when the row is too full to fit it |

The bar adapts to your terminal width: full bars when wide, shorter bars when medium, plain numbers when narrow.

> **Session** appears only on **Claude Pro / Max** plans, after Claude's first reply in a session. API-key users won't see that part. Everything else works for everyone.

---

## Keep-awake: keep Claude working with the lid closed

Turn keep-awake **ON** before you close the lid or walk away. The computer won't go to sleep, so a long Claude task keeps running and finishes. Turn it **OFF** when you're done.

### Turn it on and off

| How | What to do |
| --- | --- |
| ⌨️ **Hotkey: macOS** | **`Ctrl + Option + Cmd + K`**, works in any app |
| ⌨️ **Hotkey: Windows** | **`Ctrl + Alt + K`**, works anywhere |
| ⌨️ Hotkey: Linux | Bind `node ~/.claude/claudedock/awake.js toggle --notify` in your desktop's keyboard settings |
| Toggle in Claude Code | `claudedock:awake` |
| Turn on | `claudedock:awake on` |
| Turn off | `claudedock:awake off` |
| Check | `claudedock:awake status` |
| From any terminal | `node ~/.claude/claudedock/awake.js on` (or `off`, `toggle`, `status`) |

When you press the hotkey, a notification says **ON** or **OFF**, and the status bar shows the yellow **AWAKE** badge while it's on.

### What it does on each OS

- **macOS:** runs `pmset -a disablesleep 1`, which keeps the Mac awake even with the lid closed on battery. It needs your password, unless you ran `claudedock:awake nopass`. That adds a sudoers rule allowing **only** `pmset -a disablesleep 0` and `pmset -a disablesleep 1`, nothing else. Removing ClaudeDock removes the rule.
- **Windows:** sets *"When I close the lid"* to **Do nothing** and sleep to **Never** (via `powercfg`). Your previous values are saved and **restored when you turn it off**. If you get an access error, run the command once from a terminal opened *as Administrator*.
- **Linux:** holds a `systemd-inhibit` lock for sleep, idle and lid switch. Best effort: some desktops (like GNOME) handle the lid themselves.

The screen still turns off as usual. Only *system sleep* is blocked.

> ⚠️ **Safety:** with keep-awake ON, a closed laptop stays fully running. **Keep the charger plugged in and don't put the laptop in a bag.** It can get hot and drain the battery. Turn it off when the task is done.

---

## Side browser: Shorts, Reels and games next to Claude

Watch something or play a quick game while Claude works, right next to your terminal.

```
claudedock:browse
```

That opens your default page (**Subway Surfers**) on the right side.

| Command | Opens |
| --- | --- |
| `claudedock:browse` | Your default page (Subway Surfers unless you change it) |
| `claudedock:browse subway` | [Subway Surfers](https://poki.com/en/g/subway-surfers) on Poki |
| `claudedock:browse games` | All [Poki](https://poki.com/en) games |
| `claudedock:browse shorts` | YouTube Shorts |
| `claudedock:browse reels` | Instagram Reels (log in once) |
| `claudedock:browse youtube` | YouTube |
| `claudedock:browse tiktok` | TikTok |
| `claudedock:browse example.com` | **Any website**: just type the address |

### Change your defaults

```
claudedock:browse default shorts                                    # a preset...
claudedock:browse default https://poki.com/en/g/temple-run-2        # ...or any URL
claudedock:browse mode auto                                         # auto | pane | window
claudedock:browse list                                              # presets + your settings
```

### Two ways it opens

| Mode | What you get | Best for |
| --- | --- | --- |
| **pane** | A split pane on the right side **inside your terminal**, running [Carbonyl](https://github.com/fathyb/carbonyl), a Chromium browser drawn with terminal characters. Lower resolution, but it lives in your terminal | YouTube Shorts, websites |
| **window** | A slim real browser window (Chrome, Brave or Edge) **docked to the right edge of your screen**. Full quality, sound, logins | Games (Subway Surfers), Reels, HD video |
| **auto** (default) | Games open in a **window**. Everything else opens in a **pane**, or in a window if your terminal can't split | Most people |

Force a mode just once with `--pane` or `--window`:

```
claudedock:browse shorts --window
claudedock:browse example.com --pane
```

**Where pane mode works:** iTerm2, tmux, WezTerm and kitty (with `allow_remote_control yes`) on macOS and Linux. Other terminals (macOS Terminal, Ghostty, VS Code, Windows) get the docked window instead.

**Good to know**

- The first pane launch downloads Carbonyl one time (~150 MB) through `npx`, so give it a minute.
- Games like Subway Surfers need WebGL, which Carbonyl can't do on macOS. That's why `auto` opens games in a window.
- The window uses its **own ClaudeDock browser profile**, separate from your normal browser. Log in to Instagram or YouTube there once and you stay logged in. Removing ClaudeDock deletes that profile.
- Your typing focus stays in Claude Code after the pane opens.
- To close it: press `Ctrl+C` in the pane (or `Cmd+W` in iTerm2), or close the window as usual.
- If your terminal is in macOS full-screen mode (the green button), the window opens on another Space. Use a maximized (not full-screen) terminal, or pane mode.

---

## Prompt queue: line up your next prompts

Type your next prompt while Claude is still working and press **Ctrl+Z** instead of Enter. It waits in a numbered queue above the prompt box and runs as its own turn as soon as Claude finishes. Type another one and press Ctrl+Z again: it lines up as #2, and so on. Queue as many as you like.

**Tab** is left to Claude Code: it still accepts the dim suggestion in the prompt box and autocomplete.

**About Ctrl+Z:** in macOS and Linux terminals, Ctrl+Z normally suspends Claude Code (sends it to the background, like any Unix program; `fg` brings it back). With ClaudeDock's binding, Ctrl+Z in the prompt box queues instead, so it no longer suspends Claude Code there.

```
⏭ Queue (3) · 3 waiting · #1 runs when Claude finishes             [ Pause ] [ Clear ]
  #1 next ▸  fix the failing login test                           [ Now ] [ Edit ] [ ✕ ]
  #2 waiting then update the README                               [ Now ] [ Edit ] [ ✕ ]
  #3 waiting bump the version                                     [ Now ] [ Edit ] [ ✕ ]
ctrl+z queues · tab accepts the suggestion · ctrl+enter sends now · ctrl+x tab picks a row
```

The queue only shows up while something is waiting in it.

### Keys

| Key | What it does |
| --- | --- |
| `Ctrl+Z` | Put what you typed in the queue. If Claude is idle and nothing is waiting, it just runs |
| `Tab` | Claude Code's own: accept the dim suggestion or the autocomplete pick |
| `Shift+Tab` | Claude Code's own: cycle permission modes (default, accept edits, plan…) |
| `Alt+M` / `Option+M` | Also cycles permission modes |
| `Ctrl+Enter` | Send what you typed right away, skipping the queue (Claude Code's own *send now*) |
| `Enter` | Send as usual. The queue doesn't touch it |
| `Ctrl+X Tab` | Jump into the queue. `Tab` or the arrows move between buttons, `Enter` or `Ctrl+Enter` presses one, `Esc` goes back to the prompt |

You can also click the buttons.

### Buttons

| Button | What it does |
| --- | --- |
| **Now** | Run this prompt right away. If Claude is busy, it stops the current turn first, the same as pressing Esc |
| **Edit** | Move the prompt back into the prompt box to change it (empty the box first). Press Ctrl+Z to queue it again |
| **✕** | Remove it from the queue |
| **Pause** / **Resume** | While paused, nothing new starts and Ctrl+Z keeps adding to the queue. Resume starts the next prompt |
| **Clear** | Empty the queue |

### Good to know

- If you stop Claude with **Esc**, or a turn fails, the queue pauses so it doesn't carry on without you. Press **Resume** to go on.
- Queued prompts are sent as your own words. The transcript marks each one *Prompt from the claudedock plugin*.
- Prompts with images or other attachments, and slash commands, go to Claude Code's own queue instead, since a plugin can't send attachments again later.
- `@file` mentions in a queued prompt reach Claude as plain text. Claude can still open the file, it just isn't attached up front.
- The queue lasts for the current session.
- Upgrading from an older ClaudeDock that put the queue on Tab or Shift+Tab? Run `claudedock:setup` again: it gives Tab and Shift+Tab back to Claude Code and moves the queue to Ctrl+Z.
- On macOS, Option+M needs your terminal to send Option as Meta (iTerm2: Profiles → Keys → Left Option key: Esc+; Terminal: Settings → Profiles → Keyboard → Use Option as Meta key).
- Already use Ctrl+Z or Alt+M for something in `~/.claude/keybindings.json`? Setup leaves your binding alone. Queue with `Ctrl+X Enter` (Claude Code's default for *wait your turn*) instead, or bind `chat:queueSubmit` to another key.
- Some terminals send `Ctrl+Enter` as a plain Enter. If yours does, use `Ctrl+X Ctrl+S` to send now, and `Enter` to press a queue button.

---

## Other ways to install

### From the normal terminal (same install, outside Claude Code)

```bash
cd ~/path/to/your-project
claude plugin marketplace add suhailroushan13/claudedock
claude plugin install claudedock@claudedock
claude -p "/claudedock:setup"
```

### Without the plugin (status bar + hotkey only)

```bash
git clone https://github.com/suhailroushan13/claudedock.git
node claudedock/plugins/claudedock/scripts/install.js
```

Without the plugin you don't get the `claudedock:` commands. Use the hotkey or `node ~/.claude/claudedock/awake.js on|off` instead.

### What setup changes on your computer

| What | Where |
| --- | --- |
| Copies the scripts | `~/.claude/claudedock/` |
| Sets `statusLine` | `~/.claude/settings.json`. If you already had a status line, it's saved and **restored when you remove ClaudeDock** |
| One-time settings backup | `~/.claude/settings.json.claudedock-backup` |
| Hotkey (macOS) | Quick Action `~/Library/Services/ClaudeDock Toggle Awake.workflow` |
| Hotkey (Windows) | Start Menu shortcut `ClaudeDock Toggle Awake.lnk` |
| Queue keys | `ctrl+z` → `chat:queueSubmit`, `meta+m` → `chat:cycleMode` and, in the queue, `ctrl+enter` → `abovePrompt:press` in `~/.claude/keybindings.json`. Keys you already bound are left alone |

Nothing else in your settings is touched.

---

## Reload and update

### Reload (after installing, updating, or editing the plugin)

```
/reload-plugins
```

This reloads every plugin in your current Claude Code session, so new or changed `claudedock:` commands work without restarting. You can also just quit and start `claude` again.

### Update to the newest version

Inside Claude Code:

```
/plugin marketplace update claudedock
/reload-plugins
claudedock:setup
```

Or from the terminal:

```bash
claude plugin marketplace update claudedock
claude plugin update claudedock@claudedock
claude -p "/claudedock:setup"
```

> Always run `claudedock:setup` after updating. It copies the new scripts into `~/.claude/claudedock/`, which is what the status bar actually runs.

### Turn the bar off for a while (without uninstalling)

```
claudedock:remove
```

This removes the status bar, hotkey and queue keys but keeps the plugin. Run `claudedock:setup` to bring them back.

---

## Remove everything

Do these **in order**. Step 1 needs the plugin to still be installed.

### Step 1: Run the ClaudeDock uninstaller

```
claudedock:remove
```

It:

- turns keep-awake **OFF** and restores your sleep settings
- **restores your previous status line**, or removes it if you didn't have one
- deletes the hotkey (macOS Quick Action / Windows shortcut)
- takes the queue keys out of `~/.claude/keybindings.json`, leaving your own bindings alone
- removes the macOS password rule, if you added one (macOS may ask for your password)
- closes the ClaudeDock side browser and deletes its settings and logins
- deletes `~/.claude/claudedock/`

### Step 2: Uninstall the plugin

```
/plugin uninstall claudedock@claudedock
```

### Step 3: Remove the marketplace

```
/plugin marketplace remove claudedock
```

### Step 4: Reload

```
/reload-plugins
```

The `claudedock:` commands are now gone.

### Step 5 (optional): Delete the settings backup

```bash
rm ~/.claude/settings.json.claudedock-backup
```

(On Windows: delete `%USERPROFILE%\.claude\settings.json.claudedock-backup`.)

### Step 6 (optional): Free the Carbonyl download

If you used pane mode, Carbonyl (~150 MB) is cached by `npx`. To free the space:

```bash
rm -rf ~/.npm/_npx
```

(That only clears npx's download cache. Anything you run with `npx` later just downloads again.)

---

### Remove everything from the terminal instead

```bash
node ~/.claude/claudedock/uninstall.js
claude plugin uninstall claudedock@claudedock
claude plugin marketplace remove claudedock
rm -f ~/.claude/settings.json.claudedock-backup
```

> Already uninstalled the plugin before running `claudedock:remove`? No problem. Run `node ~/.claude/claudedock/uninstall.js` from a terminal.

### Check that everything is gone

After removing, none of these should exist:

| OS | Leftover to check |
| --- | --- |
| All | `~/.claude/claudedock/` folder |
| All | A `statusLine` entry pointing to `claudedock` in `~/.claude/settings.json` |
| All | `"tab": "chat:queueSubmit"` or `"ctrl+enter": "abovePrompt:press"` in `~/.claude/keybindings.json` |
| macOS | `~/Library/Services/ClaudeDock Toggle Awake.workflow` |
| macOS | `/etc/sudoers.d/claudedock` (remove with `sudo rm /etc/sudoers.d/claudedock`) |
| Windows | `%APPDATA%\Microsoft\Windows\Start Menu\Programs\ClaudeDock Toggle Awake.lnk` |

### Emergency: the computer won't sleep anymore

If the files are already gone but keep-awake is still on:

- **macOS:** `sudo pmset -a disablesleep 0`
- **Windows:** Settings → System → Power & battery → *Lid & power button controls* → set "closing the lid" back to **Sleep**, and set the sleep timer back
- **Linux:** `pkill -f "systemd-inhibit --what=sleep:idle:handle-lid-switch"`

---

## Troubleshooting

**The status bar doesn't show up**
- Run `claudedock:setup` again, then send a message.
- Switched Node versions (nvm/asdf)? Re-run `claudedock:setup` so it picks up the new `node` path.
- Test the bar by hand:
  ```bash
  echo '{"model":{"id":"claude-opus-5-5"},"effort":{"level":"high"}}' | node ~/.claude/claudedock/statusline.js
  ```

**`claudedock:` commands don't do anything**
- Run `/reload-plugins`, or restart `claude`.
- Check that the plugin is installed and enabled: `/plugin` → **Installed**.
- Still nothing? Type it with a slash once, like `/claudedock:setup`. If that says "Unknown command", the plugin isn't loaded yet.

**No "Session" part**
- You're using an API key (not Pro/Max), or Claude hasn't replied yet in this session.

**macOS hotkey does nothing**
- Open **System Settings → Keyboard → Keyboard Shortcuts → Services → General**. Make sure **ClaudeDock Toggle Awake** is ticked and has a shortcut. You can change the shortcut there.
- A few apps don't support Services shortcuts. Try it from Finder or Terminal.

**Windows hotkey does nothing**
- Sign out and back in once, so Windows picks up the new Start Menu shortcut.

**`claudedock:browse` pane doesn't open**
- Your terminal can't be split from a script, so use `--window`, or set `claudedock:browse mode window`.
- iTerm2: the first time, macOS may ask to let iTerm2 control itself. Click **OK**.
- kitty: add `allow_remote_control yes` to `kitty.conf`.

**The pane stays blank or shows a game error**
- The first launch is downloading Carbonyl (~150 MB). Wait a minute.
- WebGL games don't run in the pane. Use `--window`.

**The browser window shows up somewhere else**
- Your terminal is in full-screen mode, so the window went to another Space. Use a maximized window instead.
- You need Chrome, Brave or Edge for the docked window. Without one, the page opens in your default browser.

**Clicking `claudedock:help` in the bar does nothing**
- Hold **Cmd** (macOS) or **Ctrl** (Windows, Linux) while clicking.
- Your terminal needs clickable-link support (iTerm2, kitty, WezTerm, and others). macOS Terminal doesn't have it, so type `claudedock:help` instead.
- Link shown but not clickable? Start Claude Code with `FORCE_HYPERLINK=1 claude`.

**Ctrl+Z doesn't queue**
- Run `claudedock:setup`, then `/reload-plugins`. Setup binds the key, and the reload loads the queue.
- Setup says it left `ctrl+z` alone? You already bind Ctrl+Z to something else. Use `Ctrl+X Enter`.
- Nothing shows above the prompt when Claude is idle? That's expected: with nothing running and nothing waiting, Ctrl+Z just sends.

**Weird colors or symbols**
- Set `NO_COLOR=1` in your environment for a plain-text bar.

---

## How it works

- **Status bar:** Claude Code runs `statusline.js` after each message (and every 10 seconds), passing session info as JSON: model, effort, context window, rate limits. The script prints one colored line, ending with `claudedock:help` as a clickable link (OSC 8) to the command list. It's plain Node, with no dependencies and no network calls, and it never uses tokens.
- **Keep-awake:** `awake.js` changes the OS sleep setting and saves its state in `~/.claude/claudedock/state.json`. The status bar reads that file to show the **AWAKE** badge.
- **Side browser:** `browse.js` either asks your terminal to split (iTerm2 through AppleScript, or the `tmux`, `wezterm` and `kitty` CLIs) and runs Carbonyl in the new pane, or starts Chrome/Brave/Edge in app mode with its own profile, sized to the right ~40% of your screen. Settings live in `~/.claude/claudedock/config.json`.
- **Prompt queue:** the plugin's hooks module (`hooks/register.tsx`) catches prompts sent with Claude Code's *wait your turn* action (`chat:queueSubmit`, which setup binds to Ctrl+Z), keeps them in the session's state and draws them above the prompt. When a turn ends, it sends the next one.
- **Hotkey:** Claude Code's own keybindings can't run scripts, so ClaudeDock adds a system-wide shortcut: a macOS Quick Action, or a Windows Start Menu shortcut. That way it works even when Claude Code isn't the focused window.

```
claudedock/
├── .claude-plugin/marketplace.json     # makes this repo installable with /plugin marketplace add
├── plugins/claudedock/
│   ├── .claude-plugin/plugin.json      # plugin name + version
│   ├── hooks/
│   │   ├── hooks.json                  # loads the hooks module
│   │   ├── register.tsx                # prompt queue: catches Ctrl+Z, draws the queue, sends the next one
│   │   └── queue.ts                    # queue helpers
│   ├── types/index.d.ts                # the queue's session state
│   ├── tests/queue.test.tsx            # claude plugin test
│   ├── commands/
│   │   ├── help.md                     # claudedock:help
│   │   ├── setup.md                    # claudedock:setup
│   │   ├── awake.md                    # claudedock:awake [on|off|status|nopass]
│   │   ├── browse.md                   # claudedock:browse [preset|url]
│   │   └── remove.md                   # claudedock:remove
│   └── scripts/
│       ├── statusline.js               # draws the bar
│       ├── awake.js                    # keep-awake for macOS / Windows / Linux
│       ├── hotkey.js                   # creates / removes the keyboard shortcut
│       ├── keys.js                     # adds / removes the queue keys in keybindings.json
│       ├── browse.js                   # side browser (terminal pane or docked window)
│       ├── install.js                  # setup
│       ├── uninstall.js                # remove
│       └── lib.js                      # shared paths + helpers
├── LICENSE
└── README.md
```

---

## For developers

**Work on it locally:**

```bash
git clone git@github.com:suhailroushan13/claudedock.git
cd claudedock
claude plugin marketplace add ./
claude plugin install claudedock@claudedock
```

After editing:

- Commands (`commands/*.md`) and the queue (`hooks/`): run `/reload-plugins`.
- Scripts (`scripts/*.js`): run `claudedock:setup` to copy them to `~/.claude/claudedock/`.

**Check before pushing:**

```bash
claude plugin validate .
claude plugin validate ./plugins/claudedock
claude plugin test ./plugins/claudedock
echo '{"model":{"id":"claude-opus-5-5"},"effort":{"level":"xhigh"},"context_window":{"context_window_size":200000,"total_input_tokens":61234,"used_percentage":31}}' \
  | COLUMNS=130 node plugins/claudedock/scripts/statusline.js
CLAUDEDOCK_DRY_RUN=1 node plugins/claudedock/scripts/awake.js toggle   # changes state only, not real sleep settings
CLAUDEDOCK_DRY_RUN=1 node plugins/claudedock/scripts/browse.js shorts   # prints what it would open
```

**Release a new version:** bump `"version"` in `plugins/claudedock/.claude-plugin/plugin.json`, then commit and push. Users get it with the [update steps](#update-to-the-newest-version).

**Customize the bar:** edit `plugins/claudedock/scripts/statusline.js` (colors, segments, bar width), then run `claudedock:setup`.

---

## License

[MIT](LICENSE) © suhailroushan13
