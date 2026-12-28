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
