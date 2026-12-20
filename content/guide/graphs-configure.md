+++
title = "Configure and templates"
description = "Making a graph easy for anyone to set up and tune, and sharing it."
weight = 8
[extra]
group = "Making graphs"
soon = true
+++

A good graph can be set up without ever opening **Edit**. Everything in
**Configure** comes from the graph itself, so you decide what its user sees.

## What Configure shows

**Configure** has three columns.

- **Inputs**, the top-level boxes it listens to, which are Avatar parameter,
  PhysBone, SPS / TPS, and SteamVR boxes reading Distance from a spot (for
  their spot).
- **Tune**, every Control in the graph, inside subsystems too.
- **Outputs**, the top-level Toy motor, Send avatar parameter, Shocker
  action and Stream overlay boxes.

Something still to pick is outlined, so a new user sees at once what's left.

Only the top level counts for Inputs and Outputs. Keep the boxes a user has
to pick at the top level, and fold the rest into a subsystem with **Ctrl+G**.
Every template is built this way.

## Naming what it needs

Open the settings of a top-level input or output for these fields.

- **Title**, its name in Configure, such as Order, Toy or Collar. Empty
  uses the box's kind.
- **Description**, the line under the title, such as "A contact or button
  for what you have to do".
- **Optional**, Configure won't ask for it, and marks it (optional). Use it
  for extras, like a "Let go" parameter.

Shocker boxes also have **Shared shocker** and its description. Shocker
boxes with the same text share one shocker picker in Configure, titled with
it, so a Warning beep and a Punishment pick the same collar once.

## Knobs

Add a [Control](@/guide/graphs-nodes-sources.md#control) for each thing a
user might want to change, give it a clear **Name** and **About**, and wire
it into the settings it changes. Tips for good knobs:

- Pick the **Kind** that fits, Time for seconds, Count for "every 10th",
  Level for strengths. Tune shows each the right way.
- Set **Min** and **Max** to what's sensible, so no setting can break the
  graph.
- Use **Group** to sort them under headings, like Shocker or Timing.
- One Control can feed several settings. Use
  [Math](@/guide/graphs-nodes-logic.md#math) between when one needs a
  different number, like half the time.

Tune is also docked beside the canvas in **Edit**, so you can tune while you
watch it run.

## Sharing

**Export**, at the top of a graph, copies it as text, saves it to a file, or
keeps it in **My templates**. There you can describe it, give it a category
and add tags, and make new graphs from it whenever you like.

**New graph > Import a graph…** adds a shared one from text or a file.

- It comes in switched off.
- Whoever imports it picks their own toys, parameters and shockers.
- Shockers that aren't theirs are cleared, so a shared graph never acts on a
  shocker until they pick one.

## Before you share

- Turn it on and try every path, including the ones that act on a shocker.
  Start with beeps and vibrations, and low strengths.
- Make sure it stops by itself. A Repeat stops after its set number of
  times, and a Cooldown keeps anything from firing too often.
- Guard rules with AFK. A graph that watches you should stop or wait while
  you're away (see [Recipes](@/guide/graphs-recipes.md#not-while-afk)).
- Give anything that punishes a way out, like an optional "Let go"
  parameter, and say in its description what starts it.
