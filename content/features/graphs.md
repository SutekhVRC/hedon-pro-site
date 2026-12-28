+++
title = "Graphs and templates"
description = "Wire up your own rules. A touch starts a toy, talking sets off a shocker, a kneel earns a reward."
weight = 1
[extra]
image = "images/clips/graphs.jpg"
video = "videos/graphs.mp4"
alt = "Adding the Headpats template, picking what starts it, then turning its knobs while it purrs"
icon = '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="4"/><rect x="6" y="7" width="5" height="4" rx="1"/><rect x="13" y="14" width="5" height="4" rx="1"/><path d="M11 9c3 0 0 7 2 7"/></svg>'
points = [
  "56 templates, from edge and deny to kneel or else, stay put and handjobs for strokers",
  "Set one up without seeing a single node, and tune it with a few knobs",
  "Logic, timers, counters, patterns and math when you want to build your own",
]
soon = true
# For the front page: a short title, one line and a few tags
short = "Build the rules"
line = "Or start from 56 templates and tune a few knobs."
tags = ["Timers", "Counters", "Chance", "Logic", "No wiring needed"]
+++

A graph is boxes wired together. On the left is what Hedon listens to, a
touch, how loud you are, how you move (in VRChat or SteamVR). On the right is what
it drives, a toy, a shocker, your avatar. In between, boxes that decide
when, how strong and for how long. Each toy's own settings are already a small graph; Pro lets
you make your own, or start from a template.

## Templates

Pick one, choose what starts it (a parameter, a PhysBone, SPS or TPS,
how loud you are, how you move) and what it drives (a toy, a shocker, your
avatar, or more than one of each), and it runs. The rest is tucked into
one box with a few knobs, like how long, how strong and how often.

- **SPS and touch:** slow burns, edge and deny, twenty strokes, roulette, headpats,
  a leash that hums when it's pulled.
- **Voice and movement:** hold still, stay on your knees, hush, beg for it.
- **Shocker:** warnings that turn into consequences, countdowns to kneel,
  freeze, silenced, three strikes. They beep and vibrate as they come,
  and shock only once you set a step to Shock.
- **Stream:** meters and pop-ups for your viewers.
- **In VR:** hands behind your head, bound hands, stay put, bow down.

## Build your own

Sources, logic (compare, and, or, gates, switches), events (counters,
latches, delays, cooldowns, chance, sequences), patterns, math, and outputs
to toys, shockers, your avatar and the stream overlay. Graphs can hold
graphs, so a whole behaviour folds into one box. The [guide](@/guide/graphs-how-they-work.md) explains
every box, with a [tutorial](@/guide/graphs-tutorial.md) to build your first.

## Share them

Copy a graph as text or save it to a file, and import someone else's.
