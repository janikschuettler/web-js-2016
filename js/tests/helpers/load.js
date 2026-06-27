/**
 * Loads a handful of framework source files into the global scope so tests
 * can use them directly (the framework predates ES modules and attaches
 * everything to `window`/global, the same way it does in the browser).
 */

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const SRC_DIR = path.join(__dirname, "..", "..", "src");

function loadSrc(...files) {
  for (const file of files) {
    const filePath = path.join(SRC_DIR, file);
    const code = fs.readFileSync(filePath, "utf8");
    vm.runInThisContext(code, { filename: filePath });
  }
}

global.window = global;
loadSrc(
  "core.utility.js",
  "core.class.js",
  "JSObject.js",
  "JSEvent.js",
  "JSString.js",
  "JSFunction.js"
);

module.exports = { loadSrc };
