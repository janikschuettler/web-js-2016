# js — a 2016 UIKit-style JavaScript/PHP UI framework

This is a personal UI framework I wrote in 2016, while building internal
dashboard applications (`adminUI`, `partnerUI`) for a company called mozaiq.
It is extracted here on its own, separate from the applications it powered,
because it's the part of that work I consider worth showcasing as a
standalone piece of code.

## What it is

A small, full-stack (JS + PHP) single-page-app framework modeled loosely on
Apple's UIKit/Storyboard conventions, reimplemented for the browser:

- `JSApplication` / `JSUI` — application bootstrap and root UI controller
- View controller hierarchy (`JSView`, `JSMultiView`, `JSSplitView`,
  `JSTabView`, `JSMenuView`, `JSListView`) with a lifecycle modeled after
  `viewDidLoad`-style hooks
- `JSStoryboardParser` — view hierarchies ("storyboards") are described in
  PHP templates (`views/*.php`) and parsed into a JS view tree at runtime
- `JSRequest` / `JSRestAPI` — promise-based networking layer, with a
  `core-promise` polyfill for browsers without native `Promise` support
- `JSSession`, `JSHistory`, `JSLocalization`, `JSCache`, `JSEvent`,
  `JSError`/`JSMessage` — supporting session, navigation, i18n, caching, and
  error-handling infrastructure
- A small PHP-side mirror (`php/src/JS*.php`) that renders the matching HTML
  scaffolding for each view type

## Structure

```
js/            JS library
  src/         source files, concatenated in dependency order by build.js
  src/_legacy/ unfinished/abandoned files that were excluded from the
               original build too (kept for reference, not built)
  tests/       a small node:test suite covering Class(), JSEvent, JSString
  dist/        built output: js.min.js (+ sourcemap), main.js, main.thread.js
css/           stylesheets
  src/         Sass partials
  dist/        compiled CSS: js.css, JSUI.css (comments/whitespace stripped)
php/           PHP-side view rendering
  src/         JS*.php classes mirroring the JS view types
  views/       PHP templates ("storyboards") parsed into JS view trees
```

Originally the JS and CSS were built with CodeKit (a paid macOS app) via
`@codekit-prepend` comments in a now-removed `js/include.js`. That
dependency has been replaced with plain `npm` scripts so the project can be
built on any machine:

```
npm install
npm run build
```

This runs `js/build.js` (concatenates the files in `js/src` in the same
order CodeKit used, then minifies with terser) and the Sass build for
`css/`, writing output to `js/dist` and `css/dist`. The committed `dist/`
files are already built and up to date — running the build is only
necessary if you change something in `src/`.

Run `npm test --prefix js` to run the test suite (no extra dependencies,
just Node's built-in test runner).

## Provenance

This repository was extracted from the `__/frameworks/js` directory of a
larger internal `partnerUI` project repository, preserving the original
commit history for just the framework code (file paths have been rewritten
so the framework sits at the repository root, and the history has been
trimmed to only the commits relevant to the framework itself). Everything
outside the framework (the `partnerUI` application, its API config, and its
corporate copyright headers) has intentionally been left out of this
extraction.

## License

MIT — see [LICENSE](LICENSE). The original per-file headers already carried
this license under my name at the time the code was written.
