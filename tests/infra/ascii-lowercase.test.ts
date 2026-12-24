import assert from "node:assert/strict";
import test from "node:test";

import { asciiLowercase } from "../../src/infra/ascii-lowercase.ts";

test("converts ASCII uppercase letters to lowercase", () => {
  assert.equal(asciiLowercase("ABCDEFGHIJKLMNOPQRSTUVWXYZ"), "abcdefghijklmnopqrstuvwxyz");
});

test("leaves lowercase letters, digits, and punctuation unchanged", () => {
  assert.equal(asciiLowercase("already-lower_123!"), "already-lower_123!");
});

test("does not apply Unicode case conversion", () => {
  assert.equal(asciiLowercase("ÄÖÜ İ Σ"), "ÄÖÜ İ Σ");
});

test("preserves mixed ASCII and non-ASCII input", () => {
  assert.equal(asciiLowercase("GIGA-Ä-ABC-ß"), "giga-Ä-abc-ß");
});

test("handles the empty string", () => {
  assert.equal(asciiLowercase(""), "");
});
