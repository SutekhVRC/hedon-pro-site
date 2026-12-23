+++
title = "App setup"
description = "A tour of Hedon and setting it up the first time."
weight = 1
[extra]
group = "Getting started"
+++

## A quick tour

The window has three parts, the **sidebar** on the left, the **main panel** on the right, and the **status bar** along the bottom.

Hedon says most things with icons rather than words. An icon that's lit is fine, a dimmed one is off or waiting, and a red one is a problem. **Hover any icon** for what it means.

### Sidebar

From top to bottom:

- **Logo.** Click it to collapse the sidebar to a narrow bar of icons. Collapsed, click the logo's mark to open it again. Hedon remembers which you prefer.
- **Toys** opens the list of every toy Hedon knows (see below). The number beside it is how many are connected.
- **Diagnostics** shows live values from VRChat. See [Diagnostics](@/guide/diagnostics.md).
- **Settings** (the cog) opens the [Settings page](@/guide/settings.md). A small arrow on its icon means an update is ready.

Collapsed, hover an icon to see what it is.

![Sidebar](/images/guide/sidebar.png)

### Toys

**Toys** shows a list beside the sidebar, connected toys first, then the ones that aren't connected. The icon on each is its battery, coloured from red to green (hover it for the exact level). Toys that aren't connected are greyed out, and you can still change their settings. Click a toy to open its settings, see the [Toy options](@/guide/toy-options.md).

**Look for toys**, at the foot of the list, searches for toys. While it searches it shows the seconds left, and you can click it again to stop. The search carries on if you go to another page.

### Status bar

Along the bottom of the window.

On the left, under the sidebar, are **Power** and **Stop**:
- **Power** (the ring) turns Hedon on or off. It reads **On** or **Off**, and **Connecting** while Hedon reconnects.
- **Stop** is the [Panic stop](@/guide/panic-stop.md). It stops every toy at once (also **Ctrl + Alt + P**), and stays on until you click **Resume**.

On the right is how things are going, as icons. Hover one for a short answer, click it for the details and a link to its settings.

| Icon | What it shows |
|---|---|
| **Saved** (a tick) | Your changes are saved, and the tick draws itself each time something saves. Red if a change couldn't be saved |
| **VRChat** | Whether VRChat's data is arriving. A link means it's arriving, moving dots mean Hedon is waiting for VRChat, red means VRChat is running but nothing arrives, and dimmed means Hedon is off. Its panel shows the connection, the port and how many parameters your avatar has |
| **Toys** | Lit while a toy is connected, with how many are connected beside it. Its panel lists your toys with their batteries |

After them are links to the VRChat group, the Discord and GitHub, and **About**, which shows your version (and when an update is ready).

![Status bar](/images/guide/status-bar.png)

### Main panel

- With **no toys online**, it shows a getting-started checklist (below).
- A **toy** you pick in the Toys list opens its settings here.
- **Settings** and **Diagnostics** open here too.

## First-time setup

When no toys are online, the main panel shows three steps and ticks them off as you go:

![Home screen checklist](/images/guide/home-screen-checklist.png)

1. **Turn on Hedon.** Use the button in the checklist, or Power in the status bar.
2. **Connect a toy.** [Set up your Bluetooth connection](@/guide/connecting-toys.md), switch your toy on, and press **Look for toys** (in the checklist, or at the foot of the Toys list).
   - Hedon needs to be on before it can search. To have the button turn it on for you, switch on **Auto-on** in **Settings > Toys**.
   - No Bluetooth on your computer? Use [Intiface Central](@/guide/intiface-central.md) on your phone.
3. **Set up your avatar.** Add contacts, or use SPS or TPS, so VRChat can drive your toys. **Guides** opens [Avatar setup](@/guide/avatar-setup.md).

Then:

4. **Configure your toy.** Click it in the Toys list, pick a motor tab (for example *Vibrator 1*), and add the avatar parameters it should listen to under **Input > Parameters** (float and boolean parameters work). Use **Test** at the top right to feel the motor. All of this is explained in the [Toy options](@/guide/toy-options.md).
5. **Enable OSC in VRChat** from the Action Menu (**Options > OSC**). If you have used OSC with your avatar before, or added new parameters, VRChat needs to refresh its saved OSC config for that avatar. Go to **Settings > Troubleshooting**, press **Reset** next to *Reset VRChat OSC configs* (press again to confirm), then reload your avatar.
6. You should be all set now. Enjoy!

There's nothing to set up for the connection. Hedon connects to VRChat on its own over OSCQuery, on a port of its own, so it works alongside other OSC apps. If you'd rather set the ports yourself, see [Settings > VRChat](@/guide/settings.md#vrchat).

Settings save automatically as you change them. There is no Save button, and the tick in the status bar shows each save.

## The tour and Hold my hand

Hedon offers a short tour the first time it opens. To see it again, press **Show the tour** in **Settings > General**, or **Take a quick tour** under the checklist.

Some of the tour's cards list walkthroughs under **Hold my hand**. Pick one and Hedon walks you through it step by step. It lights the control to use, moves on by itself once you've done it, and passes over what's already done. The app stays usable the whole time, and **Stop** on the card ends it.

![The tour's Hold my hand list](/images/guide/hold-my-hand.png)

- **Connect a toy**, **No Bluetooth? Use Intiface**, **Set up SPS** and **Use your own parameter** are on the Toys card.
- **VRChat's data isn't arriving** is on the status bar card, and on the yellow banner when VRChat's data doesn't arrive.
- With Hedon Pro, **Set up a shocker** and **Make a graph from a template** are on the Shockers and Graphs cards.

## Tips

- **Typing exact values.** Every slider has its value shown next to it. Click the number to type an exact value, then press Enter. This is much easier than dragging a slider with a VR pointer.
- **Help on any setting.** Settings have short names, so hover one for what it does. Settings with a full guide have a small book icon next to their name that opens the matching part of this guide.
- **Finding a setting.** Type in **Find a setting** at the top of the Settings page.
- **If VRChat's data isn't arriving**, a yellow banner says so, with what to try. See the [FAQ](@/guide/faq.md).
- **Changing the look.** Pick a theme in **Settings > Appearance**. See [Themes](@/guide/themes.md).
