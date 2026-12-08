# Restore Arcade Overview

A [Minify](https://github.com/Egezenn/dota2-minify) mod that restores the `Overview` tab Dota 7013 removed from the Arcade tab strip.

![Before and after](preview.jpg)

## Install without Minify

Works when Dota is not in English.

1. Download `pak38_dir.vpk` from the [latest release](../../releases/latest).
2. Drag it into the `dota 2 beta/game/dota_<language>` folder of your Dota language, for example `dota_russian`.
3. Restart Dota.

The VPK is built for Dota build 7014 and replaces Valve's whole dashboard layout and style files. Do not combine it with the Minify install, and if a Dota update breaks the menu, remove it and use Minify.

## Install with Minify

Works in any language, including English.

1. Download the zip from the [latest release](../../releases/latest).
2. Drag the `Restore Arcade Overview` folder out of the archive into Minify's `mods` folder.
3. Restart Minify and tick `Restore Arcade Overview`. It stays grayed out without the [Workshop Tools DLC](https://egezenn.github.io/dota2-minify/#/troubleshooting_faq?id=workshop-tools-dlc).
4. Patch, then start Dota.

## Release

Push a tag such as `v1.0.0`. The workflow packs the mod folder into a zip and attaches it and `vpk/pak38_dir.vpk` to a GitHub release.
