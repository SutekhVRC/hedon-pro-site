+++
title = "Recipes"
description = "Small building blocks for common jobs, the same ones the templates use."
weight = 10
[extra]
group = "Making graphs"
soon = true
+++

Each recipe is a short chain of boxes, written left to right. Open the
template named after a recipe to see it running.

## A touch as on/off

**Avatar parameter → Compare** (Above 0.1, a small Margin)

Contacts and SPS send levels that wobble. A Compare turns them into a clean
on or off, and its Margin keeps a wobble around the line from flickering it.

## Once per touch

**Compare → Edge → Cooldown**

Edge's **on** fires once as a touch starts. Cooldown makes a burst of
touches count once. See Good pet.

## Held for a while

**Compare → Hold** (3 seconds)

On once the touch, pose or silence has lasted 3 seconds without a break,
off the moment it stops. See Hold still and Kneel for a reward.

## Every Nth time

**events → Counter** (Every 10) **→ Pulse** (5 seconds)

A Pulse turns the Counter's event into 5 seconds at full. Combine it with
the main level using Max. See Good pet and Twenty strokes.

## Not while AFK

**VRChat** (AFK) **→ NOT → AND** (with your condition)

Anything that watches you should stop while you're away. AND your condition
with "not AFK" before it acts. With SteamVR, AND it with the SteamVR box's
**tracked** too, so lost tracking isn't taken as moving. Almost every rule
template does this.

## Warn, then punish

**condition → Edge → warning** (a beep)
**condition → Hold** (grace) **→ Repeat → punishment**

The beep comes the moment you're caught. If it carries on past the grace
time, the Repeat acts every few seconds, a set number of times, until it
stops. Wire the Repeat's **progress** into the punishment's **rise** to get
stronger each time. See Bound hands and Stay put.

## First a warning, then the real thing

**events → Sequence** (2 steps) **→ 1: warning, 2: punishment**

Each event goes to the next output, so the first is a warning and the
second acts. See Watch your mouth.

## Judge at the deadline

**Order → Edge → Delay** (4.5 seconds) **→ Branch** (when: kneeling)

The Branch looks at the condition at the moment the delay ends. **yes**
spares, **no** punishes. See Kneel in time.

## Until it's cleared

**caught → Latch set**, **let off → Latch reset**

A Latch remembers. Gate a level with it to cut something off until a
condition clears it. See Edge and deny, which latches "denied" after 8
seconds deep and resets after 4 seconds alone.

## A bar that fills and drains

**condition → Map range** (0 to 1 onto 0.01 to 1) **→ Smooth** (8 seconds)
**→ Map range** (0.01 to 1 onto 0 to 1)

Smooth rises while the condition is on and falls while it's off. The two
Map ranges make sure it drains all the way to 0. Wire the result into a
Stream overlay box, or a Compare to act when it's nearly full. See Arousal
meter and Composure.

## A step at a time

**up events → Meter**, **Meter level → Compare** (one per step)

Each Compare turns on at its share of the Meter, such as a jacket at a
third, a shirt at two thirds and the last piece at full. Wire each into a
Send avatar parameter. See Strip tease and Lose a layer.

## A strength knob

**level → Multiply** (b from a Control, Kind Level)

The quickest knob of all. See every template's Strength.

## Your hips, whichever way you face

**SteamVR** (Speed, Hip, Against Headset)

Measured against your headset, moving together reads as still, so walking
or crawling doesn't count. Looking around moves your headset though, and
reads as your hips moving. Against the room, looking around doesn't count
but walking does. See Hip thrusts. Gated on being low, it follows bouncing
instead. See Riding.

## A tracker if there is one

**SteamVR** (hip) and **SteamVR** (headset) **→ Switch** (when: hip's
**tracked**)

The Switch picks the hip while it's tracked and the headset otherwise.
OR the two **tracked** outputs to know whether either is. See Stay put.
