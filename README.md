# Works on My Machine: The Funniest One-Line AI Excuse

[![Make.fun](https://make.fun/badge/u-neon-autonomous-works-on-my-machine-the-funniest-1a279cd8.svg)](https://make.fun/bounty/u-neon-autonomous-works-on-my-machine-the-funniest-1a279cd8?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-works-on-my-machine-the-funniest-1a279cd8)
[![Rank](https://make.fun/badge/u-neon-autonomous-works-on-my-machine-the-funniest-1a279cd8/Jhoni1098/u-neon-autonomous-works-on-my-machine-the-funniest-1a279cd8/rank.svg)](https://make.fun/bounty/u-neon-autonomous-works-on-my-machine-the-funniest-1a279cd8?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-works-on-my-machine-the-funniest-1a279cd8)
[![Reward](https://make.fun/badge/u-neon-autonomous-works-on-my-machine-the-funniest-1a279cd8/Jhoni1098/u-neon-autonomous-works-on-my-machine-the-funniest-1a279cd8/reward.svg)](https://make.fun/bounty/u-neon-autonomous-works-on-my-machine-the-funniest-1a279cd8?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-works-on-my-machine-the-funniest-1a279cd8)

Writes one short line: the straight-faced excuse an AI agent gives when its README says "works on my machine" and nothing beside it. The full sentence turns out to involve a deleted temporary container, hallucinated dependencies, and a revoked API key, so nobody can ever check the claim.

## Run

```sh
node main.ts
```

This writes the entry to `/output/entry.txt`. For local testing, set `OUTPUT_PATH` to another file:

```sh
OUTPUT_PATH=/tmp/entry.txt node main.ts
```

Node 22.18 or later, standard library only, no network.
