---
name: maintain-agent-skills
description: Create, update, and verify skills for omp. Use when editing SKILL.md, packaging supporting files, or diagnosing why omp cannot discover a skill.
---

# Maintain omp skills

1. Read the repository's installation instructions and `.omp-plugin/marketplace.json`. Follow the plugin's `source` path and put each skill in `skills/<name>/SKILL.md` under that plugin. Register new plugins in the marketplace, not individual skills.
2. Set `name` to the directory name using lowercase letters, digits, and single hyphens between words. In `description`, state the outcome and when omp should use the skill. For manual invocation only, set `disable-model-invocation: true` and document `/skill:<name>`. Put steps, decisions, and expected results in the body.
3. Keep scripts, templates, and references inside the skill directory. Use relative paths and document required tools and inputs. When releasing an update, bump the plugin version in `.omp-plugin/marketplace.json`.
4. From a temporary project with an isolated omp profile, run `omp plugin marketplace add <absolute-repo-path>` and `omp plugin install --scope project <plugin>@<marketplace>`. Check `omp plugin list --json` for the installed plugin and `omp skill list` for the skill name.
5. Verify referenced files and run the workflow from the installed copy, not the checkout. Report the checks that passed and any steps you could not run.

If a skill is missing, check that `name` matches the directory, the marketplace points to the right plugin, and the installed copy contains `skills/<name>/SKILL.md`. Refresh an existing marketplace with `omp plugin marketplace update <marketplace>` before upgrading the plugin. If it loads locally but fails once installed, check whether its references resolve within the installed directory.
