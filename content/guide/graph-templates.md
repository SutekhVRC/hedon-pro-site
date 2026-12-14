+++
title = "Graph templates"
description = "Ready-made graphs: what each does, and how to set them up."
weight = 1
[extra]
soon = true
+++

Templates are ready-made graphs to play with, or to change into something of
your own. Some follow a touch, some make a game of it, and some watch what
you do: kneeling, talking, keeping still.

## Adding one

1. Open **Graphs**, click **New graph** under the list, then **From a
   template…**. Templates are grouped by category; search finds them by
   name, tag, or what they use.
2. Pick a template, then the motor it should drive. **Choose later** leaves
   that for the graph's **Toy motor** box.
3. Click **Add to my graphs**. It opens switched off.
4. Set up what's left, if it needs anything (see below).
5. Turn it on with the switch at the top right, and turn Hedon on.

You get your own copy: change or remove it as you like, and add the template
again for a fresh one. Adding it twice (e.g. for two toys) is fine.

**Switch the toy's own feature off first.** If the toy's settings also drive
that motor, the two get in each other's way: with Edge and deny, for example,
the toy would carry on while you're being denied. Switch that feature off in
the toy's settings while you use the graph. The graph still drives it.

## What a template needs

| Templates | Set up |
|---|---|
| SPS, Arousal meter, Denied | Nothing, if your avatar has SPS. For TPS, change it in the **SPS / TPS** box, where you can also filter which zones count |
| Headpats, Jackpot, Stronger each touch, Good pet | Pick a parameter in the **Avatar parameter** box, e.g. a contact on your head. It has to be on your avatar |
| On a leash, Tail tease | Pick the PhysBone in the **PhysBone** box. Your avatar has to send its parameters |
| Voice and movement, Composure, Beg for it | Nothing: every avatar has these |
| Loading tease | Nothing, but it reads VRChat's log, so VRChat's logging has to be on |
| Shocker, Three strikes | Pick your shocker in every **Shocker action** box, check the strength, and arm it |
| Kneel in time, Worse each touch, Luck of the draw, Heat | Also a parameter, as for Headpats |
| Kneel countdown | Also the parameter that starts it, e.g. a button or a contact, in the **Avatar parameter** box |
| Kneel or else | Also the parameter that starts it, and one that lets you go (your safe word), in the two **Avatar parameter** boxes |
| Freeze, Silenced | Also the toggle that turns them on, in the **Avatar parameter** box |
| Stay down | Also a parameter that lets you up again, in the **Avatar parameter** box |
| Stream | Turn on **Settings > Stream overlay**, and add an overlay that shows graph nodes to OBS (see [Stream overlay](@/features/stream-overlay.md)) |

## The templates

Double-click a box in the graph, or click the cog at its top right, to
change its settings. "Change" lists the ones you'll most likely want.

### SPS

**Slow burn.** The motor follows the touch, but averaged over 4 seconds and
starting gently. It builds up slowly and dies away slowly.
*Change:* Smooth's **Window** (slower or faster), Curve's **Shape** (higher
starts gentler).

**Edge and deny.** The motor follows the touch. Stay deeper than 60% for 8
seconds without a break and it stops. It only comes back once you haven't
been touched (under 5%) for 4 seconds.
*Change:* the **Level** of the Compare that's on above 0.6, and **On after**
of the two Holds (8 s until denied, 4 s of rest).

**Twenty strokes.** Counts strokes: going past 60%, then back under about 35%. Each
one makes the motor a little stronger, up to just under half. The 20th is 8
seconds at full, then it starts over. No touch for 30 seconds loses the count.
*Change:* Counter's **Every** (up to 20), Map range's **To max** (the
tease), Pulse's **On for** (the reward), Hold's **On after** (the break).

**Afterglow.** The motor follows the touch. When a touch of 5 seconds or
more ends, three pulses follow, after about 1, 2 and 4 seconds, each weaker:
80%, 50%, 25%.
*Change:* Hold's **On after**, the Delays' **Wait**, the Constants' **Level**.

**Ping-pong.** While you're touched, two motors take turns: one rises as the
other falls, every 2 seconds. Pick two different motors (two toys, or two
motors of one).
*Change:* both Patterns' **Length**. Keep them the same, or they drift apart.

### Touch

