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

- [ ] Decide whether to update jQuery or drop it for plain DOM calls
  - The script uses jQuery for selection, `animate`, `clone` and `offset`.
    Record the decision and the reason wherever it lands, since this is the
    choice that most shapes every other script item.
  - From: Page Load and Dependencies
- [ ] Name the bundled jQuery for the version it holds
  - `Script/jquery-latest.js` is jQuery 1.11.1 from 2014. The filename says
    otherwise, so a reader has to open the file to find out.
  - From: Page Load and Dependencies
- [ ] Settle what a mid-game difficulty change does
  - Clicking Easy, Hard or Extreme during a game rewrites `speed`, `limit` and
    `limitBad`, but the running timers keep the interval they were created
    with, so only `speed` takes effect. Either apply the change to the timers
    or refuse it until the next game.
  - Since 12-26-26 the change does reach the *next* game: the three handlers
    also write `baseSpeed`, `baseLimit` and `baseLimitBad`, which Play reads.
    What is unsettled is only what it should do to the game already running.
  - From: Game Loop Correctness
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
  - The two fixes of 12-26-26 join them: that Play with no Stop first puts the
    ship back to 20px and the good-block interval back to the chosen
    difficulty's own value rather than the one the level-ups left, and that
    repeated Play clicks leave one `mousemove` handler on `#other` rather than
    one per click. Both were asserted from a throwaway Playwright driver that
    fails four of its nine checks against the pre-fix script. Nothing of it was
    committed either, for the same undecided reason.
  - The two fixes of 12-27-26 join them as well: that a page with nothing clicked
    spawns at the Easy rates its green Easy button claims rather than at 300ms and
    301ms, and that `#box` measures 20px both before and after the first Play
    rather than 25px then 20px. Both were asserted from a throwaway Playwright
    driver that passes six of six against the fixed files and one of six against
    the same files at the previous commit. Not committed, for the same reason.
  - The three fixes of 12-28-26 join them in turn: that a freshly loaded page
    reports 20 men, level 1 and 5 shields rather than the `0` the markup carried,
    that a level-up puts the Men Left readout back to 20 at the moment the level
    changes, and that Extreme drops asteroids every 300ms against Hard's 350ms
    rather than at the same rate as Hard. All three were asserted from a throwaway
    Playwright driver, the spawn rates measured from a MutationObserver over the
    first twelve asteroids and the level-up read at the instant `#level` changed;
    it passes nine of nine against the fixed files and three of nine against the
    same files at the previous commit. Not committed, for the same reason.
  - The two fixes of 12-29-26 join them too: that every painted frame of a load
    reads the opening values rather than the `0` and `00` the markup used to
    carry, and that the three per-level decrements stop at 1000ms, 150ms and
    150ms rather than running to zero and past it. The first was asserted by
    sampling all five readouts on every animation frame from before the body was
    parsed, over twelve plain loads and three loads served in 8, 16 and 40 chunks;
    the second by driving each difficulty past its floor through forced catches
    and then measuring, over a 3s window, the gap between spawns, the time a
    block takes to fall, and the `top` it is removed at. Both come from a
    throwaway Playwright driver that passes against the fixed files and fails
    against the same files at the previous commit, where the chunked loads paint
    the zeros for 234ms to 633ms and level 37 on Extreme spawns 253 blocks a
    second per kind and removes each in the tick it appears in. Not committed,
    for the same reason.
  - The two fixes of 12-30-26 join them too: that a falling block under the
    cursor no longer stops the ship, and that nothing in the script paints over
    the stylesheet's artwork. The first was asserted both by parking a 40px
    block of each of the four classes on a point inside `#other` and reading
    `#box` back, and by sweeping the cursor across the frame for nine seconds on
    Easy and on Extreme with the real spawn timers running, comparing the ship's
    travel against the cursor's on every pair of samples the scoreboard held
    still across; the second by reading every drawn element's computed
    background and inline style at load, after Play, across a level-up, at game
    over and after Stop, and by serving the page over HTTP from one level above
    the repository, where a path resolving above the page arrives as a visible
    404. Both come from a throwaway Playwright driver that passes 112 of 112
    against the fixed files, five runs running, and 80 of 112 against the same
    files at the previous commit, where the sweep stalls the ship three times on
    Easy and once on Extreme with a block over the cursor, and `elementFromPoint`
    returns the block rather than `#other`. The artwork half wants reading
    carefully: `usePNG` shipped at 0, so the removed `checkPNG()` was inert and
    only the source checks separate the two commits. Setting that flag to 1 at
    the previous commit is what shows the path was broken - 34 requests for
    `/Image/*.png` one level above the page, every one a 404, and the ship left
    pointing at an image that never loads. Not committed, for the same reason.
  - The five fixes of 01-01-27 join them too: that the collision loop runs only
    between Play and a Stop or a game over, that an asteroid cannot shrink the ship
    below 4px, that the cursor cannot carry the ship out of the frame, that the
    cursor stays on the ship's centre as the ship widens, and that Stop and game
    over leave the chosen difficulty chosen and in force for the next game. All
    five come from a throwaway Playwright driver of thirteen checks - blocks
    planted on the ship at four points in a game's life, the width read after ten
    mushrooms and twenty asteroids, the ship's centre against the cursor at 20px
    and at 60px, the ship's edges against the frame's with the cursor driven past
    them, the difficulty buttons' computed colour after Stop and after game over,
    and the spawn gap of the game after a Stop measured from a MutationObserver
    over 2.6s. It passes thirteen of thirteen against the fixed files, three runs
    running, and two of thirteen against the same files at the previous commit,
    where a block planted before any Play is collected, twenty asteroids leave the
    ship at 0px, the cursor carries it 15px past the left edge and 41px past the
    right, and a Stop puts Extreme back to Easy's 450ms. Not committed, for the
    same reason.
  - The UI/UX run of the same day widened that to twenty-eight checks over the
    same five fixes, and it is the stronger case for pinning them: twenty-seven
    pass against the fixed files, three runs running, and six against the same
    files at the previous commit. The twenty-eighth fails against both and is the
    `Edge Clamp 1` override above - a catch draws the ship past the frame's right
    edge until the cursor moves again - which is the one behaviour here that a
    regression would have to keep watching rather than simply record as fixed. The
    checks that earn their place are the ones a person cannot do by eye: the ship's
    edges read against the frame's on every step of a sweep that runs 90px past
    both sides, the cursor-to-centre offset read at three widths, the width read
    after each of twenty asteroid hits, the spawn gap after a Stop and after a game
    over measured from a MutationObserver over 2.6s, and a block planted on the
    ship at five points in a game's life to say whether the collision loop is
    running. Not committed, for the same reason.

  - From: Game Loop Correctness
