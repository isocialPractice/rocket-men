# TODO

Rocket Men is a browser game: a hover-controlled spacecraft, falling blocks to
collect and avoid, and a scoreboard beside the play area. It runs from
`index.html`, draws from `style/style.css`, and plays by the rules in
`Script/script.js`. It is published through GitHub Pages and has no build step,
no package manifest and no test suite, so every change is read in the browser.

This project is in dated mode: it publishes no versions, tags or releases, so
no roadmap section below states a version update. Each section says what it is
for instead.

## Current

- [ ] Stop the collision timer on Stop and on game over
  - `collisionBox` starts when the page loads and runs every 10ms for the life
    of the tab. The Stop handler clears the four spawn timers and the clock,
    and leaves this one running.
  - From: Game Loop Correctness
- [ ] Floor the ship width so repeated hits cannot shrink it away
  - Nothing stops `width` going to zero or below after enough asteroid hits.
  - From: Game Loop Correctness
- [ ] Hold the ship inside the play area
  - The mousemove handler sets the ship's offset straight from `event.pageX`,
    so the cursor carries it past either edge of the frame.
  - From: Game Loop Correctness
- [ ] Reset `mouseoff` and the shield count together
  - `mouseoff` shifts by one on every catch and every hit to keep the widening
    ship under the cursor. The value 13 is written out in four places - the
    declaration, and the level-up, game-over and Stop paths - and nothing ties
    it to the width arithmetic it compensates for, so the two are held in step
    by hand.
  - From: Game Loop Correctness
- [ ] Keep the chosen difficulty after Stop and game over
  - Both paths call `$('#easy').click()`, so a player who picked Extreme is
    returned to Easy without asking.
  - From: Game Loop Correctness

### UI/UX Override - 12-25-26 game loop verification

All five items verified on 12-25-26 passed, so nothing is queued for
resolution. These three were found while verifying them.

#### Found Issues

- [ ] Play starts a new game on the last game's ship width and difficulty
  - **Issue**: The `#start` handler resets `score`, `boxLeft`, `level`,
    `lives` and the clock, but not the ship's width, nor `speed`, `limit` and
    `limitBad`, which every level-up decrements. Clicking Play without Stop
    first carried an 85px ship into a game whose panel read Level 1, 20 men
    and 5 shields, and left the good-block interval at 270ms where a fresh
    Extreme game is 300ms. Stop resets both, so the two buttons leave the
    game in different states.
  - **Goal**: Reset the ship width and the three tuning numbers in the
    `#start` handler alongside the counters it already resets.
  - From: UI/UX Override - 12-25-26 game loop verification
- [ ] Each Play click binds another `mousemove` handler to `#other`
  - **Issue**: The handler is bound inside the `#start` click handler and
    never unbound, so the count rises with every Play: one after one click,
    seven after seven. Each copy sets the same offset, so nothing looks wrong
    yet, but every mouse move runs the whole stack.
  - **Goal**: Bind it once outside the `#start` handler, or call
    `$('#other').off('mousemove')` before binding.
  - From: UI/UX Override - 12-25-26 game loop verification
- [ ] Check whether a phone can scroll sideways to reach the controls
  - **Issue**: At 390px the scoreboard and all five controls sit at x 540..780,
    and the 400px of horizontal overflow sits on `documentElement`
    (`scrollWidth` 790) but not on `body` (390), because `.game` is
    `position: absolute` and out of flow. WebKit, Firefox and un-emulated
    Chromium all pan to the controls; Chromium's mobile emulation would not
    pan by any means tried, which leaves Play unreachable there. A real phone
    could not be reached from this machine to settle it.
  - **Goal**: Confirm it on a real device. Either way the fix is the queued
    `Bring the scoreboard panel on screen at narrow widths`, which should be
    checked for reachability and not only for visibility.
  - From: UI/UX Override - 12-25-26 game loop verification

