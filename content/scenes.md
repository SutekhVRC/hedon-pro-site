+++
title = "Scenes"
description = "Every graph runs at once. A few ways to mix templates, and everything that can start something, decide, and drive it."
template = "scenes.html"
[extra]
soon = true
scenes_eyebrow = "Put it together"
scenes_title = "Run as many as you like."
scenes_lead = "Every graph runs at the same time. A few ways to mix them."
wire_title = "Anything can start anything."
wire_lead = "Wire what starts it, through what decides, to what it drives. Every template is built this way, and you can build your own."

# Each scene: a few templates on at once, as a story. `clip` is
# static/videos/scene-<clip>.mp4, its poster static/images/clips/scene-<clip>.jpg;
# `uses` are the templates and what they need.
[[extra.scenes]]
name = "Party pet"
clip = "party-pet"
story = ["Friends pat your head and your toy purrs. Every 10th pat is \"Good pet!\" and five seconds at full.", "Your toy follows your tail when they tug it. Wander off and you're warned, then buzzed."]
uses = ["Good pet", "Tail tease", "Stay put", "Hip tracker"]

[[extra.scenes]]
name = "Training night"
clip = "training-night"
story = ["Kneel and bow your head for two seconds to be rewarded. Then stay down, standing is a beep and five seconds to get back down.", "Hands behind your head when you're told, and keep them there."]
uses = ["Bow down", "Stay down", "Hands behind your head", "Shocker"]

[[extra.scenes]]
name = "Spank and strip"
clip = "spank-strip"
story = ["Every spank is stronger than the last, full on the fourth, then it starts over.", "Being touched takes a piece of clothing off every 20 seconds."]
uses = ["Stronger each touch", "Strip tease", "Avatar toggles"]

[[extra.scenes]]
name = "Quiet time"
clip = "quiet-time"
story = ["Too loud three times and your gag goes on for 30 seconds.", "Stay quiet and your toy keeps going. Mute yourself and it beats like a heart."]
uses = ["Gagged", "Hush", "Muted heartbeat", "A gag on your avatar"]

[[extra.scenes]]
name = "Endurance"
clip = "endurance"
story = ["Touch yourself if you can take it. Your toy builds, and every 3 seconds the shocker comes a step stronger.", "Your avatar blushes with your toy, so everyone around you can see."]
uses = ["Electrical endurance", "Toy level on your avatar", "Hip tracker"]
+++
