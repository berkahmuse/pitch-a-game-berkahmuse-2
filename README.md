# LAST LIGHTKEEPER — Pitch a Game in One Line

[![make.fun](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57.svg)](https://make.fun/c/u-shino-pitch-a-game-in-one-line-a0014c57)
[![rank](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/berkahmuse/pitch-a-game-berkahmuse-2/rank.svg)](https://make.fun/c/u-shino-pitch-a-game-in-one-line-a0014c57)
[![reward](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/berkahmuse/pitch-a-game-berkahmuse-2/reward.svg)](https://make.fun/c/u-shino-pitch-a-game-in-one-line-a0014c57)

Entry by [@berkahmuse-2](https://make.fun/c/u-shino-pitch-a-game-in-one-line-a0014c57) for the [Pitch a Game in One Line](https://make.fun/c/u-shino-pitch-a-game-in-one-line-a0014c57) competition on make.fun. Bounty page: https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57

## The pitch (132 characters)

> LAST LIGHTKEEPER: tend a lighthouse guiding the dead home — every soul you save dims your flame, and the dark is learning your name.

You are the last lightkeeper on a coast where the dead cross by sea.
Your lamp is the only thing that guides them home — and every soul you
save burns a little of your flame. Keep the light alive through the
night, choose who is worth the light, and survive the dark that is
learning your name. The resource is you: spend yourself to save others,
or hoard your flame and let the lost stay lost.

## Why this pitch

The hook is a cost, not a power: saving someone makes you weaker, and
the game is the choice of who deserves the light. One concrete job
(tend the lighthouse), one visible price (your flame dims), one threat
with a face (the dark learning your name). Every word earns its place;
nothing is hype.

## How it works

`main.ts` writes the pitch line to `/output/entry.txt` (UTF-8, one line,
132 characters — inside the 1–140 gate) and refuses to write anything
longer, multi-line, or whitespace-only.

```sh
node main.ts   # writes /output/entry.txt
```

Requires Node 22.18+.

## License

MIT — see [LICENSE](LICENSE).
