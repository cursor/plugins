# NativeDecide.main

Audit findings: 1 unproven path, the comparator does not permit unchecked native code.

File: `NativeDecide.lean` · Module: `NativeDecide` · Lean: `v4.36.0`
Lemmas: 2 drawn of 2 · Proof blocks: 1 drawn of 1.

## Doubt paths
1. unchecked native code (NativeDecide.main._native.native_decide.ax_1): NativeDecide.main -> NativeDecide.main._native.native_decide.ax_1

## Lake comparator
`lake comparator --paranoid` rejects the theorem, in its sandbox: the comparator does not permit unchecked native code.
Statement: not pinned. The file states the theorem itself; pass `--challenge` to hold it to the statement you asked for.

## Axioms
- `NativeDecide.main._native.native_decide.ax_1` (unchecked native code)

## Goals
- **root** (restsOn, assigned, proof)
  `⊢ 2 + 2 = 4`
  Tactics: `native_decide`

## Lemmas
- `NativeDecide.main` (theorem, NativeDecide:3)
  `2 + 2 = 4`
  Library: of_decide_eq_true
- `NativeDecide.main._native.native_decide.ax_1` (axiom, NativeDecide:4)
  `decide (2 + 2 = 4) = true`
