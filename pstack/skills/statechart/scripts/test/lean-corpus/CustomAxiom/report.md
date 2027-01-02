# CustomAxiom.main

Audit findings: 1 unproven path, the comparator does not permit the axiom CustomAxiom.oracle.

File: `CustomAxiom.lean` · Module: `CustomAxiom` · Lean: `v4.36.0`
Lemmas: 3 drawn of 3 · Proof blocks: 1 drawn of 1.

## Doubt paths
1. custom axiom CustomAxiom.oracle: CustomAxiom.main -> CustomAxiom.helper -> CustomAxiom.oracle

## Lake comparator
`lake comparator --paranoid` rejects the theorem, in its sandbox: the comparator does not permit the axiom CustomAxiom.oracle.
Statement: not pinned. The file states the theorem itself; pass `--challenge` to hold it to the statement you asked for.

## Axioms
- `CustomAxiom.oracle` (custom axiom)

## Goals
- **root** (restsOn, assigned, proof)
  `n : Nat`
  `⊢ n = n`
  Tactics: `exact helper n`

## Lemmas
- `CustomAxiom.main` (theorem, CustomAxiom:7)
  `∀ (n : Nat), n = n`
- `CustomAxiom.helper` (theorem, CustomAxiom:5)
  `∀ (n : Nat), n = n`
- `CustomAxiom.oracle` (axiom, CustomAxiom:3)
  `∀ (n : Nat), n = n`
