+++
title = "Guide"
description = "Everything about Hedon, from setting it up and connecting toys and avatars to every setting and what Pro adds."
sort_by = "weight"
[extra]
# The topics beside each guide page, in these groups (each page names its
# own with `group`)
groups = ["Getting started", "Using Hedon", "Hedon Pro", "Making graphs", "Help"]
# Pro's own groups, and the card at the end of every other guide page
pro_groups = ["Hedon Pro", "Making graphs"]
pro_card = "Hedon Pro adds graphs and 49 ready-made templates, SteamVR tracking, shockers and a stream overlay, on top of everything here."
+++

Hedon connects Bluetooth toys to your VRChat avatar using VRChat's OSC.
It's free and open source, for Windows and Linux.

**Hedon was called VibeCheck** until 0.9.0. Your settings move across by
themselves the first time Hedon starts. If your avatar uses the app's own
parameters, rename them from `vibecheck/...` to `hedon/...`
([OSC API](@/guide/osc-api.md)).

## Getting started

1. [Get a toy that Buttplug.io supports](https://iostindex.com/?filter0ButtplugSupport=4).
2. [Set up your Bluetooth connection](@/guide/connecting-toys.md), or use
   [Intiface Central](@/guide/intiface-central.md) if your PC has no Bluetooth.
3. [Download the installer](https://github.com/SutekhVRC/Hedon/releases/latest) and install Hedon.
4. [Set up your avatar](@/guide/avatar-setup.md) with a known system, or make your own. Using SPS? See the [SPS quick setup](@/guide/sps-quick-setup.md).
5. [Set up the Hedon app](@/guide/app-setup.md).

When no toys are connected, the app's home screen shows these steps as a
checklist that ticks itself off as you go.

Having problems? Try the [FAQ](@/guide/faq.md), or
[ask in the Discord](https://discord.gg/nJQ9Khd2At). Attaching your
[log file](@/guide/settings.md#log-files) helps a lot when you report a bug.
