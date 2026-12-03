### Data analysis

**You own the numbers. Decide, tree, plan, stop. Then script, check, report.**

Data analysis answers a question from data such as a CSV, a database, logs, metrics, or an export. The output is a reproducible answer, not a product code change. A question about how code works is Investigation.

Two tools sit beside this skill. Paths are relative to this file: [`tree_tool.py`](../../question-tree/tree_tool.py) and [`pin.py`](../../data-pin/pin.py). Each prints its usage when run with no arguments.

**Phase 1. Plan.**

1. **Ask what the analysis decides.** Ask the user which decision this feeds and what the options are. Don't build anything until you have a decision with at least two options. "Learn about X" is not a decision. Ask what they would do differently depending on the answer.
2. **Build the question tree.** Write a tree file in the format `tree_tool.py` documents. Each node is a question with a Yes/No answer, the data that answers it, and the action each answer leads to. Put validity nodes on top, so every decision node sits below them. A validity node asks whether the measurement can be trusted. Does the event fire on every platform? Do both groups cover the same period? Is the metric defined the same way on both sides? Is the sample big enough to separate the effect from noise? Apply the **explain-the-number** principle skill here, before any number exists.
3. **Prune.** Run `tree_tool.py prune <tree>`. It removes nodes whose two answers lead to the same action. Then reread the remaining nodes and cut any where the two actions are worded differently but mean the same.
4. **Make the plan.** Run `tree_tool.py plan <tree> > <plan>.md`. It fails on a no-op node, a validity node under a decision node, or a branch with neither action nor child. Fix the tree until it passes.
5. **Stop.** Show the user the decision, the tree, and the plan, then end the turn. Don't run any query yet. Don't share the plan with anyone else. Continue only after the user approves or edits the plan, and redo step 4 after an edit.

**Phase 2. Answer.** Answer the nodes in plan order. Stop descending a branch once its action is settled.

6. **Pin the inputs.** Run `pin.py add <pins>.json <file>...` on every data file the plan reads. For a database, export the rows you query to a file and pin that file.
7. **Profile before you aggregate.** Load the data with a script. Record row counts, date range, nulls, duplicates, and units. A profile that fails a validity node ends that branch with its No action.
8. **Answer with a script**, per the **build-the-lever** principle skill. One script or SQL file reads the pinned files and writes every number and chart the report cites. Put it where the user names, else in the session scratchpad. Rerun it from a clean start, then run `pin.py check <pins>.json`, before you report.
9. **Check each headline number.** Reach it a second way, such as another query, a raw count, or a known external figure. List what else it could be measuring and rule each out. A comparison carries its sample size and spread. A gap smaller than the noise is "no detected difference", which takes that node's No branch.
10. **Separate evidence from inference.** Label each claim measured, inferred, or guess. A correlation stays a correlation unless the data's design supports a causal claim.
11. Apply the **unslop** skill to the report.

Throughput checkpoint stays one line: `throughput checkpoint: n/a, read-only analysis`. If the findings call for a code change, hand back to the user and re-route to Bug fix, Feature, or Perf issue.

**Reply after Phase 1:** the decision, the pruned tree, what you cut and why, and the plan. Then wait.

**Reply after Phase 2:** the decision and the action the tree reached, the path through the tree with each node's answer, each headline number with its source, sample size, and caveat, the script path and rerun command, the pin check result, and what the data cannot tell.
