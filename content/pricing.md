+++
title = "Pricing"
description = "Hedon is free and open source. Hedon Pro is for supporters on Patreon, and replaces the free app without losing your settings."
template = "pricing.html"

# The Pro half shows `price` (e.g. "$5") over "a month, on Patreon", and a
# box for each tier. Left empty, it says "On Patreon." and shows no tiers.
# `price_note` shows in pink under the price; leave it out to hide it.
[extra]
price = "$7.95"
price_note = "Early supporter price for the first two weeks, then $9.95. Join early and keep $7.95 for as long as you support."
tiers = [
  { name = "Donation", price = "$5", gets = "The \"Lovely Bean\" role in the Discord." },
  { name = "Hedon Pro", price = "$7.95", gets = "Hedon Pro, and the \"Hedon Pro\" Discord role." },
  { name = "You love Hedon!", price = "$15", gets = "Hedon Pro, your name in the app's supporters list, and the \"Hedon Lover\" Discord role." },
  { name = "Buy me pizza <3", price = "$45", gets = "Hedon Pro, your name in the app's supporters list, the \"Pizza Delivery Bean\" Discord role, and priority for your feature ideas." },
  { name = "Crazy Unconditional Support", price = "$100", gets = "Hedon Pro, your name in the app's supporters list, the \"Hedonistic\" Discord role, priority for your feature ideas, and a graph made just for you when you join!" },
]

free_line = "Your avatar's parameters and SPS/TPS, driving your toys over Bluetooth or Intiface."
pro_line = "Everything in Hedon, and a lot more. See the comparison below."
# Under the Pro line, with a tick
pro_keep = "Whatever you pay for is yours forever. Every build you get while supporting keeps working, even if you stop."

# The comparison: everything in both first, then what Pro adds
compare = [
  { what = "Your avatar's parameters, SPS and TPS", free = true },
  { what = "Toys over Bluetooth or Intiface Central", free = true },
  { what = "Smooth, rate and constant modes for every motor", free = true },
  { what = "Strokers like The Handy, with strokes in time with you", free = true },
  { what = "Different toys for different sockets and plugs", free = true },
  { what = "Control Hedon from your avatar, toys by anatomy, batteries on your avatar", free = true },
  { what = "OSCQuery, so it works alongside other OSC apps", free = true },
  { what = "Diagnostics", free = true },
  { what = "Themes", free = true },
  { what = "Panic stop", free = true },
  { what = "Windows and Linux, offline, no account", free = true },
  { what = "Graphs and 55 templates", free = false },
  { what = "Avatar setup help that finds your zones and suggests a system", free = false },
  { what = "PhysBones as inputs, like grabbing a tail or ear", free = false },
  { what = "SteamVR tracking: poses and trackers", free = false },
  { what = "SteamVR overlay: a panel on your wrist in VR", free = false },
  { what = "How loud you are and mute in VRChat", free = false },
  { what = "VRChat events: worlds loading, players joining", free = false },
  { what = "Shockers over USB (PiShock and OpenShock)", free = false },
  { what = "Stream overlay", free = false },
  { what = "Custom OSC outputs", free = false },
  { what = "Patterns like waves, pulses and heartbeat, or record your own", free = false },
  { what = "Avatar profiles", free = false },
]

questions = [
  { q = "Do I need an account?", a = "No. Hedon runs on your PC and works offline." },
  { q = "How do I unlock Pro?", a = "With a license key. Run /key in the Hedon Discord and paste the key into Hedon Pro once. It's checked on your PC, and works on every PC you use." },
  { q = "Do I keep my settings?", a = "Yes. Pro replaces the free app and keeps your toys and settings." },
  { q = "What if I stop supporting?", a = "Every build you already have keeps working, forever. You lose access to new builds until you support again.", terms = true },
  { q = "Which platforms?", a = "Windows and Linux, on PC." },
]
+++
