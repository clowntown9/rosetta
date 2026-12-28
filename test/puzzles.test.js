"use strict";
// Checks the shape of the puzzle data. Run with: node --test
const test = require("node:test");
const assert = require("node:assert");

global.window = {};
require("../puzzles.js");
const puzzles = global.window.PUZZLES;

puzzles.forEach((p, i) => {
  test(`#${i + 1} ${p.title}`, () => {
    for (const key of ["title", "language", "lang", "level", "intro", "question", "takeaway"]) {
      assert.ok(p[key], `missing ${key}`);
    }
    assert.doesNotThrow(() => new Intl.Locale(p.lang), `bad lang tag ${p.lang}`);
    assert.ok(["Beginner", "Intermediate", "Advanced"].includes(p.level), `unknown level ${p.level}`);

    if (p.type === "decipher") {
      assert.ok(p.examples.length >= 3, "needs at least three examples");
      p.examples.forEach((row) => assert.equal(row.filter(Boolean).length, 2));
    } else {
      assert.equal(p.type, "interpret");
      assert.equal(p.translation.length, p.conversation.length, "translate every line");
    }

    assert.ok(p.choices.length >= 3, "needs at least three choices");
    assert.equal(p.choices.filter((c) => c.correct).length, 1, "needs exactly one correct choice");
    assert.equal(new Set(p.choices.map((c) => c.text)).size, p.choices.length, "duplicate choices");
    p.choices.forEach((c) => assert.ok(c.why, `no explanation for "${c.text}"`));
  });
});

test("titles are unique", () => {
  assert.equal(new Set(puzzles.map((p) => p.title)).size, puzzles.length);
});
