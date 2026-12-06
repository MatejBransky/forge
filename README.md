# Forge

> Working name: **Forge**. Renamed from Storey when the scope moved from a BIM
> app to a generic 2D/3D creation platform.

Forge is an offline-first, AI-first **creation platform** with two independent
foundations:

- **2D foundation** — a generic canvas: shapes, paths, curves, text, images,
  groups, annotations, selection, transforms, snapping, history.
- **3D foundation** — a generic scene: solids, meshes, curves, transforms,
  materials, lights, cameras, selection, gizmos, history.

They can be used separately or together. On top of them, **domain modules**
provide specific authoring experiences: architecture/BIM, sketching and
whiteboarding, technical drawing, furniture layout, site design, presentation,
or anything else. A domain module can reuse the generic tools or take over the
workflow completely.

The product is not “a BIM app with plugins”. BIM is the **first big domain
module** built on the generic foundations. The same core can power a notes app,
a viewer, a custom editor, or a completely different vertical.

## Status

**Pre-implementation.** No application code yet. The architecture, module
boundaries and roadmap are being aligned in GitHub Discussions first.

- [Start here discussion](https://github.com/MatejBransky/forge/discussions/23)
- [All discussions](https://github.com/MatejBransky/forge/discussions)
- [Roadmap v0.2](docs/roadmap.md)
- [Glossary](docs/glossary.md)
- [ADR process](docs/adr/README.md)
- [Decision index](docs/decisions.md)
- [Requirement coverage](docs/requirements.md)
- [Inspiration and externals](docs/inspiration.md)

## Principles

1. **Generic foundations first.** 2D and 3D primitives, metadata, materials,
   transforms, selection and history are the base; architecture is a module.
2. **One document, many scenes.** A project can contain a 2D scene, a 3D scene
   or both, with explicit relations between them.
3. **One mutation path.** Every change is a serializable command with undo,
   validation and an AI-callable schema.
4. **Metadata is first-class.** Every object carries typed properties, tags,
   relations and material references; queries can aggregate materials,
   quantities and physical properties.
5. **Modules, not forks.** Entity types, tools, panels, renderers, importers,
   rules and workspaces register into the host.
6. **UI is replaceable.** A minimal editor, a focused project shell, a viewer,
   or a completely custom editor are compositions of the same modules.
7. **Offline by default.** Local project storage, local undo, local export;
   network is optional.
8. **AI has the same API as a person.** Commands, queries, screenshots,
   validation and approvals work headless.
9. **Vertical slices.** Every milestone ends in a usable scenario, not a layer
   waiting for five more layers.

## Planned repository shape

```text
apps/studio        main Effect UI host
apps/headless      CLI and agent runtime
apps/viewer        read-only or limited viewer host
apps/bridge        MCP/HTTP bridge

packages/kernel    units, ids, math, schemas
packages/document  object graph, metadata, commands, history, migrations
packages/core-2d   generic 2D scene, primitives, tools, snapping
packages/core-3d   generic 3D scene, primitives, transforms, display
packages/metadata  property sets, tags, relations, queries
packages/materials materials, surfaces, physical properties
packages/geometry  2D/3D geometry and kernel adapters
packages/ui        shell, workspaces, components, tokens
packages/storage   OPFS/IndexedDB, snapshots, ZIP
packages/api       command/query contracts, MCP, headless API
packages/rules     validation, severity, roles, approvals

modules/bim        levels, walls, openings, spaces, stairs, roofs
modules/notes      whiteboard/annotation tools
modules/drawings   sheets, dimensions, print
modules/assets     furniture, components, anchors
modules/site       terrain, sun, weather, panorama, vegetation
modules/render     visualisation presets
modules/scripting  TS plugin SDK
externals/         read-only inspiration repositories
docs/              ADRs, roadmap, glossary, architecture
```

The list is a target, not a requirement to create every package on day one.

## How decisions work

1. A discussion states the problem, proposal, alternatives, inspiration and
   open questions.
2. We align in the thread.
3. The accepted result becomes an ADR in [`docs/adr`](docs/adr/README.md).
4. Accepted ADRs become epics/issues with acceptance criteria and a demo.
5. The roadmap is versioned in git.

Nothing is decided until it is written here.

## License

TBD. External inspiration repositories remain under their own licenses.
