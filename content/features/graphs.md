+++
title = "Graphs and templates"
description = "Create your own systems from inputs, outputs and devices: a touch starts a haptic device, a word sets off a shocker, a pose earns a reward."
weight = 1
[extra]
image = "images/templates.png"
alt = "The Templates dialog, setting up Stay put"
icon = '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="4"/><rect x="6" y="7" width="5" height="4" rx="1"/><rect x="13" y="14" width="5" height="4" rx="1"/><path d="M11 9c3 0 0 7 2 7"/></svg>'
points = [
  "40 templates, from headpats and roulette to stay put and four strikes",
  "Set one up without seeing a single node, and tune it with a few knobs",
  "Logic, timers, counters, patterns and math when you want to build your own",
]
soon = true
+++

A graph is a system of logical node elements that you can wire togeher for complex interactions. On the left, what VibeCheck listens
to: a touch, your voice, your body movements, etc. On the right, what it drives: a haptic device, a
shocker, your avatar. In between, boxes that decide when, how strong and
for how long. Each haptic device's own settings are already a small graph; Pro lets
you make your own, or start from a template.

## Templates

Pick one, choose what starts it (an avatar parameter, a PhysBone, SPS or
TPS, your voice, your body movement or pose) and what it drives (a haptic device, a shocker), and it
runs. The rest is tucked into one box with a few knobs: how long, how
strong, how often.

- **Touch:** headpats, roulette, one more touch, a leash that hums when it's
  pulled.
- **You:** hold still, keep quiet, chased.
- **SPS and TPS:** slow builds and games for avatars that use them.
- **Shocker:** warnings that turn into consequences, countdowns to kneel,
  freeze, silenced, four strikes. Beeps and vibrations as they come; shocks
  only if you build them in.
- **Stream:** meters and pop-ups for your viewers.
- **In VR:** hands behind your head, stay put, bow down.

## Build your own

Sources, logic (compare, and, or, gates, switches), events (counters,
latches, delays, cooldowns, chance, sequences), patterns, math, and outputs
to haptic devices, shockers, your avatar and the stream overlay. Graphs can hold
graphs, so a whole behaviour folds into one box.

## Share them

Copy a graph as text or save it to a file, and import someone else's.
