# Inspiration and externals

Status: draft.

We borrow interaction patterns and proven engineering ideas, not code. Every
external repository is read-only, pinned as a submodule where practical, and
never imported by the product.

## Generic creation foundations

The first two modules are deliberately domain-free. Excalidraw and tldraw show
how direct a generic 2D canvas can feel; Blender and three.js show the generic
3D viewport expectations; Spline shows a friendly high-level 3D authoring feel.
BIM then becomes a domain module, not the definition of the product.

## UI and interaction

| Source     | What we borrow                                                                                                                         | Link                                     |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| Excalidraw | Canvas-first floating islands, bottom tool dock, selection action bar, single scrollable menu, mobile layout, offline local-first feel | https://github.com/excalidraw/excalidraw |
| tldraw     | Line point editing: vertex handles, midpoint create handles, double-click edit, spline toggle; SDK and offline store ideas             | https://github.com/tldraw/tldraw         |
| Figma      | Contextual panels, multiplayer review, plugin model                                                                                    | https://www.figma.com                    |
| Blender    | 3D viewport, transform gizmo, local/world axes, numeric input                                                                          | https://www.blender.org                  |
| Spline     | Friendly 3D authoring and visual UI; no public web-app repository found, reference only                                                | https://spline.design                    |

## BIM and CAD

| Source                                 | What we borrow                                                               | Link                                       |
| -------------------------------------- | ---------------------------------------------------------------------------- | ------------------------------------------ |
| Revit                                  | Levels, walls, hosted openings, families, sheets, schedules, project browser | https://www.autodesk.com/products/revit    |
| Archicad                               | BIM authoring, layers, composites, renovation, documentation                 | https://graphisoft.com/archicad            |
| SketchUp                               | Direct, forgiving massing and push/pull-style modelling                      | https://www.sketchup.com                   |
| SolidWorks / Inventor / Fusion / CATIA | Sketch constraints, feature tree, assembly mates, drawing views              | vendor documentation                       |
| FreeCAD / planegcs                     | Open constraint solver patterns and sketch constraints                       | https://github.com/FreeCAD/FreeCAD         |
| solve-space                            | Browser-friendly constraint solver option                                    | https://github.com/akselipalen/solve-space |

## Geometry and rendering

| Source           | What we borrow                             | Link                                         |
| ---------------- | ------------------------------------------ | -------------------------------------------- |
| three.js         | WebGL renderer, scene graph, display modes | https://github.com/mrdoob/three.js           |
| manifold-3d      | Robust mesh booleans (WASM)                | https://github.com/elalish/manifold          |
| OpenCascade.js   | Optional B-rep/STEP adapter                | https://github.com/donalffons/opencascade.js |
| Blender / Cycles | Rendering and material ideas               | https://www.blender.org                      |

## Runtime and tooling

| Source                     | What we borrow                                                           | Link                                                         |
| -------------------------- | ------------------------------------------------------------------------ | ------------------------------------------------------------ |
| Effect                     | Typed services, layers, schemas, errors, concurrency                     | https://github.com/Effect-TS/effect                          |
| XState / Stately           | Explicit state machines, visual editor, live inspector, semantic diffing | https://stately.ai/docs/xstate/v6/effect/quick-start         |
| `statelyai` CLI            | Scan, open, push/pull, diff and visual source writeback                  | https://stately.ai/docs/packages/cli                         |
| `@statelyai/sdk`           | Embeddable editor, inspector and Mermaid export                          | https://stately.ai/docs/packages/sdk                         |
| OpenCode                   | Agent runtime, MCP tooling, command execution patterns                   | https://github.com/sst/opencode                              |
| Vite / Vitest / Playwright | Build, unit, browser and visual testing                                  | https://vite.dev, https://vitest.dev, https://playwright.dev |
| oxlint / oxfmt / Fallow    | Fast lint, format and architecture checks                                | https://oxc.rs, https://fallow.tools                         |

## Externals folder

Planned read-only submodules, with `update = none`:

```text
externals/
  excalidraw
  tldraw
  effect
  opencode
  three.js
  manifold
  opencascade.js
  planegcs
```

Rules:

- never import from `externals/`
- pin a commit; refresh deliberately
- record the license and what was borrowed in the relevant ADR
- keep the product repository buildable without the submodules

## License caution

Solver and kernel choices need a license check before integration. The
`GeometryKernel` and `ConstraintSolver` interfaces exist so a license or quality
problem does not trap the product.