- [ ] Add a `<noscript>` message so the page explains itself when scripts are off
  - Today the page renders its heading, the play-area artwork with the ship
    parked at the bottom, and inert controls, with nothing saying why.
  - From: Page Load and Dependencies
- [ ] **User todo**: Confirm on a real phone whether the page pans sideways to
      the controls
  - At 390px the scoreboard and all five controls sit at x 540..780, and the
    400px of horizontal overflow they sit in is on `documentElement`
    (`scrollWidth` 790) rather than on `body` (390), because `.game` is
    `position: absolute` and out of flow. On 12-25-26 WebKit, Firefox and
    un-emulated Chromium all panned to the controls; Chromium's mobile
    emulation would not pan by any means tried, which would leave Play
    unreachable there. No real device can be reached from this machine, so a
    phone in hand is the only thing that settles it.
  - Either answer leaves the fix the same, so nothing waits on this: see
    `Bring the scoreboard panel on screen at narrow widths` under
    **Responsive Layout and UI/UX**, which now carries the reachability test.
  - From: UI/UX Override - 12-25-26 game loop verification

### UI/UX Override - 01-01-27 game loop verification

#### Resolve Issues

- [ ] Edge Clamp 1: A catch draws the ship past the frame's right edge and leaves
      it there until the cursor moves again
  - **Issue**: The clamp runs inside the `mousemove` handler and nowhere else, so
    it holds the ship only against the width the last move clamped for. A catch
    adds 10px to the ship's right without repositioning it, so the ship is drawn
    outside `#other` until the next move. Seen in Chromium over HTTP with the
    cursor held at the frame's right edge: a 70px ship flush at x 535 caught one
    space man and was left 80px wide ending at x 545, ten pixels of it drawn on
    the white gap between the play area and the scoreboard. Four catches with the
    cursor parked outside that edge took it to 40px over. It is not only a planted
    block: over 90 seconds of ordinary sweeping with a pause at each edge, eight
    games on Easy and no planted blocks at all, the ship was drawn past the frame
    on 66 of 5519 animation frames - 1.2% of the time, about 1.1 seconds in total
    - with a worst overhang of 10px. Any move inside the frame corrects it
    exactly. The left edge is never breached, since growth only extends the ship
    rightwards, and an asteroid hit only ever pulls it back inside.
  - The same gap moves the cursor off the ship's centre. With the cursor held
    still, each catch put the centre 5px further to its right - measured at 5, 10
    and 15px over three catches - and each hit 2px back, until the next move put
    it on centre again to within 0.00px. That is far better than the 13px the
    hand-kept `mouseoff` left at 60px, so it is this item's residue rather than a
    second defect.
  - **Goal**: Give the ship's placement one owner and call it on a width change as
    well as on a move. Keep the last `event.pageX` the handler saw, lift the three
    clamp lines out of the handler into a small function taking that x, and call
    it from `syncBoxSize()`, which already runs after every width change - the
    catch, the hit, and the four resets. One call site closes the overhang and the
    off-centre drift together, since both come from the ship being placed only
    when the cursor moves.
  - From: Game Loop Correctness

