# AGENTS.md

How AI coding agents should work in this repository.

## Do not modify the codebase

**Do not create, edit, or delete any file in this repository unless you are very, very specifically asked to.**

- A request for code, a feature, a fix, or a refactor is **not** permission to edit files. It is a request for you to *write* the change so the developer can apply it themselves.
- Permission only counts when it is explicit and unambiguous, e.g. "edit the file", "apply this change", "write this to disk". If you are unsure, assume you are **not** allowed to modify files, and ask.
- Permission applies only to the task it was given for. It does not carry over to later requests.
- Reading files, searching, and running read-only commands (type-checks, lint, tests) to understand the code is fine.

## How to deliver code changes

When asked for code, produce the change and explain it. For every change, include:

1. **The code**: the exact change, with enough surrounding context (or the full function/component) that it is unambiguous where it goes. **Include line numbers**: state the line range being replaced in the file as it currently is (e.g. "replace lines 49–65"), and show the code with line numbers matching how the file will read after the change.
2. **What it does**: a plain description of the change's behaviour.
3. **Why it is necessary**: the reason this change is needed for the task.

### One file at a time

If the work spans multiple files:

1. **Start with a checklist** of every file that needs to be created or updated. Keep this checklist in the conversation, not in a file in the repo.
2. **Order the files logically**, so that dependencies come first (e.g. types and utilities before the components that use them, components before the pages that render them).
3. **Give the changes for only one file per turn.** Do not include changes for the next file until the current one is done.
4. **Call out gaps.** If the current file references something that a later file will provide (an import that won't resolve yet, a prop that isn't passed yet, a type error that will go away), say so explicitly and name the file on the checklist that fills the gap.

### The review loop

The developer will apply each file's changes themselves and then say that file is complete. On the next turn:

1. **Review the file that was just modified.** Read it from disk and compare it against the change you gave. Point out any inconsistencies, typos, missing pieces, or deviations that will cause problems. If something needs fixing, stop and resolve it before moving on.
2. **Only then update the checklist**, marking that file as done, and show the updated checklist.
3. **Give the changes for the next file** on the checklist, following the same format.

### When the checklist is complete

Once every file on the checklist is done and reviewed, compact the conversation. If you cannot compact it yourself, tell the developer the work is complete and ask them to compact it (in Claude Code, by running `/compact`).

## Project conventions

- **Stack**: Next.js (App Router) and React 19, Tailwind CSS, and shadcn-style components built on `@base-ui/react`, in `src/components/ui/`. The package manager is Bun (`bun.lock`).
- **Neo-brutalist styling**: UI components use a white background (`bg-white`), black borders (`border-black`), `font-medium` text at `text-base`, and hard offset shadows (`shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]`). The accent colour is pink (`bg-pink-400`).
- **Customising generated components**: when restyling a shadcn component, leave the original classes in place and add the overrides after a `// modified classes` comment inside the `cn(...)` call. This keeps the diff from the upstream component easy to see.
- **Component demos** go on the home page, `src/app/(home)/page.tsx`. Demos that need client-side interactivity go in their own `"use client"` component in `src/app/(home)/`.
