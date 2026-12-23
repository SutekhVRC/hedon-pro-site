+++
title = "Panic stop"
description = "Stopping every toy at once, with the button, Ctrl + Alt + P, or from VRChat."
weight = 3
[extra]
group = "Using Hedon"
+++

Something too much, or just need everything to stop right now? The panic stop halts every toy at once, and they stay stopped until you say otherwise.

![Stop button](/images/guide/panic-stop.png)

## Four ways to stop everything

| How | Where |
|---|---|
| **Stop** button | The square in a red ring at the left of the status bar, next to Power |
| **Ctrl + Alt + P** | Anywhere on your computer, even when Hedon isn't the focused window |
| **Stop all toys** in the tray menu | The Hedon icon in your system tray, even with the window hidden |
| **`hedon/api/panic`** avatar parameter | From VRChat, e.g. a button in your expression menu. See [OSC API](@/guide/osc-api.md#panic-stop) |

All four do the same thing:

- every toy stops straight away;
- anything Hedon was about to send is thrown away, so a toy can't start up again a moment later;
- the Stop button glows red, and Power can't be used until you resume.

## Resuming

Click the Stop button again when you're ready, or pick **Resume toys** in the tray menu.

- **Only the app can resume.** The hotkey and the avatar parameter can only stop, so a stray parameter or an accidental keypress can never start your toys again.
- **Toys don't jump back to where they were.** After resuming, each toy stays still until its input changes, for example the next touch or the next movement.
- The [Test](@/guide/toy-options.md#the-motor-switch-and-test) button doesn't run any toy while stopped either.

## If the hotkey doesn't work

The hotkey is shared with your whole computer, so occasionally it can't be used:

- another app already uses **Ctrl + Alt + P**;
- on some Linux desktops (especially Wayland) apps aren't allowed global hotkeys.

Hedon still starts normally either way, and the button, the tray menu and the avatar parameter keep working. If you'd like a way to stop from inside VRChat, add the `hedon/api/panic` parameter to your avatar.

## Related

- **Intensity** in [Settings > Toys](@/guide/settings.md#intensity) turns every toy down without stopping them.
- To stop just one motor, switch it **Off** on its tab; see the [Toy options](@/guide/toy-options.md#the-motor-switch-and-test).
