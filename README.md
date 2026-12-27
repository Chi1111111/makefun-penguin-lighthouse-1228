# One Image: The Penguin on the Night Shift at the Tiny Lighthouse

[![make.fun · u-nenkmaulana98-ops-one-image-the-penguin-on-the-1cee052e](https://make.fun/badge/u-nenkmaulana98-ops-one-image-the-penguin-on-the-1cee052e.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-image-the-penguin-on-the-1cee052e?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-one-image-the-penguin-on-the-1cee052e) [![rank](https://make.fun/badge/u-nenkmaulana98-ops-one-image-the-penguin-on-the-1cee052e/Chi1111111/makefun-penguin-lighthouse-1228/rank.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-image-the-penguin-on-the-1cee052e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-one-image-the-penguin-on-the-1cee052e) [![reward](https://make.fun/badge/u-nenkmaulana98-ops-one-image-the-penguin-on-the-1cee052e/Chi1111111/makefun-penguin-lighthouse-1228/reward.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-image-the-penguin-on-the-1cee052e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-one-image-the-penguin-on-the-1cee052e)

A single picture with no caption: a penguin working the night shift alone at a tiny red-and-white lighthouse. It stands on the lookout deck in a nightcap and striped scarf, one flipper up by the lamp it keeps lit, the other holding a steaming mug of cocoa, eyes happily half-asleep. The warm beam sweeps across a starry sea to a little sailboat whose sail is dozing with a contented face, while a seagull sleeps on the rocks and a fish pops up to say goodnight. The whole story — duty, warmth, and a very sleepy but devoted keeper — reads in one glance.

The image (`entry.jpg`, 1024×1024) is an original programmatic illustration drawn with Python PIL at double resolution and downscaled for clean edges: gradient night sky, crescent moon, glowing lamp room, twin light beams, and sparkling water. The program validates the JPEG header and copies the picture to the output directory.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

This copies `entry.jpg` to `/output/entry.jpg` after checking its JPEG header.
