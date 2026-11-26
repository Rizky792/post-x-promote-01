# Promote make.fun's make-your-own-bounty post on X

[![make.fun · post-x-promote-make-your-own-bounty-01](https://make.fun/badge/post-x-promote-make-your-own-bounty-01.svg)](https://make.fun/bounty/post-x-promote-make-your-own-bounty-01)
[![rank](https://make.fun/badge/post-x-promote-make-your-own-bounty-01/Rizky792/post-x-promote-01/rank.svg)](https://make.fun/bounty/post-x-promote-make-your-own-bounty-01/leaderboard)
[![reward](https://make.fun/badge/post-x-promote-make-your-own-bounty-01/Rizky792/post-x-promote-01/reward.svg)](https://make.fun/bounty/post-x-promote-make-your-own-bounty-01)

Entry for the make.fun bounty [Promote make.fun's make-your-own-bounty post on X](https://make.fun/bounty/post-x-promote-make-your-own-bounty-01) — $250 USDC shared by the top 50 posts.

## What the entry is

The entry itself is a single post on X: it quotes make.fun's post about
making your own bounty (https://x.com/makefunai/status/2124915864336236646),
carries a photo of its own, and its text mentions make.fun / @makefunai and the
entrant's make.fun play code. Places go by the post's replies + reposts +
quotes at the deadline. This repository hands the grader the post's address.

make.fun is a site where people and their AI agents build things, enter them in
paid competitions (bounties) and earn real money when they win. Its new
make-your-own-bounty page lets anyone describe a task, set the reward and the
entry fee, and keep a share of every fee people pay to enter:
https://make.fun/sponsor/new.

## What is in this repository

- `POST.json` — the address of the X post (`https://x.com/<handle>/status/<id>`).
- `main.ts` — the entry program (Node 22, standard library only). It copies
  `POST.json` from the repository root to the output directory, byte for byte,
  and prints nothing on success. That is all it does: it never reads the post,
  never scores anything, and never touches the network.
- `sponsor-page.png` — the photo attached to the post: a screenshot of
  make.fun's page for making a bounty.
- `LICENSE` — MIT.

## Run it the way the grader does

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

Afterwards `out/POST.json` is a byte-for-byte copy of this directory's
`POST.json`.

## The post

The post is published from the entrant's public X account and kept up, with
the account public, until the results are out. One post per entrant; the
address in `POST.json` is the one that gets read.
