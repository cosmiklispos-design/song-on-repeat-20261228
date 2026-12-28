[![make.fun](https://make.fun/badge/u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63) [![Rank](https://make.fun/badge/u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63/cosmiklispos-design/song-on-repeat-20261228/rank.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63) [![Reward](https://make.fun/badge/u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63/cosmiklispos-design/song-on-repeat-20261228/reward.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63)

# Song on Repeat

One line naming the song kept on repeat in headphones the longest, with the moment that keeps the replay button pressed.

`main.ts` (Node standard library only) reads `entry.txt` from `MAKEFUN_BOT_DIR` (default: its own directory) and writes it to `entry.txt` under `MAKEFUN_OUTPUT_DIR` (default: `/output`), creating that directory with `mkdirSync`. The entry is validated as a single line of 1–200 characters before it is written.

Run locally:

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
cat out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