## Page Load and Dependencies

Covers the document head, the scripts the page pulls in, and the metadata a
browser needs before anything is drawn. The aim is a page that loads over HTTPS
with nothing blocked and one copy of jQuery.

- [ ] Name the bundled jQuery for the version it holds
  - `Script/jquery-latest.js` is jQuery 1.11.1 from 2014. The filename says
    otherwise, so a reader has to open the file to find out.
- [ ] Decide whether to update jQuery or drop it for plain DOM calls
  - The script uses jQuery for selection, `animate`, `clone` and `offset`.
    Record the decision and the reason wherever it lands, since this is the
    choice that most shapes every other script item.
- [ ] Add a `<noscript>` message so the page explains itself when scripts are off
  - Today the page renders its heading, the play-area artwork with the ship
    parked at the bottom, and inert controls, with nothing saying why.

## Game Loop Correctness

Covers the rules the game plays by, and the places where the state the script
keeps and the state the player sees have come apart. These are the items that
decide whether a game can be finished, restarted and scored correctly.

- [ ] Settle what a mid-game difficulty change does
  - Clicking Easy, Hard or Extreme during a game rewrites `speed`, `limit` and
    `limitBad`, but the running timers keep the interval they were created
    with, so only `speed` takes effect. Either apply the change to the timers
    or refuse it until the next game.
- [ ] Decide whether to pin the 12-25-26 game loop fixes with a test
  - Five of them are script-side and nothing in the repository would catch
    them coming back. A test would assert that the Shields readout never
    drops below zero and that the game ends when a red mushroom takes the
    count past it, that repeated Play clicks keep the spawn interval at
    `limit` rather than halving it and restart the clock at zero, that Stop
    before any Play raises nothing, and that a block on the drawn ship's
    outer edge is caught at several widths. The UI/UX run of 12-25-26
    asserted four of the five from a throwaway Playwright driver and the code
    review the fifth from a throwaway Node one, so what is open is whether
    this project takes a test runner at all.

## Input and Controls

Covers how a player moves the spacecraft and who is able to play at all. The
game currently binds `mousemove` and nothing else, so it needs a mouse.

- [ ] Move the ship with touch
  - The README invites anyone with the link to play. On a phone or tablet
    there is no way to move the ship.
- [ ] Move the ship with the arrow keys
- [ ] Serve mouse, touch and pen from one pointer-event path rather than
      separate handlers
- [ ] Start and stop the game from the keyboard

## Responsive Layout and UI/UX

Covers how the game is laid out and what it tells the player. The work here is
read in a browser rather than in a test, so items from this section are
verified by looking at the running page.

- [ ] Bring the scoreboard panel on screen at narrow widths
  - `#left` is absolutely positioned at `left: 510px` inside a `.game` fixed at
    750px wide. Below about 760px of viewport the score, shields, level and
    both control rows sit off the right edge.
- [ ] Size the play area from the viewport instead of a fixed 500x400
- [ ] Give the difficulty and Play/Stop controls a touch-sized hit area
  - They are 30px tall `div`s whose text is pulled up by a negative offset.
- [ ] Show the current level in the title bar
  - `#title` reads "Get to the Next Level" at every level and never changes.
- [ ] Give the game-over state a place of its own
  - It is appended into the score readout as `Score<br/>n<br/>GAME OVER`, which
    leaves the score and the state sharing one box.

## Asset Weight and Performance

Covers what a visitor downloads before they can play, and the work the script
repeats while they do. Nothing here changes how the game behaves.

- [ ] Compress or replace the play-area background `Image/SpaceBattle.gif`
  - It is roughly 6 MB, and it is the background of `#other`, so it is
    downloaded before the play area can be drawn.
- [ ] Replace the README's `preview.gif` with something smaller
  - At roughly 11 MB it is the largest file in the repository, and it loads for
    anyone who opens the README.
