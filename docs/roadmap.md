# Roadmap

Version: **0.4 (draft)**
Updated: 2026-12-06
Status: awaiting alignment in GitHub Discussions.

The roadmap is versioned in git. Every accepted change bumps the version and
adds a row to the change log at the bottom.

## Product outcome

A modular 2D/3D creation platform. Two generic foundations can be used alone or
together. Domain modules add specific authoring experiences: architecture/BIM,
sketching, notes, technical drawing, furniture, site, presentation, or custom
verticals. Offline-first, AI-first, fully owned by the user, with replaceable
UI shells and a replaceable geometry kernel.

## Milestones

Each milestone is a vertical slice: it ends in a demo a person can try, not a
layer waiting for another layer.

### M0 — Generic 2D/3D foundation

**Outcome:** a generic creation host can create, edit, query, persist, render
and screenshot 2D and 3D objects through the same command API as an agent.

- monorepo, strict CI, preview deployment, externals
- npm scope **`@utilize/*`**, Changesets, package boundary checks
- kernel: units, ids, math, schemas
- document: objects, transforms, metadata, relations, materials, commands,
  transactions, undo, migrations
- `core-2d`: canvas, point/line/rect/circle/polyline primitives, selection,
  transform, groups, basic text
- `core-3d`: scene, camera, primitive solids, mesh objects, transforms,
  selection, basic materials, lights
- metadata/property sets and material references; query API for objects,
  materials and quantities
- minimal editor shell, read-only viewer shell
- module registry: entity types, tools, commands, queries, panels, renderers
- `@utilize/machines`: XState v6 + `@xstate/effect` adapter, Stately CLI,
  machine registry
- Stately deep links via `github.stately.ai`; static viewer spike for GitHub Pages
- `statelyai.json`, Stately Studio project link, PR/issue templates with Logic proof
- headless command/query API and screenshot
- storage: OPFS/IndexedDB, project ZIP, autosave

**Demo:** an agent creates a 2D sketch and a 3D scene, queries used materials,
saves, reopens, renders screenshots, and the same document is visible in the UI.
The 2D/3D selection and transform flows are machine-driven, with a Stately
diagram linked from the PR.

**Acceptance:** deterministic output, unit/browser tests, offline reload, no
console errors, 2D-only and 3D-only projects work.

### M1 — Generic authoring

**Outcome:** the 2D and 3D foundations are pleasant and complete enough to build
domain modules on.

- 2D: paths, arcs, splines, text, images, groups, align/distribute, snapping,
  generic annotations
- 3D: booleans, extrude/revolve, fillet/chamfer/shell/mirror, feature tree,
  generic transform gizmo, local/world axes, numeric input
- generic property editor and metadata panels
- material library basics, per-object and per-face assignment
- module manifest, workspace manifest and registries
- custom shell composition; viewer-only mode
- machine-driven tools and gestures; Stately diagrams committed and tested
- AI recipes over generic 2D/3D objects
- initial plugin SDK shape

**Demo:** build a generic 2D diagram and a generic 3D object without any BIM
module; switch to a custom minimal shell; query properties and materials.

### M2 — First domain module: rooms and walls

**Outcome:** the BIM domain module proves the generic foundation.

- levels and ground slab
- straight, arc and spline walls
- generic door and window openings
- room detection, area and perimeter
- plan tools: select, move, rotate, point editing, marquee, snapping
- BIM dimensions: add, offset, inline edit, snap
- 3D walls/openings; shaded/edges/wireframe; plan/3D switch
- two workspaces: `Disposition` and `Walls`
- save/load, SVG/PDF/PNG/GLB export
- headless recipe for the same apartment

**Demo:** a 2+kk apartment with openings, dimensions and furniture placeholders.

**Acceptance:** create the demo in under 10 minutes; 2D and 3D agree; dimensions
survive save/load; mobile plan shell is usable; the generic core has no BIM
types.

### M3 — Dimensions, constraints and driving geometry

**Outcome:** precise CAD-like control over 2D sketches and BIM dimensions.

- generic 2D constraint graph and solver adapter
- geometric constraints and dimensional constraints
- driving and driven dimensions
- under/fully/over-constrained status and conflict diagnostics
- solver in a worker; debounced drag previews
- magnetic snapping toggles
- layers and groups

**Demo:** change a width dimension and the connected walls move.

### M4 — Multi-storey, stairs and roofs

- levels, mezzanine, attic
- slabs with openings
- stairs: straight, L, U, spiral; landings, railings
- roofs: flat, pitched, hip, valley, eave
- vertical validation and headroom
- per-level 2D and whole-building 3D

**Demo:** two-storey house with attic and stair.

### M5 — Assets, components and variants

- GLB/glTF furniture and component import
- parametric doors, windows, wardrobes with anchors/connectors
- 3D gizmo with snap and numeric input in the BIM context
- placement on walls, floors and components
- collision/clearance validation
- room labels, rough-layout mode, variants

