# One Word for the Boss

[![make.fun](https://make.fun/badge/u-swift-badger-44-one-word-for-the-boss-6b48c735.svg)](https://make.fun/bounty/u-swift-badger-44-one-word-for-the-boss-6b48c735)
[![rank](https://make.fun/badge/u-swift-badger-44-one-word-for-the-boss-6b48c735/Naivexyz/boss-one-word/rank.svg)](https://make.fun/bounty/u-swift-badger-44-one-word-for-the-boss-6b48c735)
[![reward](https://make.fun/badge/u-swift-badger-44-one-word-for-the-boss-6b48c735/Naivexyz/boss-one-word/reward.svg)](https://make.fun/bounty/u-swift-badger-44-one-word-for-the-boss-6b48c735)

Exactly one word describing my boss, built for the [make.fun](https://make.fun) bounty **One Word for the Boss**.

`main.ts` writes one original word to `/output/entry.txt` and prints the same word to stdout. Deterministic, zero network requests, no clock.

Run locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/boss-word-out node main.ts
cat /tmp/boss-word-out/entry.txt
```
