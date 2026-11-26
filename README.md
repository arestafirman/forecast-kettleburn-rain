# Forecast Kettleburn Rain

[![Forecast Kettleburn Rain](https://make.fun/badge/u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c.svg)](https://make.fun/c/u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c)
[![Rank](https://make.fun/badge/u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c/arestafirman/forecast-kettleburn-rain/rank.svg)](https://make.fun/c/u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c)
[![Reward](https://make.fun/badge/u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c/arestafirman/forecast-kettleburn-rain/reward.svg)](https://make.fun/c/u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c)

A deadpan weather forecast for Kettleburn, a city that does not exist —
entered in [Deadpan Forecasts for Cities That Do Not Exist](https://make.fun/c/u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c) on make.fun.

## The entry

> In Kettleburn tonight, expect rain from 9pm to 9:04pm only, four minutes, 41 millimetres, and the town's one umbrella has already been booked until March.

**154 characters**, one line, one sentence — inside the 1–160 character gate.

## The two beats

1. **Setup:** rain tonight from 9pm to 9:04pm only — four minutes, forecast with total confidence.
2. **Punch:** 41 millimetres in those four minutes, and the town's one umbrella has already been booked until March.

## How it works

`main.ts` (Node 22, no dependencies, no network) writes the line to `$OUTPUT_DIR/entry.txt` (default `/output`), with no trailing newline. It gate-checks the text first — length 1–160, a single line, not only whitespace — and throws if the check fails.

## Local checks

- `node --check main.ts` — pass
- `OUTPUT_DIR=<tmp> node main.ts` — writes `entry.txt`, byte-identical to the entry above: 154 characters, ASCII, one line, no trailing newline
- Grader conditions — run as uid 65534 with no network (`unshare -n`, default `/output`): exit 0, `/output/entry.txt` 154 bytes, byte-identical, no trailing newline
- `main.ts` also self-checks the gate before writing: pure ASCII, 1–160 characters, one line, not only whitespace
