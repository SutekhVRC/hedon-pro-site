+++
title = "The graph editor"
description = "Adding boxes, wiring them, settings, subsystems and shortcuts."
weight = 2
[extra]
group = "Making graphs"
soon = true
+++

Open **Graphs** and pick a graph, or click **New graph** under the list
for a **Blank graph**, one **From a template…**, or **Import a graph…**
someone shared. A new graph starts switched off. Turn it on with the switch
at the top right.

Each graph has two views at the top.

- **Configure** sets it up without touching a box. See
  [Configure and templates](@/guide/graphs-configure.md).
- **Edit** is the canvas, where you build it.

Everything is saved as you go. While Hedon is on, a change applies at once.

## Adding boxes

Right-click the canvas, or press **/**, and type to search. Arrows and
**Enter** pick one. The node reference has a page for each group.

- [Sources](@/guide/graphs-nodes-sources.md), what it listens to.
- [Processing and logic](@/guide/graphs-nodes-logic.md), levels in and out.
- [Events](@/guide/graphs-nodes-events.md), moments, timers and counts.
- [Outputs](@/guide/graphs-nodes-outputs.md), what it drives.

Hover a box to see what it does.

## Wiring

Drag from an output (on the right of a box) to an input (on the left).
Drop a wire on empty canvas and the add menu opens with only the boxes that
can take it, already wired once you pick one.

- Events only wire to events, and levels and on/off to levels and on/off.
- Each input takes one wire, but event inputs take any number.
- A wire that would make a loop is refused.

To remove a box or wire, select it and press **Delete**.

## Settings

Double-click a box, or click its cog, to open its settings. Every box can
have a **Name**, shown on it instead of its kind.

The cable button beside a number setting gives the box an input for it, so
a wire sets it instead (see
[Settings that take a wire](@/guide/graphs-how-they-work.md#settings-that-take-a-wire)).
Click it again to go back to the box's own value.

Top-level inputs and outputs also have fields for **Configure** (a title,
a description, and whether they're optional). They're covered in
[Configure and templates](@/guide/graphs-configure.md).

## Subsystems

A subsystem is a graph inside a box. Select some boxes and press **Ctrl+G**,
or the group button in the toolbar, and they fold into one box. Wires that
crossed the edge become the subsystem's ports.

- **Double-click** a subsystem to go inside. **Escape**, or the path above
  the canvas, comes back out.
- Inside, **Subsystem input** and **Subsystem output** boxes are its ports.
  Add more to give it more. Their **Name** is the port's name outside.
- **Expand into its nodes** in its settings puts the boxes back, wired as they were.
- Subsystems can hold subsystems, up to 8 deep.

Templates keep their working parts in one subsystem, so the top level shows
only what it listens to and what it drives.

## Tidy up

The tidy button in the toolbar lays the boxes out left to right, in the
order values flow.

## Shortcuts

| To | Do |
|---|---|
| Add a box | Right-click the canvas, or press **/** |
| Wire two boxes | Drag from an output to an input |
| Add a box for a wire | Drop the wire on empty canvas |
| Open a box's settings | Double-click it, or click its cog |
| See what a box does | Hover it |
| Remove | Select a box or wire, then **Delete** |
| Select several | **Shift**+drag |
| Copy, paste, duplicate | **Ctrl+C**, **Ctrl+V**, **Ctrl+D** |
| Undo, redo | **Ctrl+Z**, **Ctrl+Y** |
| Group into a subsystem | Select boxes, then **Ctrl+G** |
| Go inside a subsystem | Double-click it, **Escape** to come out |
