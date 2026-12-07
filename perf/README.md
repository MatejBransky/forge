# Performance budgets, reference scenes and history

This directory turns performance into a checked, versioned property instead of a feeling.

The decision is [ADR-0023](https://github.com/MatejBransky/forge/discussions/31). The design in one sentence: **deterministic scenes are published with every build, and every run is appended to one history file with the same schema, whether it came from CI, a phone or an external viewer.**

## What runs where

| Layer             | Runs                                       | Gates                                               | Honest about                  |
| ----------------- | ------------------------------------------ | --------------------------------------------------- | ----------------------------- |
| Bundle            | every PR                                   | gzip size per target                                | nothing about FPS             |
| Page smoke        | every PR                                   | load, first paint, long tasks, heap, console errors | software rendering only       |
| Device run        | renderer, scenes, streaming, embed changes | frame times, 1% low, memory, thermal                | the real hardware             |
| External baseline | manual                                     | nothing                                             | order-of-magnitude comparison |

CI uses a shared GitHub runner with software rendering. Numbers from it are **not device FPS** and must never be presented as such. They are a regression signal and a smoke test.

## Commands

```sh
pnpm build
pnpm perf:bundle        # measure dist, compare perf/budgets.json
pnpm perf:smoke         # needs a running preview server, PERF_URL
pnpm perf:record        # append perf-out/*.json to a history checkout
pnpm perf:site          # render the gallery and dashboard
```

Run the page smoke against a real build:

```sh
pnpm --filter @utilize/app-studio preview -- --port 4173 --strictPort
PERF_URL=http://localhost:4173 pnpm perf:smoke
```

## Recording a device run

1. Open the gallery URL for the commit on the device.
2. Pick a scene and a profile.
3. Run the scene and export the record from the `/perf` route once it exists. Until then, attach a screenshot and fill a record by hand using the shape in `perf/schema.json`.
4. Attach the JSON to the PR and append it to `perf-history` on merge.

Device names used in records: `macbook-m4`, `android`, `iphone-13-mini`.

## History

History lives on the orphan branch `perf-history` as `history.jsonl`. It is never committed to `main`. The generated site is published from `gh-pages` and contains:

- the scene gallery for the current `main`,
- the latest budget table,
- time-series charts per metric, scene and profile,
- the last records with source and verdict.

A regression is measured against the rolling median of the last 20 runs, not against the previous single run. A single spike is noise until the median moves.

## Budgets

`budgets.json` is deliberately simple. Numbers start as smoke ceilings with headroom and are tightened after the first 20 runs. A budget fails the PR; a noisy scenario is reported and marked instead of gated.

| Metric         | Default threshold |
| -------------- | ----------------- |
| Bundle JS gzip | +5%               |
| Load           | +10%              |
| Frame p95      | +10%              |
| Heap           | +10%              |

plus a minimum absolute delta so small numbers do not flap.

## Scenes

`scenes.json` is the catalog. Scenes are procedural and seeded; no large binaries in git. A scene is addressed by URL:

```text
/?scene=apartment-1kk&profile=mobile-view
```

`status: ready` means the app can render it today. `status: planned` is a target tied to a milestone, not a demo.