**Headpats.** A slow purr, up and down every 1.5 seconds, while you're being
patted.
*Change:* Pattern's **Shape** and **Length**.

**Jackpot.** Each touch is a short buzz at 30%, or, one time in five, 5
seconds at full. Touches within 4 seconds of the last don't count.
*Change:* Chance's **Chance**, Cooldown's **Wait**, Pulse's **On for** (the
longer one is the jackpot).

**Stronger each touch.** Each touch runs the motor for 2 seconds: 25%, 50%, 75%,
then 100%. The fifth starts again at 25%, and so does the next touch after 20
seconds without one.
*Change:* the Constants' **Level**, the Pulses' **On for**, Hold's **On
after**.

**On a leash.** A low hum (15%) while your leash is held, and stronger the
further it's stretched. Nothing when nobody holds it. Its PhysBone has to be
able to stretch.
*Change:* Constant's **Level** (the hum), Curve's **Shape** (lower pulls
harder sooner).

**Tail tease.** Follows how much your tail is being moved, while somebody
holds it. Holding it still lets it wind down.
*Change:* Rate's **Sensitivity** and **Wind-down**.

**Luck of the draw.** Each touch is a vibration at a strength picked at
random, from 10% to 60%. Touches within 5 seconds of the last don't count.
*Change:* **Lowest**, **Highest** and **Length** under Tune.

**Heat.** Each touch is a vibration, then the Heat meter rises a level: the
fuller it is, the stronger the next, from 10% empty to 60% full. Touches
within 3 seconds of the last don't count. Untouched for 10 seconds, it cools
a level, and another every 10 seconds; "Overheated!" pops up on the stream
overlay when it's full.
*Change:* **Levels**, **Lowest**, **Highest**, **Reset time**, and **Cool all
at once** to empty it in one go, under Tune.

### Voice and movement

**Hold still.** Stay in place for 3 seconds and slow waves start. They stop
as soon as you walk. Moving your head and hands is fine.
*Change:* Hold's **On after**, and Compare's **Level** (higher allows more
movement; it's a share of the speed box's **Full at**).

**Kneel for a reward.** Kneel or crouch for 2 seconds and waves start. They stop
when you stand up.
*Change:* Compare's **To**: how upright still counts as kneeling, from 0
(lying down) to 1 (standing). Raise it if kneeling doesn't count, lower it
if it starts while you stand.

**Hush.** Waves run while you're quiet. Talking stops them for 8 seconds, and
each new word starts that again.
*Change:* Compare's **Level** (the one on above 0.2: how loud counts),
Pulse's **On for**.

**Loud mouth.** The louder you are, the stronger it gets.
*Change:* Map range's **From min** (ignores background noise) and **From
max** (how loud is full).

**Muted heartbeat.** A heartbeat while your mic is muted in VRChat.
*Change:* Pattern's **Shape** and **Length**.

**Run for it.** The faster you move, the stronger it gets.
*Change:* the VRChat box's **Full at** (the speed that's full; walking is
around 2 m/s), Smooth's **Window**.

### VRChat

**Loading tease.** Slow waves, every 4 seconds, while a world loads.
*Change:* Pattern's **Shape** and **Length**.

### Shocker

None of these shock. They beep and vibrate (half a second, at 30% of the
shocker's max intensity unless it says otherwise) until you change a Shocker
action's **Action** to shock, which the shocker's own settings must also
allow. They only act while the shocker is armed, within its limits. Below,
"it acts" means the vibration, or whatever you made of it.

**Read before arming.** Others can set off Kneel in time, Kneel countdown,
Kneel or else, Freeze, Silenced, Shock at the edge, Pleasure and pain, Worse
each touch and Shock roulette. Use parameters only people you trust can reach,
and VRChat's interaction settings. Panic disarms everything, and so does
turning Hedon off.

*Change,* for all of them: the Shocker actions' **Action**, **Strength** and
**For**, and Cooldown's **Wait** (how soon it can act again) where there is
one.

**Watch your mouth.** Being loud is a warning beep; the third time, it acts
instead, and the count starts over. At most once every 10 seconds, again for
as long as you stay loud (up to 20 times without a break).
*Change:* Compare's **Level** (how loud counts; watch the value on the wire
while you talk), Repeat's **Every** (the 10 seconds), Sequence's **Steps**
(which time acts: connect that output to the action).

