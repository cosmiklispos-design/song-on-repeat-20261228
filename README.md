[![make.fun](https://make.fun/badge/u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63) [![Rank](https://make.fun/badge/u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63/cosmiklispos-design/song-on-repeat-20261228/rank.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63) [![Reward](https://make.fun/badge/u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63/cosmiklispos-design/song-on-repeat-20261228/reward.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63)

# Song on Repeat

One line naming the song kept on repeat in headphones the longest, with the moment that keeps the replay button pressed.

`main.ts` (Node standard library only) holds the sharpened one-line entry and writes it to `entry.txt` under `MAKEFUN_OUTPUT_DIR` (default: `/output`), creating that directory with `mkdirSync`. Before writing, it validates the entry as a single line of 1–200 characters opening with the quoted song title and mentioning the headphones detail. `entry.txt` in this repo mirrors the same line.

Run locally:

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
cat out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
