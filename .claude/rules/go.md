---
paths:
  - "**/*.go"
  - "**/go.mod"
  - "**/go.sum"
---

# Go

- Follow the module's Go version and existing formatting, lint, and test conventions.
- Preserve error identity when adding context; use wrapping when callers need errors.Is/errors.As.
- Trace cancellation, goroutine ownership, and resource cleanup when changing concurrent paths.
- Run relevant package tests and required repository build/vet checks from the correct module directory. Do not assume every checkout is a single root module.
