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
wire_lead = "Wire any of these to any of those. Every template is built this way, and you can build your own."
wire_from = ["A touch on your avatar", "A PhysBone grab or pull", "SPS or TPS", "How loud you are", "Being muted", "Your pose in SteamVR", "Your hands and hips", "How fast you move", "A world loading", "Any avatar parameter"]
wire_mid = ["Held for a while", "Every Nth time", "A bar that fills", "Warn, then punish", "Chance", "A timer", "Not while AFK"]
wire_to = ["Toys", "Shockers", "Your avatar's toggles", "Marks and counters on your avatar", "Stream overlay bars", "Pop-ups on stream", "Patterns you recorded"]

# Each scene: a few templates on at once, as a story. `clip` is a file in
# static/videos (its poster the same name in static/images/clips); `uses`
# are the templates and what they need. The clips are stand-ins until each
# scene is recorded.
[[extra.scenes]]
name = "Party pet"
clip = "leash"
story = ["Friends pat your head and your toy purrs. Every 10th pat is \"Good pet!\" and five seconds at full.", "Wander off and you're warned, then buzzed. A boop moves your spot."]
uses = ["Good pet", "Stay put", "Hip tracker"]

[[extra.scenes]]
name = "Training night"
clip = "kneel"
story = ["A boop and three beeps. Kneel in time, or else.", "Then hands behind your head, then hold still, and in VR your head and hands count too."]
uses = ["Kneel in time", "Hands behind your head", "Hold still", "Shocker"]

[[extra.scenes]]
name = "Edging, live"
clip = "denied"
story = ["The Arousal bar fills while you're used, and \"On the edge!\" pops up for chat.", "Eight seconds deep and it all stops. Denied, until you've been left alone."]
uses = ["Arousal meter", "Denied", "SPS", "Stream overlay"]

[[extra.scenes]]
name = "Marked"
clip = "stream-overlay"
story = ["Every spank leaves a mark on your avatar, a little stronger each time, fading slowly when they stop.", "Being touched takes a piece of clothing off every 20 seconds."]
uses = ["Marked", "Strip tease", "Avatar toggles"]

[[extra.scenes]]
name = "Gagged"
clip = "silenced"
story = ["While the gag is on, talking gets one beep and two seconds to finish.", "Loud anyway? That's a strike, and strike three buzzes, with \"Strike three!\" on stream."]
uses = ["Silenced", "Three strikes", "Mic level", "Shocker"]

[[extra.scenes]]
name = "Endurance"
clip = "trackers"
story = ["Touch yourself if you can take it. Your toy builds, and every 3 seconds the shocker comes a step stronger.", "Your avatar blushes with your toy, so everyone around you can see."]
uses = ["Electrical endurance", "Toy level on your avatar", "Hip tracker"]
+++