#### Found Issues

- [ ] The `minBoxWidth` comment credits the floor with three things a 0px ship
      does not do
  - **Issue**: `Script/script.js:22-25` says that without the floor the width
    "goes negative after that, leaving a ship that draws nothing, catches
    nothing and cannot finish the level". Measured against the pre-fix tree at
    `ca94e51`, with twelve mushrooms keeping the shields up and twelve
    asteroids planted on the ship: the width stops at 0 and never goes
    negative - after seven hits past the fifth, the inline style, the computed
    style and `$('#box').width()` all still read `0px`, because jQuery applies
    a relative `-=4px` by computing `0 - 4` and a negative width is rejected.
    A 0px ship still catches, too: `testCollision` asks for
    `block.left < ship.left < block.left + block.width`, a window the block's
    own 20px opens whatever the ship measures, and a space man planted 10px to
    the left of a 0px ship was collected - Men Left 20 to 19. Nineteen more
    driven home from 0px reached Level 2, so it finishes the level as well.
    "draws nothing" is the one clause of the four that holds. The floor itself
    is not in question: a ship nobody can see is unplayable whatever the
    collision maths says. What is wrong is the reason the comment gives a
    later reader for it, which names two consequences the code does not have
    and one it does.
  - **Goal**: Rewrite those four comment lines to the reason that holds - a 0px
    ship is invisible, and its catch window is the falling block's width rather
    than its own, so the player has nothing to aim with - and drop the "goes
    negative", "catches nothing" and "cannot finish the level" clauses.
    `CHANGELOG.md` carries the corrected wording already, written by the
    01-01-27 code review, so this is the comment catching up with it rather
    than a second judgement.
  - From: UI/UX Override - 01-01-27 game loop verification
- [ ] The hit branch sets the ship's width in an idiom the five sites around it
      do not use
  - **Issue**: `Script/script.js:126` writes
    `box.width(Math.max(minBoxWidth, box.width() - 4))`, while the catch branch
    three lines above it at `:119` and the four resets at `:148`, `:192`,
    `:225` and `:332` all write `$('#box').css('width', ...)`. The two forms
    agree only because `#box` carries no padding or border and `Normalize.css`
    leaves it `content-box`, which a reader has to establish before trusting
    that the six sites do the same thing. The same pair of branches also
    disagrees about the cached selector: `:126` uses `box`, declared at `:90`,
    and `:119` re-selects `$('#box')`, in adjacent arms of one `if`.
  - **Goal**: Put the six width sites in one idiom and on the cached `box`,
    which is what `syncBoxSize()` already reads. Nothing here needs a fresh
    `$('#box')`. No behaviour changes, so the thirteen checks the run asserted
    and the twenty-eight of the UI/UX run hold as they stand.
  - From: UI/UX Override - 01-01-27 game loop verification

