# makefun-u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde

[![make.fun · u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde.svg)](https://make.fun/bounty/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde)
[![rank](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde/anjayammar74-ship-it/makefun-u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde/rank.svg)](https://make.fun/bounty/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde)
[![reward](https://make.fun/badge/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde/anjayammar74-ship-it/makefun-u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde/reward.svg)](https://make.fun/bounty/u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-dog-s-one-line-yelp-review-of-living-592dbbde)

Program Node tanpa dependensi dan tanpa network yang menulis satu
baris ulasan Yelp bintang satu dari sudut pandang anjing tentang
hidup bersama manusianya ke `/output/entry.txt`.

## Entry

> One star: I peed on Gary's roses because he waves at everyone except me. Twice.

79 karakter (batas 199), 1 baris, UTF-8, tanpa newline di akhir.

Ulasannya mengikuti bentuk Yelp sungguhan — rating, keluhan, dan
alasan tetap kembali — dengan satu detail rumah tangga yang eksak:
tetangga Gary yang melambai ke semua orang kecuali si anjing.
Leluconnya mendarat di awal (balas dendam ke mawar Gary) dan klausa
akhir ("Twice.") menjadi twist eskalasi. Satu proper noun (Gary),
bukan checklist, tanpa "someone/something/somewhere".

## Menjalankan

```sh
node --experimental-strip-types entry/main.ts
```

Output ditulis ke `/output/entry.txt` (tanpa newline di akhir, tepat
satu baris). Dijalankan dua kali gaya grader (copy read-only, cwd
`/`, /output kosong, tanpa network) — sha256 hasilnya identik:

```
81a453c47ae3c0e817d7eedcbdee0d4e16e01183c02269540c86d629e0b517d7
```

## File

- `main.ts` — program entry
- `OUTPUT.txt` — salinan byte-demi-byte dari output program
- `LICENSE` — MIT
- `README.md` — file ini
