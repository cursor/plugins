---
name: principle-laziness-protocol
description: "Apply when refactoring, evaluating diff size, or tempted to add abstractions, layers, or signal threading. Bias toward deletion and the smallest change that solves the problem. Count owners of a decision, not lines in the files already open."
disable-model-invocation: true
---

# Laziness Protocol

- **Consolidate decisions.** Do not repeat the same choice in several places. Put it behind one source of truth and pass the result as a simple flag.
- **Minimize the diff.** Make the smallest change that solves the problem. Count owners of a decision. One map inside the module that already fetches, caches, or subscribes is smaller than a translated field copied onto every record that feeds a child. A field added so the open file can compile is a larger change when another module already performs that demand. Callers pass the identity they already hold. The demand module translates.
