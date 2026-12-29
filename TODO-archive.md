# TODO archive

Completed items rolled out of `TODO.md`, oldest first. Nothing reads
this file to decide what to work on: it is here so a finished item can
still be found by name.

## Archived 12-28-26

- [x] Remove the insecure remote jQuery tag from `index.html`
  - `index.html` loads jQuery twice: `http://ajax.googleapis.com` at line 4 and
    the local `Script/jquery-latest.js`. The published site is HTTPS, so the
    remote tag is blocked as mixed content and leaves a console error. The
    local copy already defines `$` before `Script/script.js` runs.
  - From: Page Load and Dependencies
- [x] Add charset and viewport meta tags to `index.html`
  - The document has no `<meta>` tags at all. Without a viewport tag a phone
    renders the page at desktop width and scales it down.
  - From: Page Load and Dependencies

## Archived 12-29-26

- [x] End the game when shields fall past zero, not only on exactly zero
  - `Script/script.js:137` tests `lives == 0`, and `:92` takes two shields at a
    time for a bad mushroom. From one shield that lands on -1, the test never
    matches, and the game runs on with negative shields.
  - From: Game Loop Correctness
- [x] Clear the running spawn timers when Play is clicked
  - The `#start` handler assigns `dropBox`, `baddropBox`, `lifedropBox` and
    `nolifedropBox` without clearing whatever is already running. A second
    Play, with no Stop between, orphans the first set and the spawn rate
    doubles for as long as the page is open.
  - From: Game Loop Correctness
