# js — a 2016 UIKit-style JavaScript/PHP UI framework

This is a custom front-end UI framework I wrote in 2016, structured like
Apple's UIKit/Storyboard pattern but built in plain JavaScript and PHP. I
wrote it while working as a freelance developer for a company called
mozaiq, building their internal dashboard applications. I was 18, had just
graduated high school, and had no formal computer science education — this
was very much a learning project, not professional engineering. I don't
recommend anyone use this framework; it's unfinished. I'm uploading it here
to show some of my earlier work.

## What it is

The framework brings a Cocoa-style app architecture to the browser:
`JSApplication` and `JSApplicationDelegate` bootstrap the app,
`JSViewController` subclasses (`JSSplitView`, `JSTabView`, `JSMenuView`,
`JSListView`) manage screens through a `viewDidLoad`/`viewWillAppear`-style
lifecycle, and a delegate pattern wires controllers together the way Cocoa
wires `UIViewController`s. "Storyboards" — PHP templates parsed at runtime
into a JS view tree — describe each screen declaratively, and the framework
dynamically builds DOM elements from those JSON-like property objects
rather than from static markup. Beyond views, it handles client-side
routing/history, a login flow, and talks to a REST backend (mozaiq called
it "SXP") through a declarative API layer. It eventually grew into the core
of three internal dashboard applications I built for mozaiq.

Some of the core building blocks, file-for-file:

- `JSApplication` / `JSUI` — application bootstrap and root UI controller
- View controller hierarchy (`JSView`, `JSMultiView`, `JSSplitView`,
  `JSTabView`, `JSMenuView`, `JSListView`) with a lifecycle modeled after
  `viewDidLoad`-style hooks
- `JSStoryboardParser` — view hierarchies ("storyboards") are described in
  PHP templates (`views/*.php`) and parsed into a JS view tree at runtime
- `JSRequest` / `JSRestAPI` — a promise-based networking layer with a
  declarative API description format and URL template substitution
- `JSSession`, `JSHistory`, `JSLocalization`, `JSCache`, `JSEvent`,
  `JSError`/`JSMessage` — supporting session, navigation, i18n, caching, and
  error-handling infrastructure
- A small PHP-side mirror (`php/src/JS*.php`) that renders the matching HTML
  scaffolding for each view type

## The JavaScript landscape it was written against

JavaScript in 2016 looked different from how it does today. ES2015 (the
version that added `class`, `let`/`const`, arrow functions, and `Promise`)
had only shipped the year before, and browser support — and developer
habits — hadn't caught up yet; native ES module support in browsers
(`import`/`export`) was still a couple of years off, and most teams either
wrote plain ES5 or ran everything through Babel to use newer syntax. This
framework predates that shift: it has no `class` keyword, no modules —
everything is plain functions concatenated into one global-scope script. To
make up for that, it reimplements the parts of "a real language" it needed
itself: a `Class()` helper that fakes classical inheritance (including
calling a superclass's method via `_super`), and a small pub/sub event
system (`JSEvent`) for wiring UI state changes together — the things
`class` and native event handling would otherwise have given me for free.

To be clear, this wasn't filling some gap in the ecosystem. By 2016 there
was no shortage of mature frontend frameworks: Backbone, Angular (1.x, with
Angular 2 also landing that year), Ember, and React had all been around for
years, and Vue 2 shipped the same year. My goal wasn't to compete with any
of that — it was to understand how a UI framework works by building one
from scratch. I borrowed conventions from Apple's UIKit/Storyboard pattern
since that was the mental model I knew best at the time.

## Looking back at it now

Some of it holds up better than I expected. `Class()` fakes inheritance
with a base object, super-class chaining, and an `init`/`destruct`
lifecycle, all without ES6 classes, and `JSEvent`'s
`subscribe`/`unsubscribe`/`fire` API is genuinely clean. The `scope` getter
that maps `js="name"` attributes to live DOM references, and
`JSListView`'s scroll-triggered infinite loading, both hold up as
reasonable ideas. But most of it shows the gaps you'd expect from someone
teaching themselves as they went. The framework extends
`HTMLElement.prototype`, `Array.prototype`, and a couple of other built-ins
directly, which is asking for trouble — `HTMLElement.prototype.remove()` in
particular got silently shadowed once browsers shipped a native `.remove()`
shortly after. `Class()` itself relies on a magic number to detect
superclass calls instead of something more explicit, and mutates a live
object for the prototype chain rather than using `Object.create()`.

There's also the kind of mess that comes from moving fast without a
linter: typos baked into method and class names (`isDescructed`,
`JSCompatability`, `initWithSoryboardArguments`), a couple of empty stub
classes that never got built out (`JSConfiguration`, `JSCache`,
`JSCompatability`), an unfinished Web Workers integration, a dead
unreachable `return` in one getter, leftover `log()` debug calls scattered
through `JSTabView`, and a `JSMenuView` that reaches for a global `ui`
variable instead of staying encapsulated like the rest of the framework.
`JSString.localizedString` is flat-out broken — it calls `.toLocaleString()`
on the string itself instead of doing a real lookup, so localization
silently does nothing.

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

## Building it, if you want to poke around

This isn't meant to be installed as a dependency anywhere — it's here to
read, not to run in production. But if you want to build it locally to see
it work, that's straightforward.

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

Run `npm test` to run the test suite (no extra dependencies, just Node's
built-in test runner).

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
