require("./helpers/load");
const test = require("node:test");
const assert = require("node:assert/strict");

test("JSObject tracks its own destructed state", () => {
  const obj = new JSObject();

  assert.equal(obj.isDescructed, false);
  obj.destruct();
  assert.equal(obj.isDescructed, true);
});

test("JSObject instances don't share destructed state", () => {
  const a = new JSObject();
  const b = new JSObject();

  a.destruct();

  assert.equal(a.isDescructed, true);
  assert.equal(b.isDescructed, false);
});

test("JSObject.defaultArrayToObjectWithPropertyName wraps primitives, leaves objects alone", () => {
  const result = JSObject.defaultArrayToObjectWithPropertyName(["a", "b", { id: 1 }], "name");

  assert.deepEqual(result, [{ name: "a" }, { name: "b" }, { id: 1 }]);
});
