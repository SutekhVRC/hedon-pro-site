+++
title = "Patterns"
description = "Recording patterns, keeping them in your library and playing them in graphs."
weight = 7
[extra]
group = "Hedon Pro"
soon = true
+++

A pattern is a level that changes over time, like a wave, a heartbeat or a
slow build. Graphs play patterns on your toys, shockers and avatar
parameters. Make one by recording what's happening, or draw one in a
graph.

Open **Patterns** in the sidebar. Record at the top, and below it your
library of saved patterns.

![The Patterns page](/images/guide/patterns.png)

## Recording a pattern

Anything a graph can read can be recorded: a toy's level (what your toy
did, after its settings), SPS or TPS depth, an avatar parameter, a
PhysBone or one of VRChat's own values.

1. Choose what to record next to **Record**.
2. Press the record button, do what you want to keep, then press it again
   to stop. Hedon samples the value 20 times a second, for up to 30 minutes.
   Hedon has to be on.
3. Look over the recording:
   - Drag its edges to cut off the start and end.
   - **Smooth** evens out jitter. 0 keeps it as recorded.
   - **Loops** blends the end back into the start, for patterns that
     repeat. **Once** plays it through and ends on its last level.
   - Give it a **Name**.
4. Click **Save to library**, or the bin to throw it away.

![A recording, ready to save](/images/guide/patterns-recorded.png)

You can also record from the [wrist panel in VR](@/guide/steamvr-overlay.md),
without taking your headset off.

## Your library

- Click a pattern's picture to play it on the selected toy in the top right **Play on** selection box, and again
  to stop.
- Click its name to rename it, and/or the loops button to change if the pattern should loop.
- On hover, its **...** menu has **Rename**, **Duplicate**, **Save to a file...** and
  **Delete**. Graphs using a deleted pattern go quiet.
- **Open a pattern file** adds a pattern someone shared with you.

Recordings stay on your computer. You can share them by exporting them to a file.

## Playing a pattern in a graph

Add a [Pattern](@/guide/graphs-nodes-sources.md#pattern) box and choose
**From the library** as its **Shape**, then the pattern. Its output is a
level like any other, so it can drive a toy, a shocker or an avatar
parameter. The box also has built-in shapes, like Wave, Pulse and
Heartbeat, and you can draw your own of up to 32 bars.
