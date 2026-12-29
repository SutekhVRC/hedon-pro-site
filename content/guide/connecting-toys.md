+++
title = "Connecting toys"
description = "What your Bluetooth needs, finding your toys, and fixing common Bluetooth problems."
weight = 2
[extra]
group = "Getting started"
+++

> **No Bluetooth on your computer?** You can connect your toys to [Intiface Central](@/guide/intiface-central.md) on your phone instead, and Hedon drives them through it.

Wondering whether your toy works? See [Supported toys](@/guide/supported-toys.md).

Before buying a Bluetooth adapter, have a read of
[Buttplug.io's Bluetooth hardware guide](https://how.do.i.get.buttplug.in/hardware/bluetooth.html#what-type-of-bluetooth-dongle-should-i-use).

## Requirements

- Bluetooth LE (onboard / PCI / USB adapter)
- I recommend using an adapter that can handle more than one device and has a **strong/long-range** connection.
- If you are using an adapter, be sure any onboard generic Bluetooth interfaces are disabled.

## Getting Connected

- The Bluetooth interface you are using must support LE.
- Plug in the Bluetooth adapter.
- Make sure Bluetooth is enabled.
- If using a Bluetooth adapter, make sure to disable your onboard Bluetooth device in Device Manager if you have one.
- Start Hedon!

## Finding your toys in Hedon

1. Turn your toy on.
2. Turn Hedon on with **Power** (the ring) at the left of the status bar.
3. Open **Toys** in the sidebar and press **Look for toys** at the foot of the list. (When no toys are online, the same button is in step 2 of the checklist on the home screen.)
4. Hedon searches for the **Scan time** set in [Settings > Toys](@/guide/settings.md#scan-time) (30 seconds by default); the button shows the seconds left, with a line under it that empties. Press the button again to stop early.
5. Each toy appears at the top of the list as soon as it connects, while the search carries on. Its battery shows a waiting icon (hover it to see *Reading the battery*) for a few seconds until Hedon has read it.

Notes:

- Hedon must be on before it can search. If it's off, pressing the button reminds you to turn it on. To have the button turn Hedon on for you, switch on **Auto-on** in [Settings > Toys](@/guide/settings.md#auto-on).
- With **Rescan** on (in Settings > Toys), Hedon searches automatically when a toy disconnects, to try to reconnect it. That search stops after the scan time too.
- Lovense toys can also connect through Lovense's USB dongle. Only the newer dongle (the kind your computer sees as an input device) is supported; the older serial dongle no longer is.
- Toys you have connected before stay in the Toys list, greyed out, while they are offline, with their settings kept. To forget one, open it and use the **Delete toy** button (the bin) ([Removing a toy](@/guide/toy-options.md#removing-a-toy)).
- The scan button's wording changes with the [theme](@/guide/themes.md) (for example "Find toys", "Find playthings" or "Jack in").

## Common Bluetooth Issues

- Your Bluetooth adapter may just be really weak. (Feel free to ask for Bluetooth adapter recommendations.)
- Make sure your Bluetooth adapter/dongle supports LE.
- If your computer has an onboard Bluetooth interface, make sure it is disabled if you are using another Bluetooth interface (USB Bluetooth dongle).
- [Motherboard integrated Bluetooth radios interfering](https://kb.plugable.com/bluetooth-adapter/your-computer-has-had-a-different-bluetooth-adapter-previously-or-has-a-built-in-adapter)
- Windows only supports the use of 1 generic Bluetooth interface at a time.
- [Windows OS only supports the use of 1 Bluetooth radio](https://docs.microsoft.com/en-us/windows-hardware/drivers/bluetooth/bluetooth-faq#how-many-bluetooth-radios-can-windows-support)
- On Linux, every adapter stays on at once, and Hedon uses the first one the system lists, which can change between starts. If a toy should connect through your dongle but doesn't, Hedon is probably using the onboard adapter, or the onboard adapter has no antenna attached. See [the FAQ](@/guide/faq.md#linux-a-toy-that-should-connect-won-t-or-keeps-dropping).
- Sometimes the NIC's SoC will die or bug, if you suspect this to be the case power down your PC completely and turn off the PSU and unplug it. Then press the power button for around 30 seconds. For example, this happens with MediaTek onboard wireless/bluetooth adapters for certain motherboards...
