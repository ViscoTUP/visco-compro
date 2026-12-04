---
status: accepted
---

# GitHub Issues Vertical Slicing and CI-Enforced Unit Test Gate

All engineering tasks for both `visco-compro` and the separate `visco-lms` repository are tracked as GitHub Issues created from approved specs (after Hi-Fi Figma sign-off) using tracer-bullet vertical slices, with GitHub Actions enforcing formatting, lint, typecheck, build, and mandatory Vitest unit tests referencing Acceptance Criteria (`AC-*`) before any PR can merge to `main`/`master`.

## Considered Options

- **Option 1 (Chosen): GitHub Issues + Projects for ticketing; GitHub Actions for PR checks, CI test gates, and CD.** Native issue-to-PR linking (`Closes #N`), branch protection requiring green CI + unit tests, and automated Cloudflare deployment only from green `main`.
- **Option 2 (Rejected): Generating/managing tickets via GitHub Actions scripts or static Markdown-only task tables.** Static tables go out of sync across multiple contributors, and ticketing belongs natively in GitHub Issues/Projects rather than custom Action workflows.

## Consequences

- Outdated `docs/specs/TASK-CARDS-COMPRO.md` (from before the visual/architecture pivot) is removed rather than kept stale; fresh tickets will be generated after Hi-Fi Figma approval.
- A repository hygiene ticket must resolve the Windows CRLF `prettier --check` failure (via `.gitattributes` / line-ending normalization) so `pnpm verify` passes identically on Windows and Ubuntu CI runners.
