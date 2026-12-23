+++
title = "Linux"
description = "Good to know when you run Hedon and VRChat on Linux, and fixes for the usual problems."
weight = 3
[extra]
group = "Help"
+++

Hedon runs natively on Linux, and VRChat runs through Steam's Proton. They work well together, but a few things behave differently from Windows. This page collects them.

## Installing

- Releases come as a `.deb` (Debian, Ubuntu, Mint, Pop!_OS), an `.rpm` (Fedora, openSUSE) and an `.AppImage` (anything else). Use the package for your distro if there is one, so Hedon shows up in your app menu.
- The `.deb` and `.rpm` replace an older VibeCheck install, so you don't need to remove it first.
- For the AppImage, make it runnable first (`chmod +x Hedon*.AppImage`, or tick "Allow executing" in its file properties). If it still won't open, your distro may be missing FUSE 2, usually the `libfuse2` or `fuse-libs` package.

## Where Hedon keeps its files

- Settings are in `~/.config/com.hedon`.
- Logs are in `~/.local/share/com.hedon/logs`. Attach the newest one to a bug report. **Open folder** next to **Logs** in [Settings](@/guide/settings.md#log-files) takes you there.

## The window is blank or white

Hedon draws its window with WebKitGTK, which doesn't get along with some graphics drivers (most often NVIDIA). Start Hedon from a terminal with this in front:

```
WEBKIT_DISABLE_DMABUF_RENDERER=1 Hedon
```

If that fixes it, add the same variable to Hedon's app menu entry, or to your environment, so it's always set.

## No tray icon

**Minimize on exit** and **Start minimized** hide Hedon in the system tray. GNOME doesn't show tray icons out of the box. Install the "AppIndicator and KStatusNotifierItem Support" extension (many distros ship it already, just turned off). Without a tray, open Hedon again from the app menu to bring the window back.

## VRChat on Proton

- Turn OSC on in VRChat's Action Menu (Options > OSC > Enabled), the same as on Windows. Nothing else is needed for Proton.
- **Start Hedon before VRChat**, and don't swap OSC apps while VRChat is open. Under Proton, VRChat gives up on OSC for the whole session if its sends fail a few times, which happens whenever nothing is listening on the port. Its log then says "OSC sending failed too often", and only restarting VRChat fixes it. This is why Hedon holds port 9001 even when it doesn't use it (see [Settings](@/guide/settings.md)).
- VRChat's own logs are inside its Proton prefix, at `~/.local/share/Steam/steamapps/compatdata/438100/pfx/drive_c/users/steamuser/AppData/LocalLow/VRChat/VRChat`. If your Steam library is on another drive, look in that library's `steamapps/compatdata/438100` instead.
- To check what VRChat sends, use [Diagnostics](@/guide/diagnostics.md) rather than a separate OSC tool, so the port never goes quiet.

## OSCQuery and your firewall

Hedon finds VRChat's OSCQuery with mDNS, a local network lookup. It needs it for SPS 3 plug lengths. Some firewalls block mDNS, which shows up as SPS plugs that never make a toy react while sockets work.

- On Fedora and other distros with firewalld, allow it with `sudo firewall-cmd --permanent --add-service=mdns` and then `sudo firewall-cmd --reload`.
- With ufw, `sudo ufw allow 5353/udp`.

Hedon does its own mDNS, so it doesn't need Avahi.

## Bluetooth

- Hedon talks to toys through BlueZ, the standard Linux Bluetooth stack. Bluetooth must be on (`systemctl status bluetooth` should say active), and your adapter needs to support Bluetooth LE.
- You don't pair toys in your desktop's Bluetooth settings. Hedon finds and connects them itself. If a toy was paired there before, remove it there, then let Hedon connect it.
- Linux keeps every adapter on at once, and Hedon uses the first one the system lists. If you have a USB dongle and onboard Bluetooth, Hedon may be on the one you don't expect. Check the onboard antenna is attached, or turn the onboard adapter off. The [FAQ](@/guide/faq.md#linux-a-toy-that-should-connect-won-t-or-keeps-dropping) has the steps.
- No Bluetooth on this PC? [Intiface Central](@/guide/intiface-central.md) on your phone works the same on Linux.

## Panic hotkey

On Wayland desktops, apps often can't register global hotkeys, so **Ctrl + Alt + P** may do nothing. The panic button, the tray menu and the `hedon/api/panic` avatar parameter still work. See [Panic stop](@/guide/panic-stop.md).

## Hedon Pro

### Shocker hub serial port

- The hub shows up as `/dev/ttyUSB0` or `/dev/ttyACM0`. To use it, your user needs to be in the group that owns it, `dialout` on Debian, Ubuntu and Fedora, or `uucp` on Arch. `ls -l /dev/ttyUSB0` shows which.
- Add yourself with `sudo usermod -aG dialout $USER` (or `uucp`), then log out and back in.
- On Ubuntu, if the port shows up and vanishes a second later, the braille display service may be taking it. Remove it with `sudo apt remove brltty` and plug the hub in again.
- More in [Shockers](@/guide/shockers.md).

### SteamVR overlay

SteamVR runs inside Steam's runtime container on Linux, which can't see apps installed under `/usr`. Hedon Pro handles this for you, so the [overlay](@/guide/steamvr-overlay.md) and **Start with SteamVR** work with the `.deb`, the `.rpm` and the AppImage alike. If SteamVR still rejects something, its log at `~/.local/share/Steam/logs/vrserver.txt` says why. Send it with your bug report.
