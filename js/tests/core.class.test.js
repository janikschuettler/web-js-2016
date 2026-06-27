require("./helpers/load");
const test = require("node:test");
const assert = require("node:assert/strict");

test("Class() gives each instance its own private state", () => {
  const Counter = Class(function Counter(_super) {
    var count = 0;
    this.increment = function () {
      count++;
    };
    this.getCount = function () {
      return count;
    };
  });

  const a = new Counter();
  const b = new Counter();

  a.increment();
  a.increment();

  assert.equal(a.getCount(), 2);
  assert.equal(b.getCount(), 0);
});

test("Class() inheritance lets a subclass call _super.init()", () => {
  const calls = [];

  const Animal = Class(function Animal(_super) {
    this.init = function (name) {
      calls.push("Animal.init:" + name);
      this.name = name;
    };
  });

  const Dog = Class(Animal, function Dog(_super) {
    this.init = function (name) {
      _super.init.call(this, name);
      calls.push("Dog.init:" + name);
    };
  });

  const rex = new Dog("Rex");

  assert.deepEqual(calls, ["Animal.init:Rex", "Dog.init:Rex"]);
  assert.equal(rex.name, "Rex");
});
