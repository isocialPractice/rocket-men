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

## Archived 01-01-27

- [x] A level-up leaves the Men Left readout reading 0
  - **Issue**: The level-up branch in `testCollision` in `Script/script.js` puts
    `boxLeft` back to 20 and then refreshes `#level` and `#lives`, but never
    `#boxLeft`. From the moment a level is won the panel therefore reads
    `Men Left 0` while 20 men are in fact required, and stays wrong until the next
    catch, when it jumps straight to 19 and skips 20 altogether. Seen on all three
    level-ups driven from the browser on 12-27-26, two on Easy and one on Extreme:
    at the moment `#level` changed all three read `Level2` and `Men Left0`, with
    the shields at 6, 6 and 2. The 12-26-26 run recorded the same `men 0` at
    Level 2 and `men 16` four catches later without reading it as a defect.
    Pre-existing and untouched by this change, and no queued item covers it -
    `four-new-levels` under **User Feedback** describes the same branch, but is
    about what a level should be rather than about what the panel says.
  - **Goal**: Write the readout in the level-up branch beside the `#level` and
    `#lives` lines it already writes, the same way the Play handler does, so the
    panel follows the counter it is drawn from.
  - From: UI/UX Override - 12-27-26 fresh page defaults verification
- [x] Settle whether Easy is the difficulty a fresh page should start on
  - **Issue**: The 12-27-26 change made a fresh page play what its green Easy
    button has always claimed, and that part is now true. What it did not settle
    is whether Easy is the difficulty a first-time player should land on, which
    the override left open and no roadmap section covers. Measured in the browser
    on 12-27-26: a fresh page spawns a space man every 450ms and an asteroid every
    500ms and takes 4000ms to drop them, the gentlest of the three settings. An
    automated catcher took 15.8s and four of five shields to finish level 1 on
    Easy, against 10.5s and one shield on Extreme, and a Hard run ended in game
    over at 10.9s, so the default is not trivially survivable. Whether it *feels*
    too easy is a judgement about pace that no check can make from the DOM, and
    nobody is watching this run, so it is recorded here rather than asked.
  - **Also measured**, and bearing on the same question: Hard and Extreme drop
    asteroids at the identical 350ms and differ only in the good-block rate, 350
    against 300, and the fall time, 3500 against 3000. So Extreme hands a player
    more men to catch at the same threat rate than Hard does, which is worth
    settling alongside what the fresh page starts on.
  - **Decide first**: Which of three the fresh page takes. Leaving Easy as the
    default is the smallest change and keeps the green button honest. Highlighting
    no difficulty until one is clicked makes the first Play a deliberate choice,
    and needs a rule for what Play does before one is picked. Starting on Hard
    puts the default in the middle of the range and makes the green button move.
  - **Goal**: Apply whichever is chosen in `Script/script.js` and, if the
    highlight moves, in `style/style.css`, keeping `limit`, `limitBad` and
    `speed` in step with `baseLimit`, `baseLimitBad` and `baseSpeed`, which Play
    reads.
  - **Decided 12.28.2026**: Easy stays the difficulty a fresh page starts on, which
    is the smallest of the three and keeps the green button honest. It is the
    conventional landing place for a first-time player, and the measurements in this
    item show it is not trivially survivable: an automated catcher spent four of five
    shields finishing level 1 on it. So `limit`, `limitBad` and `speed` keep Easy's
    450, 500 and 4000 and no highlight moves, leaving `Script/script.js` and
    `style/style.css` as they stand on that half. The second half, measured in the
    same item, did need a change: Hard and Extreme dropped asteroids at the identical
    350ms, so Extreme handed a player more men at the same threat rate. Extreme's
    `limitBad` and `baseLimitBad` are now 300, so the asteroid rate reads 500, 350,
    300 across the three settings and rises with the one the player picked. Reverse
    either half by editing the two handlers; nothing else reads these numbers.
  - From: UI/UX Override - 12-27-26 fresh page defaults verification
- [x] Four of the five scoreboard readouts start out disagreeing with the
      variables in force
  - **Issue**: `index.html` hard-codes the scoreboard's opening values at `:40`
    and `:44-46` as `Score 0`, `Men Left 0`, `Level 0` and `Shields 0`, while
    `Script/script.js:14-17` declares `score = 0`, `boxLeft = 20`, `level = 1` and
    `lives = 5`. Only `Score` agrees. A freshly loaded page therefore reports no
    men required, no level and no shields, and `Level 0` names a level the game
    has no code for: the declaration is 1, the Play reset is 1, and nothing ever
    sets 0. The clock is the one readout the page does write at load - the ready
    handler fills `#bottom` at `Script/script.js:81` - so the markup is already
    half-trusted and half-overwritten. Not an error: the Play handler writes all
    four readouts at `:204-208` before a block can spawn, so no game is ever
    played from a wrong panel, and the disagreement is confined to the state
    before the first Play. Pre-existing and untouched by this change. It is the
    half of "make the state the page loads in one the game actually plays in"
    that the 12-27-26 change did not reach: the rates a fresh page plays at now
    match its green Easy button, while the numbers printed beside them still do
    not match the variables they are drawn from. No queued item covers it - `A
    level-up leaves the Men Left readout reading 0` above is the same readout on
    the level-up path, not the markup the page loads with.
  - **Goal**: Write all five readouts from their variables in the ready handler,
    beside the `#bottom` line at `Script/script.js:81` that already does it, so
    the panel is drawn from the declarations rather than restating them. Editing
    the four numbers in `index.html` to match is the smaller change and leaves
    the two copies free to drift again.
  - From: UI/UX Override - 12-27-26 fresh page defaults verification
