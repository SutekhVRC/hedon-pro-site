+++
title = "Graph templates"
description = "Adding a ready-made graph, setting it up, and tuning it."
weight = 2
[extra]
group = "Hedon Pro"
soon = true
+++

Templates are ready-made graphs to play with, or to change into something
of your own. All 55 are on the
[Templates](@/templates.md) page, with what it listens to, what it drives
and what you can tune.

## Adding one

1. Open **Graphs**, click **New graph** under the list, then **From a
   template…**. Search finds templates by name, tag or what they use.
2. Pick a template. Under **What starts it** and **What it drives**, choose
   what it needs, such as a parameter, a PhysBone, a toy motor or a shocker.
   **Choose later** leaves one to pick in the graph's **Configure** view.
3. Click **Add to my graphs**. It opens switched off.
4. Turn it on with the switch at the top right, and turn Hedon on.

You get your own copy. Change it, remove it, or add the template again for
a fresh one (e.g. for a second toy).

**Switch the toy's own feature off first.** If the toy's settings also
drive that motor, the two get in each other's way. With Edge and deny, the
toy would carry on while you're being denied.

## What they need

| A template that listens to | Needs |
|---|---|
| SPS / TPS | An avatar with SPS or TPS |
| How loud you are, how fast you move, how upright you are | Nothing, every avatar has these |
| An avatar parameter (a touch, an order, a gag) | A parameter on your avatar, such as a contact |
| A PhysBone (leash, tail) | That PhysBone, and your avatar sending its parameters |
| SteamVR (your pose, trackers, hands) | SteamVR running; see [Full-body play](@/features/full-body-play.md) |
| Worlds loading | VRChat's logging on |

Templates that drive a shocker need it armed. Those that drive a stream
bar need the [stream overlay](@/features/stream-overlay.md) on in OBS.

Templates made for strokers, such as Handjob, Feel what you give and Edged, drive a
**Stroker**: pick your stroker's motor under **What it drives**. Search
*stroker* to find them all. Their **Tune** has the stroke's top and its
speeds; see [Strokers](@/guide/strokers.md) for how they move.

## Configure and tune

A template's graph opens on **Configure**, in three columns:

- **Inputs** is what starts it, such as the avatar parameter or PhysBone it
  listens to.
- **Tune** lists its knobs, like how long, how strong and how loud counts.
  Each says what it does.
- **Outputs** is what it drives, its toy motors, shockers, the avatar
  parameters it sends and its stream overlay label. Use **+** beside a toy
  motor, a shocker or a parameter to drive more than one, and the **X** to
  remove an extra one.

To change more, switch to **Edit** and open any box's settings.
[Making graphs](@/guide/graphs-how-they-work.md) explains every box.

## Shockers

None of the templates shock as they come. They beep and vibrate until you
change a **Shocker action** box's **Action** to shock, which the shocker's own
settings must also allow. They only act while the shocker is armed, and
always within its limits.

- **Others can set some of these off** if they can touch your avatar or
  reach its parameters. Use parameters only people you trust can reach, and
  VRChat's interaction settings.
- **Panic disarms everything,** and so does turning Hedon off. Keep panic
  within reach, and give Kneel or else its release parameter, because if tracking
  drops, kneeling may not be noticed.
- **The shocker's limits win.** Kneel or else's last step is 1.5 seconds,
  longer than the starting **Longest** of 1 second, and its 8 steps are
  more than the starting 3 **Per minute**. Raise those to let them
  all through.

## Good to know

- **Master intensity, panic and your safety limits apply** as everywhere.
  Set master intensity low the first time.
- **Nothing happens until VRChat sends something,** so starting Hedon
  doesn't start them. Some run without anyone touching you (Hush, Muted
  heartbeat, Hold still), so turn those off when you're done.
- **If you go AFK,** the ones that watch you stop or wait, and the kneeling ones
  spare you.
- **When VRChat closes,** toys stop and every graph starts over. So do
  counts when you turn Hedon or the graph off and on, change avatar, or
  change the graph's boxes or wires. Turning a knob in **Tune** doesn't.
- **Loading tease runs through the load screen,** where Hedon otherwise
  stops your toys.

## If nothing happens

1. Is Hedon on, and the graph's switch on?
2. Is the toy connected, and is it the one the graph drives?
3. With the graph open, are values moving? If the first box stays at 0,
   VRChat isn't sending it. Check the parameter, PhysBone or SPS on your
   avatar.
4. **Shockers.** Is it armed, and the hub connected? Open **Diagnostics > App
   log** and type `pishock` in the filter. Every command is listed as sent
   or skipped, and why. "Sent" means the hub was told; it doesn't say
   whether the collar reacted.
5. **Edge and deny.** You may be denied. Stop for 4 seconds.

## Sharing

A template you've changed is an ordinary graph. **Export** copies it,
saves it to a file or keeps it in **My templates**, where you can describe
it, give it a category and add tags. **New graph > Import a graph…** adds
one. Whoever imports a graph picks their own toy and parameters, and it
comes in switched off.
