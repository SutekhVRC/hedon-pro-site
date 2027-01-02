+++
title = "FAQ"
description = "Common problems with the app, connecting toys and setting up avatars, and how to fix them."
weight = 2
[extra]
group = "Help"
+++

## Problems with the app

- **How do I report a bug?**
  - Open an issue on [GitHub](https://github.com/SutekhVRC/Hedon/issues) or ask in the [Discord](https://discord.gg/nJQ9Khd2At), and attach your log file. It's in **Settings > Troubleshooting > Logs > Open folder**, called `Hedon.log` (or `Hedon.old.log` if Hedon crashed and you've restarted it). Personal details are left out of it (see [Log files](@/guide/settings.md#log-files)).

- **App instantly closes/crashes when starting (Windows).**
  - You either have no WebView2 runtime installed OR your WebView2 runtime install is broken. [Install WebView2](https://developer.microsoft.com/en-us/microsoft-edge/webview2/#download-section), or if it shows up as installed in your program list in Control Panel, try clicking Repair on it.

- **App fails to bind or seems to not receive any OSC data.**
  - Hover the **VRChat** icon in the status bar. It shows a link when VRChat's data arrives, and turns red when VRChat is running but nothing arrives (a banner says so too).
  - Open [Diagnostics](@/guide/diagnostics.md) (just above Settings in the sidebar) while Hedon is on. If **OSC messages** stays empty while you move in VRChat, nothing is reaching Hedon.
  - Make sure you don't have two instances of Hedon open at the same time!
  - In **Settings > VRChat**, check that **VRChat** shows as found (automatic mode; hover its icon). If it doesn't, make sure VRChat is running with OSC on; turning OSC off and on again in VRChat's Action Menu can help.
  - After VRChat has been running for many hours, it can stop finding new OSC apps at all, Hedon or any other. Hedon still gets VRChat's data on port 9001 while it holds that port (the **Port 9001** row in **Settings > VRChat**), so toys keep working. If another app has 9001, restart VRChat and it finds Hedon again.
  - In **Manual** mode, you may have multiple OSC apps binding to the same ports. Switch **Connect** to **Automatic**, which gives Hedon its own port, or use [VOR](https://github.com/SutekhVRC/VOR/releases/latest) to route VRChat data to both apps.

- **Pressing "Look for toys" only shows "Turn on Hedon first".**
  - Hedon needs to be on before it can search. Turn it on with **Power** (the ring) at the left of the status bar, or switch on **Auto-on** in **Settings > Toys** to have the button do it for you.

- **Does Hedon work with The Handy or other strokers?**
  - Yes. A stroker gets a page of its own with a stroke zone and speeds, and moves with whole strokes in time with your avatar. See [Strokers](@/guide/strokers.md).

- **I can't find Idle speed, Flip input or the mode levels for a motor.**
  - Click **More** at the bottom of the motor's **Output** section. To keep it open by default, switch on **Open More** in **Settings > General**.

- **I can't find OSC data, Anatomy or Update rate for a toy.**
  - Press **Toy settings** (the toy icon) in the toy page's header. To show them by default, switch on **Open toy settings** in **Settings > General**.

- **I can't find a setting.**
  - Settings have short names. Type what you're after in **Find a setting** at the top of the Settings page (for example `scan` or `port`), and hover a setting for what it does.

- **The Input heading says "VRChat not found", or the parameter list doesn't open.**
  - Hedon reads your avatar's parameters from VRChat's OSCQuery. Make sure VRChat is running with OSC on (Action Menu > Options > OSC), on the same computer, and that nothing blocks local network discovery (mDNS). Press the refresh button next to the message to try again. You can still type parameter names yourself.

- **A toy starts moving as soon as I turn Hedon on.**
  - Hedon now reads your avatar's current values when it turns on, so toys match your avatar straight away. If a motor has **Idle speed** set, it starts at that level; if a contact is already active, the toy follows it. Set Idle speed to 0 if you want the toy to stay still until something happens.

- **My toys stopped on their own, and the Diagnostics App log says VRChat disconnected.**
  - Hedon stops every toy when VRChat closes or crashes, so nothing keeps running at its last level. It notices by checking VRChat's OSCQuery every few seconds; VRChat counts as gone after about 6 to 9 seconds without an answer. When VRChat is back, toys follow your avatar again. If this happens while VRChat is still running, something kept Hedon from reaching VRChat for a few seconds; please report it with your log file.

- **My toys pause for a moment when I load a world or change avatar.**
  - That's on purpose. Hedon stops toys on every avatar change, so nothing from the old avatar carries over. Loading a world reloads your avatar, so toys stop briefly, then pick up your avatar's values again.

- **The Test button is greyed out.**
  - Testing only works for a connected toy whose motor has **Idle speed** set to 0. Hover the button to see which applies.

- **I want to get rid of an old toy.**
  - Open it while it's offline, click **Delete toy** (the bin) in the header, and click again to confirm. See [Removing a toy](@/guide/toy-options.md#removing-a-toy).

- **I changed a lot of settings and want to start over.**
  - **Settings > Troubleshooting > Reset Hedon settings** puts every app setting back to its default. Your toys' settings are kept.

- **The sidebar is just a column of icons.**
  - It is collapsed. Click the logo's mark at the top to open it again.

- **A toy's battery shows a waiting icon ("Reading the battery").**
  - Toys show up as soon as they connect, and Hedon reads the battery a few seconds later. If it stays that way, the toy didn't answer; Hedon tries again regularly while it's connected.

- **Hedon said some settings couldn't be read, and there's a `.bad` file.**
  - Hedon found a settings file it couldn't fully make sense of. It may have been cut short by a crash or a full disk, edited by hand, or saved by a newer version of Hedon. Rather than lose it, Hedon kept a copy, named after the file with `.bad-` and the date and time on the end, like `Config.json.bad-2027-01-01-120000`. Older copies are never overwritten.
  - If only part of it couldn't be read, everything else still loads. The warning says what was left out:
    - `Config.json` is your app settings. A setting that couldn't be read goes back to its default.
    - `<toy name>.json` (in the `ToyConfigs` folder) is a toy's settings. Whatever couldn't be read goes back to its default.
    - `Pro.json` is Hedon Pro's graphs, outputs, shockers and settings. A graph, output or shocker that couldn't be read is left out whole, so nothing half-read runs, and the rest loads.
  - If none of it could be read, Hedon starts over on that file's defaults.
  - The files are in `~/.config/com.hedon` on Linux and `%APPDATA%\com.hedon` on Windows. You can delete the copies once you don't need them, or send one with a bug report so we can see what went wrong.

- **Hedon stopped receiving anything from VRChat, even after restarting Hedon.**
  - If nothing is listening on Hedon's port for a moment while VRChat is running (for example when you close Hedon and start another OSC app, or the other way round), VRChat can give up and stop sending OSC for the rest of the session. Its log then says "OSC sending failed too often". Restart VRChat to fix it. Start Hedon (or your other OSC app) before VRChat, and avoid swapping them while VRChat is open. To check what VRChat sends, use [Diagnostics](@/guide/diagnostics.md) instead of a separate OSC tool. This happens most on Linux (Proton).

## Connection issues

### No Bluetooth on my PC
  - Use [Intiface Central](@/guide/intiface-central.md) on your phone. Pair your toys with it, then set **Toy connection** to **Intiface** in **Settings > Toys** and enter the address it shows. Your phone and PC need to be on the same Wi-Fi.

### My toys disconnected and Hedon says it lost the connection to Intiface
  - Intiface closed, the phone went to sleep, or the Wi-Fi dropped. Hedon keeps trying to reconnect every few seconds. Open Intiface and start its server again, and your toys come back.

### Common Bluetooth Issues
  - Your Bluetooth adapter may just be really weak. (Feel free to ask for Bluetooth adapter recommendations.)
  - Make sure your Bluetooth adapter/dongle supports LE.
  - If your computer has an onboard Bluetooth interface, make sure it is disabled if you are using another Bluetooth interface (USB Bluetooth dongle).
  - Windows updates will sometimes re-enable previously disabled devices. So if you disabled your onboard Bluetooth before and are having issues where toys disconnect, you may need to re-disable your onboard Bluetooth.
  - Windows only supports the use of 1 generic Bluetooth interface at a time.

### Linux: a toy that should connect won't, or keeps dropping
  - Linux (BlueZ) keeps every Bluetooth adapter on at once, so a USB dongle and your motherboard's onboard Bluetooth are both there. Hedon uses only one of them, the first one the system lists, and that can change from one start to the next. So it may not be the adapter you expect, and toys can connect fine one day and not the next.
  - If you added a dongle and a toy still won't connect (it's found, then drops within a second or two), Hedon is probably on the onboard adapter. Run `bluetoothctl list` to see your adapters.
  - Onboard Bluetooth usually needs the screw-on antenna that came with your motherboard, on the back panel. Without it, the onboard adapter barely hears your toys. If you use ethernet, it's easy to never attach it. Attaching it can be the whole fix.
  - Or turn the onboard adapter off, so only the dongle is used. `rfkill list` shows your Bluetooth adapters by number (`hci0`, `hci1`). `rfkill block <number>` turns one off until the next restart, and `rfkill unblock <number>` turns it back on.

## Avatar issues

- **My SPS 3 plug (penetrator) never makes the toy react, but sockets work.**
  - Hedon reads the plug's length from VRChat's OSCQuery, because VRChat never sends it over OSC. Make sure Hedon and VRChat are on the same computer and nothing blocks local network discovery (mDNS, used to find VRChat's OSCQuery). Turning Hedon off and on, or switching avatars, makes it look again.
  - The same applies to an older SPS plug in an SPS 3 socket, since the socket's size also comes from OSCQuery.

- **My SPS Input Filter stopped matching after updating.**
  - Tags now match the socket's, plug's or touch zone's **name** (usually its menu label), not anywhere in the parameter. Change the tag to the zone's name. See [Avatar setup](@/guide/avatar-setup.md#sps-input-filter).

Setting up parameters, SPS and TPS is in [Avatar setup](@/guide/avatar-setup.md), and connecting toys in [Connecting toys](@/guide/connecting-toys.md).
