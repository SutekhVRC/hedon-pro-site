+++
title = "Nodes: sources"
description = "What a graph listens to: your avatar, VRChat, SteamVR, patterns and knobs."
weight = 5
[extra]
group = "Making graphs"
soon = true
+++

Sources have no inputs (Pattern is the exception). Each reads 0 until it
has a value, so nothing after it waits on it.

## Avatar parameter

A value your avatar sends over OSC, such as a contact, a menu toggle or
any float or bool.

- **Out**, the value (a level, or 0 and 1 for a bool).
- **Parameter**, picked from your current avatar or typed. Your avatar has
  to send it, so add it to the avatar's parameters.

In **Configure**, **+** adds more parameters to the same box. It then
follows the highest of them, so any of them can start it.

## SPS / TPS

How deep or close an SPS or TPS touch is, read the same way as on a toy.

- **Out**, the level.
- **System**, SPS or TPS.
- **Input filter**, only zones whose name contains this, such as Mouth.
  Empty listens to every zone. See
  [Avatar setup](@/guide/avatar-setup.md#sps-input-filter).
- **Depth only**, only how deep, without touch, as a stroker reads it.
  Turn it on when it feeds a stroker box.

## Toy level

The level a toy's motor was last sent, by its own settings or by a graph.
Use it to show what a toy is doing on your avatar or stream, or to chain
one toy off another.

- **Out**, the level.
- **Toy** and **Motor**, which one.

## PhysBone

A PhysBone on your avatar, such as a tail, ears or a leash. Your avatar's
creator has to have added its parameters, or VRChat doesn't send them.

- **grabbed** and **posed**, on/off.
- **angle**, **stretch** and **squish**, levels.
- **PhysBone**, its Parameter name as set on the VRC Phys Bone component,
  such as Tail for `Tail_IsGrabbed`.

## World loading

From VRChat's log. VRChat's logging has to be on.

- **loading**, on while a world loads.
- **started** and **arrived**, events as loading starts and as you arrive.

Hedon stops toys while a world loads. A graph that drives a toy from this
node keeps it going through the load screen.

## Players

From VRChat's log. How full your instance is.

- **players**, a level, 1 at **Max** players (you included).
- **joined** and **left**, events.

## World name

From VRChat's log.

- **match**, on while the world's name has any of your **Words** in it.
  Capitals don't matter.

## VRChat

Something VRChat knows about you, on every avatar. Pick one **Value**.

| Value | Out |
|---|---|
| Voice | How loud you're talking, 0 to 1 |
| Speed | How fast you're moving, 1 at **Max** (walking is about 2 m/s) |
| Grounded | On while you're on the ground |
| Seated | On while you're sitting |
| AFK | On while you're away |
| Upright | 1 standing, 0 lying down |
| In station | On while you're in a chair or other station |
| Muted | On while your mic is muted |
| Earmuffs | On while earmuffs mode is on |

## SteamVR

Your headset, controllers and trackers, straight from SteamVR, so it works
in any world and with any avatar. SteamVR has to be running.

- **out**, the value. A level, on/off, or metres, depending on the value.
- **tracked**, on while what it reads is tracked. While it's off, **out**
  keeps its last value, so gate anything important on **tracked**.

While the SteamVR dashboard's keyboard is open, SteamVR stops updating
trackers, so graphs that use them pause until it closes.

Pick one **Value**.

| Value | Out |
|---|---|
| Worn | On while you wear the headset |
| Headset height | 1 at your standing height, 0 at the floor |
| Bowing | Your head tilted forward, 1 looking straight down |
| Lying down | Your head low and tilted over, 1 lying flat |
| Hands apart | How far apart your hands are, in metres |
| Speed | How fast a **Device** moves, 1 at **Max** |
| Fastest device speed | How fast your fastest-moving device goes, 1 at **Max** |
| Position | Where a **Device** is, forward, up or to the side, in metres |
| Distance between | How far apart two devices are, in metres |
| Distance from a spot | How far a **Device** is from a spot in the room, in metres |

Its settings depend on the value.

- **Device**, the headset, a controller or a tracker (hip, chest, feet,
  knees, elbows, shoulders). A light shows which are tracked now.
- **Against** (Speed), the room, or another device. Against a device only
  movement relative to it counts, so moving together, like walking or
  turning around, reads as still. Hip against Headset follows your hips
  whichever way you face, even lying down.
- **Axis** and **From** (Position). From your body measures from your
  headset, turning as you turn, so forward is always in front of you. From
  the play area measures from its centre on the floor.
- **Spot** (Distance from a spot). Stand on the spot and press the button
  to save it with the graph. With none saved, it's wherever the device is
  when the graph starts. Each event on the **set spot** input moves it to
  where the device is then.
- **Only across the floor** (Distance from a spot), height doesn't count,
  so crouching isn't moving away.

Your standing height, which Headset height is measured against, is learned
by itself. You can set it as **Eye height** in **Settings > SteamVR**.

## Control

A knob for whoever uses the graph. It shows in **Configure** under **Tune**,
and its **out** goes into settings that take a wire (see
[Settings that take a wire](@/guide/graphs-how-they-work.md#settings-that-take-a-wire)).

- **Name** and **About**, what Tune calls it and the line under it.
- **Group**, a heading in Tune. Controls with the same one sit together.
- **Kind**. Level (0 to 100%), Time (seconds), Count (a whole number), Number
  (any number) or On/off (1 or 0).
- **Min**, **Max**, **Step** and **Unit**, how Tune shows and turns it.
- **Value**, what it's at now.

To feed a setting something worked out from a Control, like twice its
time, put a [Math](@/guide/graphs-nodes-logic.md#math) box in between.

## Pattern

A haptic pattern. Its output is a level like any other, so it can drive a
toy, a shocker trigger, an avatar parameter or other boxes.

- **play**, on/off. It loops while this is on, from the start each time it
  turns on.
- **once**, an event. Each plays it through once.
- **out**, the level, 0 while it isn't playing.
- **Shape**. Wave, Pulse, Ramp up, Ramp down, Heartbeat, a drawn one of up
  to 32 bars, or one from your library on the **Patterns** page.
- **Length**, one cycle, up to 10 minutes drawn or 30 minutes from the
  library.

A library pattern can be copied into the box as bars to draw on. It's then
the box's own, and changes in the library no longer reach it.
