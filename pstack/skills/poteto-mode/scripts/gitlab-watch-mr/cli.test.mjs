import test from "node:test";
import assert from "node:assert/strict";
import { parseArgs, expandApiPath } from "./cli.mjs";

test("parses watch flags and switches", () => {
  const { cmd, opts, error } = parseArgs(["watch", "--project", "46", "--mr", "12", "--insecure", "--json"]);
  assert.equal(error, undefined);
  assert.equal(cmd, "watch");
  assert.equal(opts.project, "46");
  assert.equal(opts.mr, "12");
  assert.equal(opts.insecure, true);
  assert.equal(opts.json, true);
});

test("positional arguments are rejected for watch", () => {
  const { error } = parseArgs(["watch", "46"]);
  assert.match(error, /unexpected argument/);
});

test("api takes the path positionally", () => {
  const { cmd, opts } = parseArgs(["api", "projects/46/merge_requests/12", "--method", "POST"]);
  assert.equal(cmd, "api");
  assert.equal(opts.path, "projects/46/merge_requests/12");
  assert.equal(opts.method, "POST");
});

test("unknown command errors", () => {
  const { error } = parseArgs(["frobnicate"]);
  assert.match(error, /unknown command/);
});

test("missing value errors", () => {
  const { error } = parseArgs(["watch", "--project"]);
  assert.match(error, /needs a value/);
});

test("expandApiPath encodes {project} and substitutes {mr}", () => {
  const out = expandApiPath("projects/{project}/merge_requests/{mr}/discussions", {
    project: "shenyuntao/pstack_test",
    mr: 1,
  });
  assert.equal(out, "projects/shenyuntao%2Fpstack_test/merge_requests/1/discussions");
});

test("expandApiPath passes raw paths through unchanged", () => {
  assert.equal(
    expandApiPath("projects/193/merge_requests/1/discussions", { project: "shenyuntao/pstack_test", mr: 1 }),
    "projects/193/merge_requests/1/discussions"
  );
  assert.equal(expandApiPath("user", {}), "user");
});

test("expandApiPath handles multiple occurrences and partial opts", () => {
  assert.equal(
    expandApiPath("projects/{project}/merge_requests/{mr}/discussions/{mr}/notes", { project: "a/b", mr: "7" }),
    "projects/a%2Fb/merge_requests/7/discussions/7/notes"
  );
  assert.equal(expandApiPath("projects/{project}/merge_requests", {}), "projects/{project}/merge_requests");
});
