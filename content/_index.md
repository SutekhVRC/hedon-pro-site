+++
title = "Hedon Pro"
description = "Built on top of Hedon core, create your own interaction systems for your avatar, or start from 41 ready-made templates. Plus shockers, SteamVR tracking data, a stream overlay and more."

[extra]
headline = "Level up your interactions."
lead = "Design your own interaction systems for your devices."
facts = ["Windows and Linux", "No account", "Privacy Oriented", "PC only"]
get_text = "Hedon Pro isn't out yet. Join the Discord to follow along and hear first when it's ready."

# The hero's patch bay: what Hedon hears on the left, what it drives on the
# right, and in the middle examples from templates for the chosen input.
# Each step is [kind, text]: "in" starts it, "time" waits, "out" drives.
# `drives` lights the outputs on the right; `template` is a slug from
# data/templates.json (or leave it out for a feature that isn't one).
drives = [
  { id = "toy", name = "Your toys", icon = '<rect x="8" y="3" width="8" height="18" rx="4"/><path d="M4 9v6M20 9v6"/>' },
  { id = "shock", name = "Shockers", icon = '<path d="M13 3 6 13h5l-1 8 7-10h-5z"/>' },
  { id = "avatar", name = "Your avatar", icon = '<circle cx="12" cy="8" r="3.5"/><path d="M5 20c1-4 4-6 7-6s6 2 7 6"/>' },
  { id = "stream", name = "Your stream", icon = '<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M9 21h6"/>' },
]

[[extra.hears]]
name = "Touch and penetration"
icon = '<circle cx="9" cy="10" r="2"/><path d="M14 6a6 6 0 0 1 0 8M17 3.5a9.5 9.5 0 0 1 0 13"/><path d="M6 21c0-3 1.5-5 3-5s3 2 3 5"/>'
examples = [
  { template = "edge-and-deny", drives = ["toy"], steps = [["in", "Deep for 8 s"], ["out", "Your toy stops"], ["time", "Back after 4 s alone"]] },
  { template = "headpats", drives = ["toy"], steps = [["in", "Patted"], ["out", "A slow purr"]] },
  { template = "four-strikes", drives = ["shock"], steps = [["in", "Each touch"], ["out", "Beep, then 20, 40, 60%"]] },
]

[[extra.hears]]
name = "Tails, ears and leashes"
icon = '<path d="M4 20c6 0 4-8 10-8s3-7 7-8"/>'
examples = [
  { template = "leash", drives = ["toy"], steps = [["in", "Leash held"], ["out", "A low hum"], ["in", "Pulled harder"], ["out", "Stronger"]] },
  { template = "tail-tease", drives = ["toy"], steps = [["in", "Tail held and moved"], ["out", "Your toy follows"]] },
]

[[extra.hears]]
name = "Your voice and mic"
icon = '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'
examples = [
  { template = "hush", drives = ["toy"], steps = [["in", "Quiet"], ["out", "Runs"], ["in", "Talk"], ["time", "Stops for 8 s"]] },
  { template = "silenced", drives = ["shock"], steps = [["in", "Gag on"], ["time", "2 s to finish"], ["in", "Talk"], ["out", "Shocker"]] },
  { template = "three-strikes", drives = ["stream", "toy"], steps = [["in", "Loud"], ["out", "Strike bar fills"], ["out", "“Strike three!” pops up"]] },
]

[[extra.hears]]
name = "SteamVR tracking data"
icon = '<circle cx="12" cy="5" r="2"/><path d="M12 8v7M8 21l4-6 4 6M7 11h10"/>'
examples = [
  { template = "hands-behind-your-head", drives = ["toy"], steps = [["in", "Hands laced"], ["time", "Hold 2 s"], ["out", "Rewarded"]] },
  { template = "stay-put", drives = ["toy"], steps = [["in", "Wander 0.5 m"], ["out", "Beep"], ["time", "2 s"], ["out", "Vibration"]] },
  { template = "kneel-in-time", drives = ["shock"], steps = [["in", "A partner's touch"], ["time", "3 beeps"], ["in", "Not kneeling?"], ["out", "Shocker"]] },
]

[[extra.hears]]
name = "Worlds and players"
icon = '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c3 3.5 3 13.5 0 17M12 3.5c-3 3.5-3 13.5 0 17"/>'
examples = [
  { template = "loading-tease", drives = ["toy"], steps = [["in", "A world loading"], ["out", "Slow waves"]] },
  { name = "OSC outputs", drives = ["avatar"], steps = [["in", "Your toy's level"], ["out", "Your avatar blushes"]] },
]

# "Watch one run": each step lights in turn and the meters follow (0 to 100)
[[extra.runs]]
template = "kneel-in-time"
steps = [
  { label = "When", text = "A partner touches you" },
  { label = "Then", text = "Three countdown beeps", stream = 30 },
  { label = "After 4.5 s", text = "Are you kneeling?", stream = 60 },
  { label = "If not", text = "The shocker acts", shock = 70, stream = 100 },
]

[[extra.runs]]
template = "on-your-knees"
steps = [
  { label = "When", text = "You kneel or crouch" },
  { label = "For", text = "2 seconds", toy = 15 },
  { label = "Then", text = "Your toy rewards you", toy = 85 },
  { label = "Until", text = "You stand up" },
]

[[extra.runs]]
template = "denied"
steps = [
  { label = "When", text = "They're deep", toy = 60, stream = 20 },
  { label = "For", text = "8 seconds", toy = 80, stream = 100 },
  { label = "Then", text = "“Denied!” on stream", stream = 100 },
  { label = "Until", text = "They back off" },
]

# Free and Pro side by side; `free` is whether the free app has it
[[extra.compare]]
what = "VRChat OSC parameters, avatar system input processor implementations: SPS and TPS"
free = true
[[extra.compare]]
what = "Bluetooth (BPIO), or Intiface Central"
free = true
[[extra.compare]]
what = "Diagnostics"
free = true
[[extra.compare]]
what = "Themes"
free = true
[[extra.compare]]
what = "Panic stop"
free = true
[[extra.compare]]
what = "Graphs and 41 templates"
free = false
[[extra.compare]]
what = "SteamVR tracking data"
free = false
[[extra.compare]]
what = "Audio processing microphone/system audio"
free = false
[[extra.compare]]
what = "VRChat events (World change/Player Events)"
free = false
[[extra.compare]]
what = "Shockers USB Only (PiShock & OpenShock)"
free = false
[[extra.compare]]
what = "Stream overlay"
free = false
[[extra.compare]]
what = "Reactive custom OSC outputs"
free = false
[[extra.compare]]
what = "Pattern recording"
free = false
[[extra.compare]]
what = "Avatar profiles"
free = false
[[extra.compare]]
what = "Extra quality of life"
free = false

[extra.free]
text = "Hedon itself (formerly VibeCheck) is open source and stays free. Pro is the same app with more in it, and replaces it without losing your settings."

[[extra.also]]
title = "Patterns"
text = "Record from inputs, or draw your own"
[[extra.also]]
title = "Avatar profiles"
text = "Settings bind to the avatar you wear"
[[extra.also]]
title = "OSC outputs"
text = "Glow, sway or blush with your toys, etc."
[[extra.also]]
title = "Quality of life"
text = "General QoL like finding your SPS zones for you"
[[extra.also]]
title = "VRChat events"
text = "Worlds loading, players joining"
[[extra.also]]
title = "Your theme"
text = "In the app, in VR and on stream"
+++
