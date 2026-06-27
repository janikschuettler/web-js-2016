#!/usr/bin/env node
/**
 * Build script for the js framework.
 *
 * Replaces the old CodeKit-based build: CodeKit concatenated the files
 * below (in this exact order, via @codekit-prepend directives in
 * include.js) and ran a JS minifier over the result. This script does
 * the same two steps with terser, so the repo no longer depends on a
 * commercial macOS app to produce dist/js.min.js.
 *
 * The order below mirrors include.js, with the handful of entries that
 * pointed at files which no longer exist (because they were renamed
 * with a "_" or "<dpc> " prefix to exclude them from the old build,
 * e.g. JSButton.js, JSDOMView.js) removed. Those excluded files have
 * been moved to src/_legacy for reference; they were not part of the
 * shipped framework and are not part of this build either.
 */

const fs = require("fs");
const path = require("path");
const { minify } = require("terser");

const SRC_DIR = path.join(__dirname, "src");
const DIST_DIR = path.join(__dirname, "dist");

// Exact concatenation order from the original include.js / js.min.js.map.
const SOURCE_ORDER = [
  "core.utility.js",
  "core.class.js",
  "JSObject.js",
  "JSFunction.js",
  "JSEvent.js",
  "JSError.js",
  "JSString.js",
  "JSCache.js",
  "JSSession.js",
  "JSLocalization.js",
  "JSRequest.js",
  "JSRestAPI.js",
  "JSConfiguration.js",
  "JSHistory.js",
  "JSThread.js",
  "JSThreadController.js",
  "JSCompatability.js",
  "JSElement.js",
  "JSView.js",
  "JSMultiView.js",
  "JSUI.js",
  "JSSplitView.js",
  "JSTabView.js",
  "JSMenuView.js",
  "JSListView.js",
  "JSMessage.js",
  "JSApplication.js",
];

// Loaded as standalone scripts (not part of the concatenated bundle).
const STANDALONE_FILES = ["main.js", "main.thread.js"];

async function build() {
  fs.mkdirSync(DIST_DIR, { recursive: true });

  const sources = {};
  let concatenated = "";
  for (const file of SOURCE_ORDER) {
    const filePath = path.join(SRC_DIR, file);
    const content = fs.readFileSync(filePath, "utf8");
    sources[`src/${file}`] = content;
    concatenated += content + "\n";
  }

  const result = await minify(sources, {
    sourceMap: {
      filename: "js.min.js",
      url: "js.min.js.map",
    },
    output: { comments: false },
  });

  if (result.error) throw result.error;

  fs.writeFileSync(path.join(DIST_DIR, "js.min.js"), result.code);
  fs.writeFileSync(path.join(DIST_DIR, "js.min.js.map"), result.map);

  for (const file of STANDALONE_FILES) {
    fs.copyFileSync(path.join(SRC_DIR, file), path.join(DIST_DIR, file));
  }

  console.log(`Built dist/js.min.js from ${SOURCE_ORDER.length} source files.`);
}

build().catch((err) => {
  console.error(err);
  process.exit(1);
});
