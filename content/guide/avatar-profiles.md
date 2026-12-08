+++
title = "Avatar profiles"
description = "Giving an avatar its own toy settings."
weight = 4
[extra]
soon = true
+++

VibeCheck Pro can keep your toys' settings **per avatar**: what each toy
listens to, its processors, filters and levels. Switch avatars in VRChat
and your toys switch to that avatar's settings straight away.

Every avatar uses the same settings, called **Default**, until you give it
its own.

## Giving an avatar its own settings

1. Load the avatar in VRChat.
2. In VibeCheck, either:
   - open **Settings > Avatar profiles**, or
   - open a toy, click **Default** at the top of its page, and choose
     **Separate settings for this avatar**.
3. Give the settings a name (VibeCheck fills in the avatar's name from
   VRChat once it knows it) and click **Create**.

The avatar starts with a copy of your Default settings. From then on, any
change you make while you're in that avatar stays with it, and your other
avatars keep theirs.

The button at the top of a toy's page shows which settings it's using: the
avatar's name (highlighted) for its own, or **Default**.

## Toys you connect later

A toy you connect for the first time uses the Default settings on every
avatar. To give it its own settings on the current avatar, open the toy,
click **Default** and choose **Separate settings on** (the avatar's name).

## Going back, and sharing settings

From the button at the top of a toy's page, on an avatar with its own
settings for that toy:

- **Copy to Default (other avatars):** copies this avatar's settings for
  the toy over the Default ones. Every avatar on Default gets them (the
  next time its settings load, e.g. when you switch to it); avatars with
  their own settings keep theirs.
- **Use the Default on** (the avatar's name): forgets this avatar's
  settings for the toy.

## Settings > Avatar profiles

Lists every avatar with settings of its own. Type in a name to rename
one. If one is still called "Avatar 1" or similar and you're in that
avatar, **Call it** (its VRChat name) renames it in one click.
**Delete** (click twice) forgets that avatar's settings; it uses Default
again.

VibeCheck reads avatar names from the files VRChat writes for OSC, so a
name can take a moment to appear after an avatar loads. If VRChat's OSC
is off, there's no name: type one.

## Good to know

- Switching avatars stops your toys for a moment, as before, and they pick
  up the new avatar's settings before anything starts again.
- While VRChat is closed, VibeCheck keeps using the last avatar's settings.
- Removing a toy from VibeCheck also removes it from every avatar's
  settings (the next time VibeCheck starts or you open Avatar profiles).
- VibeCheck stores a scrambled key for each avatar, never the avatar's id.
