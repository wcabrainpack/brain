# 03 · Test a Gmail cleanup prototype and decide what to fix first

[Build Your First Software App with AI Agents](lesson-00.md) · 2026-11-09 · 33:35

A connector can pass a test while the inbox on the screen is still empty. Work out which link in the chain has actually been tested. Then check whether you can get the same results back tomorrow.

## Try it on your project

<a id="chapter-1"></a>

- [ ] **00:00** Find the project conversation by searching for an unusual phrase from the original plan. Confirm the preview and open questions belong to this version.

<a id="chapter-2"></a>

- [ ] **03:26** Separate the connection test from the first sync. Define how many sample messages you expect to see and the fields each one should display.

<a id="chapter-3"></a>

- [ ] **06:44** Pick the first step where reality differs from your plan. Is the mailbox connected? Did the scan finish? Can you recognize the senders?

<a id="chapter-4"></a>

- [ ] **17:59** Make a short list with a check beside each result you can demonstrate. Ask what is still in progress and what is blocked.

<a id="chapter-5"></a>

- [ ] **20:47** Use the Gauntlet Loop. Give one agent a change and another a fresh attempt at the task. Record what failed, fix one issue and repeat within a fixed limit.

<a id="chapter-6"></a>

- [ ] **27:55** Look at the list as someone deciding what to keep. If a sender name is not enough, ask to see a subject line or a recent example.

<a id="chapter-7"></a>

- [ ] **31:22** Give each scan a saved result. Close the prototype, reopen it and check that you can retrieve that scan without starting another one.

## Practice prompt

> Use a sample inbox. Show what the connector test covers and what I still need to try. Have a fresh reviewer repeat the same task and report what they see. Limit the exercise to two rounds and stop if a decision needs my approval.

## Check your result

Point to the first unsupported claim in the test report. Write a small test that would settle it. Include a close-and-reopen check.

[Previous lesson](lesson-02.md) · [Course index](../README.md) · [Next lesson](lesson-04.md)
