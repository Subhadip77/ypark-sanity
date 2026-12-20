@AGENTS.md

# Claude Code notes
- Permission rules are in `.claude/settings.json`. They enforce parts of the rules (no secrets, no force-push, no destructive commands). They do not replace the phase gate: still wait for `APPROVED P#`.
- Start every task by restating the approved phase and scope. If no approved phase covers the request, write a proposal instead of editing files.
- Read `docs/04-design-system.md` and `docs/05-motion-and-interaction.md` before touching any visual component. Read `docs/06-sanity-content-model.md` before touching a schema or query.
- For visual work, take screenshots at 375 px and 1280 px and look at them before reporting. Remove one decorative element before you finish.
- Check library APIs against the installed version's docs (`npm view <pkg> version`, package README) rather than memory. Record the versions you install in `docs/decisions.md`.
