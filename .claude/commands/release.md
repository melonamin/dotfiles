Prepare and publish the requested project release. $ARGUMENTS supplies the version, bump, or scope; an explicit prepare-only request stops before publication.

Inspect repository guidance, checkout, dirty/index state, branch/upstream, existing tags, version sources, and release automation. Determine the intended release line and target from this evidence. Do not assume the latest tag belongs to this package or branch. Resolve an explicit version or bump using the project's policy; if a consequential version or destination is unresolved, prepare the notes and checks before asking for that decision.

Follow the actual release pipeline, including required tests, builds, changelog/version updates, and artifact verification. Read applicable commit, update-changelog, and github skills before those operations. Use the project's supported artifact matrix; do not invent cross-platform binaries or a Homebrew update. Avoid duplicating tags or releases managed by CI.

Stage only release-owned changes. Confirm the intended remote/upstream before pushing. Carry out publication already authorized by the release request; do not ask again for the same authorization. A separate tap, registry, or deployment outside the established release scope needs its own authorization. Do not publish after failed required checks.

Report the version, commit/tag, published release or pipeline status, checks, and anything still incomplete. A triggered pipeline is not a verified successful release.
