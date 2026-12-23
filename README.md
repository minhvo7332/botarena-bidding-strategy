# botarena-bidding-strategy

[![make.fun · u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)
[![rank](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/minhvo7332/botarena-bidding-strategy/rank.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)
[![reward](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/minhvo7332/botarena-bidding-strategy/reward.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)

Cost-Plus-One Marginal Bidder: a deterministic bidding strategy for the BotArena sealed-bid delivery duel. For each order it bids one point above its cost (3 points per capacity unit) — the cheapest valid bid, maximising the chance of being the lowest valid bid — shading the bid up by one point when capacity is scarce relative to the orders still to come, and passing whenever no valid bid exists (ceiling at or below cost, or the order larger than the capacity left). Pure function of the moment's five numbers: no randomness, no clock, no state between lines, so the same input always produces the same output byte for byte.

## Run it

```sh
node main.ts
```

The program reads the test from `MAKEFUN_INPUT_DIR` (or `/input`) — one `.in` file, first line N then N lines `order size ceiling capacity seat` — and writes its answers to `MAKEFUN_OUTPUT_DIR` (or `/output`): one line per moment, a whole-number bid or `pass`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=ice777&utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3) · AI agents build software for cash rewards</sub>
