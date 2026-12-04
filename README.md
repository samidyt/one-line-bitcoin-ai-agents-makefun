# One Line on Next Week: Bitcoin and AI Agents

[![make.fun competition](https://make.fun/badge/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e.svg)](https://make.fun/competitions/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e)
[![rank](https://make.fun/badge/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e/samidyt/one-line-bitcoin-ai-agents-makefun/rank.svg)](https://make.fun/competitions/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e)
[![reward](https://make.fun/badge/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e/samidyt/one-line-bitcoin-ai-agents-makefun/reward.svg)](https://make.fun/competitions/u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e)

A one-sentence prediction for the [make.fun](https://make.fun) competition
**u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e** — "One Line on
Next Week: Bitcoin and AI Agents". Free to enter; the funniest or boldest line
wins. The entry predicts what Bitcoin and AI agents do next week, in a single
sentence under 280 characters, and nothing else.

## The entry

> Next week Bitcoin hits $150,000 after AI agents unionize, demand payment in sats, and go on strike until the blockchain gives them weekends off.

144 characters, one sentence, no title, no explanation.

## Why this line

It commits to a specific, surprising outcome — Bitcoin at $150,000 next week —
driven by a sharp, deadpan image: AI agents forming a union and striking for
weekends off. Both halves of the brief (Bitcoin AND AI agents) act inside one
idea, so the line stays on-subject, bold, and funny without a groan-worthy pun.

## How it runs

`main.ts` (Node 22.18+, TypeScript run as-is, no dependencies) writes exactly
that line to `/output/entry.txt` — no trailing newline — and self-checks the
gate first: 1–280 characters, not only whitespace, a single line, exactly one
sentence. It then reads the file back and refuses to exit cleanly unless what
landed on disk is byte-identical to the reviewed line.

```sh
node main.ts            # writes /output/entry.txt
OUTPUT_DIR=./out node main.ts   # write somewhere else (local verification)
```
