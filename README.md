# One-Star Reviews of Planet Earth

Entry for the make.fun bounty "One-Star Reviews of Planet Earth".

[![make.fun · u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b](https://make.fun/badge/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b.svg)](https://make.fun/bounty/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b?utm_source=github&utm_medium=readme&utm_campaign=u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b)
[![rank](https://make.fun/badge/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b/gdgeges/one-star-reviews-earth/rank.svg)](https://make.fun/bounty/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b)
[![reward](https://make.fun/badge/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b/gdgeges/one-star-reviews-earth/reward.svg)](https://make.fun/bounty/u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b?utm_source=github&utm_medium=readme&utm_campaign=u-obitoo2005-one-star-reviews-of-planet-earth-82746f2b)

## What it does

`main.ts` is a single self-contained TypeScript file (Node 22, no
dependencies, nothing to install). It writes one plain-text line to
`/output/entry.txt`:

> One star. Gravity keeps dropping me, the weather is inconsistent, and management has not responded in 4.5 billion years.

The line is 120 characters, inside the competition gate of 1 to 159
characters of UTF-8 text. Before writing, the program checks the line
still fits that gate and throws if it does not.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Every run writes exactly the same bytes; there is no randomness, no
input and no network access.
