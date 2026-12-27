+++
title = "SPS quick setup"
description = "Get a toy reacting to your avatar's SPS in a minute, without adding a single parameter."
weight = 5
[extra]
group = "Getting started"
+++

If your avatar has [SPS](https://vrcfury.com/sps/) (from VRCFury), a toy can
follow it with one setting. **You don't add any SPS parameters yourself.**

## Set it up

1. **Turn on OSC in VRChat** from the Action Menu (**Options > OSC**).
2. **Turn Hedon on** and connect your toy.
3. **Open the toy** in the Toys list and pick a motor.
4. Under **Input**, set **Processor** to **SPS**.

That's it. Put your avatar's sockets or plugs to use, and the motor follows.
Repeat step 4 for each motor that should react.

## Don't add SPS parameters to the list

Typing `OGB` into a parameter box lists lots of SPS parameters. **Leave them
out of Parameters.** The SPS processor already reads every one of them, works
out how deep, how close and how fast, and drives the motor from that. Added
by hand, each is only one raw contact value, so the toy reacts oddly or
twice over.

If you added some already, remove them with their X and keep **Processor**
on **SPS**.

Your own parameters (a contact on your butt, a toggle) can still go in
**Parameters** next to SPS. They work together.

## Only some sockets or plugs

To have a toy react to your mouth only, for example, add the tag `Mouth`
under **Input filter**. With no tags, every socket, plug and touch zone
drives the motor. Tags match the zone's name, which is usually its menu
label, and capitals count. More in
[Toy options](@/guide/toy-options.md#input-filter).

## Setup help in Hedon Pro

Hedon Pro reads your current avatar from VRChat and helps with both steps.

- Under **Processor**, it says what your avatar has, like "Your avatar has
  SPS 3 (6 zones)", with a **Use SPS** (or **Use TPS**) button to pick it
  in one click.
- Under **Input filter**, it lists your avatar's sockets, plugs and touch
  zones. Click one to add it to the filter, or again to remove it. Tags
  that match a zone get a check, and pointing at one shows which zones it
  matches.

It needs VRChat's OSCQuery, so Hedon and VRChat on the same computer.
While the avatar isn't known yet, the settings work as plain fields.

## How it feels

**Processor mode** decides how SPS becomes motor power. `Raw` follows depth
exactly. Try `Rate` if you'd rather have strokes drive it, so quick strokes
are strong and slow ones gentle. See [Modes](@/guide/toy-options.md#modes).

## Not reacting?

- The **Processor** shows a warning if your current avatar has no SPS.
- Open [Diagnostics](@/guide/diagnostics.md). Its avatar parameters should
  show `OGB/` or `VFH/` values changing while you play, and **Toy debug**
  shows where the level stops.
- If a newer (SPS 3) plug never reacts, Hedon probably can't reach VRChat's
  OSCQuery. See the [FAQ](@/guide/faq.md#avatar-issues).

How Hedon reads SPS in detail is in [Avatar setup](@/guide/avatar-setup.md#sps).