- [ ] Stop calling `checkPNG()` once per spawned block
  - Each of the four spawn timers calls it on every tick. With `usePNG` at 0 it
    returns on the first comparison, so what it costs today is the call itself;
    with `usePNG` on, every tick re-sets five background images across every
    matching element.
- [ ] Set the artwork from CSS and leave it there
  - `style.css` already sets each block's background image, and `checkPNG()`
    overrides the same five from script when `usePNG` is on. One of the two
    should own it.

## Code Structure and Maintainability

Covers the shape of `Script/script.js`: what it declares, what it repeats, and
how much has to be read to make a change safely. Behaviour stays as it is.

- [ ] Declare the interval handles instead of leaking them onto `window`
  - The 12-25-26 run declared `dropBox`, `baddropBox`, `lifedropBox`,
    `nolifedropBox` and `myCounter` so that clearing one before the first game
    cannot throw. `collisionBox` is the sixth and is still assigned without
    `var`, so it is the one handle left that becomes a global.
- [ ] Pull the duplicated spawn setup into one function
  - The level-up branch inside `testCollision` carries its own copy of
    `fallBlock` and of the good and bad spawn timers, which the Play handler
    also defines. A change to spawning has to be made in both.
- [ ] Toggle a class for the selected difficulty
  - Each of the three handlers sets six colours by hand across all three
    buttons, which is the same nine lines written three times.
- [ ] Gather the tuning numbers into one config object
  - `limit`, `limitBad`, `limitUgly`, `limitUgliest`, `speed`, `lives`,
    `boxLeft` and `mouseoff` are declared together and then adjusted from four
    places, with the per-difficulty values written inline in each handler.
- [ ] Put the script under `'use strict'`
  - Worth doing after the globals above are declared, since strict mode is what
    stops the next one being added.

## Accessibility

Covers whether the page can be operated and understood by someone not using a
mouse and a screen. The controls are `div` elements with click handlers, which
is the root of most of it.

- [ ] Make the controls real buttons
  - `#easy`, `#hard`, `#extreme`, `#start` and `#stop` are `div`s, so they take
    no keyboard focus and are announced as nothing.
- [ ] Give the controls a visible focus state
- [ ] Honour `prefers-reduced-motion` for the falling blocks
- [ ] Describe the images, or mark the decorative ones as decorative
  - The logo carries `alt="logo"`, and the play-area artwork is set from CSS
    with no text alternative anywhere.

## Documentation and Repository Hygiene

Covers the README, the instructions printed on the page, and the files the
repository keeps. `CHANGELOG.md` was created on 12-25-26 and carries the dated-mode
line, so it is not listed here as work.

- [ ] Correct the README spelling
  - "Astroid" for asteroid in two places, "it has bee altered", "Derived
    Fromg", and "Astroid damage shield d." which is missing a word.
- [ ] Remove the escaped quotes around "Play" in the README
  - It is written `\"Play\"`, and markdown renders the backslashes.
- [ ] Remove the stray quote in the `index.html` instructions
  - The fourth list item ends `move to next level."` with a quote that opens
    nothing.
- [ ] Add a `.gitignore`
  - The repository has none. `Image/Elements.ai` and the empty `.tmp` folder
    are kept out of git today only by a global ignore file on one machine, so a
    clone elsewhere would offer to commit them.
- [ ] Describe the difficulty settings and the shield rules in the README
  - Easy, Hard and Extreme change the spawn rate and fall speed, mushrooms give
    two shields, bad mushrooms take two, and a level-up grants one. None of
    that is written down.

## Complete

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
- [x] Keep the collision rectangle the same width as the drawn ship
  - Collecting a man widens the element by 10px and `boxSize.width` by 5;
    taking a hit narrows the element by 4px and `boxSize.width` by 3. The
    rectangle the collision test reads drifts away from the ship on screen, so
    hits and catches stop matching what the player sees.
  - From: Game Loop Correctness
