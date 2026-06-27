require("./helpers/load");
const test = require("node:test");
const assert = require("node:assert/strict");

test("JSString.capitalize uppercases only the first letter", () => {
  assert.equal(JSString.capitalize("hello"), "Hello");
  assert.equal(JSString.capitalize("World"), "World");
});
