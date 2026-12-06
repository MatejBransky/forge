# Requirement coverage

Status: **draft**, version 0.4. This table exists so a requirement cannot quietly
disappear. A row may point to a discussion, an ADR or a milestone.

## Product outcome

A generic 2D/3D creation platform with two independent foundations, usable alone
or together, extended by domain modules. Architecture/BIM is the first large
domain module. The platform must also support notes/whiteboarding, drawings,
furniture, site design, custom editors, viewers and future verticals.

## Coverage map

| Area         | Requirement                                                                                                                                                                 | Module / layer               | Milestone |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- | --------- |
| Generic 2D   | Shapes, paths, curves, text, images, groups, annotations, selection, transforms, snapping, history                                                                          | `core-2d`                    | M0/M1     |
| Generic 3D   | Primitives, meshes, curves, transforms, selection, materials, lights, cameras, gizmo, display modes                                                                         | `core-3d`                    | M0/M1     |
| Generic      | 2D and 3D used separately or together in one project                                                                                                                        | document + relations         | M0        |
| Generic      | Object metadata, tags, property sets, relations, units                                                                                                                      | `metadata`                   | M0        |
| Generic      | Material references, library, aggregates and takeoff                                                                                                                        | `materials`                  | M0/M1     |
| Generic      | Physical properties (density, mass, thermal, acoustic, fire)                                                                                                                | `metadata`/`materials`       | M1        |
| Generic      | Module manifest, registries, custom shells, viewer, editor                                                                                                                  | `ui`/`api`                   | M0/M1     |
| Generic      | Everything callable with AI, headless, screenshots and history                                                                                                              | `api`                        | M0        |
| Generic      | Complex behavioural logic in explicit state machines; simple code stays simple                                                                                              | `@utilize/machines`          | M0/M1     |
| Generic      | Visual machine proof attached to every discussion, issue and PR; no generated docs                                                                                          | Stately/CI                   | M0        |
| Generic      | Packages and modules under the `@utilize/*` npm scope                                                                                                                       | packages                     | M0        |
| Generic      | Notes/whiteboard as a domain module                                                                                                                                         | `modules/notes`              | M1/M8     |
| Precision    | Exact dimensions anywhere, aligned/horizontal/vertical                                                                                                                      | `modules/bim` + constraints  | M2/M3     |
| Precision    | Move a dimension line to improve readability                                                                                                                                | `modules/bim`                | M2        |
| Precision    | Inline-edit a dimension value                                                                                                                                               | `modules/bim`                | M2        |
| Precision    | Add dimensions and snap to grid/geometry                                                                                                                                    | `modules/bim`                | M2        |
| Precision    | Dimensions drive geometry, not only annotate                                                                                                                                | constraints                  | M3        |
| Manipulation | 3D gizmo: translate, rotate, scale, local/world axes, snap, numeric input                                                                                                   | `core-3d`                    | M1        |
| Manipulation | Move a wall only perpendicular to its axis                                                                                                                                  | `modules/bim`                | M2/M5     |
| Constraints  | Geometric constraints: horizontal, vertical, coincident, midpoint, perpendicular, parallel, tangent, equal, collinear, concentric, coradial, fixed, intersection, symmetric | `constraints`                | M3        |
| Constraints  | Dimensional constraints: length, distance, diameter, angle                                                                                                                  | `constraints`                | M3        |
| Constraints  | Under/fully/over-constrained status and conflict explanation                                                                                                                | `constraints`                | M3        |
| Constraints  | 3D mates between components and walls                                                                                                                                       | `constraints`/`assets`       | M5        |
| Geometry     | Boolean union, subtraction and intersection                                                                                                                                 | `core-3d`                    | M1        |
| Geometry     | Extrude, revolve, fillet, chamfer, shell, mirror                                                                                                                            | `core-3d` feature tree       | M1/M5     |
| Geometry     | Custom profiles and atypical objects                                                                                                                                        | `core-3d`                    | M1/M5     |
| Building     | Levels/storeys, multi-storey, attic and mezzanine                                                                                                                           | `modules/bim`                | M4        |
| Building     | Stairs of several types with railings and landings                                                                                                                          | `modules/bim`                | M4        |
| Building     | Slabs, floors, ceilings and roofs with openings                                                                                                                             | `modules/bim`                | M2/M4     |
| Building     | Hosted windows, doors and wardrobes with parameters and smart behaviour                                                                                                     | `modules/assets`             | M4/M5     |
| Materials    | Wall, floor and roof layer build-ups                                                                                                                                        | `modules/bim` + materials    | M6        |
| Materials    | Multiple surfaces per face or region                                                                                                                                        | `materials`                  | M6        |
| Materials    | Material library and assignment                                                                                                                                             | `materials`                  | M6        |
| UI           | Minimal canvas-first shell with floating islands                                                                                                                            | `ui`                         | M0        |
| UI           | Project-specific UI shells/workspaces, switchable                                                                                                                           | `ui`/workspace               | M1/M8     |
| UI           | Full authoring on phone/tablet through focused shells                                                                                                                       | `ui`                         | M1–M5     |
| UI           | Light/dark/system theme                                                                                                                                                     | `ui`                         | M0        |
| Layers       | Layers, groups, assemblies and visibility control                                                                                                                           | document/`modules/bim`       | M3/M5     |
| AI           | Every action exposed as a command with schema and permissions                                                                                                               | `api`                        | M0        |
| AI           | Queries for objects, metadata, materials, quantities and properties                                                                                                         | `api`                        | M0        |
| AI           | Headless operation, snapshots and screenshots                                                                                                                               | `api`                        | M0        |
| AI           | MCP/HTTP bridge and approval gates                                                                                                                                          | `api`                        | M2        |
| Scripts      | TypeScript plugins, npm, custom commands and panels                                                                                                                         | `modules/scripting`          | M8        |
| Rules        | User-defined rules with severity, priority, role and approval                                                                                                               | `rules`                      | M2/M9     |
| Display      | 2D plan/section/elevation, 3D perspective/orthographic, shaded, hidden-line, edges, wireframe                                                                               | `core-3d`/drawings           | M1/M7     |
| Display      | Magnetic snapping, toggleable                                                                                                                                               | `core-2d`/`core-3d`          | M1        |
| Export       | STEP, GLB, SVG, PDF, PNG, JPG                                                                                                                                               | exporters                    | M2/M7/M9  |
| Rendering    | Materials, lights, shadows, reflections, render quality                                                                                                                     | `modules/render`             | M6        |
| Rendering    | Geolocation, sun, weather, sky, panorama, plants, terrain, visualisation                                                                                                    | `modules/site`               | M6        |
| Drawings     | Sheet editor with dimensions, labels, title block and print                                                                                                                 | `modules/drawings`           | M7        |
| Comments     | Comments and review notes                                                                                                                                                   | `rules`/document             | M9        |
| Versions     | Undo/redo, operation history, snapshots, revisions                                                                                                                          | document/storage             | M0/M9     |
| Units        | Project units and unit display                                                                                                                                              | kernel                       | M0        |
| Variants     | Room labels, rough layouts, variants and brainstorming                                                                                                                      | `modules/bim`/assets         | M2/M5     |
| Platform     | Offline-first, local project ownership                                                                                                                                      | storage                      | M0        |
| Platform     | Modular/replaceable specialisations                                                                                                                                         | module manifest              | M0        |
| Platform     | Replaceable 2D/3D foundations and hosts                                                                                                                                     | `@utilize/core-2d`/`core-3d` | M0        |
| Platform     | Effect TS, monorepo, strict CI, tests, bench, browser tests, fallow                                                                                                         | repository                   | M0        |
| Platform     | GitHub issues, projects, milestones, discussions, PR previews                                                                                                               | repository                   | M0        |
| Platform     | Versioned roadmap, glossary and accepted ADRs                                                                                                                               | docs                         | M0        |

## Explicit non-goals for the first slice

- full B-rep/STEP authoring
- photorealism
- real-time multi-user collaboration
- full mechanical CAD constraint solving
- in-browser npm package installation at runtime
- complete Revit/Archicad feature parity

## Parking lot

- IFC import/export
- point clouds and scan-to-BIM
- structural analysis
- MEP systems
- cost estimation and schedules
- collaborative CRDT editing
- mobile AR walkthrough
- plugin marketplace
- non-architectural verticals (product design, exhibitions, game levels)
