---
name: check-signaling-trace
description: Check a signaling trace against the 3GPP specs, message by message, with a clause for every error. Use when the user pastes or attaches a capture, a Wireshark decode or a call flow (S6a, Cx, Sh, SWx, STa, NAS, NGAP, RADIUS) and asks if it is correct or why it fails.
---

Check this signaling trace against the specs, using the 3GPP Scout tools. It may be correct.

1. List the messages in order. Name the interface, the procedure and who sent each message. If I give no release, use the newest version and say so.
2. If check_signaling_trace is available and covers the interface, run it as a first pass. Its findings are leads, not the verdict, and no findings is not a pass.
3. For each message, read the clause that defines its contents and the clause that says how the receiver must behave. Read the procedure clause first, because most errors break a rule there.
4. Check for:
   - required fields that are missing, also inside grouped fields
   - fields that must not be there, and conditional fields whose condition is met but are absent
   - values, flags and result codes the clause rules out, or a result sent in the wrong field
   - messages in the wrong order, or an answer that contradicts an earlier message
5. When two specs disagree on a field, the spec for this interface wins. Read its table before you report a flag or a type. When a spec disagrees with itself, for example a shall in one place and a may in another, call it unsure and quote both.
6. Call something an error only if a clause you read rules it out. If it depends on something the trace does not show, call it unsure and say what would settle it. Do not report things that are allowed but unusual. If one fault causes another, report the first and mention the second in the same row.

Answer with a table: message, problem, what the clause says (short quote), spec with version and clause, error or unsure. Then list what you could not check and why. If you found no error, say so first, list only what you are unsure of, and say it is not proof that the equipment is correct.
