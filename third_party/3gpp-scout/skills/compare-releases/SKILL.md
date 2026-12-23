---
name: compare-releases
description: Compare one 3GPP procedure, message or clause between two releases and say what an implementation has to change. Use when the user upgrades equipment, asks what is new in a release, or debugs two sides on different releases.
---

Tell me what changed between these two releases, using the 3GPP Scout tools.

1. Find the clauses that define it. Include the procedure text and the message or field definitions, because a change is often in only one of them. If a clause points to another for the behavior, check that one too.
2. Check the history of each clause. Read both versions of every clause that changed.
3. Separate changes in behavior from editorial ones. Leave the editorial ones out, but say how many clauses had only those.
4. For each change in behavior, say whether it is mandatory, optional or tied to a capability, and what happens when one side has it and the other does not. Look for the general rules on unknown fields and values too. If the spec does not say, write that.

Answer with a table: change, old text, new text (short quotes), clause and both versions, the release that brought it in, mandatory or optional or capability, who must change (UE, RAN, core). Put new features after changes to existing behavior. Then list the changes that can break interworking. If nothing changed, say so.
