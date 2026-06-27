require("./helpers/load");
const test = require("node:test");
const assert = require("node:assert/strict");

test("JSEvent fires every subscribed handler with the given arguments", () => {
  const event = new JSEvent();
  const received = [];

  event.subscribe((value) => received.push(["a", value]));
  event.subscribe((value) => received.push(["b", value]));

  event.fire(42);

  assert.deepEqual(received, [
    ["a", 42],
    ["b", 42],
  ]);
});

test("JSEvent.unsubscribe stops a handler from firing again", () => {
  const event = new JSEvent();
  let callCount = 0;
  const handler = () => callCount++;

  event.subscribe(handler);
  event.fire();
  event.unsubscribe(handler);
  event.fire();

  assert.equal(callCount, 1);
});

test("writeEventToObject exposes the event as a settable property", () => {
  const target = {};
  const event = new JSEvent();
  event.init("onSomething", target);

  let fired = false;
  target.onSomething = () => {
    fired = true;
  };
  target.onSomething();

  assert.equal(fired, true);
});
