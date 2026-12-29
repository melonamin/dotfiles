# This machine: titan (macOS)

- Keep bulky or generated data under `~/bulk`, only in `worktrees/`, `docker/stacks/`, or `tasks/`. Add nothing else to its root.
- `/tmp` and `$TMPDIR` are on disk, but macOS purges files after about 3 days. Use them only for small disposable files, never for clones, worktrees, or anything needed later. Leave the global `TMPDIR` unchanged.
- Keep primary checkouts in `~/Developer/github.com/<owner>/<repo>` and local-only repositories in `~/Developer/local/<name>`. Keep data and artifacts out of both.
- Create worktrees with `worktree-new <branch> [base]`; they go to `~/bulk/worktrees/<owner>/<repo>/<branch>`. App-managed ones belong in `~/bulk/worktrees/_managed/<app>`.
- Put task scratch, logs, builds, and downloads in `~/bulk/tasks/<task>`. For heavy commands, set `TMPDIR` to its `tmp/`. Before finishing, delete what you created except deliverables, and report what remains.
- Docker runs in OrbStack. Leave images and named volumes to the engine, and never write to `~/OrbStack`, which is only a view. Put bind-mounted data in `~/bulk/docker/stacks/<stack>`, using `stack-data-dir <stack>`.
- For SecondStack, run `just stack-new NAME --data-dir "$(stack-data-dir ss_NAME)"`. Never move an existing stack's data path without migrating it.
- Remove only containers, images, and volumes your task created. Never run `docker system prune` or `docker volume prune`: stopped stacks keep state in named volumes.
- Leave package caches (uv, pnpm, Go, Cargo) at their defaults. Send one-off Xcode builds to the task directory with `-derivedDataPath`.
- Before removing a worktree, check that its commit is merged and look for local changes, ignored data, running processes, and container mounts.
