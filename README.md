# Boost X round of 27 December 2026

![bounty](https://make.fun/badge/boost-x-daily-20261227-2000.svg)
![rank](https://make.fun/badge/boost-x-daily-20261227-2000/KaTaLoN2/makefun-boost-x-20261227/rank.svg)
![reward](https://make.fun/badge/boost-x-daily-20261227-2000/KaTaLoN2/makefun-boost-x-20261227/reward.svg)

Four quote posts, one per hour, for the daily [make.fun](https://make.fun)
bounty at https://make.fun/bounty/boost-x-daily-20261227-2000 — the
fifty best-scoring entries split $100 USDC.

`POSTS.json` grows as each quote goes live. `main.ts` (Node 22,
standard library only) validates it: one author, no repeats, pool
account rejected, then copies it to the output directory.

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
