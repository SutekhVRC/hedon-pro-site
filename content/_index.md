+++
title = "Hedon Pro"
description = "Built on top of Hedon core, create your own interaction systems for your avatar, or start from 40 ready-made templates. Plus shockers, SteamVR tracking data, a stream overlay and more."

[extra]
headline = "Level up your interactions."
image = "images/templates.png"
image_alt = "Hedon Pro's templates: a template set up without seeing its graph"
discord_hint = "Hear there first when it's out."
badges = ["PC only", "No account", "Privacy First", "Windows and Linux"]
free_text = "Hedon itself (formerly VibeCheck) is open source and stays free. Pro is the same app with more in it, and replaces it without losing your settings."
free = [
  "Your toys from your avatar: contacts, SPS and TPS",
  "Smooth, rate, constant, ranges and idle",
  "Bluetooth, or Intiface Central on your phone",
  "Diagnostics, themes, and a stop for everything",
]
pro = [
  "Everything in Hedon",
  "Graphs and templates",
  "Patterns",
  "Shockers: PiShock and OpenShock",
  "SteamVR tracking data as inputs",
  "A panel on your wrist in VR",
  "A stream overlay",
  "Avatar profiles",
  "OSC outputs",
  "Setup help",
]
# Under the hero: what a graph can do, each from a template
chains = [
  { template = "On your knees", steps = ["You kneel or crouch", "Hold it for 2 seconds", "Your toy rewards you"] },
  { template = "Denied", steps = ["They're deep for 8 seconds", "“Denied!” pops up on stream", "Your toy stops until they back off"] },
  { template = "Kneel in time", steps = ["A partner touches you", "Three countdown beeps", "Not on your knees? The shocker acts"] },
]
# The "Everything connects" diagram
connects_in = ["Touch and penetration", "Tails, ears and leashes", "Your voice and mic", "SteamVR tracking data", "Worlds and players"]
connects_out = ["Your toys", "Shockers", "Your avatar", "Your stream"]
# The templates shown on the front page (slugs from data/templates.json)
template_picks = ["edge-and-deny", "headpats", "hush", "kneel-in-time", "arousal-meter", "stay-put"]
get_text = "Hedon Pro isn't out yet. Join the Discord to follow along and hear first when it's ready."
also = [
  { title = "Patterns", icon = '<svg viewBox="0 0 24 24"><path d="M2 12c2-5 4-5 6 0s4 5 6 0 4-5 6 0"/></svg>', text = "Record what your toy did and play it back, or draw your own" },
  { title = "Avatar profiles", icon = '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.5"/><path d="M5 20c1-4 4-6 7-6s6 2 7 6"/></svg>', text = "Each avatar keeps its own toy settings, switched as you change" },
  { title = "OSC outputs", icon = '<svg viewBox="0 0 24 24"><path d="M4 12h11M11 7l5 5-5 5"/><path d="M20 5v14"/></svg>', text = "Send levels back to your avatar: glow, sway, blush with your toys" },
  { title = "Setup help", icon = '<svg viewBox="0 0 24 24"><path d="M4 20 15 9M14 4v3M18.5 5.5l-2 2M20 10h-3"/></svg>', text = "Finds your avatar's SPS or TPS zones for you" },
  { title = "VRChat events", icon = '<svg viewBox="0 0 24 24"><path d="M6 9a6 6 0 0 1 12 0c0 6 2 7 2 7H4s2-1 2-7"/><path d="M10 19a2 2 0 0 0 4 0"/></svg>', text = "A world loading, players joining, the world's name" },
  { title = "Your theme", icon = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17A8.5 8.5 0 0 0 12 3.5z" fill="currentColor"/></svg>', text = "Everything follows the app's theme, in VR and on stream" },
]
+++
