### Data analysis

**You own the plan, the numbers, and the report. Decide, grow a hypothesis tree with the user, stop for approval, answer and prune until the decision settles, then report.**

Data analysis answers a question from data such as a CSV, a database, logs, metrics, or an export. Exploration runs on a tree of Yes/No hypotheses. Each answer prunes the branch it rules out, and each finding can grow new hypotheses. The output is a plan, a reproducible answer, and a report, not a product code change. A question about how code works goes to pstack's `/pstack:poteto-mode`.

The tools are in [`../scripts/`](../scripts/): [`tree_tool.py`](../scripts/tree_tool.py) keeps the tree and its change history, [`pin.py`](../scripts/pin.py) fingerprints the data, and [`data_check.py`](../scripts/data_check.py) catches rows lost between steps, join keys that don't match, and blanks or text in number columns. Each prints its usage when run with no arguments. `data_check.py` also imports into a notebook, where a failed check stops the cell.

Keep everything in one analysis folder, where the user names, else in the session scratchpad: `tree.json`, `plan.md`, `pins.json`, the scripts, and `report.md`. The tree file is the state of the analysis. Add and edit nodes by editing the JSON, and change a node's status only through the tool.

**Phase 1. Plan.**

1. **Ask what the analysis decides**, per the **decide-before-you-measure** principle. Ask the user which decision this feeds and what the options are. Don't build anything until you have a decision with at least two options. "Learn about X" is not a decision. Ask what they would do differently depending on the answer. When the output is a map, a chart, or a piece of writing, the decision is which claim it makes. The options are the candidate claims, and each leaf action names the claim the work will show.
   When the user only wants to know, don't make them invent a decision. Ask for the candidate answers and a budget of time, data, or nodes. Write the decision as which answer to write down, with "could not measure" always among the options and kept apart from "no difference". Each leaf action names the sentence the report will write. Put the budget in `plan.md`. When it runs out, report each open node as "could not measure".
2. **Grow the tree with the user.** Write the first tree file in the format `tree_tool.py` documents. Each node is a Yes/No question with the data that answers it and the action each answer leads to. Put validity nodes on top. A validity node asks whether the measurement can be trusted. Does the event fire on every platform? Do both groups cover the same period? Is the metric defined the same way on both sides? Is the sample big enough to separate the effect from noise? Does every key in a join find its match? Do number columns hold only numbers? Is the place, period, or area the one the question names? Is each source the one the question needs, not a stand-in? A validity node whose answer only changes how you measure, such as dropping an area, adding a note, or swapping a feature, takes `"gate": false`, so the nodes below it go on after either answer. Keep the default for a validity node whose No means the data cannot answer the question. When a domain skill fits the data, add the preconditions it names, per the Domain skills section of `hypo-mode`. Apply pstack's **explain-the-number** principle here, before any number exists.
   Then build it out in turns. Each turn, run `prune`, run `show`, and ask the user one question about the weakest part of the tree. For example, ask which hypothesis they doubt most, what action a branch should lead to, or which data source answers a node. Apply their reply to the JSON: add, reword, move, or `cut` with their reason. When they want a branch held for later, `park` it instead of cutting it. `resume` reopens it. Stop growing when the user says the tree is enough.
3. **Prune.** Run `tree_tool.py prune tree.json`. It cuts nodes whose two answers lead to the same action. Reread the rest and `cut` any whose two actions are worded differently but mean the same, with that reason.
4. **Write the plan.** Write `plan.md`: the decision and its options, or the candidate answers and the budget, who decides, the data sources and the period each covers, the output of `show`, and what the analysis will not answer. Apply pstack's **unslop** skill.
5. **Stop.** Show the user `plan.md` and end the turn. Don't run any query yet. Don't share the plan with anyone else. Continue after the user approves it. If they edit it, update the tree, rerun `show`, and update `plan.md`.

**Phase 2. Explore.**

6. **Pin the inputs.** Run `pin.py add pins.json <file>...` on every data file the tree reads. For a database, export the rows you query to a file and pin that file.
7. **Loop until `show` reports nothing open:**
   1. Take the first node under Next. The tool lists validity nodes first, and `answer` refuses a hypothesis while a validity node beside it is open.
   2. Answer it with a script, per pstack's **build-the-lever** principle. Each script reads only pinned files. Answer a validity node about rows, joins, or number columns with `data_check.py`, and keep its calls in the script after the step they guard, so a rerun checks again.
   3. Check the number before you trust it. Reach it a second way, such as another query, a raw count, or a known figure. List what else it could be measuring and rule each out. A gap smaller than the noise is a No.
   4. Run `tree_tool.py answer tree.json <id> yes|no "<evidence>"`. The evidence names the number, its sample size or spread, and the script that produced it. The branch the answer rules out drops out of the tree.
   5. **Grow.** When a finding raises a new question, add it as a node under the branch just taken, with its own data and actions. Add a validity node when the finding casts doubt on the measurement. Run `prune` again so a new node that changes nothing is cut. New nodes need no new approval. Stop and ask again only if the decision or its options change.
8. **Rerun from clean.** Rerun every script from a clean start, then run `pin.py check pins.json`. A changed answer goes back through `answer`.

**Phase 3. Report.**

9. **Write the report.** Start `report.md` from the output of `tree_tool.py report tree.json`, which lists the conclusion, the evidence for each answered node, the hypotheses cut, the ones never reached, and how the hypotheses changed over time. Add the sample size and caveat for each headline number, the script paths and rerun commands, the pin check result, and what the data cannot tell. Label each claim measured, inferred, or guess. A correlation stays a correlation unless the data's design supports a causal claim.
10. Apply pstack's **unslop** skill, and its **technical-writing** skill when people other than the user will read it.

If the findings call for a code change, hand back to the user and suggest `/pstack:poteto-mode` for it.

**Reply after each turn of step 2:** the output of `show` and one question. **After Phase 1:** the path to `plan.md` and its summary. Then wait. **After Phase 3:** the settled action in one line, the path to `report.md`, and anything the user should check before sharing it.
