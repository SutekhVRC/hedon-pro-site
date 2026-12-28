+++
title = "Nodes: outputs and subsystems"
description = "What a graph drives, and graphs inside graphs."
weight = 8
[extra]
group = "Making graphs"
soon = true
+++

Outputs are where a graph's levels and events go. Master intensity, panic
and your safety limits apply to all of them, as everywhere in Hedon.

## Toy motor

Drives a toy's motor with the level on **in**.

- **Toy** and **Motor**, which one. In **Configure**, **+** adds more motors
  driven the same.

The newest command to a motor wins, so switch that feature off in the toy's
own settings while a graph drives it. The box warns you when the feature is
still on.

A stroker's motor shows as **Stroker**. Wire a **Follow**, **Rhythm** or
**Stroke** box into it (see [Strokers](@/guide/graphs-nodes-logic.md#strokers));
anything else wired straight in is followed.

## Send avatar parameter

Sends the level on **in** to VRChat as an avatar parameter, so your avatar
can react, such as clothes coming off, a mark appearing or a gag going on.

- **Parameter**, picked from your current avatar or typed. Your avatar needs
  it, with the same type.
- **Type**. Float (0 to 1), Int (0 to 255), or Bool, on at or above its
  threshold.
- **Invert** (Bool), sends the opposite, for a toggle that works the other
  way round. Also in **Configure**.
- **Send only on change**. Changes are sent straight away either way.
  Off, an unchanged value is also sent again every second, so an avatar
  that reloads catches up. On, it never is.

In **Configure**, **+** adds more parameters sent the same, each with its own
Invert.

## Shocker

Fires a shocker's steps when the level on **in** passes a threshold, the
same as a trigger on the **Shockers** page.

- **Shocker**, which one.
- **Threshold**, it fires when the level rises past this.
- **Rearm**, after firing the level has to drop below this before it can
  fire again.
- **Strength**, from weakest at the threshold to strongest at full, as a
  share of the shocker's max intensity.
- **Cooldown**, how long after its last step before it can fire again.
- **Steps**, what each firing plays, beeps, vibrations and shocks on a
  timeline.

## Shocker action

Each event on **in** plays one beep, vibration or shock.

- **Shocker**, which one.
- **Action**. A shock only happens if **Allow shock** is on for that
  shocker.
- **Strength** and **Length** (wireable). Strength is a share of the
  shocker's max intensity, and Length is cut to its max duration.
- With a top **Strength** and **Length**, the **rise** input (0 to 1) moves
  both towards them. Wire a Repeat's **progress** into **rise** to get
  stronger each time.

Both shocker boxes only act while the shocker is armed, and always within its
limits. See [Shockers](@/guide/shockers.md).

## Stream overlay

Shows the level on **in** on your stream overlay, and reacts to events on
**flash**. The stream overlay has to be on, and the overlay page in OBS. See
[Stream overlay](@/features/stream-overlay.md).

- **Label**, what it shows next to the level. Empty uses the graph's name.
- **Message**, popped up on each **flash**, such as Boop! Empty pops up
  nothing.

## Subsystem

A graph inside a box. Its ports are the **Subsystem input** and **Subsystem
output** boxes inside it. See [Subsystems](@/guide/graphs-editor.md#subsystems)
for making one.

### Subsystem input and output

Only inside a subsystem. Each is one of its ports.

- **Name**, the port's name on the box outside. Renaming keeps its wires.
- **Type**, a level, on/off or events. Changing to or from events removes
  wires that no longer fit, inside and outside.

What's wired into the subsystem's input outside comes out of its Subsystem
input box inside. What's wired into a Subsystem output box inside goes out
of that port outside.