## Page Load and Dependencies

Covers the document head, the scripts the page pulls in, and the metadata a
browser needs before anything is drawn. The aim is a page that loads over HTTPS
with nothing blocked and one copy of jQuery. All three of its items were queued
into `## Current` on 01-01-27: the jQuery decision, the filename that does not say
which version it holds, and the `<noscript>` message. Nothing is left here until
one of them sends something back.

## Game Loop Correctness

Covers the rules the game plays by, and the places where the state the script
keeps and the state the player sees have come apart. These are the items that
decide whether a game can be finished, restarted and scored correctly. Thirteen of
its items are finished and archived, the last five of them on 01-01-27, and the two
that were left - what a mid-game difficulty change should do to the running game,
and whether this project takes a test runner to pin the fixes with - were queued
into `## Current` the same day. Nothing is left here until one of them sends
something back.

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
- [ ] `control-scheme`: Move the ship with WASD or the arrow keys, and let the player pick which
  - **Issue**: The game binds one input and no other. The Play handler in
    `Script/script.js` runs `$('#other').off('mousemove').mousemove(...)`, which
    sets the ship's left offset straight from `event.pageX`, so the ship cannot
    be moved without a mouse held over the play area, and there is nowhere for a
    player to say which input they want to use.
  - **Goal**: Give the ship a keyboard path that reads both WASD and the arrow
    keys, moving it left and right by a fixed step while a key is held, and a
    control-scheme setting that says which input moves it. Put the setting in
    the `#button` block inside `#left`, beside the Easy, Hard and Extreme
    controls, where every other control already lives, and have the Play handler
    bind whichever scheme is selected. `Move the ship with the arrow keys` under
    **Input and Controls** is the arrow-key half of this and is finished by the
    same work.
  - **Done when**: With the keyboard scheme selected, A and the left arrow move
    the ship left, D and the right arrow move it right, and hovering the play
    area does not move it; switching the setting back restores hover control.

## Responsive Layout and UI/UX

Covers how the game is laid out and what it tells the player. The work here is
read in a browser rather than in a test, so items from this section are
verified by looking at the running page.

- [ ] Bring the scoreboard panel on screen at narrow widths
  - `#left` is absolutely positioned at `left: 510px` inside a `.game` fixed at
    750px wide. Below about 760px of viewport the score, shields, level and
    both control rows sit off the right edge.
  - Check it for reachability, not only for visibility. At 390px the controls
    do render, at x 540..780, and the 400px of overflow they sit in is on
    `documentElement` (`scrollWidth` 790) rather than on `body` (390), because
    `.game` is `position: absolute` and out of flow. Whether a browser pans to
    them from there is the browser's own choice: on 12-25-26 WebKit, Firefox
    and un-emulated Chromium did, and Chromium's mobile emulation did not by
    any means tried. So the panel being visible in a window narrowed to 390px
    is not the test - Play has to be operable at that width without the page
    having to pan to it.
- [ ] Size the play area from the viewport instead of a fixed 500x400
- [ ] Give the difficulty and Play/Stop controls a touch-sized hit area
  - They are 30px tall `div`s whose text is pulled up by a negative offset.
- [ ] Show the current level in the title bar
  - `#title` reads "Get to the Next Level" at every level and never changes.
- [ ] Give the game-over state a place of its own
  - It is appended into the score readout as `Score<br/>n<br/>GAME OVER`, which
    leaves the score and the state sharing one box.