- [x] The panel paints the old markup zeros before the ready handler redraws it
  - **Issue**: `index.html` still carries the scoreboard's opening values as
    markup - `Score 0` at `:40`, `Men Left 0`, `Level 0` and `Shields 0` at
    `:44-46`, and the clock's `00` at `:38` - while `Script/script.js:83-89`
    now draws all five from the variables when the document is ready. The two
    are a frame apart and the first paint does not always arrive second. In
    three samples of 12 loads at 1280px from a local server, a
    `requestAnimationFrame` callback installed before any page script found
    `Men Left 0 / Level 0 / Shields 0` still standing on 3, then 4, then 2 of
    the 12 - roughly a quarter of loads - with the first painted frame
    arriving about 12ms ahead of the handler on those, and the handler winning
    by about 2.6ms on the rest. Served in eight chunks, which is what a slow
    connection does to the same document, the zeros held 30 of the 56 painted
    frames the panel appeared in, about 500ms, and a CDP screencast of that
    load shows them on screen before the handler replaces them. Slowing the
    main thread 20x does not reproduce it: the whole parse slows and the
    handler still lands first, so it is the parser yielding part way through
    the body that opens the window, not CPU load. The clock readout also
    halves in height as the handler lands, 55px to 28px, because the markup's
    `<br>00` is a blank line and then the number while the handler's `0 0` is
    one line; the other four readouts keep their size and place. Not a
    regression - before this change the zeros never went away at all, which is
    the defect that was fixed - but the residue of drawing the panel in the
    handler while leaving the old numbers in the markup, which is the trade
    the completed item named and took deliberately.
  - **Goal**: Put the four numbers in `index.html` in step with the
    declarations at `Script/script.js:14-17` - `Score 0`, `Men Left 20`,
    `Level 1`, `Shields 5` - and the clock markup in step with `:83`, so the
    first paint is already right whichever side of the race wins. The ready
    handler keeps its writes and stays the one source the panel is drawn from;
    the markup only has to stop contradicting it before the handler runs.
  - From: UI/UX Override - 12-28-26 scoreboard readouts verification
- [x] Nothing floors the per-level decrements, so a long game takes the
      tuning numbers to zero
  - **Issue**: The level-up branch takes 100ms off `speed` and 10ms off
    `limit` and `limitBad` every time 20 men are collected
    (`Script/script.js:125-127`), and nothing bounds the three below. From
    Extreme's 3000, 300 and 300 all three reach 0 on the thirtieth level-up,
    so from level 31 on a block no longer falls: `fallBlock` animates over
    0ms, and the bundled jQuery 1.11.1 runs every tween at 100% on the first
    tick (`Script/jquery-latest.js:7297-7300`), so the clone appears at the
    top of the frame and its complete callback removes it in the same tick.
    The two spawn timers are restarted in the same branch with an interval of
    0, which the HTML spec clamps to 4ms once a timer is nested, about 250
    clones a second each for the 10ms collision loop to walk. Hard reaches the
    same state at level 36 and Easy at level 41, `speed` first, and the
    level-up after that takes all three negative. Pre-existing, and this turn
    did not move the level it bites at: Extreme's `speed` and `limit` already
    reached 0 on the thirtieth level-up, so bringing its asteroid rate to 300
    only moved `limitBad` onto the same level-up rather than five later.
    Noticed while reviewing that change. No queued item covers it - `Gather
    the tuning numbers into one config object` under **Code Structure and
    Maintainability** is about where these numbers live, not about bounding
    them.
  - **Goal**: Floor the three decrements in the level-up branch that applies
    them, at values the game still plays at, so a long game keeps falling
    blocks rather than flattening into instant ones, and settle what a level
    past the floor raises instead. The floors belong with `Gather the tuning
    numbers into one config object`, which already makes the case for one
    place to read these numbers from.
  - From: UI/UX Override - 12-28-26 scoreboard readouts verification
- [x] Stop calling `checkPNG()` once per spawned block
  - Each of the four spawn timers in the Play handler called it on every tick,
    and the two the level-up branch recreates never did, so the six spawn setups
    did not agree. With `usePNG` at 0 it returned on its first comparison, so
    what it cost was the call itself; with `usePNG` on, every tick re-set five
    background images across every matching element, from the `../Image/` paths
    the 12-29-26 finding showed resolve one level above the page.
  - Settled on 12-30-26 by removing `checkPNG()`, the `usePNG` flag and the
    level-up branch's own `logo.png` line, so nothing in `Script/script.js`
    sets artwork and there is no per-spawn call left to make.
  - From: Asset Weight and Performance
