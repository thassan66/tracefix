# Governance

Tracefix uses a lightweight maintainer model.

## Roles

**Contributor**

Anyone who opens issues, improves docs, adds fixtures, or submits PRs.

**Area Maintainer**

A trusted contributor responsible for a specific area such as Playwright parsing, reporters, fixtures, or CI examples.

**Core Maintainer**

A maintainer who can review cross-cutting changes, cut releases, and update project direction.

## Becoming a Maintainer

Maintainers are invited after a pattern of useful contributions:

- respectful collaboration
- good review judgment
- repeated work in a clear project area
- willingness to maintain what they add

## Decision Making

Small changes are reviewed by the relevant maintainer. Larger changes should have an issue or design note first.

The project prefers boring, reliable diagnosis over impressive but hard-to-debug behavior.

## Release Philosophy

Releases should call out:

- new failure modes detected
- parser compatibility changes
- reporter output changes
- fixture additions
- breaking JSON shape changes