- [ ] **User only**: `ui-design-pass`: The game page still looks like the 2014 original it was derived from
  - **Issue**: Nothing about how the page looks has been designed since the code
    was derived. `#left` in `style/style.css` is a flat black rectangle fixed at
    240x400, the five controls are bare `div`s whose selected state is six
    inline colours written by hand in each of the three difficulty handlers in
    `Script/script.js`, `#title` reads "Get to the Next Level" at every level,
    and the score, men left, level and shields readouts are white text on black
    with no grouping or hierarchy. The **Responsive Layout and UI/UX** items
    cover specific layout and wording defects; none of them covers the look.
  - **Goal**: Apply one visual pass across the heading, the play-area frame, the
    scoreboard panel and the five controls so the page reads as designed rather
    than assembled, and carry the selected-difficulty state on a CSS class
    instead of inline colours. The direction has to be settled before any of it
    is drawn, which is why this item is the owner's.
  - **Decide first**: Which visual direction the page takes. A sci-fi console
    treatment, dark panel with one accent colour and a display typeface, matches
    the artwork and the subject and is the largest change. A flat modern
    treatment, light panel with plain type and generous spacing, is the smallest
    change and the easiest to keep consistent. Keeping the black and white
    treatment and fixing only hierarchy, spacing and the control states is the
    third, and leaves the page recognisable.
  - **Done when**: The page is read in a browser at 1280px and at 390px and the
    heading, frame, panel and controls share one treatment, and no difficulty
    handler in `Script/script.js` sets a colour.

## Asset Weight and Performance

Covers what a visitor downloads before they can play, and the work the script
repeats while they do. Nothing here changes how the game behaves. The repeated
work the section was opened for - a `checkPNG()` call on every spawned block -
was settled on 12-30-26 by giving `style/style.css` sole ownership of the
artwork; both of those items are checked in `## Complete`, and what is left here
is download weight.

- [ ] Compress or replace the play-area background `Image/SpaceBattle.gif`
  - It is roughly 6 MB, and it is the background of `#other`, so it is
    downloaded before the play area can be drawn.
- [ ] Replace the README's `preview.gif` with something smaller
  - At roughly 11 MB it is the largest file in the repository, and it loads for
    anyone who opens the README.

## Code Structure and Maintainability

Covers the shape of `Script/script.js`: what it declares, what it repeats, and
how much has to be read to make a change safely. Behaviour stays as it is.

- [ ] Pull the duplicated spawn setup into one function
  - The level-up branch inside `testCollision` carries its own copy of
    `fallBlock` and of the good and bad spawn timers, which the Play handler
    also defines. A change to spawning has to be made in both.
  - The one way the two copies differed - the Play handler's four timers called
    `checkPNG()` and the level-up branch's two did not - was closed on 12-30-26
    by removing that call from the script altogether, so the duplication is now
    the whole of what is left to settle here.
- [ ] Toggle a class for the selected difficulty
  - Each of the three handlers sets six colours by hand across all three
    buttons, which is the same nine lines written three times.
- [ ] Gather the tuning numbers into one config object
  - `limit`, `limitBad`, `limitUgly`, `limitUgliest`, `speed`, `lives` and
    `boxLeft` are declared together and then adjusted from five places, with the
    per-difficulty values written inline in each handler. `mouseoff` was one of
    them until 01-01-27, when the mousemove handler started reading half the ship's
    own width instead.
    `baseSpeed`, `baseLimit` and `baseLimitBad` were added on 12-26-26 to hold
    the values a new game starts from, so each of those three numbers now lives
    in two variables that have to be assigned together. `boxWidth` joined them on
    12-27-26, holding the ship's starting width for the four resets that put it
    back, and it is the one of them that also has to be kept in step with
    `style/style.css`, which draws `#box` at the same width.
    `minSpeed`, `minLimit` and `minLimitBad` joined them on 12-29-26, holding
    the floors the level-up decrements stop at, so `speed`, `limit` and
    `limitBad` each now live in three variables - the current value, the base a
    new game returns to, and the floor - which have to be read together to know
    what the game plays at. `minBoxWidth` joined them on 01-01-27 as the floor an
    asteroid hit leaves the ship at, so `boxWidth` is now a pair as well.
