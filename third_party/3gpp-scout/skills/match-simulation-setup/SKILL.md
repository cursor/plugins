---
name: match-simulation-setup
description: Compare a simulation setup with the assumptions 3GPP agreed and the results companies reported. Use when calibrating a link-level or system-level simulator or checking why results differ from RAN1 contributions.
---

Compare my simulation setup with what 3GPP agreed and what companies reported, using the 3GPP Scout tools.

1. If the baseline, the metric or the main model settings are missing, say so first. They can explain a gap on their own.
2. Find the evaluation assumptions for this topic in the TR and in the meeting decisions. Prefer an agreed table over one company's table, and say which one you used.
3. Compare my setup with it, one parameter at a time: same, different or not given. Do not fill in values I left out.
4. Find the results companies reported for the closest setup. For a finished study, start with the results tables in the TR. Copy each number with its unit, metric and baseline, and say if you read it in the TR or in the company's TDoc.
5. Compare results only when metric, baseline and scenario match. If they do not, say what differs.

Answer with:
- a table of parameters: mine, agreed value, source, and same, different or not given
- a table of reported results: company, value, setup, TDoc
- the differences most likely to explain a gap, largest effect first. Mark these as your judgment.
