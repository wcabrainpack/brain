# Jeremiah Krakowski Brain Pack

Use Jeremiah’s lessons to make a business decision, work through a bottleneck or draft something you can use today. The skill connects your question to the original teaching and asks what would change the recommendation.

> Use the Jeremiah Brain Pack. I spend eight hours a week answering customers. Should I hire help, automate replies or change onboarding? My trial budget is $250. Show me which lessons apply and what I should measure next Friday.

## Install

[Download the complete ZIP](https://github.com/wcabrainpack/brain/archive/refs/heads/main.zip), extract it and keep the entire folder together. With Node.js 18+ you can open a terminal in the extracted folder and run one of these commands. Choose the tools you use.

| Agent | Command | Skill folder under your home directory |
| --- | --- | --- |
| Claude Code | `node install.js claude` | `.claude/skills/jeremiah-brain-pack` |
| OpenClaw | `node install.js openclaw` | `.openclaw/skills/jeremiah-brain-pack` |
| Codex | `node install.js codex` | `.agents/skills/jeremiah-brain-pack` |
| Gemini CLI | `node install.js gemini` | `.gemini/skills/jeremiah-brain-pack` |

Without Node.js, copy the extracted folder to the indicated location and rename it `jeremiah-brain-pack`. For another agent, give it file access to the folder and point it to [SKILL.md](SKILL.md). Start a new session. Ask the agent to use the Jeremiah Brain Pack and name the lesson behind its answer.

### Git and npm options

For a new Git install, choose one of the destinations above. For example, in a shell that expands `~` run `git clone https://github.com/wcabrainpack/brain.git ~/.claude/skills/jeremiah-brain-pack`. In PowerShell use `"$HOME/.claude/skills/jeremiah-brain-pack"` for the destination. Update clean clones by running `git pull --ff-only` from inside the clone.

With npm, run `npm install -g https://github.com/wcabrainpack/brain` to install the command. **Choose your agents explicitly** with `jk-brain claude openclaw` or `jk-brain codex gemini`. Version 2 stops automatically writing to two agent folders during npm installation. Each destination gets a complete copy.

For a previous manual install, review any customizations first. Running `node install.js codex --backup` from a fresh download moves the old Codex skill, including local additions, into `.brain-pack-backups` under your home folder before installing a clean copy. For the equivalent global npm upgrade, run `jk-brain claude openclaw --backup` after updating the command. Reapply wanted customizations separately. Without that option, the installer stops at differing copies. It skips matching copies and refuses to replace Git clones.

## Explore

- [Decision guide](references/decisions.md) · Choose a source by problem, from pricing and demand to hiring and software.
- [Worked decisions](references/examples.md) · See how assumptions and real costs can change a recommendation.
- [Course index](courses/README.md) and [weekly coaching notes](coaching/2026/README.md) · Find a lesson or call by topic.
- [Field guide](references/field-guide.md) and [frameworks](frameworks/INDEX.md) · Draft copy, plan an event or coach a client.
- [Content map](CONTENT-MAP.md) · Explore historical transcripts, extracts, study guides and catalog entries. The catalog includes title-only files.

Optional offline lookup from the skill folder with Node.js 18+ · `node scripts/find.js "hiring"`. This prints relative paths, lines, columns and available caption times. Open the original passage to check context. No API key or index service is needed.

## Maintaining the pack

After reviewing an intentional content change in the repository, run `npm run manifest` to refresh the installer’s folder fingerprints, then `npm test`. The tests use a temporary home. If a downloaded copy fails verification, get a fresh ZIP.

For WCA members only. Questions? [jeremiahkrakowski.com](https://jeremiahkrakowski.com)
