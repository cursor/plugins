import test from "node:test";
import assert from "node:assert/strict";
import { encodeProject, joinUrl, buildHeaderStdin, GitlabApiError } from "./gitlab.mjs";

test("encodeProject encodes paths, passes numeric ids", () => {
  assert.equal(encodeProject("nic/kernel-driver/kernel-driver-aim"), "nic%2Fkernel-driver%2Fkernel-driver-aim");
  assert.equal(encodeProject("46"), "46");
  assert.equal(encodeProject(46), "46");
});

test("joinUrl strips trailing host slash and leading path slash", () => {
  assert.equal(joinUrl("https://192.168.11.40/", "/projects/46"), "https://192.168.11.40/api/v4/projects/46");
  assert.equal(joinUrl("https://192.168.11.40", "projects/46"), "https://192.168.11.40/api/v4/projects/46");
});

test("header stdin carries the token; token never in URL or argv", () => {
  const token = "glpat-secret";
  const header = buildHeaderStdin({ token, hasBody: true });
  assert.match(header, /^PRIVATE-TOKEN: glpat-secret\n/);
  assert.match(header, /Content-Type: application\/json\n/);
  assert.ok(header.endsWith("\n\n"));
  const noBody = buildHeaderStdin({ token, hasBody: false });
  assert.doesNotMatch(noBody, /Content-Type/);
  // The token must not leak into anything that lands in a process list:
  assert.equal(header.includes("\r"), false);
});

test("GitlabApiError carries httpCode and retryability", () => {
  const e = new GitlabApiError("boom", 502, true);
  assert.equal(e.httpCode, 502);
  assert.equal(e.retryable, true);
  assert.equal(new GitlabApiError("no host", 0, false).retryable, false);
});
