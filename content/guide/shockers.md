+++
title = "Shockers"
description = "Connecting a PiShock or OpenShock hub, arming, and safety limits."
weight = 3
[extra]
group = "Hedon Pro"
soon = true
+++

Hedon drives shockers through a hub plugged into your computer with a
USB cable. The hub can run PiShock's firmware (a PiShock hub as it comes) or
OpenShock's. Everything stays on your computer: Hedon doesn't use your
PiShock or OpenShock account, and needs no internet for this.

## Connecting your hub

1. Plug the hub in and open **Shocker hub** in the sidebar.
2. Pick its **Serial port**. Press the refresh button if it isn't listed
   yet. On Windows it's a COM port; on Linux usually `/dev/ttyUSB0` or
   `/dev/ttyACM0`.
3. Pick its **Firmware**, or press **Detect** to ask the hub. Detect needs
   the port free, so use it while Hedon is off.
4. Turn Hedon on, then add your shockers (below). The hub shows
   **Connected** once it answers.

## Adding a shocker

**A new shocker: Pair a new shocker.** On the hub page, click **Pair a new
shocker** (on OpenShock, pick its model first). Turn the shocker on, hold
its button until it beeps (or its light flashes) to put it in pairing mode,
and click **Pair**. Hedon picks an id for it and sends it a short, gentle
vibrate: the shocker keeps that id and answers to your hub from then on. If
it vibrated, click **It vibrated** and its page opens. It needs Hedon on and
the hub's port chosen.

**Already paired with your hub:** click **Add a paired one** and enter its
id (below).

Nothing reaches a shocker until you **arm** it on its page, and it starts
unarmed every time. Its **safety limits** (max intensity, max duration, time
between shocks, shocks per minute) apply to everything sent to it.

## PiShock firmware

Each shocker needs its **Id on the hub**: the PiShock app shows it.

## OpenShock firmware

OpenShock support is new. If something doesn't work as described, tell us
your hub's board and firmware version.

Each shocker needs two things, as set up for your hub in OpenShock:

- **Model**: CaiXianlin, Petrainer, Petrainer 998DR, Wellturn T330 or D80.
  The last two need hub firmware 1.5 or newer. A wrong model reaches
  nothing: each model has its own radio signal.
- **RF id**: 0 to 65535.

Good to know:

- **Beep** is sent as the shocker's sound.
- Most models go up to 99, so a max intensity of 100 is sent as 99.
- One pulse at a time, as with PiShock: a step that comes while the shocker
  is still running the last one is skipped, so pulses never pile up or cut
  each other short.
- If your hub has an **E-Stop** button and it's pressed, the hub refuses
  every command until you release it, and Hedon asks if its E-Stop is on.
- The hub keeps shockers it has used awake (OpenShock's keep-alive), as it
  does with the OpenShock app.

## Not reacting?

1. Is the shocker armed, and the hub **Connected**?
2. Press **Beep** on the shocker's page. Nothing: check the id (and for
   OpenShock, the model) and that the shocker is on and paired with the hub.
3. Open **Diagnostics > App log** and type `pishock` in the filter: every
   command is listed with what was sent or why it was skipped.
