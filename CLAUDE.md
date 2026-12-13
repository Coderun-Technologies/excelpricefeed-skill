# CLAUDE.md

## Git branch naming
- When creating a new branch, name it briefly after the work it holds, in snake_case — e.g. `fix_peg_ratio_formulas`, `add_yahoo_docs`, `add_contact_page`.
- The Claude desktop app and cloud sessions create a session branch automatically with a generated name (e.g. `claude/<random-or-number>`). As soon as the work is clear, and before the first commit is pushed, rename it to a descriptive name: `git branch -m <descriptive_name>` (keep the `claude/` prefix only if it is already there, e.g. `claude/fix_peg_ratio_formulas`). Never rename a branch that has already been pushed or has an open pull request.