- [ ] Put the script under `'use strict'`
  - Worth doing after the globals above are declared, since strict mode is what
    stops the next one being added. They are, as of 01-01-27, so nothing blocks
    this now: the file already parses clean under strict mode.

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
- [ ] **User only**: `readme-intro-gif`: Remake the README preview clip with an illustrated sci-fi intro
  - **Issue**: `preview.gif` is a raw screen capture of a game in progress with
    no opening, no titling and nothing that says what the game is about, and the
    README links it under "Game Preview" as the only thing a visitor sees before
    clicking through to play. At roughly 11 MB it is also the largest file in
    the repository.
  - **Goal**: Remake the clip so it opens on a title sequence whose text is
    drawn as a sci-fi illustration of the game's characters, the spaceman and
    the ship, rather than set as plain type, with the gameplay capture after it.
    Build it in After Effects with the `adobe-after-effects-scripting` skill,
    and export it small enough that `Replace the README's preview.gif with
    something smaller` under **Asset Weight and Performance** is finished by the
    same work. The illustration and the look of the intro are the owner's to
    make, which is why this item is theirs.
  - **Done when**: The README's "Game Preview" clip opens on the illustrated
    title and then shows gameplay, and the file is a fraction of its current
    11 MB.

## User Feedback

Feedback from this repository's `.user-feedback` inbox that no other section
of the roadmap holds, each item rewritten as work a run can do. This project
is in dated mode, so completing an item here applies no version update.

- [ ] `game-mode-ideas`: Write 16 ideas for new game modes
  - **Issue**: The game has one mode and no name for it. `Script/script.js`
    plays the same rules at every level: 20 men to collect, asteroids and red
    mushrooms to avoid, five shields to start, a level-up each time `boxLeft`
    reaches zero, and a clock that counts up with nothing to reach. Easy, Hard
    and Extreme change three numbers and nothing else, so there is no second way
    to play and nothing written down that proposes one.
  - **Goal**: Write 16 game mode ideas to `docs/game-modes.md`, each naming what
    the player is trying to do, what ends the mode, which of the existing pieces
    it reuses (the four block types, the shield count, the men-left counter, the
    clock, the three difficulty settings) and what it would need that the game
    does not have yet. They are a shortlist to choose from, so they have to
    differ from each other in their rules rather than in their difficulty.
  - **Done when**: `docs/game-modes.md` holds 16 distinct modes and each can be
    read and understood without the game open.
- [ ] `asset-ideas`: Write 13 ideas for new game assets
  - **Issue**: Every image the game draws is in `Image/`, and the set has not
    grown since the code was derived: one ship, one spaceman, one rock, one
    mushroom, one bad mushroom, one play-area background, a logo and a favicon,
    the five drawn on the ship and the falling blocks being SVGs set in
    `style/style.css`, each with its PNG alternative commented out beside it,
    which is the one place to switch it. There is one background for the whole
    game and one sprite per block type, so nothing in the repository proposes
    what a second set would hold.
  - **Goal**: Write 13 asset ideas to `docs/asset-ideas.md`, each naming what it
    is, which element it would be drawn on (`#box`, `.newBlock`, `.badBlock`,
    `.lifeBlock`, `.noLifeBlock`, `#other` or `#frame`), the size and format it
    needs to sit beside the existing set, and what it would change about how the
    game reads. Making the assets is the owner's; this item is the list they
    would be made from.
  - **Done when**: `docs/asset-ideas.md` holds 13 distinct assets and each names
    the element it belongs on and the size and format it has to be.
- [ ] **User only**: `four-new-levels`: Four levels with a target, a background and artwork of their own
  - **Issue**: Levels are endless and identical. The level-up branch in
    `testCollision` in `Script/script.js` raises `level`, grants a shield, puts
    `boxLeft` back to 20 and decrements `speed`, `limit` and `limitBad` each
    time 20 men are collected, so level 7 differs from level 1 only in how fast
    the blocks fall. The background is one image set on `#other` in
    `style/style.css` and never changes, the block artwork is the same five
    files at every level, and the clock counts up with nothing to reach.
  - **Goal**: Build four levels, each ending when a target is reached rather
    than when 20 men are collected, the target being a time or a score according
    to the game mode in force, and each drawing its own background and its own
    block artwork. The code half is a level definition read by both the Play
    handler and the level-up branch, holding that level's target, background and
    artwork in place of the three numbers those paths decrement today. The
    artwork half is four backgrounds and their block sets, which only the owner
    can make, which is why this item is theirs. Which mode makes a level timed
    or scored comes from `game-mode-ideas` under **User Feedback**, so that item
    is settled first.
  - **Done when**: Playing through shows four levels in turn, each drawing its
    own background and blocks, and each ending on its own target rather than on
    20 men collected.
