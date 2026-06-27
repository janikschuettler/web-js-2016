require("./helpers/load");
const test = require("node:test");
const assert = require("node:assert/strict");

test("JSString.capitalize uppercases only the first letter", () => {
  assert.equal(JSString.capitalize("hello"), "Hello");
  assert.equal(JSString.capitalize("World"), "World");
});

test("JSString.localizedString returns an empty string for a falsy key", () => {
  assert.equal(JSString.localizedString(""), "");
  assert.equal(JSString.localizedString(null), "");
});

test("JSString.toLocalizedString and toLocaleString are aliases of localizedString", () => {
  assert.equal(JSString.toLocalizedString, JSString.localizedString);
  assert.equal(JSString.toLocaleString, JSString.localizedString);
});
