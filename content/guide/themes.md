+++
title = "Themes"
description = "Changing how Hedon looks, and making your own theme."
weight = 4
[extra]
group = "Using Hedon"
+++

Dress Hedon up however you like. Pick a theme in **Settings > Appearance**. It changes straight away and remembers your choice.

![Themes](/images/guide/themes.png)

| Theme | Look |
|---|---|
| **Hedon** (default) | The logo's coral and purple on deep wine, with soft glows and faint kiss marks |
| **Bubblegum** | The light theme. Hot pink and lilac on pale pink, with cat ears, bows, hearts and sparkles |
| **Cute** | Pastel pink and lilac on dark plum, with cat ears and paw prints. It "sniffs" for toys |
| **Frostbite** | Ice cyan and frosted white on deep navy, with sharp corners, neon glows and drifting snowflakes |
| **Latex** | Shiny black with latex red and chrome silver, O-rings, chains and heart padlocks. It finds "playthings" |
| **Neon Kitten** | Hot pink and cyan neon on deep violet, with kitten ears, hearts and sparkles |
| **Sigil** | Acid green and chrome on blue-black, with thorned sigils and neon glows. You "jack in" to find toys |
| **Velvet** | Deep wine velvet and warm gold, with serif type, roses, hearts and glints of gold |
| **Voltage** | Blue and violet current on blue-black, with lightning bolts and sparks |

Themes also recolour the logo, and some change how Hedon talks. Sigil, for
example, says "Jack in" instead of "Look for toys".

## Making your own theme

Have a look in mind? Themes are small files in the app's source code, so making one means building Hedon from source.

Each theme is a single file in [`src/theme/themes/`](https://github.com/SutekhVRC/Hedon/tree/main/src/theme/themes). You pick colours for a set of roles (background, panels, main accent and so on), and if you like you can add ears, a background pattern, an icon, a corner style, shadows and a font. Drop the file in and it shows up in the theme picker on its own.

The full guide, including what each colour role is used for, is in [`src/theme/README.md`](https://github.com/SutekhVRC/Hedon/blob/main/src/theme/README.md).

Made one you love? Show it off in the [Discord](https://discord.gg/nJQ9Khd2At) or open a pull request.
