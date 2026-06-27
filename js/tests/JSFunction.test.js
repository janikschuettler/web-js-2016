require("./helpers/load");
const test = require("node:test");
const assert = require("node:assert/strict");

test("JSFunction.makeFunction binds a function to fixed arguments, ignoring call-time arguments", () => {
  const calls = [];
  const record = function (a, b) {
    calls.push([a, b]);
  };

  const boundFn = JSFunction.makeFunction(record, "fixed", 42);

  boundFn();
  boundFn("ignored", "also ignored");

  assert.deepEqual(calls, [
    ["fixed", 42],
    ["fixed", 42],
  ]);
});

test("JSFunction.empty and JSFunction.nothing are safe no-ops", () => {
  assert.equal(JSFunction.empty(), undefined);
  assert.equal(JSFunction.nothing(), undefined);
});

test("JSFunction.returnPromiseResolve/returnPromiseReject settle as expected", async () => {
  await assert.doesNotReject(JSFunction.returnPromiseResolve());
  await assert.rejects(JSFunction.returnPromiseReject());
});
