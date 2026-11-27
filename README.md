[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/c6mnxczqw8-beep/makefun-statssite-20261127/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/c6mnxczqw8-beep/makefun-statssite-20261127/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

# Best National Statistics Site — entry

**Japan in Numbers** — a national statistics site for Japan,
in five hash-routed views: an overview with the headline
figures (population 124,330,000 at the Oct 2024 estimate,
29.3% aged 65+, life expectancy 81.1/87.1 years), population
(census trend 1970–2020, age structure, households), births
and life expectancy, work and prices (unemployment, CPI), and
the prefectures. Every figure is a real published statistic
from the Statistics Bureau of Japan, the Ministry of Health,
Labour and Welfare, or the GSI, with its source and year named
on the page. Charts are inline SVG drawn by the site's own
code; the two controls (a 2024-estimate toggle, a prefecture
filter) both work. Static files under `app/`, no build step,
no network. `main.ts` hands the site in (copies `app/` and
`screenshots/` to the output directory and writes
`dossier.json` with the vendored library).
