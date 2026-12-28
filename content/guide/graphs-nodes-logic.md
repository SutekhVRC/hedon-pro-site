+++
title = "Nodes: processing and logic"
description = "Shaping levels, deciding on and off, and math."
weight = 6
[extra]
group = "Making graphs"
soon = true
+++

These boxes take levels or on/off and give levels or on/off. A setting
marked *wireable* can take a wire instead of its own value (see
[Settings that take a wire](@/guide/graphs-how-they-work.md#settings-that-take-a-wire)).

## Processing

The same steps a toy's own settings use, as boxes.

### Smooth

Averages the level over a time window, so it rises and falls gently.

- **Time** (wireable), how long it takes to catch up with a change.

### Rate

Follows how fast the input moves, not where it is, so steady strokes give a
steady level. It winds down once the input stops moving.

- **Sensitivity** (wireable), how strongly movement turns into level. 1 is
  full at about one full in-and-out stroke a second.
- **Falloff** (wireable), higher stops sooner once the input stops.

### Constant

A fixed **Level** (wireable) while the input is on, 0 while it's off.

### Idle and Range

- Exactly 0 becomes **Idle** (wireable).
- Anything else is kept between **Min** and **Max** (wireable).

## Strokers

Wire one of these into a stroker's **Toy motor** box to choose how it moves (see [How a stroker moves](@/guide/strokers.md#how-a-stroker-moves)). A stroker fed anything else follows it, with the defaults.

- **Follow**, the level is where it goes in the stroke zone.
- **Rhythm**, the level is where it goes, but back-and-forth movement plays as whole strokes in time with it. Best for depth.
- **Stroke**, the level is how fast it strokes the zone. 0 stops it, or sends it to its idle position.

Each has the same settings:

- **Stroke zone**, its bottom and top (each wireable). Once one takes a wire, they show as two rows.
- **Slowest** (Stroke only) and **Fastest**, in strokes a minute (wireable).
- **Swap top and bottom**, for a toy mounted the other way up.
- **Idle position**, where it goes at exactly 0. Off, it stays where it stopped.

A wired setting changes as the stroker runs: the move under way finishes, and the next one uses it.

## Deciding on and off

### Compare

On while the level is above, below or between values.

- **Mode**, Above, Below or Between.
- **Threshold**, or **From** and **To** for Between (wireable).
- **Margin** (wireable), how far back past the line the level has to go to
  switch again. A little margin stops a value that wobbles around the line
  from flipping it on and off many times a second.

### Hold

On once its input has stayed on for **Time** (wireable) without a break,
off as soon as the input is off. Use it for "held for 3 seconds".

### AND, OR, NOT

- **AND**, on while both **a** and **b** are on.
- **OR**, on while either is on.
- **NOT**, on while its input is off.

### Gate

Passes **level** while **open** is on, 0 otherwise. Use it to let a level
through only while something is true, like being tracked or not AFK.

### Switch

Gives **a** while **when** is on, **b** while it's off. Use it to pick
between two sources, like a hip tracker when there is one and the headset
otherwise.

## Level math

### Max and Min

The higher (Max) or lower (Min) of **a** and **b**. Max is how two things
drive one motor, such as a purr plus a reward burst.

### Map range

Maps the level from one range onto another. **In low** and below come out
as **Out low**, **In high** and above as **Out high**, and everything
between is spread evenly. All four are wireable.

### Invert

1 minus the level.

### Add

**a** plus **b**, up to 1.

### Multiply

**a** times **b**, kept within 0 to 1. Multiply a level by a Control to give
it a strength knob.

### Curve

Bends the level. **Bend** (wireable) above 1 starts gentle and gets steep,
below 1 starts strong and levels off. 0 and 1 stay where they are.

### Math

Works out a formula of its inputs **a** to **h**, such as `(a + b) * 2`. Its
result isn't limited to 0 to 1, so it can work out seconds, counts or
metres, for example twice a Control's time.

- Numbers, the inputs `a` to `h`, `+ - * / % ^` and brackets.
- Comparisons `< <= > >=` give 1 if true and 0 if not.
- `min(x, y)`, `max(x, y)`, `clamp(x, low, high)`, `abs`, `round`, `floor`,
  `ceil` and `sqrt`.
- `if(test, then, otherwise)` gives *then* when *test* is 0.5 or more.
- An input that isn't a number, and a result that isn't one (like a
  division by 0), counts as 0.
