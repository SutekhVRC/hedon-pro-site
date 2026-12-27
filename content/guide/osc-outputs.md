+++
title = "OSC outputs"
description = "Sending your toys' levels and Hedon's status to your avatar's parameters."
weight = 6
[extra]
group = "Hedon Pro"
soon = true
+++

OSC outputs send values from Hedon to parameters on your avatar. Your
avatar can then react with anything its animator does with a parameter,
like a glow that follows a toy, a light that turns on while a shocker is
armed, or a counter showing how many toys are online.

Open **OSC outputs** in the sidebar. Each output in the list sends one
value to one parameter. The bar at the top shows where it comes from and
where it goes, with the value it's sending now.

![The OSC outputs page](/images/guide/osc-outputs.png)

## Making an output

1. Click **New output**.
2. In **Sends to**, pick one of your avatar's parameters, or type a name.
   Hedon warns you if your current avatar has no parameter by that name, or
   has it as another type.
3. Choose what it sends in **From** (see below).
4. Set **Type** to match the parameter on your avatar. When you pick a
   parameter from the list, Hedon sets it for you.

The switch beside each output turns it on or off. Outputs only send while
Hedon is on.

## What it can send

![Choosing what an output sends](/images/guide/osc-outputs-from.png)

- **A toy's motor**, the level one motor gets, after the toy's settings.
  Pick the toy and motor. Toys you've set up before are listed too, even
  while they're offline.
- **Strongest toy level**, the highest level any of your toys gets. One
  meter for all of them.
- **Toy count**, how many toys are online. Leave **Toys** on **All toys**,
  or pick one toy to count only toys of that kind. As an Int it's the
  count, as a Bool it's on while at least one is online.
- **Toy battery**, a toy's battery from 0 to 1, or 0 while it's offline.
- **Shocker armed**, on while any shocker is armed.
- **Shocking**, a shock's strength while it lasts, or a Bool that's on
  while shocking.
- **Hedon on**, on while Hedon is on.
- **Avatar input**, a value from your avatar's parameters or SPS/TPS, set
  up like a toy's input, with the same processing and filters.

## Types

- **Float** sends 0 to 1.
- **Int** sends 0 to 255. For the toy count, it's the count itself.
- **Bool** is on or off. For levels, **On at** sets the level where it
  turns on. **Invert** sends the opposite, for a toggle that works the other
  way round.

**How often** sets how fast it sends, from 20 times a second to once a
minute. Changes go out at most that often, and an unchanged value is sent
again every second (or at that rate, if slower), so an avatar that reloads
catches up. VRChat drops OSC that comes too fast, so 10 to 20 times a
second is plenty for levels, and something slower suits a status. Turn on
**Send only on change** to never send an unchanged value again.

## Setting up the avatar

- The avatar needs the parameter, with the same name and type. Hedon
  suggests names starting with `Hedon/Out/`, so outputs stay apart from your
  other parameters.
- Others only see it if the parameter is in your avatar's synced
  parameters. Left unsynced, only you see it, and it costs no sync space.
- An output's parameter can't also be an input for a toy. VRChat reports
  every parameter back to Hedon, so it would feed itself.

Graphs can send to avatar parameters too, with the
[Send avatar parameter](@/guide/graphs-nodes-outputs.md#send-avatar-parameter) box, for anything
an output alone can't do.
