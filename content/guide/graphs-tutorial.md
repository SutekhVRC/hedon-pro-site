+++
title = "Tutorial: your first graph"
description = "Build a headpat graph from an empty canvas. It purrs while you're patted, and every 10th pat is a reward."
weight = 4
[extra]
group = "Making graphs"
soon = true
+++

You'll build a graph that purrs a toy while someone pats your head, and
gives a 5 second reward every 10th pat. Then you'll give it knobs, tidy it
into one box and share it. It takes about ten minutes.
To try the idea first without the app, [build it here in your browser](@/guide/graphs-try-it.md).

You need a toy, and a contact on your avatar's head that sends a parameter
(any float or bool). Open **Diagnostics** and pat your head in VRChat to
find its name.

## 1. Start a graph

1. Open **Graphs**, click **New graph** under the list, then **Blank graph**.
2. Click its name at the top and rename it **Good pet**.
3. Switch to **Edit**. You're on an empty canvas.

## 2. What it listens to and drives

1. Right-click the canvas (or press **/**), type `avatar`, and pick
   **Avatar parameter**. Double-click it and pick your head contact.
2. Add a **Toy motor** on the right, and pick your toy and motor.
3. Open your toy's own settings and switch that motor's feature off, so it
   doesn't fight the graph.

## 3. The purr

A contact sends a level, but the purr should simply be on or off.

1. Add a **Compare** and wire the parameter's **out** into its **in**. Leave
   it on **Above** with a threshold of **0.1**. It's now on while you're
   touched.
2. Add a **Pattern**, set its **Shape** to **Wave** and **Length** to 1.5
   seconds, and wire the Compare's **out** into its **play**.
3. Wire the Pattern's **out** into the Toy motor's **in**.
4. Turn the graph on with the switch at the top right, and turn Hedon on.

Get patted. The wires light up as the level flows, and the toy purrs. If
nothing moves, see [Watching it run](@/guide/graphs-how-they-work.md#watching-it-run).

## 4. Count the pats

A pat is a moment, so this part uses events.

1. Add an **Edge** and wire the Compare's **out** into it. Its **on** fires
   once each time a pat starts.
2. Add a **Cooldown** with a **Wait** of 1 second, and wire **on** into its
   **in**. A hand resting on your head and wobbling now counts once.
3. Add a **Counter** with **Every** at 10, and wire the Cooldown's **out**
   into its **count**.
4. Add a **Pulse** with a **Length** of 5 seconds, and wire the Counter's
   **every** into its **in**. It's on for 5 seconds every 10th pat.

## 5. Purr and reward together

A motor input takes one wire, so combine the two levels first.

1. Add a **Max**. Wire the Pattern into **a** and the Pulse into **b**.
2. Delete the wire from the Pattern to the motor, and wire the Max's
   **out** into the motor instead.

Now the toy purrs while you're patted and goes to full for 5 seconds on the
10th pat. Press the tidy button in the toolbar to lay it out.

## 6. Give it knobs

Someone using your graph might want rewards more often, or a gentler toy.

1. Add a **Control**. Name it **Pats for a reward**, set its **Kind** to
   **Count**, **Min** 2, **Max** 50 and **Value** 10.
2. Open the Counter's settings and click the cable button beside **Every**.
   The Counter gets a new input. Wire the Control into it.
3. Add another **Control** named **Strength**, **Kind** **Level**, **Value**
   100%.
4. Add a **Multiply** between the Max and the motor. Wire the Max into **a**
   and the Strength Control into **b**.

Both knobs now show in **Tune**, beside the canvas and in **Configure**.
Turning them doesn't start the graph over, so a count carries on.

## 7. Fold it into one box

1. Shift+drag around everything except the Avatar parameter and the Toy
   motor, and press **Ctrl+G**. It all folds into one subsystem.
2. Name the subsystem **Good pet**. Double-click it to look inside, and
   press **Escape** to come back.

The top level now shows only what it listens to and what it drives.

## 8. Make Configure clear

1. Open the Avatar parameter's settings and set **Title** to **Head** and
   **Description** to "A contact on your head".
2. Set the Toy motor's **Title** to **Toy**.
3. Switch to **Configure**. Inputs, Tune and Outputs now explain the graph
   to anyone, without a single box in sight.

## 9. Share it

Click **Export** at the top. Copy it as text for a friend, save it to a file,
or keep it in **My templates** with a description and tags. Whoever imports
it picks their own head contact and toy.

## Ideas to take it further

- **Show it on stream.** Add a **Stream overlay** box inside the subsystem,
  wire the Counter's **progress** into its **in** and **every** into its
  **flash**, and give it the message "Good pet!".
- **React on your avatar.** Wire the Pulse into a **Send avatar parameter**
  to show a blush while you're rewarded.
- **Reset when ignored.** Add a NOT after the Compare, a **Hold** of 60
  seconds, and an **Edge** into the Counter's **reset**, so the count starts
  over after a minute without pats.

More building blocks are in [Recipes](@/guide/graphs-recipes.md), and every
box is in the node reference, starting with
[Sources](@/guide/graphs-nodes-sources.md).
