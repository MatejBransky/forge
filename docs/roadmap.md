# Roadmap

Version: **0.1 (draft)**
Updated: 2026-12-06
Status: awaiting alignment in GitHub Discussions.

The roadmap is versioned in git. Every accepted change bumps the version and
adds a row to the change log at the bottom.

## Product outcome

A browser-native BIM authoring platform that is quick enough for a rough
brainstorm and precise enough for a real house: multi-storey, attic/mezzanine,
walls, openings, stairs, roofs, furniture, materials, dimensions, constraints,
drawings, site and rendering. Offline-first, AI-first, fully owned by the user,
with project-specific UI shells and a replaceable kernel.

## Milestones

Each milestone is a vertical slice: it ends in a demo a person can try, not a
layer waiting for another layer.

### M0 — Foundation

**Outcome:** the platform can create, mutate, persist and render one object
through the same command API as the UI and an agent.

- monorepo, strict CI, preview deployment, externals
- kernel: units, ids, math, schemas
- document + command bus + transactions + undo
- storage: OPFS/IndexedDB, project ZIP, autosave
- minimal shell with floating islands
- 2D plan and 3D viewport for a box and a wall
- command palette, selection, undo/redo
- headless command/query API and screenshot

**Demo:** a script creates a room from commands, saves it, reopens it, renders
a screenshot, and the same document is visible in the UI.

**Acceptance:** deterministic output, unit/browser tests, no console errors,
offline reload works.

### M1 — One-storey apartment

**Outcome:** a real small apartment can be drawn and refined from scratch.

- levels and a ground slab
- straight, arc and spline walls
- generic door and window openings
- room detection, area and perimeter
- plan tools: select, move, rotate, point editing, marquee, snapping
- dimensions: add, offset, inline edit, grid/wall snap
- 3D: shaded, shaded edges, hidden line, wireframe; plan/3D switch
- basic materials for wall/floor/ceiling
- two workspaces: `Disposition` and `Walls`
- save/load, SVG/PDF/PNG/GLB export
- headless recipe: build the same apartment and capture a screenshot

**Demo:** a 2+kk apartment with openings, dimensions, furniture placeholders and
a printable plan.

**Acceptance:** create the demo in under 10 minutes; 2D and 3D agree; dimensions
survive save/load; mobile plan shell is usable.

### M2 — Dimensions that drive geometry and constraints

**Outcome:** the sketch behaves like a CAD sketch, not a collection of lines.

- 2D geometric constraints and dimensional constraints
- driving dimensions, driven/reference dimensions
- under/fully/over-constrained status and conflict diagnostics
- solver in a worker; drag previews are debounced
- grid and magnetic snapping toggles
- booleans for simple cuts and joins
- layers and groups for organisation

**Demo:** change a width dimension and the connected walls move to satisfy the
constraint network.

### M3 — Multi-storey, stairs and roofs

**Outcome:** a family house with more than one level and a roof.

- levels, mezzanine, attic
- slabs with openings and edge profiles
- stairs: straight, L, U, spiral; landings, railings
- roofs: flat, pitched, hip, valley, eave
- vertical circulation validation and headroom rules
- multi-storey 2D and 3D views

**Demo:** two-storey house with attic and stair.

### M4 — Furniture, components and variants

**Outcome:** furnishing is fast and parametric, not a mesh dump.

- GLB/glTF furniture and component import
- parametric doors, windows, wardrobes with anchors/connectors
- 3D gizmo: translate, rotate, scale, local/world axes, snap, numeric input
- placement on walls, floors and other components
- collision and clearance validation
- room labels and rough-layout mode
- variants and options

**Demo:** one rough layout, three furniture variants, validated clearances.

### M5 — Materials, site, light and rendering

**Outcome:** the model reads as a place.

- material library and wall/floor/roof layer build-ups
- multiple surfaces per face or region
- geolocation, orientation, sun path and weather
- sky, panorama, terrain, vegetation
- lights, shadows, reflections
- render quality presets and visualisation

**Demo:** the house in clear/overcast/night conditions with materials and site.

### M6 — Drawings and print

**Outcome:** the model produces a real drawing set.

- plan, section, elevation and detail views
- dimensions, labels, levels, grids and title block
- sheet layout, scale and styles
- PDF/SVG/PNG export
- revisions and issue sets

**Demo:** A3 plan + section + elevation exported as PDF.

### M7 — Custom workspaces, scripts and AI recipes

**Outcome:** a project can define its own focused interface and automation.

- workspace manifest and runtime
- project-specific tools, palette and inspector panels
- TypeScript plugin SDK, npm packages, build step, sandbox
- custom commands composed from core commands
- AI recipes over the command/query API
- mobile-focused shells for specific tasks

**Demo:** a `Kitchen` workspace with a script that generates a cabinet run.

### M8 — Rules, approvals, comments and revisions

**Outcome:** the platform can guard quality and collaboration.

- rule packs with severity, priority, scope and role
- approvals for blocked high-severity actions
- comments and review notes
- revisions, compare and restore
- audit trail of commands and approvals

**Demo:** AI proposes a prohibited change, the rule blocks it, a reviewer
approves an exception, and the revision is recorded.

## Dependencies

| Track | Depends on | Can start |
| --- | --- | --- |
| Kernel/document/commands | — | immediately |
| Storage/offline | document schema | after kernel |
| UI shell/workspaces | command/query contracts | after command API |
| Headless/MCP/screenshots | command/query contracts | after command API |
| 2D geometry/snapping | geometry core | with mock document |
| 3D viewport/display | render + geometry read models | with mock scene |
| Walls/levels/openings | geometry kernel + BIM schema | M0 |
| Dimensions/constraints | geometry + solver | solver spike parallel to M1 |
| Drawings | 2D/3D read models | after M1 |
| Assets/furniture | geometry + asset schema | after M1 |
| Materials/render/site | renderer | after M1 |
| Rules | document/commands | after command API |
| Scripting | command API + plugin SDK | after M1 |
| CI/review/preview | repository | immediately |

## Parallel work

- **Foundation wave:** repository/CI, kernel/document, UI shell, headless API,
  storage, rules skeleton.
- **Apartment wave:** BIM walls/openings, 2D tools, 3D display, dimensions,
  drawing export, workspaces, test scenes.
- **Research wave:** constraint solver spike and geometry kernel spike run in
  parallel with the apartment wave.
- **Later waves:** drawings and assets can start once the read models and
  geometry are stable; materials/site after render; scripting after plugin SDK.

## Risks

1. **Geometry kernel scope.** Full B-rep in the browser can consume the project.
   Mitigation: semantic BIM + mesh kernel first, B-rep adapter later.
2. **Constraint solver complexity.** Isolate behind an adapter; spike and test
   before integration; check licenses.
3. **Mobile authoring.** Full 3D editing on a phone is hard. Mitigation:
   focused workspaces and a small set of high-value touch interactions.
4. **Custom UI fragmentation.** Mitigation: design tokens, shared interaction
   rules and a component registry; default workspaces stay excellent.
5. **Offline + npm scripts.** Mitigation: build-time plugin bundles, local
   dependency cache; no runtime npm fetch as a requirement.
6. **AI reliability.** Mitigation: rules, approvals, command schemas, snapshots
   and deterministic replay.
7. **Scope creep.** Mitigation: one vertical slice at a time; parking lot in
   `docs/requirements.md`.

## Change log

| Version | Date | Change |
| --- | --- | --- |
| 0.1 draft | 2026-12-06 | Initial milestones, dependencies, risks and parallel tracks. |
