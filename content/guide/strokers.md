+++
title = "Strokers"
description = "The Handy, the Lovense Solace Pro and other strokers: how they move, the stroke zone and speeds, Test, and graphs."
weight = 2
[extra]
group = "Using Hedon"
+++

Strokers move to a position instead of vibrating. Hedon gives them a page of their own and moves them with whole strokes, timed so the toy keeps up, instead of sending it every little change. The Handy 2 and the Lovense Solace Pro are the strokers it's made for. Other toys Intiface lists with a position output work the same way.

A stroker's motor shows as **Stroker 1** in its toy page. Everything on [Toy options](@/guide/toy-options.md) about parameters, the processor and the input filter applies to it too. What's different is how a value moves it, and its **Output**.

## Which strokers work

- **The Handy 2**, Standard and Pro.
- **{{<lovense url={config.extra.lovense.solace_pro} name="Lovense Solace Pro" />}}**.
- Any other toy Intiface Central lists with a position output.

Some toys thrust or stroke at a speed you set, but can't be sent to a position: the {{<lovense url={config.extra.lovense.solace} name="Lovense Solace" />}}, {{<lovense url={config.extra.lovense.gravity} name="Gravity" />}}, {{<lovense url={config.extra.lovense.sex_machine} name="Sex Machine" />}} and {{<lovense url={config.extra.lovense.mini_sex_machine} name="Mini Sex Machine" />}}. Hedon drives their speed like a vibrator's power, from a normal motor page, not as strokers. See [Supported toys](@/guide/supported-toys.md) for more.

## How a stroker moves

A vibrator turns a value into power. A stroker needs to know where to go and how fast, so each parameter, and the processor, picks a **motion** instead of a mode.

| Motion | The value is | Good for |
|---|---|---|
| **Follow** | Where it goes, from the bottom of the zone (0) to the top (1) | Values that move slowly or hold still: sliders, PhysBones, slow grinding |
| **Rhythm** | Where it goes, but back-and-forth movement plays as whole strokes in time with it | SPS and TPS depth, a hand's contact, anything that goes in and out |
| **Stroke** | How fast it strokes the zone, from the slowest speed to the fastest | Contacts and toggles: closer or on strokes faster |

- **Follow** sends a new position as the value moves, never faster than the fastest speed allows.
- **Rhythm** waits for the value to turn around, then sends the toy to the other end in one move, timed to your last few strokes. It plays a little behind you, but smoothly. When you go faster than the toy may, it keeps your tempo with shorter strokes around the middle. Once you stop moving, it follows the value like Follow, so holding still or grinding slowly works too.
- **Stroke** at 0 stops the toy where it is, or sends it to its idle position (see [More](#more)).

Pick a parameter's motion in the dropdown next to it. The processor has its own under **Processor mode**, and starts on **Rhythm**, since depth goes in and out.

## The stroke zone and speed

The stroker's **Output** has two settings, with a rail beside them.

- **Stroke zone**, the bottom and top of its movement. The toy never goes past either end, and every motion works inside it, so 0 is the bottom of the zone and 1 its top. Narrow it for shorter strokes, or move it to favour the tip or the base.
- **Stroke speed**, from the slowest to the fastest, in full strokes (up and down) a minute, 5 to 300. **Stroke** goes from the slowest to the fastest as its value rises. **Follow** and **Rhythm** never ask for faster than the fastest.
- **The rail** shows the zone upright, as the toy moves. Drag its two handles to set the zone, and the dot shows where the toy is heading.

### More

Click **More** under the speed for:

- **Swap top and bottom**, for a toy mounted the other way up, or if it moves the opposite way to what you expect.
- **Idle position**, where it goes when nothing drives it (a value of exactly 0), within the zone. Off, it stays where it stopped.

## Testing

**Test** in the header strokes the zone without VRChat. Switch it on and drag **Test speed**: it strokes the whole zone at that speed, faster as you raise it. Switch it off and the toy stops where it is. Test stops on a [Panic stop](@/guide/panic-stop.md), like everything else.

## Safety

- **Intensity** in [Settings > Toys](@/guide/settings.md#intensity) slows a stroker down instead of shortening its strokes. At 50% every move takes twice as long, still the full length.
- At 0% Intensity, or during a [Panic stop](@/guide/panic-stop.md), a stroker doesn't move at all.

## The Lovense Solace Pro

The Solace Pro can stroke by itself as well as move to a position. Hedon only moves it by position, so it shows one stroker, and its own stroking never starts and fights the moves Hedon sends.

## In graphs

In [Hedon Pro](@/pricing.md) graphs, a stroker's **Toy motor** box shows as a **Stroker**. Wire a **Follow**, **Rhythm** or **Stroke** box into it to choose how it moves (see [Nodes: processing and logic](@/guide/graphs-nodes-logic.md#strokers)). Anything else wired straight in is followed, with the default zone and speeds.

Copying a toy into a graph brings its stroker along with the box for each parameter's motion, its zone and speeds.

The [stroker templates](/templates/#handjob) are ready-made graphs for strokers:

- **Handjob**, their hand on your SPS plug strokes you, in time with it.
- **Feel what you give**, stroke their SPS plug with your hand and the toy strokes you the same way.
- **Edged**, their hand strokes you, but every 40 strokes it stops dead for 15 seconds. The fifth time it doesn't stop.
- **Thrust into it**, your hip thrusts play as strokes (a hip tracker).
- **Moan for it**, the louder you are, the faster it strokes.

The SPS ones read only how deep, as a stroker's own settings do. If your avatar has sockets as well as a plug, add your plug's name as a filter in **Configure**.

## Recipes

**A stroker that rides your SPS socket.** Set **Processor** to **SPS** and **Processor mode** to **Rhythm**, and add the socket's menu label as an **Input filter** tag.

**Faster the closer they get.** Add a contact's proximity parameter with the **Stroke** motion. Set the slowest and fastest under **Stroke speed**.

**Short strokes at the tip.** Narrow the **Stroke zone** to its top part, for example 60 to 100.

**It goes the wrong way.** Switch on **Swap top and bottom** under **More**.

**It stutters or freezes.** Lower **Update rate** in [Toy settings](@/guide/toy-options.md#update-rate).

**It's too fast.** Lower the fastest **Stroke speed**, or lower **Intensity** to slow everything down.

{{<affiliate_note links={config.extra.lovense} />}}
