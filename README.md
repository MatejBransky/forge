# Storey

> Working nickname. The final name is still open; GitHub redirects after a rename.

Storey is an offline-first, AI-first BIM authoring platform for houses,
apartments, and the spaces inside them. It should feel as direct as a
whiteboard on the first sketch and still allow precise, layered, CAD-like work
when the design needs it.

The core idea is **one document, many focused interfaces**: the same project can
be edited through a minimal plan shell, a wall shell, a furniture shell, a site
shell, a drawing shell, or a custom shell defined for a particular project.
The shell is data; the document, commands, geometry, constraints and rules stay
shared.

## Status

**Pre-implementation.** No application code yet. The product, architecture and
roadmap are being aligned in GitHub Discussions first.

- [Start here discussion](https://github.com/MatejBransky/storey/discussions/23)
- [All discussions](https://github.com/MatejBransky/storey/discussions)
- [Roadmap](docs/roadmap.md)
- [Glossary](docs/glossary.md)
- [Decision index](docs/decisions.md)
- [ADR index](docs/adr/README.md)
- [Requirement coverage](docs/requirements.md)
- [Inspiration and externals](docs/inspiration.md)

## Principles

1. **The document is the product.** UI, AI, scripts and importers all mutate it
   through the same commands.
2. **One mutation path.** Every change is a serializable command with undo,
   validation and an agent-callable schema.
3. **Semantic BIM first, generated geometry second.** A wall is a wall with
   layers, hosts and constraints; a mesh is a cache.
4. **Modules, not forks.** Entity types, tools, renderers, importers and rules
   register into the platform.
5. **Vertical slices.** Every milestone ends in a usable, testable scenario,
   not a layer that waits for five more layers.
6. **Offline by default.** Local project storage, local undo, local export;
   network is an optional capability, not a requirement.
7. **Mobile is a first-class authoring target.** Focused shells and touch-first
   interaction, not a shrunken desktop toolbar.
8. **AI has the same API as a person.** Commands, queries, screenshots,
   validation and approvals are first-class.

## How decisions work

1. A discussion describes the problem, proposal, alternatives, inspiration and
   open questions.
2. We align in the discussion thread.
3. The accepted result becomes an ADR in [`docs/adr`](docs/adr/README.md).
4. Accepted ADRs become epics/issues with acceptance criteria and a demo.
5. The roadmap in [`docs/roadmap.md`](docs/roadmap.md) is versioned in git.

Nothing is considered decided until it is written here.

## Planned repository shape

```text
apps/studio       main Effect UI shell
apps/headless     CLI and agent runtime
apps/bridge       MCP/HTTP bridge
packages/kernel   units, ids, math, schemas
packages/document entity graph, commands, history, migrations
packages/geometry 2D geometry, snapping, offsets, booleans
packages/constraints constraint graph and solver adapters
packages/bim      walls, openings, levels, slabs, roofs, stairs, spaces
packages/assets   furniture, components, anchors, parameters
packages/materials materials, layers, surfaces
packages/rules    validation, severity, roles, approvals
packages/render   Three.js viewport, display modes, screenshots
packages/drawings sheets, dimensions, SVG/PDF
packages/ui       shell, workspaces, components, tokens
packages/storage  OPFS/IndexedDB, snapshots, ZIP
packages/api      command/query contracts, MCP, headless API
packages/site     terrain, sun, weather, panorama, vegetation
packages/scripting TS plugin SDK and sandbox
externals/        read-only inspiration repositories
docs/             ADRs, roadmap, glossary, architecture
```

The list is a target, not a requirement to create every package on day one.

## License

TBD. External inspiration repositories remain under their own licenses.
