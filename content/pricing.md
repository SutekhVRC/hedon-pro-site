+++
title = "Pricing"
description = "Hedon is free and open source. Hedon Pro is for supporters on Patreon, and replaces the free app without losing your settings."
template = "pricing.html"

# The Pro half shows `price` (e.g. "$5") over "a month, on Patreon", and a
# box for each tier. Left empty, it says "On Patreon." and shows no tiers.
[extra]
price = "$8.50"
tiers = [
  { name = "Donation", price = "$5", gets = "Receive the \"Lovely Bean\" role in the discord." },
  { name = "Hedon Pro", price = "$8.50", gets = "Hedon Pro & Discord Role: \"Hedon Pro\"" },
  { name = "Hedon Lover", price = "$15", gets = "Hedon Pro & Discord Role: \"Hedon Lover\"" },
  { name = "Buy me pizza <3", price = "$45", gets = "Hedon Pro, Supporter Badge in app, Discord Role: \"Pizza Delivery Bean\"" },
  { name = "Crazy Unconditional Support", price = "$100", gets = "Hedon Pro, Supporter Badge in app, Discord Role: \"Hedonistic\", Feature suggestion priority, One custom made graph system for you!" },
]

free_line = "Your avatar's parameters and SPS/TPS, driving your toys over Bluetooth or Intiface."
pro_line = "Everything on this site: 43 templates, poses, your voice, shockers, the stream overlay. It replaces the free app and keeps your settings."

# The comparison: everything in both first, then what Pro adds
compare = [
  { what = "VRChat OSC parameters, avatar system input processor implementations: SPS and TPS", free = true },
  { what = "Bluetooth (BPIO), or Intiface Central", free = true },
  { what = "Diagnostics", free = true },
  { what = "Themes", free = true },
  { what = "Panic stop", free = true },
  { what = "Graphs and 43 templates", free = false },
  { what = "SteamVR tracking data", free = false },
  { what = "Audio processing microphone/system audio", free = false },
  { what = "VRChat events (World change/Player Events)", free = false },
  { what = "Shockers USB Only (PiShock & OpenShock)", free = false },
  { what = "Stream overlay", free = false },
  { what = "Reactive custom OSC outputs", free = false },
  { what = "Pattern recording", free = false },
  { what = "Avatar profiles", free = false },
  { what = "Extra quality of life", free = false },
]

questions = [
  { q = "Do I need an account?", a = "No. Hedon runs on your PC and works offline. Shockers connect over USB." },
  { q = "How do I unlock Pro?", a = "With a license key: run /key in the Hedon Discord and paste the key into Hedon Pro once. It's checked on your PC, and works on every PC you use." },
  { q = "Do I keep my settings?", a = "Yes. Pro replaces the free app and keeps your toys and settings." },
  { q = "What if I stop supporting?", a = "Every build you already have keeps working, forever. You lose the Pro builds channel, and your key won't unlock builds that come out after that. Support again and run /key for a key that does.", terms = true },
  { q = "Which platforms?", a = "Windows and Linux, on PC." },
]
+++
