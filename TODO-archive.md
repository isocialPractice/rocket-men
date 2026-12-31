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

## Archived 12-30-26

- [x] Keep the collision rectangle the same width as the drawn ship
  - Collecting a man widens the element by 10px and `boxSize.width` by 5;
    taking a hit narrows the element by 4px and `boxSize.width` by 3. The
    rectangle the collision test reads drifts away from the ship on screen, so
    hits and catches stop matching what the player sees.
  - From: Game Loop Correctness
- [x] **Fresh Ship Width**: Play starts a new game on the last game's ship width and difficulty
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
- [x] Each Play click binds another `mousemove` handler to `#other`
  - **Issue**: The handler is bound inside the `#start` click handler and
    never unbound, so the count rises with every Play: one after one click,
    seven after seven. Each copy sets the same offset, so nothing looks wrong
    yet, but every mouse move runs the whole stack.
  - **Goal**: Bind it once outside the `#start` handler, or call
    `$('#other').off('mousemove')` before binding.
  - From: UI/UX Override - 12-25-26 game loop verification
- [x] A freshly loaded page plays harder than Extreme while showing Easy selected
  - **Issue**: `#easy` is drawn green by `style/style.css` the moment the page
    loads, but no difficulty handler has run, so the numbers in force are the
    declarations at `Script/script.js:7-11`. Measured on a fresh page with
    nothing clicked: good blocks every 300ms and bad blocks every 301ms, against
    Easy's 450 and 500, Hard's 350 and 350, and Extreme's 300 and 351. So the
    first game anyone plays runs at Extreme's good-block rate with a bad-block
    rate faster than any of the three difficulties offers, while the panel says
    Easy. Pre-existing: the declarations are untouched by the 12-26-26 change
    and the pre-fix script behaves the same. No queued item covers it - `Keep
    the chosen difficulty after Stop and game over` is about the two paths that
    call `$('#easy').click()`, and this is the state before either has run.
  - **Goal**: Make the state the page loads in one the game actually plays in.
    Either declare `limit`, `limitBad` and `speed` as Easy's 450, 500 and 4000
    so the green button and the numbers agree, or leave the declarations alone
    and highlight no difficulty until one is clicked. Whichever is chosen has to
    set `baseLimit`, `baseLimitBad` and `baseSpeed` with them, since those are
    what Play reads from 12-26-26 on.
  - From: UI/UX Override - 12-26-26 play reset verification

## Archived 12-31-26

- [x] Fresh Ship Width 1: Play now narrows the first game's ship below the width
      the page draws it at
  - **Issue**: `style/style.css:25` sets `#box { width: 25px }`, so a freshly
    loaded page draws a 25px ship and `boxSize.width` reads 25. The reset added
    to the Play handler on 12-26-26 writes `20px` (`Script/script.js:192`),
    matching the level-up, game-over and Stop paths (`:117`, `:161`, `:293`).
    The first step the on-page instructions give - load the page, click Play -
    therefore takes the ship from 25px to 20px before a block has fallen: a fifth
    off the catcher and off the collision rectangle `syncBoxSize()` copies from
    it, with no catch, hit or level-up to account for it. The two widths have
    disagreed since before 12-25-26; what is new is that Play used to leave the
    width alone, so the first game of a session was the one game that escaped it.
  - **Goal**: Settle which width a new game starts at and keep it in one place.
    Either change `style/style.css:25` to `20px`, or change all four script
    resets to `25px`. One named constant read by all four paths is the version
    that cannot drift again, and it belongs with `Gather the tuning numbers into
    one config object` under **Code Structure and Maintainability**.
  - From: UI/UX Override - 12-25-26 game loop verification
