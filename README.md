# SWITCHYARD MAILBAG

[![make.fun](https://make.fun/badge/best-stealth-game-20261216-1200.svg)](https://make.fun/c/best-stealth-game-20261216-1200)
[![rank](https://make.fun/badge/best-stealth-game-20261216-1200/Abkhas/stealth-vm13-20261217/rank.svg)](https://make.fun/c/best-stealth-game-20261216-1200)
[![reward](https://make.fun/badge/best-stealth-game-20261216-1200/Abkhas/stealth-vm13-20261217/reward.svg)](https://make.fun/c/best-stealth-game-20261216-1200)

**Throw the $85 points or drop the $720 mailbag to Inspector Vane.**

A bright daylight shunting-yard stealth game: **36 yards × 4 timetables =
144 crossings, 432 signal marks, 1,116 wardens of 9 kinds, 6 priced tools,
1,294 wagons** (summed from the campaign data by `tools/verify.mjs`, 473
asserts, never typed twice). You carry the **$720 mailbag** across 144
crossings where wagons are the only cover and every wagon can be rolled:
throw the points and a wagon slides across Inspector Vane's cone, pay the
shunter and he rolls cover to your side, couple wagons for wages in the
open, oil the points silent, show a red lamp, or hide in the brake van.
At crossing 73 of 144, suspicion is 56%, your purse holds $438, and
**Inspector Marlow Vane, Yardmaster of Harrowgate**, reads the gate.

Every way out is priced against the same purse, which cannot overspend:
**throw the points for $85** and the wagon blocks his cone for 12 seconds
while the squeal lifts suspicion +16% to his 72% gate line (and the next
throw costs +$25), **pay the shunter $55** (+8% when he talks, and he
follows your route for 20 seconds), **couple wagons for +$70 wages**
(+14% clang in the open, later throws +$15), **oil the points for $40**
(next throw silent, but the lampman checks the slick), **red signal lamp
$65** (every warden faces it for 8 seconds, par slips 20 seconds), or
**hide in the brake van for $90** (suspicion −25%, exit moves farther).
Or **run the gate now for $0** and drop the whole $720 mailbag when Vane
reads you on his threshold: in his cone, or at 72%+, is caught by
construction, so blind pressing loses.

Play: WASD or arrows move, 1 throw points, 2 pay shunter, 3 couple for
wages, 4 oil points, 5 red lamp, 6 brake van, E run the gate, R restart.
Serve the folder and open `game/index.html` in a desktop browser; no
network, no build. Verify counts and decision arithmetic with
`node tools/verify.mjs`.
