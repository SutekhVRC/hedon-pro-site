+++
title = "Try it: build a graph"
description = "Build Good pet right here, wire by wire, and pat it to watch it run. No app needed."
weight = 3
template = "guide-lab.html"
[extra]
group = "Making graphs"
soon = true
+++

## What you built

This is the heart of the **Good pet** template. The real editor works the
same way, with the same boxes, ports and wires, and many more boxes to pick
from.

- **Levels** (round dots) are numbers from 0 to 1, like how close a hand is.
- **On/off** (square dots) is a level that's either on or off.
- **Events** (diamonds) are single moments, like a pat starting. Events only
  meet events.
- **Each input takes one wire**, so a new wire replaces the old one. Event
  inputs are the exception, they take any number.

## Where to go next

The [written tutorial](@/guide/graphs-tutorial.md) builds the same graph in
the app, then gives it knobs for **Tune**, folds it into one box and shares
it. [How graphs work](@/guide/graphs-how-they-work.md) covers the rules, and
[Recipes](@/guide/graphs-recipes.md) has more building blocks.
