+++
title = "How graphs work"
description = "Boxes, wires, levels, on/off and events, and what Hedon does with a running graph."
weight = 1
[extra]
group = "Making graphs"
soon = true
+++

A graph is boxes (nodes) wired together. Values come in on the left, from
your avatar, VRChat or SteamVR. Boxes in the middle decide when, how strong
and for how long. Boxes on the right drive something, a toy motor, a
shocker, an avatar parameter or the stream overlay.

Every [template](@/guide/graph-templates.md) is an ordinary graph, so the
quickest way to learn is to open one in **Edit** and watch it run. When
you're ready to build, [Try it](@/guide/graphs-try-it.md) lets you wire
one up right here, and the [tutorial](@/guide/graphs-tutorial.md) walks
through one in the app from an empty canvas.

## What flows along a wire

Every port carries one of three kinds of value. The editor shows them apart
by colour and by the shape of the port's dot.

| Kind | What it is | Example |
|---|---|---|
| **Level** | A number from 0 to 1 | How deep an SPS touch is, how loud you are |
| **On/off** | A level that's either on or off | Whether you're AFK, whether a toggle is on |
| **Event** | A single moment, with no value in between | A touch starting, a counter reaching 10 |

- **On means 0.5 or more.** Any level can go into an on/off input, and it
  counts as on from 0.5 up. An on/off read as a level is 0 or 1.
- **Events only meet events.** An event output can only wire to an event
  input, and a level or on/off can't wire to one. To turn a level into
  events use [Edge](@/guide/graphs-nodes-events.md#edge). To turn events
  into a level use [Pulse](@/guide/graphs-nodes-events.md#pulse),
  [Latch](@/guide/graphs-nodes-events.md#latch),
  [Toggle](@/guide/graphs-nodes-events.md#toggle) or
  [Meter](@/guide/graphs-nodes-events.md#meter).
- **Some values are bigger than 1.** Metres from SteamVR, seconds and counts
  from a Control, and anything from [Math](@/guide/graphs-nodes-logic.md#math)
  can be any number. Most level boxes keep their output within 0 to 1
  (Add and Multiply do), so use Math when you need the real number.

## How a graph runs

- **100 times a second.** Each time, every box works out its outputs from
  its inputs, from left to right along the wires.
- **One way only.** Wires can't make a loop. To remember something, use a
  box that holds state, like a Latch, Toggle, Counter or Meter.
- **One wire per input.** An output can feed as many inputs as you like,
  but each input takes one wire. Event inputs are the exception, they take
  any number.
- **An input with no wire reads 0.**
- **Sources start at 0.** An avatar parameter VRChat hasn't sent yet reads
  0, so nothing happens until VRChat sends something.

## Settings that take a wire

Many settings, like a Hold's time or a Compare's threshold, can come from a
wire instead of their own value. Click the cable button beside the setting
and the box gets a new input for it. Wire a
[Control](@/guide/graphs-nodes-sources.md#control) into it, and whoever uses
the graph can change it from **Configure** without opening the editor.
Changing a Control while the graph runs doesn't start anything over. A
countdown carries on, and a count is kept.

Shocker action lengths are set in milliseconds in the box, but a wire gives
them in seconds, the same as a Control's time.

## Where its commands go

- **Toy motors, shockers, avatar parameters and the stream overlay** each
  get what the graph sends them. One graph can drive all of them at once.
- **The newest command to a motor wins.** If two graphs drive the same
  motor, or a graph and the toy's own settings do, they take turns and get
  in each other's way. Switch that feature off in the toy's settings while
  a graph drives it, and combine levels inside one graph with
  [Max](@/guide/graphs-nodes-logic.md#max-and-min) instead.
- **Your safety settings always apply.** Master intensity scales every toy
  level. Panic stops toys and disarms shockers whatever a graph says. A
  shocker only acts while it's armed, and always within its own limits.
- **A toy that isn't connected** just misses what's sent to it.

## When a graph starts over

A running graph starts over, with counts, meters and timers back at the
start, when

- you turn it, or Hedon, off and on again;
- you change its boxes or wires (turning a Control in **Configure**
  doesn't);
- VRChat closes, or you change avatar.

## Watching it run

With a graph open while it runs, its wires light up and move with their
values, events flash along their wires, and each box shows its output.
Open the **Key** below the canvas to see what each colour means. If a box
stays at 0, what feeds it isn't arriving. Follow the wires back to the first
box that doesn't move.
