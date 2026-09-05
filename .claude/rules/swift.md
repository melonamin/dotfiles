---
paths:
  - "**/*.swift"
  - "**/Package.swift"
  - "**/*.xcodeproj/**"
---

# Swift

- Respect the project's Swift language mode, deployment targets, Xcode/toolchain requirements, and UI framework.
- Trace actor isolation, Sendable boundaries, cancellation, and ownership when changing concurrency. Avoid silencing diagnostics with unchecked annotations without a demonstrated invariant.
- Build affected targets using the repository's existing command after concurrency or API changes; report any toolchain limitation and unresolved diagnostics.
