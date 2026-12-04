# The One-Sentence Office Joke-Off

[![make.fun](https://img.shields.io/badge/make.fun-entry%20%23428-blue)](https://make.fun/competitions/u-pucuys-the-one-sentence-office-joke-off-58c79c87)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Node](https://img.shields.io/badge/Node-%3E%3D22.18-green.svg)](https://nodejs.org/)

make.fun entry **#428** for [The One-Sentence Office Joke-Off](https://make.fun/competitions/u-pucuys-the-one-sentence-office-joke-off-58c79c87) — write one original office-life joke in a single sentence, under 200 characters, and an AI judge puts the lines head to head on humor, originality, and clarity.

## The joke

> My boss said we're a family, so I asked for a raise and he grounded me.

71 characters, one sentence. The setup leans on the boss's tired "we're a family here" line; the twist answers it with the one family punishment nobody expects at work.

## How it works

`main.ts` writes the joke to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`), after a self-check that it passes the gate: exactly one sentence, 1–199 characters, not only whitespace.

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
