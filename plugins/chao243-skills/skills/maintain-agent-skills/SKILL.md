---
name: maintain-agent-skills
description: Create, update, and verify portable Agent Skills. Use when editing a SKILL.md, packaging its supporting files, or diagnosing why an agent or installer cannot discover a skill.
---

# Maintain Agent Skills

1. Read the repository's skill layout and install instructions. Locate any manifests that declare skill directories explicitly. Follow the existing distribution layout so the skill is reachable through its normal install commands.
2. Give the skill its own directory. Set `name` in `SKILL.md` to the directory name using lowercase letters, digits, and single hyphens between words. Write `description` to state the outcome and when the agent should use the skill. Put the steps, decisions, and expected result in the body.
3. Keep referenced scripts, templates, and documents inside the skill directory and refer to them by relative path. Run the workflow from a copy of that directory to catch dependencies on the source checkout. Document any tools or inputs the workflow actually needs.
4. Check the distribution entry points. For `skills` CLI support, run `npx skills@latest add <local-repo-path> --list` and confirm the skill appears under its expected name. If a plugin manifest enumerates skill directories, update that list when adding, moving, or removing a skill. Validate any affected plugin with its client's CLI when available.
5. Install the skill into a temporary project for a supported target and confirm it can read the bundled files. Report the commands that passed and any targets you could only check against documentation.

If a skill is missing, check for a mismatch between `name` and its directory, a `SKILL.md` outside the installed path, or an out-of-date plugin manifest. If it loads locally but fails once installed, check whether its references resolve within the installed directory.
