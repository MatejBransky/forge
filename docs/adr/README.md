# Architecture Decision Records

An ADR is written only after the corresponding GitHub Discussion is aligned.
The discussion is the working record; the ADR is the accepted, stable summary.

## Status

- **Proposed** — under discussion
- **Accepted** — agreed and implemented or scheduled
- **Superseded** — replaced by a later ADR
- **Rejected** — considered and declined

## Numbering

`ADR-0001`, `ADR-0002`, … Never reuse a number. Superseding keeps the old file
and links to the new one.

## Files

```text
0000-template.md
0001-product-scope.md
0002-architecture-and-packages.md
...
```

## Process

1. Open or update a discussion in the **Decisions** category.
2. Fill the discussion with context, proposal, alternatives, inspiration and
   open questions.
3. Once aligned, copy the result into an ADR file with status `Accepted`.
4. Update [`../roadmap.md`](../roadmap.md) and [`../decisions.md`](../decisions.md).
5. Create issues with acceptance criteria and a demo.

## Template

Use [`0000-template.md`](0000-template.md).