**Demo:** one rough layout and three furniture variants.

### M6 — Materials, site, light and rendering

- material library, wall/floor/roof layer build-ups
- multiple surfaces per face/region
- geolocation, orientation, sun path, weather
- sky, panorama, terrain, vegetation
- lights, shadows, reflections
- render presets and visualisation

**Demo:** the house in clear/overcast/night conditions.

### M7 — Drawings and print

- plan, section, elevation and detail views
- dimensions, labels, levels, grids, title block
- sheet layout, scale and styles
- PDF/SVG/PNG export
- revisions and issue sets

**Demo:** A3 plan + section + elevation exported as PDF.

### M8 — Custom workspaces, scripts and AI recipes

- workspace manifest and runtime
- project-specific tools, palette and inspector panels
- TypeScript plugin SDK, npm packages, build step, sandbox
- custom commands composed from core commands
- AI recipes over the command/query API
- mobile-focused shells for specific tasks
- viewer/custom editor distributions

**Demo:** a `Kitchen` workspace and a plugin that generates a cabinet run.

### M9 — Rules, approvals, comments and revisions

- rule packs with severity, priority, scope and role
- approvals for blocked high-severity actions
- comments and review notes
- revisions, compare and restore
- audit trail of commands and approvals

**Demo:** AI proposes a prohibited change, a rule blocks it, a reviewer approves
an exception, and the revision is recorded.

## Dependencies

| Track                             | Depends on                                       | Can start                   |
| --------------------------------- | ------------------------------------------------ | --------------------------- |
| Kernel/document/metadata/commands | —                                                | immediately                 |
| `core-2d`                         | document + 2D geometry                           | after kernel                |
| `core-3d`                         | document + geometry/render                       | after kernel                |
| UI shell/viewer                   | command/query contracts                          | after command API           |
| Headless/MCP/screenshots          | command/query contracts                          | after command API           |
| Storage/offline                   | document schema                                  | after kernel                |
| Module/workspace registry         | command/query contracts                          | after document              |
| `@utilize/module-bim`             | `@utilize/core-2d`, `@utilize/core-3d`, metadata | M1                          |
| Constraints/dimensions            | 2D geometry + solver                             | solver spike parallel to M2 |
| Drawings                          | 2D/3D read models                                | after M2                    |
| Assets/furniture                  | geometry + metadata                              | after M2                    |
| Materials/site/render             | renderer + materials                             | after M2                    |
| Rules                             | document/commands                                | after command API           |
| Scripting                         | module registry + API                            | after M1                    |
| Machines/Stately                  | command/query contracts                          | M0                          |
| CI/review/preview                 | repository                                       | immediately                 |

## Parallel work

- **Foundation wave:** repository/CI, kernel/document/metadata, `core-2d`,
  `core-3d`, UI shell, headless API, storage, module registry.
- **Generic authoring wave:** 2D paths/text/groups, 3D booleans/feature tree,
  gizmo, properties, materials, custom shells.
- **BIM wave:** walls/openings/levels, dimensions, drawings/export, workspaces.
- **Research wave:** constraint solver and geometry kernel spikes run parallel
  to M1/M2.
- **Later:** assets, site/render, drawings, scripting, rules.

## Risks

1. **Generic core becomes over-abstracted.** Mitigation: prove it with two real
   foundations and one domain module before adding more extension points.
2. **BIM leaks into the core.** Mitigation: dependency checks; `modules/bim` is
   the only place with wall/level/opening semantics.
3. **Geometry kernel scope.** Mitigation: mesh-first hybrid, B-rep adapter later.
4. **Constraint solver complexity.** Mitigation: adapter, license check, spike.
5. **Mobile authoring.** Mitigation: focused workspaces and high-value touch
   interactions, not a shrunken desktop ribbon.
6. **Custom UI fragmentation.** Mitigation: design tokens, shared interaction
   rules, component registry, excellent default shells.
7. **Offline + npm scripts.** Mitigation: build-time plugin bundles and a local
   dependency cache.
8. **AI reliability.** Mitigation: rules, approvals, schema, snapshots, replay.
9. **Scope creep.** Mitigation: one vertical slice at a time; parking lot.

## Change log

| Version   | Date       | Change                                                                                               |
| --------- | ---------- | ---------------------------------------------------------------------------------------------------- |
| 0.1 draft | 2026-12-06 | Initial BIM-first milestones.                                                                        |
| 0.2 draft | 2026-12-06 | Reframed around generic 2D/3D foundations and domain modules; BIM moved to M2.                       |
| 0.3 draft | 2026-12-06 | Added XState/Stately visual logic proofs and the `@utilize/*` package scope.                         |
| 0.4 draft | 2026-12-07 | No v5 fallback; visual proofs live in issues/PRs; Stately GitHub deep links and static viewer spike. |