**Kneel in time.** A touch starts a countdown: beeps straight away and after
1.5 and 3 seconds. If you aren't kneeling at 4.5 seconds, it acts. Kneeling,
lying down and AFK are safe. A new countdown can start 15 seconds after the
last began.
*Change:* the **Level** of the Compare that's on below 0.65 (what counts as
kneeling), the Delays' **Wait** (keep the one into Branch the longest).

**Kneel countdown.** One press starts a 10 second countdown, with beeps
straight away and after 2.5, 5, 7.5 and 9 seconds. Kneel before it ends and it
stops: no more beeps, and you can get up again. Otherwise it acts. Nothing
starts if you're already kneeling, lying down or AFK, and going AFK calls it
off. Pressing again does nothing until 20 seconds after the last press that
counted. (In Kneel in time, you have to be kneeling at the end.)
*Change:* the Delays' **Wait** (the one into its own Branch is the countdown;
keep it under Cooldown's **Wait**), the **Level** of the Compare that's on
below 0.65 (what counts as kneeling).

**Kneel or else.** For those who refuse. One press starts the same 10 second
countdown as Kneel countdown. If it runs out, it acts every 7 seconds,
stronger and longer each time: from 20% for half a second to 90% for 1.5
seconds. Stay kneeling for 1.5 seconds and it's over. It never acts while
you're down, but bobbing down doesn't end it.

It ends after the 8th by itself (about 50 seconds), with a beep 7 seconds
later. The release parameter, going AFK, panic, disarming and switching the
graph off end it at once. It can't be started again for 90 seconds.

If tracking drops or VRChat hangs, kneeling may not be noticed. **Keep panic
within reach, and set up the release parameter.**

The shocker's own limits still win. Its default **Max duration** of 1 second
cuts the longest ones short: set it to 1.5. If you change **Action** to shock,
its default of 3 **Shocks per minute** lets only the first 3 of the 8 through:
set it to 8 or more for all of them.
*Change:* Repeat's **Every** and **Times** (up to 20; with shocks, keep Every
longer than the time between shocks plus **Top length**), the Shocker action's
**Strength**, **For**, **Top strength** and **Top length**, Hold's **On
after** (how long to kneel). If it can run longer than 90 seconds in all,
raise Cooldown's **Wait** too.

**Stay down.** Kneel for 3 seconds and you're to stay there. Standing up is a
warning beep, and after 5 seconds up it acts, once each time you stand. The
release parameter lets you up; so does switching the graph off, or changing
avatar. Stops while you're AFK.
*Change:* the Holds' **On after** (3 s to be locked down, 5 s to get back).

**Freeze.** While the toggle is on, walking sets it off. It beeps as the
toggle comes on, and you have 2 seconds to stop. At most once every 5
seconds. Stops while you're AFK.
*Change:* the **Level** of the Compare that's on above 0.1 (how fast counts;
half a metre a second), Hold's **On after** (the 2 seconds).

**Silenced.** The same for talking: pick your gag's toggle. Talking on sets it
off again every 5 seconds (up to 20 times without a break).
*Change:* Repeat's **Every** (the 5 seconds), the **Level** of the Compare
that's on above 0.2 (how loud counts), Hold's **On after**.

**Keep begging.** Don't go quiet: 10 seconds of silence is a warning beep, and
at 15 it acts, once per silence. Muting yourself is likely to count as
silence. Stops while you're AFK.
*Change:* the **Level** of the Compare that's on below 0.15 (how loud counts),
the Holds' **On after** (10 s and 15 s).

**Shock at the edge.** Edge and deny with teeth: the moment your toy is cut off, it
acts too. It can act again while you're denied, if they ease off and then stay
deep for another 8 seconds.
*Change:* as for Edge and deny.

**Pleasure and pain.** Your toy follows every stroke, and each 15th sets it
off.
*Change:* Counter's **Every** (up to 20).

**Worse each touch.** Each touch is worse than the last: a beep, then 20%, 40% and
60%. It starts over after the fourth, or after 30 seconds without a touch.
Touches within 5 seconds of the last don't count.
*Change:* the Shocker actions' **Strength**, Hold's **On after**.

**Shock roulette.** A six-shooter with one bullet. Each pull of the trigger is
a click (a short beep) or the bang: 1 in 6, then worse with each click, and
the sixth always goes off. Then the cylinder spins again. The bang is 40% for
half a second, and pulls within 4 seconds of the last don't count.
*Change:* **Strength** and **Length** (of the bang), **Cooldown**.

