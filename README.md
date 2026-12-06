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

**Monorepo skeleton.** The workspace, checks, browser tests, benchmark and
preview workflow are in place. Product features and the first state machine are
still ahead; architecture and module boundaries are aligned in GitHub
Discussions first.

- [Start here discussion](https://github.com/MatejBransky/forge/discussions/23)
- [All discussions](https://github.com/MatejBransky/forge/discussions)
- [Roadmap v0.4](docs/roadmap.md)
- [Packages and npm scope](docs/packages.md)
- [Glossary](docs/glossary.md)
- [ADR process](docs/adr/README.md)
- [Decision index](docs/decisions.md)
- [Requirement coverage](docs/requirements.md)
- [Inspiration and externals](docs/inspiration.md)
- [State machines and visual proofs](docs/state-machines.md)

## Development

```sh
pnpm install
pnpm dev          # http://localhost:5173
pnpm verify       # build, format, lint, types, unit tests
pnpm test:browser # real Chromium through Playwright
pnpm bench        # Vitest benchmarks
pnpm fallow       # architecture, dead code and boundary checks
```

The first slice is the generic 2D/3D foundation. The app is a minimal Effect UI
shell until that slice lands.

### Preview deployments

A pull request gets a Vercel preview only when the **Preview** label is added.
The workflow requires `VERCEL_TOKEN`, `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID`
repository secrets.

## Platform and package scope

All platform and module packages live under the npm scope **`@utilize/*`**:
`@utilize/core-2d`, `@utilize/core-3d`, `@utilize/module-bim`,
`@utilize/module-drawings`, `@utilize/machines`, and so on. The repository/
product name can stay Forge; the scope names capabilities, not one vertical.
See [docs/packages.md](docs/packages.md).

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
9. **Behaviour is explicit.** Interaction and workflow logic lives in XState
   machines with a Stately visual proof; pure geometry and math stay pure.
10. **Vertical slices.** Every milestone ends in a usable scenario, not a layer
    waiting for five more layers.

## Planned repository shape

```text
apps/studio        main Effect UI host
apps/headless      CLI and agent runtime
apps/viewer        read-only or limited viewer host
apps/bridge        MCP/HTTP bridge

packages/kernel    @utilize/kernel
packages/document  @utilize/document
packages/core-2d   @utilize/core-2d
packages/core-3d   @utilize/core-3d
packages/metadata  @utilize/metadata
packages/machines  @utilize/machines
packages/materials @utilize/materials
packages/geometry  @utilize/geometry
packages/ui        @utilize/ui
packages/storage   @utilize/storage
packages/api       @utilize/api
packages/rules     @utilize/rules

modules/bim        @utilize/module-bim
modules/notes      @utilize/module-notes
modules/drawings   @utilize/module-drawings
modules/assets     @utilize/module-assets
modules/site       @utilize/module-site
modules/render     @utilize/module-visualization
modules/scripting  @utilize/module-scripting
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
