require("./helpers/load");
const test = require("node:test");
const assert = require("node:assert/strict");

test("exists() distinguishes null/undefined from real values", () => {
  assert.equal(exists(undefined), false);
  assert.equal(exists(null), false);
  assert.equal(exists(0), true);
  assert.equal(exists(""), true);
  assert.equal(exists("hi"), true);
});

test("Array.prototype.last returns the final element", () => {
  assert.equal([1, 2, 3].last, 3);
  assert.equal(["only"].last, "only");
  assert.equal([].last, undefined);
});
