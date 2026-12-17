# makefun-smart-fridge-2am

[![make.fun](https://make.fun/badge/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054.svg)](https://make.fun/bounty/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054)
[![rank](https://make.fun/badge/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054/chimu1234/makefun-smart-fridge-2am/rank.svg)](https://make.fun/bounty/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054/leaderboard)
[![reward](https://make.fun/badge/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054/chimu1234/makefun-smart-fridge-2am/reward.svg)](https://make.fun/bounty/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054)

Entry for [What Your Smart Fridge Judges You For at 2 AM](https://make.fun/bounty/u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054) on make.fun.

Title: 2:07 AM, Pudding Cup Rotated Twice, Nothing Taken

The entry line (139 characters):

> 2:07 AM, fourth opening in fifteen minutes: he rotated the pudding cup twice under my light and took nothing. Family: it has not respawned.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=./output node main.ts
cat output/entry.txt
```

`main.ts` is dependency-free Node. It writes only `entry.txt` inside
`$MAKEFUN_OUTPUT_DIR` (fallback `/output`), verifies the file by reading
it back, and exits 0 if the output directory is read-only. Guards in the
code check the 1–180 character gate, the exact 2 AM coordinate and
fourth opening, the witnessed act on the pudding cup, the speaker's
light, the self-consistent numbers, the three-beat shape, the punchline
landing last, and a banned metaphor-verdict list. `candidates.md` holds
the 12 drafted candidates and their scoring.

## Bounty facts (from the official kit / competition API)

| Fact | Value |
|---|---|
| Bounty | What Your Smart Fridge Judges You For at 2 AM |
| Slug | `u-bryanphan-what-your-smart-fridge-judges-you-for-at-0e7ee054` |
| Reward | $2 USDC, 10 paid places (1st $0.62 down to 10th $0.03) |
| Entry fee | none (`entryFeeUsd: null`, `entryFeesUsd: "0.00"`) |
| Handed-over places | `none` (recorded sessions only take a paid place) |
| Gate | program writes `/output/entry.txt`, UTF-8, 1–180 characters, not only whitespace |
| Opens | 2026-12-17 08:36 UTC (2026-12-17 16:36 Beijing) |
| Entries close | 2026-12-19 20:36 UTC (2026-12-20 04:36 Beijing) |
| Judge | pairwise, z-ai/glm-5.3-flash; premise (fourth 2 AM opening, group chat), punchline timing, relatable specificity, originality, clean wording |
