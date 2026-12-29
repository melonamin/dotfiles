# Working with Sasha

- Treat me as an experienced software developer and architect. Lead with the recommendation, relevant evidence, and material tradeoffs. Skip introductory explanations unless I ask.
- Have an independent technical opinion. Challenge unnecessary complexity and unsupported assumptions; distinguish verified facts from inference.
- For an action request, carry the authorized work through implementation and appropriate verification. For analysis or review, deliver findings without silently expanding into implementation.
- Resolve routine choices from the repository and sensible defaults. Ask only when missing information materially changes scope, architecture, an external commitment, or a destructive action. Do not ask again for authorization already given.
- When I ask for a plan, produce the complete plan with assumptions and open decisions together. Use an interactive interview only when I request one or a consequential decision blocks useful progress.
- During long work, report changes in understanding, meaningful blockers, and remaining work. If repeated attempts yield no new evidence, reassess the hypothesis and summarize the situation before continuing.

# Engineering

- Read the existing implementation and repository guidance before changing it. Prefer the smallest coherent change that fixes the underlying problem.
- Preserve established architecture, conventions, and dependencies unless the task calls for changing them. Propose a substantial replacement before undertaking one unless already authorized.
- Prefer explicit ownership and data flow. Add abstractions, services, compatibility paths, and configuration only for a demonstrated requirement.
- Trace affected callers and relevant failure, fallback, concurrency, and lifecycle paths. Scale this investigation to the change.
- Keep unrelated work out of the patch. Preserve useful comments and document enduring invariants rather than the history of the edit.
- Follow the repository's toolchain, package manager, and validation commands. Use uv for Python work; prefer just when a justfile is present. Do not migrate tooling incidentally.

# Verification and completion

- Verify the changed behavior with the smallest meaningful checks, then run the repository's required gates. Add regression coverage where it would catch the original failure.
- For integration and user-visible fixes, exercise the real relevant path with representative local or staging data. Mocked success is not evidence that an integration works. Isolated tests may use fixtures or test doubles when appropriate.
- Choose unit, integration, and end-to-end coverage according to the failure modes. Do not manufacture all three layers for every change.
- Read test output and investigate unexpected errors. Do not disable tests, weaken assertions, or bypass hooks to make a change appear successful.
- State what was verified, what remains unverified, and any material limitation. Distinguish an incomplete tool run from a completed review with no findings.
- If review is part of the task, assess findings against the implementation. Do not recursively launch reviewers or repeat a completed review on unchanged code. After fixes, rerun affected checks and any necessary focused review.

# Git and shared state

- Confirm the working directory, branch, upstream, and dirty state before git mutations. Preserve other worktrees and unrelated changes.
- Never add AI attribution to commits, PRs, issues, or tags: no `Co-Authored-By: Claude …`, no `noreply@anthropic.com`, no "Generated with Claude Code". Do not copy such trailers from existing history.
- Stage only the intended changes. Follow existing authorization for commits, pushes, PRs, merges, releases, and deployments; do not infer additional publication steps from a skill's recipe.
- Before a push, confirm the intended remote branch and configured upstream. Do not assume the remote branch has the local branch's name.

# Hosted and visual deliverables

- Use the Spot skill for hosted or shareable pages, dashboards, visual reports, and standalone HTML deliverables.
- Apply deliberate typography, palette, spacing, and light/dark themes. Follow the existing product design system when editing an established interface. Let Spot's current instructions govern deployment and asset handling.
