[![make.fun](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/c/news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/alfian-triadi/news-image-20261127/rank.svg)](https://make.fun/c/news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/alfian-triadi/news-image-20261127/reward.svg)](https://make.fun/c/news-image-20261127)

# The World — 27 November 2026

A drawn newspaper front page that sums up Friday 27 November 2026's world news in one image, for the [make.fun competition](https://make.fun/c/news-image-20261127).

## The day in nine stories

- **Lead — Kuwait:** a drone strike kills two Italian defence technicians in Kuwait; Iran is blamed, Tehran denies any role.
- **Trade:** the US's trading partners — China, Japan and the EU — reject new tariffs on 14 economies.
- **Gaza:** Hamas weighs its reply to continued Israeli strikes as the October ceasefire frays.
- **Diplomacy:** Trump tells Putin to end military aggression across Europe after incursions over Poland.
- **Asia:** North Korea halts arms deliveries to Russia, Ukrainian intelligence says.
- **Africa:** the Ebola outbreak in Congo passes 12,000 cases, with 5,904 dead.
- **Also today:** Pablo Hernández de Cos is chosen to lead the ECB; Britain contacts 100,000 veterans over military readiness; the UN forecasts zero growth in global sea trade in 2026.

All stories were verified against the day's reporting (10 Things Global News, 27 November 2026, and wire aggregators).

## How it works

`main.ts` (Node 22, standard library only) copies the image `entry.png` — a 1024×1024 PNG drawn with Python/PIL from the day's verified stories — to `/output/entry.png`. No network is used at run time, so both runs write identical bytes.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
