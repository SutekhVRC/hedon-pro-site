+++
title = "Graphs and templates"
description = "Create your own systems from inputs, outputs and devices: a touch starts a toy, a word sets off a shocker, a kneel earns a reward."
weight = 1
[extra]
image = "images/templates.png"
video = "videos/templates.mp4"
alt = "The Templates dialog, setting up Stay put"
icon = '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="4"/><rect x="6" y="7" width="5" height="4" rx="1"/><rect x="13" y="14" width="5" height="4" rx="1"/><path d="M11 9c3 0 0 7 2 7"/></svg>'
points = [
  "41 templates, from edge and deny to kneel or else, bound hands and stay put",
  "Set one up without seeing a single node, and tune it with a few knobs",
  "Logic, timers, counters, patterns and math when you want to build your own",
]
soon = true
# For the front page: a short title, one line and a few tags
short = "Build the rules"
line = "Or start from 41 templates and tune a few knobs."
tags = ["Timers", "Counters", "Chance", "Logic", "No wiring needed"]
+++

A graph is a system of logical node elements that you can wire together for complex interactions. On the left, what Hedon listens
to: a touch, your voice, how you move (from VRChat or SteamVR tracking data), etc. On the right, what it drives: a toy, a
shocker, your avatar. In between, boxes that decide when, how strong and
for how long. Each toy's own settings are already a small graph; Pro lets
you make your own, or start from a template.

## Templates

Pick one, choose what starts it (an avatar parameter, a PhysBone, SPS or
TPS, your voice, how you move or stand, from VRChat or SteamVR tracking data) and what it drives (a toy, a shocker), and it
runs. The rest is tucked into one box with a few knobs: how long, how
strong, how often.

- **SPS and touch:** slow burns, edge and deny, earn it, roulette, headpats,
  a leash that hums when it's pulled.
- **Voice and movement:** hold still, stay on your knees, hush, beg for it.
- **Shocker:** warnings that turn into consequences, countdowns to kneel,
  freeze, silenced, four strikes. Beeps and vibrations as they come; shocks
  only if you build them in.
- **Stream:** meters and pop-ups for your viewers.
- **In VR:** hands behind your head, bound hands, stay put, bow down.

## Build your own

Sources, logic (compare, and, or, gates, switches), events (counters,
latches, delays, cooldowns, chance, sequences), patterns, math, and outputs
to toys, shockers, your avatar and the stream overlay. Graphs can hold
graphs, so a whole behaviour folds into one box.

## Share them

Copy a graph as text or save it to a file, and import someone else's.
