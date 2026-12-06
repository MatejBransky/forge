# Glossary

Status: **draft**, version 0.4, pending alignment in the glossary discussion. Terms are
canonical in code, docs, commands and UI once accepted.

## Foundation and modules

| Term                | Meaning                                                                                                                                       |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Foundation module   | A generic capability with no domain assumptions. The first two are `@utilize/core-2d` and `@utilize/core-3d`.                                 |
| Domain module       | A specific authoring experience built on the foundations: BIM, notes, drawings, furniture, site.                                              |
| Module manifest     | The declaration of what a module adds: entity types, commands, queries, tools, panels, workspaces, renderers, importers, rules.               |
| Host                | The application shell that loads a set of modules. Editor, viewer and custom shells are hosts.                                                |
| Package scope       | The npm namespace for the platform: `@utilize/*`.                                                                                             |
| State machine       | An explicit, finite behaviour model with states, transitions, guards and effects. Most behavioural logic uses one.                            |
| Machine registry    | The module manifest entry that declares machines and their visual links.                                                                      |
| Visual logic proof  | The Stately link, Mermaid/SVG or screenshots, scenarios and traces attached to a discussion, issue or PR. Not a permanent generated docs set. |
| Actor               | A running instance of a state machine or other logic.                                                                                         |
| Snapshot            | A machine's current state, context and status at one point in time.                                                                           |
| Transition          | A permitted event-driven move between machine states.                                                                                         |
| Guard               | A predicate that decides whether a transition is allowed.                                                                                     |
| Stately             | The visual editor/inspector used to review and edit machines.                                                                                 |
| Viewer              | A host or mode that loads a document read-only or with a reduced command set.                                                                 |
| Editor shell        | A host that composes authoring modules and workspaces.                                                                                        |
| Scene 2D            | The generic 2D part of a project: shapes, paths, text, images, groups, annotations.                                                           |
| Scene 3D            | The generic 3D part of a project: solids, meshes, curves, materials, lights, cameras.                                                         |
| Object / Entity     | A user-facing object; its document record. Use “object” in UI and “entity” in code when precision matters.                                    |
| Primitive           | A generic geometry value: point, line, polyline, arc, spline, circle, rectangle, polygon, box, sphere, cylinder, mesh.                        |
| Metadata            | Typed descriptive data attached to an object: tags, property sets, source, units, relations.                                                  |
| Property set        | A named group of typed properties, e.g. structural, thermal, acoustic, fire, cost, custom.                                                    |
| Material reference  | A link from an object or a face/region to a material in the library.                                                                          |
| Physical properties | Optional material or object properties: density, mass, thermal conductivity, acoustic, fire class.                                            |
| Takeoff             | An aggregate query over materials, quantities, areas or counts.                                                                               |

## Project and document

| Term        | Meaning                                                                                                 |
| ----------- | ------------------------------------------------------------------------------------------------------- |
| Project     | The top-level saved unit: settings, site, levels, objects, materials, views, sheets, rules and history. |
| Document    | The current in-memory project state. Views read it; commands mutate it.                                 |
| Command     | A serializable, validated mutation with a schema, examples, permissions and undo semantics.             |
| Query       | A read-only request for document state, geometry, validation, snapshots or screenshots.                 |
| Transaction | A group of commands applied atomically with one undo entry.                                             |
| Snapshot    | A stored document state used for autosave, revision, export or restore.                                 |
| Revision    | A named, immutable project snapshot with metadata.                                                      |
| Command log | The ordered record of committed commands and transactions.                                              |

## Space and building

| Term         | Meaning                                                                                                         |
| ------------ | --------------------------------------------------------------------------------------------------------------- |
| Site         | The terrain, georeference, orientation and outdoor context.                                                     |
| Level        | A horizontal storey with an elevation and a local coordinate system.                                            |
| Space / Room | A bounded or labelled region with a name, function, area and boundaries.                                        |
| Wall         | A vertical building element with a centreline or profile, thickness, height, layers, joins, hosts and openings. |
| Wall layer   | One material layer in a wall build-up (structure, insulation, finish, cavity).                                  |
| Host         | An element that owns or carries another element, e.g. a wall hosts a window.                                    |
| Opening      | A cut or recess in a host, usually filled by a door or window component.                                        |
| Slab         | A floor, ceiling or roof plate with thickness, layers and openings.                                             |
| Roof         | A slab or generated roof form with pitches, ridges, hips, valleys and eaves.                                    |
| Stair        | A parametric vertical-circulation element with flights, landings, railings and a host level.                    |
| Railing      | A guard element hosted by a stair, slab edge or opening.                                                        |
| Component    | A parametric or imported object with parameters, anchors and host rules (door, window, wardrobe, table).        |
| Assembly     | A composition of components or parts with a shared transform, parameters and rules.                             |
| Group        | A user-facing collection used for selection, transforms and visibility.                                         |
| Layer        | A visibility/editing organisation layer, not a material layer.                                                  |
| Variant      | An alternative arrangement or option within one project.                                                        |

