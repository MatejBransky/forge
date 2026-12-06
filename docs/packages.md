# Packages and npm scope

Status: **draft** · Scope: **`@utilize/*`**

`@utilize` is the npm scope for the platform and every module. It is deliberately
generic: the repository/product may be called Forge, while the packages describe
capabilities, not the architecture vertical.

## Naming

| Kind              | Convention                     | Examples                                                    |
| ----------------- | ------------------------------ | ----------------------------------------------------------- |
| Core capability   | `@utilize/<capability>`        | `@utilize/kernel`, `@utilize/document`, `@utilize/geometry` |
| Foundation module | `@utilize/core-<domain>`       | `@utilize/core-2d`, `@utilize/core-3d`                      |
| Domain module     | `@utilize/module-<domain>`     | `@utilize/module-bim`, `@utilize/module-notes`              |
| App / host        | `@utilize/app-<name>`, private | `@utilize/app-studio`, `@utilize/app-viewer`                |
| Umbrella          | `@utilize/core`                | Re-exports the stable core API for embedders                |

The `module-` prefix makes the dependency direction visible: a domain module may
depend on core packages and `core-2d`/`core-3d`, never the reverse.

## Package map

### Kernel and document

| Package              | Purpose                                                         | Publish |
| -------------------- | --------------------------------------------------------------- | ------- |
| `@utilize/kernel`    | Units, IDs, math, schemas, result/error primitives              | yes     |
| `@utilize/document`  | Object graph, scenes, relations, migrations                     | yes     |
| `@utilize/metadata`  | Property sets, tags, queries, aggregation                       | yes     |
| `@utilize/commands`  | Command bus, transactions, undo, catalog                        | yes     |
| `@utilize/geometry`  | 2D/3D geometry, kernel adapters, booleans                       | yes     |
| `@utilize/materials` | Material library, surfaces, physical properties                 | yes     |
| `@utilize/machines`  | XState + Effect adapter, machine registry, visual proof helpers | yes     |
| `@utilize/rules`     | Validation, severity, roles, approvals                          | yes     |

### Foundations

| Package            | Purpose                                                    | Publish |
| ------------------ | ---------------------------------------------------------- | ------- |
| `@utilize/core-2d` | Generic 2D scene, primitives, tools, snapping, annotations | yes     |
| `@utilize/core-3d` | Generic 3D scene, primitives, transforms, display, gizmo   | yes     |
| `@utilize/ui`      | Shell, floating islands, workspaces, components, tokens    | yes     |
| `@utilize/storage` | OPFS/IndexedDB, snapshots, ZIP, migrations                 | yes     |
| `@utilize/api`     | Command/query contracts, MCP, headless API                 | yes     |
| `@utilize/render`  | Three.js renderer, display modes, screenshots              | yes     |

### Domain modules

| Package                         | Purpose                                        | Publish |
| ------------------------------- | ---------------------------------------------- | ------- |
| `@utilize/module-bim`           | Levels, walls, openings, spaces, stairs, roofs | yes     |
| `@utilize/module-notes`         | Whiteboard and annotation tools                | yes     |
| `@utilize/module-drawings`      | Sheets, dimensions, sections, print            | yes     |
| `@utilize/module-assets`        | Furniture, components, anchors, variants       | yes     |
| `@utilize/module-site`          | Terrain, sun, weather, panorama, vegetation    | yes     |
| `@utilize/module-visualization` | Render presets, presentation                   | yes     |
| `@utilize/module-scripting`     | TS plugin SDK and sandbox                      | yes     |

### Apps

| Package                 | Purpose                          | Publish |
| ----------------------- | -------------------------------- | ------- |
| `@utilize/app-studio`   | Main editor host                 | private |
| `@utilize/app-viewer`   | Read-only or limited viewer host | private |
| `@utilize/app-headless` | CLI and agent runtime            | private |
| `@utilize/app-bridge`   | MCP/HTTP bridge                  | private |

## Dependency rules

1. `kernel` has no product dependencies.
2. `document`, `metadata`, `commands`, `geometry`, `materials`, `machines`,
   `rules` may depend on `kernel`; they do not depend on each other in a cycle.
3. `core-2d` and `core-3d` depend on document/geometry/metadata/materials.
4. Domain modules depend on core foundations; foundations never import domain
   modules.
5. Apps compose modules. A viewer may load a read-only subset.
6. A module manifest declares dependencies, commands, queries, machines, tools,
   panels, renderers and importers.

CI should enforce the boundary with package-level lint rules and a dependency
graph check.

## Versioning and publishing

- pnpm workspace with `workspace:*`.
- Exact dependency versions in the catalog.
- Changesets for independent package versions.
- Publish core packages first; domain modules can be pre-1.0.
- `@utilize/core` is the umbrella for embedders who want the stable foundation.
- Apps are private and not published.
- License policy is still TBD; no package is published until it is decided.