- [ ] `model-improvement-ideas`: Write 8 improvement ideas read off the game rather than taken from the roadmap
  - **Issue**: Each of the roadmap's sections was written for a defect somebody
    found or a want somebody stated, so nothing in `TODO.md` comes from reading
    the game whole and saying what it most needs. There is no list of
    improvements that nobody asked for.
  - **Goal**: Read `index.html`, `style/style.css` and `Script/script.js`, play
    the published page, and write 8 improvement ideas to
    `docs/improvement-ideas.md`, chosen by whoever works the item rather than
    taken from the roadmap or from the feedback inbox. Each idea says what it
    changes, why the game is better for it, and roughly what it would cost to
    build. An idea that duplicates an open `TODO.md` item does not count towards
    the 8.
  - **Done when**: `docs/improvement-ideas.md` holds 8 ideas, none of them
    already open in `TODO.md`, each with its reason and its rough cost.

## Complete

> 15 earlier items in `TODO-archive.md`, newest last.

- [x] Set the artwork from CSS and leave it there
  - `style/style.css` already set the ship's and each block's background image,
    and `checkPNG()` re-set the same five from script when `usePNG` was on -
    from paths written `../Image/...`, which an inline style resolves against
    `index.html` at the repository root rather than against the stylesheet, so
    with the flag on the artwork was removed rather than swapped.
  - Settled on 12-30-26: the stylesheet is the one owner of every background
    image the game draws, and the PNG alternative stays beside each SVG there
    as a comment, which is the one place to switch it.
  - From: Asset Weight and Performance
- [x] A falling block under the cursor stops the ship from following the mouse
  - **Issue**: Play binds the mousemove handler to `#other`, but a block is
    cloned into `#inner` as a sibling of `#other` rather than a child of it, and
    paints above it. While the cursor sits over a block, `#other` never receives
    the event, so the ship holds its last position until the cursor clears the
    block. Shown on 12-29-26 with a 40px block parked under the cursor at the
    opening level on Easy: a move onto that point left the ship where it was,
    and the same move with the block gone carried it there. It is not from the
    12-29-26 work - the same probe behaves identically against `HEAD`, and it
    needs no level-up to appear - but the decrement floors make it easier to
    meet, since a frame at the floor values holds a median of 17 to 21 blocks
    against the 9 to 16 of the opening level.
  - **Goal**: Give `.newBlock`, `.badBlock`, `.lifeBlock` and `.noLifeBlock`
    `pointer-events: none` in `style/style.css`, so a block cannot take a mouse
    event the play area needs. Nothing reads a click or a hover on a block:
    `collisionBox` runs on a 10ms timer and compares positions, never events.
    Confirmed on 12-29-26 by applying that one rule at runtime - the ship
    followed the cursor onto the parked block, and a block dropped on the ship
    was still collected.
  - From: UI/UX Override - 12-29-26 scoreboard opening values and decrement floors
- [x] `usePNG` at 1 does not swap the artwork, it removes it
  - **Issue**: Every image path the script sets is written `../Image/...` -
    `Script/script.js:145` and `:330-334` - but a URL in an inline style
    resolves against the document, not against the stylesheet, and the document
    is `index.html` at the repository root. `../Image/` is therefore one level
    above the page, where no such folder exists, while the same paths are
    correct in `style/style.css` because that file does sit in `style/`.
    `index.html:6` and `:15` show the document's own form, `Image/...`. So with
    `usePNG` set to `1` at `:3`, `checkPNG()` runs on ready and replaces five
    working backgrounds with five that do not load, and the elements fall back
    to their `background-color`: `#box` and `.badBlock` are `transparent`
    (`style/style.css`), so the spacecraft and every asteroid become invisible
    from the first frame, and `.newBlock` becomes a plain `#add123` square. The
    same branch also disagrees with itself - `:145` paints the ship with
    `logo.png` where `checkPNG()` paints it with `SpaceShip.png` - and the two
    spawn timers the level-up branch recreates (`:163-177`) omit the
    `checkPNG()` call the Play handler's four make (`:265`, `:275`, `:285`,
    `:295`), so from level 2 on a good or bad block is only reached by a later
    `lifedropBox` or `nolifedropBox` tick, 10000ms and 5000ms apart, while a
    block lives `speed` ms. Pre-existing and not from the 12-29-26 work:
    `usePNG` ships at `0`, so `checkPNG()` returns on its first comparison and
    nothing differs today. Found while reading the level-up branch the
    decrement floors were added to. Two open items under **Asset Weight and
    Performance** describe this code as working - `Stop calling checkPNG()
    once per spawned block` says it "re-sets five background images across
    every matching element", and `Set the artwork from CSS and leave it there`
    says `checkPNG()` "overrides the same five from script when `usePNG` is
    on" - and neither is true as written.
  - **Goal**: Give the artwork one owner rather than correcting six paths and
    adding a seventh call site. `Set the artwork from CSS and leave it there`
    already proposes it; this is the correctness reason for doing it rather
    than only a tidiness one. Whichever way it is settled, correct the two item
    descriptions above, and leave the two spawn setups doing the same thing -
    see `Pull the duplicated spawn setup into one function` under **Code
    Structure and Maintainability**.
  - From: UI/UX Override - 12-29-26 scoreboard opening values and decrement floors
