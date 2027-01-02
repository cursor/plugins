---
name: explain-failure
description: "Explain a 3GPP reject cause, result code or timer expiry: what it means, what triggers it, what the other side must do next and what to check first. Use when the user reports a failure with a cause value or code."
---

Explain this failure from the specs, using the 3GPP Scout tools.

1. Look up the cause, result code or timer. The same number means different things in different protocols, so say which protocol you took it from. If I did not say and it fits more than one, show each.
2. Read the clause that says when the sender uses it, and the clause that says what the receiver does next. Include timers, retry limits and any stored state that is deleted.
3. Use the release I name, or the newest. In one line, say if the behavior differs in other releases.
4. If I describe what one side did, say whether the spec allows it.

Answer with:
- what it means, in one sentence
- what makes the sender use it, each with its clause
- what the receiver must do next, in order
- what to check first in my logs or configuration, most likely cause first. Mark these as your judgment, because the spec does not rank causes.
