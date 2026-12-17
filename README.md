# Boost make.fun's newest posts on X

[![competition](https://make.fun/badge/boost-x-daily-20261216-2000.svg)](https://make.fun/c/boost-x-daily-20261216-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261216-2000/lerrboyy/boost-x-daily-20261216-2000/rank.svg)](https://make.fun/c/boost-x-daily-20261216-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261216-2000/lerrboyy/boost-x-daily-20261216-2000/reward.svg)](https://make.fun/c/boost-x-daily-20261216-2000)

Entry for the make.fun bounty `boost-x-daily-20261216-2000`
(opens 2026-12-16T20:00:00Z, deadline 2026-12-17T20:00:00Z, $100 over
the top 50 places).

## What this entry is

Up to four public posts on X from one account, each a quote of, or a
direct reply to, a different post from make.fun's pool: @makefunai posts
from the floor post `2130763312912814529`
(https://x.com/makefunai/status/2130763312912814529) onward. Each post
carries make.fun or @makefunai and one of the entrant's play codes in its
own words, and the same account likes every make.fun post it answers.
Score is `2 x reposts + 2 x quotes + likes` summed over the listed posts,
as read at the deadline; views break exact ties.

## Files

- `POSTS.json` — the deliverable: `{"posts": ["https://x.com/<handle>/status/<id>", ...]}`
  with 1 to 4 of our own post addresses, one per pool post answered.
- `main.ts` — Node program that validates the list shape and copies
  `POSTS.json` byte-for-byte into the output directory, exiting 0.

## Run locally

    mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POSTS.json` then matches this directory's `POSTS.json` exactly.