### Stream

Each shows a bar on your stream overlay, and pops up a message when
something happens. Their settings are in **Tune**, beside the graph.

**Arousal meter.** Your Arousal bar fills while you're being used and drains
on a break. Your toy follows each stroke, stronger the fuller the bar is, and
near the top "On the edge!" pops up.
*Change:* **Build up** (how long it takes to fill, and to empty), **On the
edge at**, **Strength**.

**Denied.** Edge and deny for your viewers: the Edge bar fills while they're
deep. At 8 seconds "Denied!" pops up and your toy stops, until they've left
you alone for 4.
*Change:* **Deep for**, **Rest for**, **Too deep**, **Strength**.

**Good pet.** A purr while you're patted, and each pat fills the Good pet
bar. The 10th pops up "Good pet! Reward time" with 5 seconds at full.
*Change:* **Pats for a reward**, **Reward length**, **Purr**, **Strength**.

**Composure.** Hold still for 5 seconds to fill your Composure bar, and
you're rewarded with slow waves while you stay still. Move and "Composure
broken!" pops up. Waits while you're AFK.
*Change:* **Still for**, **Reward speed**, **Still** (how little you may
move), **Strength**.

**Beg for it.** Keep begging to fill the Begging bar, teased a little as it
rises. Fill it and "Good job!" pops up with 6 seconds at full.
*Change:* **Beg for**, **Enough**, **Reward length**, **Talking** (how loud
counts), **Tease**, **Strength**.

**Three strikes.** Being loud is a strike: the Strikes bar fills, with a
warning beep. The third pops up "Strike three!" with a vibration, and the
count starts over. It doesn't shock, unless you change it to. Talking on counts as another strike
after 10 seconds.
*Change:* **Loud**, **Cooldown**, and under Shocker, **Strength** (up to 60%)
and **Length**.

## Good to know

- **Master intensity, panic and your safety limits apply** as everywhere.
  Set master intensity low the first time.
- **They do nothing until VRChat sends something,** so starting Hedon
  doesn't start them.
- **AFK:** Composure waits, and Hold still, Kneel for a reward, Hush, Stay down, Freeze, Silenced and
  Keep begging stop while you're AFK, and Kneel in time, Kneel countdown and
  Kneel or else spare you. The others go on with whatever VRChat sends.
- **Turn Hush, Muted heartbeat, Hold still and Kneel for a reward off when you're done.**
  They run by themselves, without anyone touching you.
- **When VRChat closes,** toys stop and every graph starts over.
- **Others can set some of these off:** anyone who can touch your avatar or
  grab its bones. VRChat's interaction settings decide who that is.
- **Loading tease runs through the load screen,** where Hedon otherwise
  stops your toys.
- **Counts start over** when a graph restarts: turning Hedon or the graph
  off and on, changing avatar, or saving a change to any of your graphs.

## If nothing happens

1. Is Hedon on, and the graph's switch on?
2. Is the toy connected, and is it the one in the **Toy motor** box?
3. With the graph open, are values moving? If the first box stays at 0,
   VRChat isn't sending that: check the parameter, PhysBone or SPS on your
   avatar. If the last box moves but the toy doesn't, check master intensity
   and panic.
4. **Shockers:** armed, and connected? Open **Diagnostics > OSC log**, type
   pishock in the filter, and keep it open while you try: every command is
   listed as sent or skipped, with why (e.g. too soon after the last shock, or
   the shocks-per-minute limit). `Hedon.log` has them too. The shocker's
   own **Test** buttons say what was sent, or why nothing was. "Sent" means
   the hub was told: it doesn't say whether the collar reacted.
5. **Edge and deny:** you may be denied. Stop for 4 seconds.

## Sharing

A template you've changed is an ordinary graph: **Export** copies it, saves
it to a file or keeps it in My templates, and **New graph > Import a graph…**
adds one. Keeping it as a template, you can say what it does, give it a
category (Teasing, Rewards, Edging and denial, Rules, Chance and escalation,
or one of your own) and add tags to find it by. They travel with the file
when you share it. The shared file names your toy and your parameters, so
whoever imports it picks their own. Imported graphs come in switched off.
