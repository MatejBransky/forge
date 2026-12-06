# State machines and visual logic proofs

Status: **draft policy** · Version 0.1 · Decision thread: [ADR-0019](https://github.com/MatejBransky/forge/discussions/25)

## Why

Most of the product is behaviour, not rendering: tool modes, gestures,
selection, panels, AI sessions, approvals, imports, solver jobs and navigation.
Those behaviours should be explicit, inspectable and testable. Prose is not
enough; every discussion, issue and pull request must carry a visual artifact
that can be opened and tested in Stately Studio or an equivalent viewer.

## Scope

Use a state machine for **stateful behaviour**:

- app boot, project lifecycle, save/open, migration
- workspace and shell navigation
- tool modes: select, wall, dimension, furniture placement
- gestures: idle → press → drag → preview → commit/cancel
- panels, dialogs, bottom sheets and mobile layouts
- command approval and rule gates
- AI session: plan → propose → approve → apply → verify
- import/export and solver jobs
- drawing sheet workflows

Do **not** wrap pure logic in machines:

- geometry algorithms, offsets, intersections, booleans
- constraint solving and diagnostics
- validation rules and data transforms
- formatting and pure calculations

Pure functions stay pure. Machines orchestrate them.

## Architecture

```text
UI event / AI event / script event
        │
        ▼
XState machine (behaviour, guards, effects)
        │  commands / queries
        ▼
Command bus + document + Effect services
        │
        ▼
Geometry · constraints · storage · render · rules
```

Machines are **controllers**. They hold ephemeral interaction state — draft
points, hover, open panel, pending approval — and emit commands/queries. They
must not duplicate the document.

## Runtime

- XState v6 beta with `@xstate/effect` behind the `@utilize/machines` adapter.
- Effect services own IO, clocks, tracing and resource lifetime.
- Pin exact versions; the integration is experimental.
- If v6/Stately support blocks delivery, the adapter allows an XState v5
  fallback without rewriting every machine.
- Machine source is TypeScript, co-located with its module:
  `packages/core-2d/src/machines/select.machine.ts`,
  `modules/bim/src/machines/wall-tool.machine.ts`.

## Stately workflow

1. Stately Studio imports the repository or a single machine file.
2. `statelyai open <file>` edits the diagram and writes TypeScript back.
3. `statelyai push` / `pull` keep a linked Studio project in sync.
4. `statelyai diff <file> <machine-id> --fail-on-changes` gates semantics in CI.
5. `@statelyai/sdk` embeds the editor and inspector in a dev-only Logic panel.
6. Every machine has an `@statelyai` id when linked.

Generated Mermaid and SVG diagrams live in `docs/machines/` and are committed.
They render in GitHub and make the behaviour reviewable even without a Studio
account.

## Required visual proof in a discussion, issue or PR

Use this block:

```md
## Logic
- Machine: `WallTool`
- Source: `modules/bim/src/machines/wall-tool.machine.ts`
- Stately: <link>
- Diagram: `docs/machines/bim/wall-tool.svg` (or Mermaid below)
- Scenarios: first point, chain, close room, cancel, invalid snap
- Tests: `pnpm machines:test --filter wall-tool`
```

For a PR add:

- before/after diagram or a semantic diff
- a short recording of the interaction
- the test paths that cover the changed states
- confirmation that the document was not duplicated in machine context

## CI

- `statelyai scan` — every machine is discoverable.
- `statelyai diff ... --fail-on-changes` — local source vs Studio semantics.
- `machines:check` — compile machines, export diagrams, fail on stale diagrams.
- `machines:test` — model-based tests for reachable states, guards, terminal
  states, cancellation and error paths.
- Playwright/browser tests drive the real UI and assert machine snapshots.
- A PR comment may publish the generated Mermaid diagram; the committed file
  remains the source of truth.

## Example: wall tool

```mermaid
stateDiagram-v2
    [*] --> Idle
    Idle --> Drawing: activate(W)
    Drawing --> Drawing: click(point)
    Drawing --> Drawing: move(cursor)
    Drawing --> Drawing: backspace()
    Drawing --> Committed: enter / close
    Drawing --> Cancelled: escape
    Committed --> Idle: reset
    Cancelled --> Idle: reset
    Drawing --> Error: invalid geometry
    Error --> Drawing: retry
    Error --> Idle: cancel
```

The machine does not own the wall. On commit it sends `AddWall`/`AddWalls` and
the command bus updates the document.

## Open questions

- Is XState v6 beta + `@xstate/effect` acceptable as the production bet?
- Which model-based testing package works with v6?
- Stately project visibility, API key and CI secret policy?
- Commit generated diagrams, post PR comments, or both?
- Which machine context is allowed before it duplicates document state?
- Do custom modules ship their own Studio project or share one?
