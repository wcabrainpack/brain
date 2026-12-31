# 09 · Test your prototype and split feature work across AI agents

[Build Your First Software App with AI Agents](lesson-00.md) · 2026-12-07 · 34:29

A saved choice and a changed mailbox are two different results. Make that distinction explicit when several agents work on the same prototype. Each person reviewing the build needs to know what evidence to look for.

## Try it on your project

<a id="chapter-1"></a>

- [ ] **00:00** Estimate the number of build, review and retest cycles you expect. Choose a tool and usage plan that fit that workload.

<a id="chapter-2"></a>

- [ ] **02:41** Look at what happens after a service hands over its first output. A rough draft may need a checked report, a named reviewer and a place to go next.

<a id="chapter-3"></a>

- [ ] **11:34** Set up fictional messages with known expected outcomes. Run from the first scan to the saved decision and record what each step proved.

<a id="chapter-4"></a>

- [ ] **17:33** Distinguish the computer doing the build from the server that will run the app. Give a fresh reviewer the same test case.

<a id="chapter-5"></a>

- [ ] **23:50** Follow one saved choice through to the destination. A check mark in the app alone cannot tell you what happened in the mailbox.

<a id="chapter-6"></a>

- [ ] **29:18** Try four focused tasks for testing, dark mode, Smart Groups and Saved Choices. Agree on the shared behavior before the agents change overlapping features.

<a id="chapter-7"></a>

- [ ] **33:31** Check all four results together. Revisit the original failure, repeat the user task and list any maintenance or security questions still open.

## Practice prompt

> Split this change into independent tasks with one owner and one test per task. Flag overlapping files or decisions. Give me a final walkthrough using fictional messages that checks what the app remembers and what changed outside it.

## Check your result

Repeat the whole workflow on the combined build. Mark the local result and the external result separately. If the test used a simulated mailbox, label real synchronization unverified.

[Previous lesson](lesson-08.md) · [Course index](../README.md) · [Next lesson](lesson-10.md)