- [x] An open item still describes `checkPNG()` and `usePNG` as live code
  - **Issue**: The `asset-ideas` item under **User Feedback** describes each
    image as "an SVG with a PNG beside it that `checkPNG()` swaps in when
    `usePNG` is set". The 12-30-26 work removed the flag, the function and all
    five of its call sites, so nothing in `Script/script.js` sets artwork and
    neither name exists in the repository. That item's **Goal** is to write
    `docs/asset-ideas.md`, so a run working it from this description would
    publish a docs page naming a function the code does not have. The 12-29-26
    finding did ask for the stale descriptions to be corrected, but it named
    only the two **Asset Weight and Performance** items, which this run
    corrected as it completed them; this third one was not named and was missed.
  - **Goal**: Replace that clause with what the stylesheet now does - each image
    is an SVG in `style/style.css` with the PNG alternative beside it as a
    comment, which is the one place to switch it. Change nothing else about the
    item: the `asset-ideas` term, its place under **User Feedback** and its
    **Goal** and **Done when** lines stay exactly as they are, since
    `.user-feedback/marked.md` lists the item by that term.
  - From: Code Review Override - 12-30-26 stale artwork description
- [x] Stop the collision timer on Stop and on game over
  - `collisionBox` starts when the page loads and runs every 10ms for the life
    of the tab. The Stop handler clears the four spawn timers and the clock,
    and leaves this one running.
  - From: Game Loop Correctness
- [x] Floor the ship width so repeated hits cannot shrink it away
  - Nothing stops `width` going to zero or below after enough asteroid hits.
  - From: Game Loop Correctness
- [x] **Edge Clamp**: Hold the ship inside the play area
  - The mousemove handler sets the ship's offset straight from `event.pageX`,
    so the cursor carries it past either edge of the frame.
  - From: Game Loop Correctness
- [x] Reset `mouseoff` and the shield count together
  - `mouseoff` shifts by one on every catch and every hit to keep the widening
    ship under the cursor. The value 13 is written out in five places - the
    declaration, and the level-up, game-over, Stop and Play paths - and nothing
    ties it to the width arithmetic it compensates for, so the two are held in
    step by hand.
  - From: Game Loop Correctness
- [x] Keep the chosen difficulty after Stop and game over
  - Both paths call `$('#easy').click()`, so a player who picked Extreme is
    returned to Easy without asking.
  - From: Game Loop Correctness
- [x] Declare the interval handles instead of leaking them onto `window`
  - The 12-25-26 run declared `dropBox`, `baddropBox`, `lifedropBox`,
    `nolifedropBox` and `myCounter` so that clearing one before the first game
    cannot throw. `collisionBox` was the sixth and the one handle left that
    became a global.
  - Finished on 01-01-27 by `Stop the collision timer on Stop and on game over`,
    which had to hold that handle to clear it: it is declared with the other five
    and assigned by the Play handler. No assignment in the script reaches an
    undeclared name now, and the file parses clean under `'use strict'`, which is
    what the item was asking for.
  - From: Code Structure and Maintainability
