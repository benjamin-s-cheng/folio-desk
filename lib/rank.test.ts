import assert from "node:assert/strict";
import test from "node:test";
import { answer } from "./rank.ts";

test("basil note comes back", () => {
  const result = answer("when was the basil potted");
  assert.match(result.answer, /2 March 2026/);
  assert.equal(result.sources[0], "tomatoes.md");
});

test("unknown question stays quiet", () => {
  const result = answer("orbital mechanics");
  assert.deepEqual(result.sources, []);
});
