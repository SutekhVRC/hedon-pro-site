+++
title = "Nodes: events"
description = "Moments, timers, counts and chance."
weight = 6
[extra]
group = "Making graphs"
soon = true
+++

An event is a single moment, like a touch starting. Event ports have red
dots, and event inputs take any number of wires. A setting marked
*wireable* can take a wire instead of its own value (see
[Settings that take a wire](@/guide/graphs-how-they-work.md#settings-that-take-a-wire)).

## From levels to events and back

### Edge

Turns a level into events.

- **on**, an event each time the input turns on.
- **off**, an event each time it turns off.

Most event chains start here, for example Compare, then Edge, so each touch
is one event.

### Pulse

On for **Length** (wireable) after each event on **in**. Another event
starts the time again.

### Latch

On after an event on **set**, off after one on **reset**. Use it to
remember that something happened, like being caught, until it's cleared.

### Toggle

Each event on **flip** turns it on if it's off, off if it's on.

### Meter

A level that events step up and down, from empty to full.

- **up** raises it one step, **down** lowers it one, **reset** empties it.
- **level**, how full, 0 to 1.
- **full**, an event each time it reaches the top.
- **Levels** (wireable), how many **up** events fill it.

It stops at full and at empty. Unlike a Counter, it doesn't start over by
itself.

## Timing

### Delay

Passes each event on after **Wait** (wireable). Several can be on their way
at once.

### Cooldown

Passes an event on, then lets none through for **Wait** (wireable). Use it
so a burst of touches counts once, or a shocker can't fire too often.

### Repeat

While **while** is on, fires **tick** at once and then every **Every**
seconds (wireable), up to **Times** (wireable), then one **done** after the
same wait.

- **progress** goes from 0 at the first tick to 1 at the last. Wire it to a
  shocker action's **rise** to make each tick stronger.
- Turning **while** off stops it and starts it over, but it never ticks
  sooner than **Every** after the last one.
- It stops after at most 20 times. There's no endless setting, since what it
  drives may be a shocker.

## Counting and choosing

### Counter

Counts events on **count**, and every **Every** (wireable) one fires
**every** and starts over.

- **reset** starts over.
- **progress**, how far along, 0 to 1.

### Branch

Each event on **in** leaves on **yes** while **when** is on, otherwise on
**no**. Use it to judge something at the moment it happens, like whether
you're kneeling when a countdown ends.

### Chance

Each event leaves on **yes** **Chance** percent of the time (wireable),
otherwise on **no**.

### Random

Each event on **in** picks a value between **Min** and **Max** (both
wireable).

- **out** holds it, **Min** until the first event.
- **rolled** passes the event on after **out** has the new value, so a
  shocker action fed by both gets that strength.

### Sequence

Sends each event on **in** to the next output in turn, **1** to **Steps**
(up to 4, wireable), then back to **1**. **reset** goes back to **1**. Use it
for a warning first, then a punishment.
