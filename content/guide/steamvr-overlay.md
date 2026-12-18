+++
title = "The wrist panel in VR"
description = "Using, moving and hiding the panel on your wrist."
weight = 4
[extra]
group = "Hedon Pro"
soon = true
+++

Hedon Pro puts a small panel on your wrist in VR, so you can stop
everything, turn Hedon on or off and change the intensity without taking
your headset off. It only shows while SteamVR is running; Hedon never
starts SteamVR by itself.

The settings below are all in **Settings > SteamVR**. **Show the overlay**
turns the panel on or off (it's on by default).

## Using the panel

Point at the panel with your **other** controller and press the
**trigger** (about halfway is enough). While you point at it, your trigger
goes to the panel only, not to the game. **Pointer** sets what the pointer
looks like.

With **Look to use** on (the default), the panel only reacts while you're
looking at it, so it can't be pressed by accident. **Look away** sets what
it does meanwhile:

- **Fade a little** (the default) keeps it there, faded.
- **Hide** makes it disappear, and fades back in when you look at your wrist.
- **Shrink to Hedon** shrinks it after a moment to the Hedon mark (see
  [Hiding it](#hiding-it)).

Across the top are the title (grab it to move the panel), the **On / Off**
switch, whether Hedon sees VRChat, and the resize and minimise buttons. Down
the left, a button for each page. Down the right, **Panic**.

### Panic

The tall red button, on every page. One press stops every toy and shocker,
and your controller buzzes. To resume, hold the trigger on it for about a
second, until it fills. Letting go early does nothing.

### The pages

- **Home** has master intensity, and a tile each for Toys, Shockers and
  Graphs showing how they're doing.
- **Toys** lists each connected toy with its battery, and **Scan** to look for
  more (needs Hedon on).
- **Shockers** shows the hub and each shocker. Hold the trigger on **Hold to
  arm** to arm one; a single press disarms it. Nothing can be armed while
  everything is stopped.
- **Graphs** has a tile for each of your graphs; press one to switch it on or
  off.
- **Record** records a pattern from a toy's motors, your SPS zones or TPS.
  Press **Record**, then **Stop** (it stops by itself at 30 minutes). Choose
  **Plays once** or **Loops** and **Save to patterns**, or hold **Hold to
  discard**. Trim and rename it on the Patterns page later.

## Moving and resizing

Hold the trigger on the panel's **title** and move your hand. Let go near
your other hand or along that forearm and it attaches there; anywhere else
and it stays put in the room. Hedon remembers where you put it **for each
avatar**.

To resize, hold the trigger on the **arrows** at the top and move away from
the middle to grow it, or towards it to shrink it. Or pick a **Panel size**
in Settings.

**Wrist** sets which wrist it starts on. **Reset** puts it back there, for
this avatar or for all of them.

## Hiding it

The minimise button shrinks the panel to a small round **Hedon mark**. It
glows while Hedon is on and is grey while it's off. To open the panel
again, point at the mark with your other controller and press the
**trigger**. The pointer shows as you get close, and the mark brightens with
a light buzz once you're on it.

You can also touch the mark with your other controller for a moment.
**Touch to open** sets how long, or turn it off so only pointing opens it.
Turn on **Minimized** to have the panel start that way.

## Starting and closing with SteamVR

Also in **Settings > SteamVR**:

- **Start with SteamVR** has SteamVR start Hedon Pro when it starts. It
  also shows up in SteamVR's **Settings > Startup / Shutdown > Choose
  Startup Overlay Apps**, where you can turn it off too.
- **Close with SteamVR** closes Hedon Pro when SteamVR shuts down, but only
  if SteamVR started it. If you opened Hedon yourself, it stays open.
- **Headset off stops toys** stops your toys a second after you take the
  headset off, as with Stop. Put it back on and they carry on, unless you
  stopped or resumed them yourself meanwhile.

## Controllers

Pointing, the trigger and the buzz work out of the box on Steam Frame,
Valve Index, Meta Quest (Touch), Vive, Windows Mixed Reality, HP Reverb G2,
Vive Cosmos, Pico and Vive Focus 3 controllers. If yours don't work, open
SteamVR's **Settings > Controllers > Manage Controller Bindings**, choose
**Hedon**, and bind:

- **Point at the panel** to the controller's pointing pose (tip);
- **Click on the panel** to the trigger's **Click**, and **Click on the
  panel (trigger pulled partway)** to its **Pull**.

## If something's wrong

- **No panel?** Check that **Show the overlay** is on and that SteamVR is
  running. The log (**Settings > Troubleshooting > Logs**) has lines
  starting with "SteamVR overlay".
- **Panel in the wrong place?** Move it, or use **Reset**.
- **SteamVR restarted?** The panel comes back by itself.
