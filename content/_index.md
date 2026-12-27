+++
title = "Hedon Pro"
description = "Build your own interactions for your avatar in VRChat, or start from 50 ready-made templates. Plus shockers, SteamVR tracking, a stream overlay and more."

# The front page (templates/index.html): one story, from the opening clip
# to the close. The demos' timings live in the template's script.
[extra]
headline = "Level up your interactions."
lead = "Design your own systems for all kinds of silly, sensual, or even devious moments."
soon = "Coming soon for Windows and Linux"
close_title = "Join the community!"
close_text = "Join the Discord to follow updates and get notified when it's released."
# Scenes and the wiring map (after the feats); their entries are below
scenes_eyebrow = "Put it together"
scenes_title = "Run as many as you like."
scenes_lead = "Every graph runs at the same time. A few ways to mix them."
wire_title = "Anything can start anything."
wire_lead = "Wire any of these to any of those. Every template is built this way, and you can build your own."
wire_from = ["A touch on your avatar", "A PhysBone grab or pull", "SPS or TPS", "How loud you are", "Being muted", "Your pose in SteamVR", "Your hands and hips", "How fast you move", "A world loading", "Any avatar parameter"]
wire_mid = ["Held for a while", "Every Nth time", "A bar that fills", "Warn, then punish", "Chance", "A timer", "Not while AFK"]
wire_to = ["Toys", "Shockers", "Your avatar's toggles", "Marks and counters on your avatar", "Stream overlay bars", "Pop-ups on stream", "Patterns you recorded"]

# What else it does, beside the templates. `clip` is a file in
# static/videos (its poster is the same name in static/images/clips), and
# `page` is where "More about it" goes.
[[extra.feats]]
name = "Your trackers."
clip = "trackers.mp4"
tag = "SteamVR"
line = "Kneeling, bowing, hands behind your head. What SteamVR tracks is an input."
facts = ["Headset on or off, how low you are, how far you bow", "Trackers by their role, like hips, feet, knees and chest", "A tracker losing tracking never counts as a move"]
page = "@/features/full-body-play.md"

[[extra.feats]]
name = "Your overlay."
clip = "wrist.mp4"
tag = "In VR"
line = "Stop everything, arm shockers and switch graphs without taking the headset off."
facts = ["Wakes when you look at it, fades when you don't", "Shrinks to a small tab", "Grab it to put it anywhere"]
page = "@/features/steamvr-overlay.md"

[[extra.feats]]
name = "Your shockers."
clip = "shockers.mp4"
tag = "PiShock and OpenShock"
line = "Hubs over USB. Nothing over the internet."
facts = ["Limits only you can change, in the app", "Starts unarmed, every time", "One press stops toys and shockers immediately"]
page = "@/features/shockers.md"

[[extra.feats]]
name = "Your stream."
clip = "stream-overlay.mp4"
tag = "Stream overlay"
line = "Bars, pop-ups and stats, as a Browser Source in OBS."
facts = ["Bars from your graphs, like Begging, Edge and Strikes", "Pop-ups when a shocker beeps, vibrates or shocks", "Change the look in Hedon, OBS follows immediately"]
page = "@/features/stream-overlay.md"

[[extra.feats]]
name = "How loud you are."
clip = "voice.mp4"
tag = "Voice in VRChat"
line = "Begging, going quiet, getting loud, being muted. Hedon hears how loud you are, never what you say."
facts = ["Beg for it, Silenced, Hush, Loud mouth", "You set what counts as quiet or loud", "Muted in VRChat counts too"]
page = "@/templates.md"
# Scenes (templates/index.html, after the feats): a few templates on at
# once, as a story. `clip` as in feats; `uses` are the templates and what
# they need. The clips are stand-ins until each scene is recorded.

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
