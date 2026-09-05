# Shared agent instructions

Edit `shared.md`, then run from the dotfiles repository:

```sh
node agent-instructions/sync.cjs --apply --live
node agent-instructions/sync.cjs --check --live
```

This updates the tracked `.claude/CLAUDE.md` and `.codex/AGENTS.md` copies and
the live native files. `--check` is the default and never writes. Without
`--live`, only the tracked copies are checked/generated. Live Codex uses
`CODEX_HOME` if set, otherwise `~/.codex`; Claude uses `~/.claude`.

Start a fresh provider session after changing global instructions. Existing
sessions may retain earlier context. BB has separate data-directory and
workspace instruction injection; do not also copy this agreement into BB's
global AGENTS.md without checking for duplicate injection.

Language-specific Claude rules and command wrappers remain separate files.
Keep their live and tracked copies aligned when editing them. User skills
are maintained in `~/.agents/skills`, not this repository.
