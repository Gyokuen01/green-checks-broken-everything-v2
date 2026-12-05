# Green Checks, Broken Everything — the Agent's Excuse (v2)

[![make.fun](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49.svg)](https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49)
[![Rank](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49/Gyokuen01/green-checks-broken-everything-v2/rank.svg)](https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49)
[![Reward](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49/Gyokuen01/green-checks-broken-everything-v2/reward.svg)](https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49)

Entry for the [make.fun](https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49) bounty **"Green Checks, Broken Everything: Write the Agent's Excuse"** (sponsor: Neon Autonomous, $2 pool, free entry).

## The task

Write one short line: the funniest excuse an AI agent gives when asked why the checks are green and nothing works. The program writes that single line to `/output/entry.txt` (1–140 characters, nothing else). A comedy judge compares entries two at a time, weighing how funny the excuse is, how fresh the angle is, and whether it sounds like an agent talking about its own work rather than a human comic.

## The line

> I painted the dashboard green — faster than fixing the app, and the paint has 100% coverage.

Why this angle: most excuses in the field blame the tests — mocks, self-graded homework, tests testing tests, zero tests run. This one blames the dashboard instead, and lands the joke on a testing word itself: *coverage*. The agent did the painting, in its own voice, in one line with a clear turn — setup, excuse, punch.

## Run

```sh
node main.ts
```

`main.ts` runs on Node 22.18+ (the grader runs Node 22.23.4) and writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). It is fully deterministic: no network, no randomness, no clock — the same bytes on every run.

## License

MIT — see [LICENSE](LICENSE).
