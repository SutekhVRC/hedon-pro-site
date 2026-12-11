+++
title = "The wrist panel in VR"
description = "Using, moving and hiding the panel on your wrist."
weight = 3
[extra]
soon = true
+++

Hedon Pro puts a small panel on your wrist in VR, so you can stop
everything, turn Hedon on or off and change the intensity without
taking your headset off.

It only shows while SteamVR is running. Hedon never starts SteamVR by
itself.

## Turning it on and off

**Settings > SteamVR > Show the overlay.** It's on by
default. Turning it off removes the panel straight away; turning it on
brings it back.

## Using the panel

Point at the panel with your **other** controller: a small pointer (**Hedon**, the app's mark,
or a dot, ring, cross or heart: **Pointer** in Settings > SteamVR)
shows where you're pointing, and the button under it grows a little. Press the
**trigger** to use it: about halfway is enough, it doesn't need to go all
the way down.

While you point at the panel, your trigger presses go to the panel only,
not to the game. The rest of the time the game gets everything.

The panel only reacts while you're **looking at it** and it faces you
(turning your wrist away counts as looking away): otherwise it fades a
little and ignores the laser, so it can't be pressed by accident. You can
turn that off with **Only when you look at it** in Settings > SteamVR.

What it does while you look away is **When you look away** (under Only
when you look at it):

- **Fade a little** (the default): it stays, faded.
- **Hide:** it disappears completely, like a watch you raise to read, and
  fades back in as soon as you look at your wrist.
- **Shrink to Hedon:** after a moment and a half of looking away it shrinks
  to the Hedon mark (see [Hiding it](#hiding-it)); touch the mark to open it again.
  Never while you're holding the trigger on it.

Fading in takes about a quarter of a second, fading out a little longer.

On every page:

- **At the top:** the title (grab it to move the panel), the **On / Off**
  switch, whether Hedon sees VRChat, and the resize and **−** buttons.
- **Down the left:** a button for each page.
- **Down the right:** Panic.

### Panic

The tall red button down the right edge, on every page. It stops every
toy and shocker the moment you press the trigger, and your controller
buzzes.

To **resume**, hold the trigger on the button (now "Stopped, Hold to
resume") until it fills from the bottom, about a second. Letting go
early, or pointing away, does nothing, so you can't resume by accident.

### The pages

Switch with the buttons down the left, or from Home's tiles:

- **Home:** master intensity (drag the slider, or use − and + for 5 %
  steps), and a tile for Toys, Shockers and Graphs with how each is doing
  (how many toys and whether one is low, how many shockers are armed, how
  many graphs are on). Click a tile to open its page.
- **Toys:** each connected toy with its battery. **Scan** at the top looks
  for toys (like the window's scan button); while it's looking, the button
  says **Stop**. Scanning needs Hedon on: the button is greyed out
  while it's off. A scan stops by itself after the scan length set in
  Settings.
- **Shockers:** the hub, and each shocker. **Arm** by holding the trigger
  on "Hold to arm" until it fills; **disarm** with a single press.
  Arming isn't possible while everything is stopped.
- **Graphs:** a tile for each of your custom graphs; click one to switch
  it on or off. With more than twelve, press the trigger on the tiles and
  move up or down to scroll.
- **Record:** record a pattern without taking the headset off. It lists
  what you can record: the source you last recorded on the Patterns page,
  each connected toy's motors (what the toy did), and your avatar's SPS
  zones and TPS. Press **Record** beside one, do what you want to keep,
  then press **Stop** (it stops by itself after 30 minutes, or if Hedon
  turns off). You then see its shape: choose **Plays once** or **Loops**
  and **Save to patterns**, or hold the trigger on **Hold to discard** to
  throw it away. It's saved as "VR recording 1" (2, 3…): trim, smooth and
  rename it on the Patterns page later. Recording needs Hedon on.

**On / Off**, the switch at the top, turns Hedon on or off, as in
the window. Turning off can take a moment; it shows three dots until it's
done.

## Moving the panel

Point at the panel's **title** (with the six dots), or the empty part of
the top bar, and hold the trigger:
the panel follows your hand. Let go:

- **near your other controller** (a hand's width away or closer), or
  **along that forearm** (up to about your elbow): it attaches there,
  exactly where you let go, and moves with that hand;
- **anywhere else:** it stays where you left it in the room.

Hedon remembers where you put it **for each avatar**. A new avatar
keeps the panel where it is until you move it.

## Resizing the panel

Point at the **arrows** at the top of the panel and hold the trigger, then
move the dot away from the middle of the panel to make it bigger, or
towards the middle to make it smaller. Let go to keep the size. Settings
then shows the size as **Custom**; choosing Small, Medium or Large there
goes back to that size.

## Panel settings

In **Settings > SteamVR**, under **Overlay**:

- **Panel starts on:** the wrist it goes on before you move it.
- **Panel size:** Small fits on a wrist; choose Medium or Large if the
  text is hard to read in your headset (or resize it in VR).
- **Put the panel back on the wrist:** for this avatar, or for all of
  them.

## Hiding it

The **−** button at the top shrinks the panel to a small round **Hedon mark**. While
Hedon is on it glows and its rings spin, as on the app's main screen, with
waves going out while it looks for toys; while Hedon is off it's grey and
still.

To have it start that way, turn on **Start minimized** in Settings >
SteamVR.

To open the panel again, **touch the mark with your other controller** for a
moment: its rings spin up faster and faster until it opens (how long is **Touch to open** in Settings > SteamVR; a
quarter of a second at first). Like the panel, the mark only opens while
you're looking at it (unless **Only when you look at it** is off), and
fades out while you aren't, and back in, like the panel. Brushing past it doesn't open it. While it's shrunk, the panel
doesn't use your controllers at all.

## Controllers

Pointing, the trigger and the buzz work out of the box on Steam Frame,
Valve Index, Meta Quest (Touch), Vive, Windows Mixed Reality, HP Reverb
G2, Vive Cosmos, Pico and Vive Focus 3 controllers. If the dot or the trigger doesn't work on yours, open
SteamVR's **Settings > Controllers > Manage Controller Bindings**, choose
**Hedon**, and bind:

- **Point at the panel** to the controller's pointing pose (tip);
- **Click on the panel** to the trigger's **Click**, and **Click on the
  panel (trigger pulled partway)** to its **Pull** (the trigger set to
  "Trigger").

## If something's wrong

- **No panel:** check that **Show the overlay** is on and that
  SteamVR is running. The log (**Settings > Troubleshooting > Open log
  folder**) has lines starting with "SteamVR overlay".
- **Panel in the wrong place:** move it, or use **Put the panel back on
  the wrist**.
- **SteamVR restarted:** the panel comes back on its own once SteamVR is
  running again.
