# Requirement coverage

Status: **draft**, version 0.1. This table exists so a requirement cannot quietly
disappear. A row may point to a discussion, an ADR or a milestone.

## Product outcome

Model real, complicated interiors and whole family houses: multiple storeys,
attic or mezzanine, rooms, openings, stairs, roofs, furniture, materials, views,
drawings and site context. Start rough, then refine. Keep the model precise,
editable and fully owned by the user.

## Coverage map

| Area | Requirement | Where it lands | Milestone |
| --- | --- | --- | --- |
| Precision | Exact dimensions anywhere, including aligned, horizontal and vertical placement | Dimensions and constraints | M2 |
| Precision | Move a dimension line to improve readability | Dimensions and constraints | M1 |
| Precision | Inline-edit a dimension value | Dimensions and constraints | M1/M2 |
| Precision | Add dimensions easily, snap to grid and geometry | Dimensions and constraints | M1 |
| Precision | Dimensions can drive geometry, not only annotate | Constraints | M2 |
| Manipulation | 3D gizmo with translate, rotate, scale, local/world axes, snapping and numeric input | Manipulation and assets | M4 |
| Manipulation | Move a wall only perpendicular to its axis | 3D wall bar; later constraint-aware | M1/M4 |
| Constraints | Geometric constraints: horizontal, vertical, coincident, midpoint, perpendicular, parallel, tangent, equal, collinear, concentric, coradial, fixed, intersection, symmetric | Constraints | M2 |
| Constraints | Dimensional constraints: length, distance, diameter, angle | Constraints | M2 |
| Constraints | Under/fully/over-constrained status and conflict explanation | Constraints | M2 |
| Constraints | 3D mates between components and walls | Constraints | M4 |
| Geometry | Boolean union, subtraction and intersection | Geometry kernel | M2/M3 |
| Geometry | Extrude, revolve, fillet, chamfer, shell, mirror | Geometry feature tree | M3/M4 |
| Geometry | Custom profiles and atypical in-room shapes | Geometry feature tree | M4 |
| Building | Levels/storeys, multi-storey, attic and mezzanine | Levels and vertical circulation | M3 |
| Building | Stairs of several types with railings and landings | Levels and vertical circulation | M3 |
| Building | Slabs, floors, ceilings and roofs with openings | BIM core | M1/M3 |
| Building | Hosted windows, doors and wardrobes with parameters and smart behaviour | Assets and components | M3/M4 |
| Materials | Wall, floor and roof layer build-ups | Materials and assemblies | M5 |
| Materials | Multiple surfaces per face or region | Materials and surfaces | M5 |
| Materials | Material library and assignment | Materials and surfaces | M5 |
| UI | Minimal canvas-first shell with floating islands | UI workspaces and mobile | M1 |
| UI | Project-specific UI shells/workspaces, switchable without losing the document | UI workspaces and mobile | M1/M7 |
| UI | Full authoring on phone/tablet through focused shells | UI workspaces and mobile | M1–M4 |
| UI | Light/dark/system theme | UI workspaces and mobile | M1 |
| Layers | Layers, groups, assemblies and visibility control | Layers and organisation | M2/M4 |
| AI | Every action exposed as a command with schema and permissions | AI-first API and headless | M0 |
| AI | Headless operation, queries, snapshots and screenshots | AI-first API and headless | M0 |
| AI | MCP/HTTP bridge and approval gates | AI-first API and headless | M1 |
| Scripts | TypeScript plugins, npm packages, custom commands and panels | Scripting and plugins | M7 |
| Rules | User-defined rules with severity, priority, role and approval | Rules and governance | M1/M8 |
| Display | 2D plan/section/elevation, 3D perspective/orthographic, shaded, hidden-line, edges, wireframe | Display and drawings | M1/M6 |
| Display | Magnetic snapping, toggleable | Measurement and snapping | M1 |
| Export | STEP, GLB, SVG, PDF, PNG, JPG | Import and export | M1/M6/M8 |
| Rendering | Materials, lights, shadows, reflections, render quality | Rendering and site | M5 |
| Rendering | Geolocation, sun, weather, sky, panorama, plants, terrain, visualisation | Rendering and site | M5 |
| Drawings | Drawing sheet editor with dimensions, labels, title block and print | Drawings and export | M6 |
| Comments | Comments and review notes | Rules, versions and comments | M8 |
| Versions | Undo/redo, operation history, snapshots, revisions | Storage and history | M0/M8 |
| Units | Project units and unit display | Kernel and settings | M0 |
| Variants | Room labels, rough layouts, variants and brainstorming | Variants and spaces | M1/M4 |
| Platform | Offline-first, local project ownership | Storage and offline | M0 |
| Platform | Modular/replaceable specialisations | Architecture and packages | M0 |
| Platform | Effect TS, monorepo, strict CI, tests, bench, browser tests, fallow | Repository and CI | M0 |
| Platform | GitHub issues, projects, milestones, discussions, PR previews | GitHub workflow | M0 |
| Platform | Versioned roadmap, glossary and accepted ADRs | Documentation process | M0 |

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