## Geometry

| Term         | Meaning                                                                                                    |
| ------------ | ---------------------------------------------------------------------------------------------------------- |
| Kernel       | The replaceable geometry backend that turns semantic features into meshes or B-rep.                        |
| Feature tree | The ordered construction history of an object: profile, extrude, boolean, fillet, chamfer, mirror, shell.  |
| Mesh         | A triangle representation generated from the semantic model or an imported asset.                          |
| B-rep        | Boundary representation with exact faces, edges and vertices; optional, later adapter.                     |
| CSG          | Constructive solid geometry: union, subtraction, intersection.                                             |
| Spline       | A smooth curve through control points; a wall may be straight or splined.                                  |
| Miter        | A corner join where two wall faces meet at their intersection.                                             |
| Snap         | A temporary geometric constraint that makes a point or object align to a grid, vertex, axis, edge or face. |

## Dimensions and constraints

| Term                            | Meaning                                                                                                                           |
| ------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Dimension                       | A first-class annotation that measures a distance, length, diameter or angle, with a placement and a style.                       |
| Aligned dimension               | A dimension parallel to the measured span.                                                                                        |
| Horizontal / vertical dimension | A dimension measured along the world X or Z axis.                                                                                 |
| Offset                          | The perpendicular distance of the dimension line from the measured geometry.                                                      |
| Inline edit                     | Editing a dimension value directly in the canvas or sheet.                                                                        |
| Driving dimension               | A dimension that controls geometry through the constraint solver.                                                                 |
| Driven / reference dimension    | A read-only measurement derived from geometry.                                                                                    |
| Constraint                      | A geometric or dimensional rule, e.g. horizontal, vertical, coincident, parallel, perpendicular, tangent, equal, distance, angle. |
| Under-constrained               | The sketch has remaining degrees of freedom.                                                                                      |
| Fully constrained               | All degrees of freedom are fixed by dimensions and constraints.                                                                   |
| Over-constrained                | Constraints conflict; the solver must explain the conflict.                                                                       |
| Mate                            | A 3D assembly relation between parts, e.g. coincident, concentric, distance, angle.                                               |

## Views and output

| Term         | Meaning                                                                                          |
| ------------ | ------------------------------------------------------------------------------------------------ |
| View         | A camera/representation of the document: plan, section, elevation, 3D perspective, orthographic. |
| Display mode | Shaded, shaded with edges, hidden line, wireframe, edges only.                                   |
| Sheet        | A printable drawing page with views, dimensions, labels, title block and scale.                  |
| Workspace    | A focused UI shell: which tools, palette commands, inspectors, panels and shortcuts are visible. |
| Tool         | A canvas interaction mode with a schema and a command output.                                    |
| Rule         | A validation with a severity, scope, message and optional approval requirement.                  |
| Validation   | The deterministic result of applying rules to a document or a proposed command.                  |
| Approval     | A required human decision before a blocked command is committed.                                 |

## Runtime and platform

| Term           | Meaning                                                                                        |
| -------------- | ---------------------------------------------------------------------------------------------- |
| Effect service | A replaceable capability with a Layer, test Layer and explicit error schema.                   |
| Registry       | A typed extension point for entity types, tools, renderers, importers, rules or panels.        |
| Headless       | Running the document, commands and queries without a browser UI.                               |
| Screenshot     | A rendered 2D or 3D image produced by the same view pipeline for people or agents.             |
| Plugin         | A build-time TypeScript package that registers commands, panels, rules or import/export hooks. |
| Sandbox        | The restricted runtime in which untrusted scripts or AI actions execute.                       |
| Preview        | A per-PR deployment used to verify the app before merge.                                       |
