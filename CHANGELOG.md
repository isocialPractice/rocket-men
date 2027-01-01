# Changelog

> Release mode: dated - this project does not publish versions, tags, or releases.

All notable changes to Rocket Men are recorded here, newest first, keyed by the date
the work was applied.

## [01.01.2027]

### Fixed

- The collision loop now runs only while a game is running. `collisionBox` was created
  when the page loaded and compared the ship against every `.col` element every 10ms for
  the life of the tab, and neither Stop nor game over cleared it, though both clear the
  four spawn timers and the clock. On a freshly loaded page, and after Stop or game over,
  a block that reached the ship was still collected: the score, the shields and the ship's
  width all moved in a game nobody had started. Play now starts the loop and Stop and game
  over clear it, alongside the timers they already cleared. The handle is declared with
  the other five rather than leaking to the global scope, and the loop body is a named
  `checkCollisions` that Play schedules.
- An asteroid can no longer shrink the ship away. Each hit took 4px off `#box` with
  nothing stopping it, so five hits from the opening 20px reached 0 - reachable in any
  game where mushrooms keep the shield count up - and left a ship the browser drew at no
  width, which a player can neither see nor aim. The width stopped there rather than
  going negative, and a 0px ship still collided over the falling block's own width, so
  what was lost was the ship, not the game. A hit now floors the width at `minBoxWidth`,
  4px, one hit's worth, so the ship stays drawn at an edge the player can aim from.
- The cursor can no longer carry the ship out of the play area. The `mousemove` handler
  set the ship's offset straight from `event.pageX`, so the ship followed the cursor past
  either edge of the frame and sat outside it on the white page. The handler now holds the
  ship between the left edge of `#other` and its right edge less the ship's own width.
- Stop and game over keep the difficulty the player chose. Both called `$('#easy').click()`,
  which painted Easy green and rewrote `baseSpeed`, `baseLimit` and `baseLimitBad` with
  Easy's numbers, so a player who picked Extreme was returned to Easy without asking and
  the next game was slower than the green button beside it claimed. Neither path touches
  the difficulty now: the three handlers are the only things that paint those buttons, and
  Play already restores the tuning numbers from the three base values, which no level-up
  writes to.

### Changed

- The ship is centred on the cursor from its own width rather than from a hand-kept
  offset. `mouseoff` opened at 13, shifted by one on every catch and every hit, and was
  written back to 13 in five separate places - the declaration and the level-up, game
  over, Stop and Play paths - with nothing tying any of it to the 10px a catch adds to the
  ship or the 4px a hit takes off, so the cursor drifted off the ship as a game went on.
  The handler now takes half the collision rectangle's own width, which `syncBoxSize`
  already holds in step with the drawn ship, and the variable and all five resets are
  gone.

### Verified

- All five were asserted from a throwaway Playwright driver of thirteen checks: a block
  planted on the ship before any Play, after Stop and after game over is not collected
  while one planted during a game is, ten mushrooms followed by twenty asteroids never
  take the width below 4px, the cursor sits within 2px of the ship's centre at the opening
  20px and again at 60px after four catches, the ship holds at each edge of the frame with
  the cursor driven past it, Extreme stays green after both Stop and game over, and the
  game started after a Stop spawns at Extreme's 300ms rather than Easy's 450ms, measured
  from a MutationObserver over 2.6s. It passes thirteen of thirteen against these files,
  three runs running, and two of thirteen against the same files at the previous commit -
  the two that pass there being the controls that a block is collected during a game and
  that five asteroids end it. The driver is not committed: whether this project takes a
  test runner at all is still open under **Game Loop Correctness**.

## [12.31.2026]

### Changed

- The roadmap item that lists the ideas for new artwork no longer describes removed
  code. Its summary of the existing set still said each image was "an SVG with a PNG
  beside it that `checkPNG()` swaps in when `usePNG` is set", and the 12-30-26 entry
  above removed that flag, that function and all five of its call sites. It now says
  what the repository does: the five images the game draws on moving elements are SVGs
  set in `style/style.css`, each with its PNG alternative commented out beside it. The
  item is a list to write a documentation page from, so the stale clause would have
  been published naming a function the game does not have.

## [12.30.2026]

### Fixed

- A falling block under the cursor no longer stops the ship from following the mouse.
  Play binds the `mousemove` handler to `#other`, and a block is cloned into `#inner` as
  a sibling of `#other` rather than a child of it, so it paints above the play area and
  took the hit test for itself. While the cursor sat over a block, `#other` never
  received the event and the ship held its last position until the cursor cleared it.
  The four block classes now carry `pointer-events: none`, so a block cannot take a
  mouse event the play area needs. Nothing reads a click or a hover on a block -
  collision is a 10ms timer comparing positions, never an event - and a block dropped on
  the ship is still collected. A driver that parks a 40px block of each kind under the
  cursor fails against the previous commit, where the ship does not move at all, and
  passes here, where it lands at the cursor.

### Changed

- The stylesheet is now the one owner of every background image the game draws. Every
  image path the script set was written `../Image/...`, but a URL in an inline style
  resolves against the document, and the document is `index.html` at the repository
  root - one level above where the script put it. The same paths are correct in
  `style/style.css`, which does sit in `style/`. So the `usePNG` flag, set to `1`,
  replaced five working backgrounds with five that load nothing: `#box` and `.badBlock`
  are `transparent`, so the spacecraft and every asteroid went invisible from the first
  frame, and `.newBlock` fell back to a plain green square. The branch also disagreed
  with itself, painting the ship `logo.png` on a level-up where `checkPNG()` painted it
  `SpaceShip.png`, and the two spawn timers the level-up branch recreates never made the
  call the Play handler's four made on every tick. Rather than correct six paths and add
  two more call sites, the flag, the function, its five call sites and the level-up
  branch's own paint are gone; the PNG alternative stays beside each SVG in
  `style/style.css` as a comment, which is the one place to switch it. Nothing visible
  changes today - the flag shipped at `0`, so the function returned on its first
  comparison - and the six spawn setups now agree with each other.

## [12.29.2026]

### Fixed

- The scoreboard reads right from the first painted frame, however the load falls out.
  The 12-28-26 entry below made the ready handler draw all five readouts from the
  variables, and left `index.html` carrying the old `Men Left 0`, `Level 0`, `Shields 0`
  and `<br>00` for the frames before that handler runs. Those two are a frame apart and
  the first paint does not always arrive second: over three samples of 12 loads at
  1280px the markup's zeros were still standing when the frame was taken on 3, then 4,
  then 2 of the 12, and on a document served in eight chunks, which is what a slow
  connection does to it, they held 30 of the 56 painted frames, about half a second. The
  markup now opens at the same numbers the script declares - `Score 0`, `Men Left 20`,
  `Level 1`, `Shields 5` and a one-line `0 0` clock - so whichever side of the race
  wins, the panel says one thing. The handler keeps its writes and stays the one source
  the panel is drawn from. The clock also stops halving in height as the handler lands,
  55px to 28px, which was the markup's `<br>00` being a blank line and then a number
  where the handler writes one line.
- A long game no longer flattens into instant blocks. Every level-up took 100ms off the
  fall time and 10ms off each of the two spawn intervals with nothing bounding them, so
  from Extreme's 3000, 300 and 300 all three reached 0 on the thirtieth level-up, and
  the level-up after that took them negative. At 0 a block animates over no time at all
  and the bundled jQuery runs the whole tween on the first tick, so it appeared at the
  top of the frame and was removed again without ever falling, while the two spawn
  timers dropped to the 4ms a nested timer is clamped to and buried the collision loop
  in clones. Hard reached the same state at level 36 and Easy at level 41. The three
  decrements now stop at a fall time of 1000ms and spawn intervals of 150ms, reached at
  level 21 on Extreme, 26 on Hard and 36 on Easy. A level-up past those floors raises
  the level, the shield and the men left as it always did; the tuning numbers hold, so
  the game settles at its fastest instead of running out the bottom of them.

## [12.28.2026]

### Fixed

- The scoreboard a freshly loaded page shows is now drawn from the variables the game
  plays by. `index.html` hard-coded the opening panel as `Men Left 0`, `Level 0` and
  `Shields 0` while `Script/script.js` declared 20 men, level 1 and 5 shields, so three
  of the five readouts disagreed with the state in force and `Level 0` named a level
  the game has no code for. The ready handler now writes the score, men left, level and
  shields beside the clock line it already wrote, so the declarations are the one place
  the panel is drawn from. `index.html` keeps its own copy of each number, which the
  handler overwrites once the document is ready.
- A level-up no longer leaves the Men Left readout reading 0. The branch put `boxLeft`
  back to 20 and refreshed the level and shields, but never the readout drawn from it,
  so from the moment a level was won the panel said no men were required and stayed
  wrong until the next catch, when it jumped to 19 and skipped 20 altogether. The
  readout is now written beside the other two.

### Changed

- Extreme drops asteroids every 300ms rather than every 350ms, so the threat rate rises
  with the setting a player picks instead of staying flat across the top two. Hard and
  Extreme both dropped asteroids every 350ms and differed only in the good-block rate,
  350 against 300, and the fall time, 3500 against 3000 - which handed an Extreme player
  more men to catch at exactly the threat Hard offered. The asteroid interval now reads
  500, 350 and 300 across Easy, Hard and Extreme.
- Easy stays the difficulty a fresh page starts on. The 12-27-26 entry below made a fresh
  page play what its green Easy button claims; what it left open was whether Easy is the
  right landing place for a first-time player. It is: it is the gentlest of the three and
  still not trivially survivable, costing an automated catcher four of five shields to
  finish level 1, and leaving it there keeps the highlighted button honest. Recorded here
  because nothing in the code changed for it.

## [12.27.2026]

### Fixed

- A freshly loaded page now plays at the Easy rates its green Easy button claims.
  `style/style.css` drew `#easy` green from the moment the page loaded, but no
  difficulty handler had run, so the game played on the declarations in
  `Script/script.js`: good and bad blocks both every 300ms, against
  Easy's 450 and 500. That is Extreme's good-block rate with a bad-block rate faster
  than any of the three difficulties offers, so the first game anyone played was the
  hardest one on the page while the panel read Easy. The three declarations are now
  Easy's own 450, 500 and 4000, which `baseLimit`, `baseLimitBad` and `baseSpeed` are
  read from, so the highlighted button and the numbers in force agree before anything
  is clicked.
- The first game of a session no longer starts on a narrower ship than the page drew.
  `style/style.css` set `#box` to 25px while the level-up, game-over, Stop and Play
  resets all put it back to 20px, so the first step the instructions give, load the
  page and click Play, took a fifth off the catcher and off the collision rectangle
  read from it before a block had fallen. The stylesheet now draws the ship at 20px,
  one block wide, and the four resets read a single `boxWidth` declaration instead of
  writing the number out four times.

## [12.26.2026]

### Fixed

- Clicking Play without clicking Stop first now starts a genuinely new game. The
  handler put the score, men left, level, shields and the clock back, but left the ship
  at whatever width the last game had grown it to, and left the fall speed and the two
  spawn intervals wherever the level-ups had decremented them. An 85px ship was carried
  into a panel reading Level 1, and a fresh Extreme game ran at a 290ms good-block
  interval instead of 300ms. Play now puts the ship back the way Stop already did, and
  restores the fall speed and both spawn intervals from the difficulty last chosen, so
  the decrements a level-up makes no longer carry into the next game. Stop and game over
  still return the difficulty itself to Easy, which is a separate open item.
- Each Play click no longer binds another `mousemove` handler to the play area. The
  binding was made inside the Play handler and never cleared, so the count rose with
  every click - seven handlers after seven clicks - and every mouse move ran the whole
  stack. Nothing looked wrong, because each copy set the same offset.

## [12.25.2026]

### Added

- `charset` and `viewport` meta tags in `index.html`. The document carried no `<meta>`
  tags at all, so a phone rendered the page at desktop width and scaled it down.

### Removed

- The remote jQuery tag in `index.html` that loaded over `http://`. The published site
  is HTTPS, so the tag was blocked as mixed content and left a console error. The
  bundled `Script/jquery-latest.js` already defines `$` before `Script/script.js` runs.

### Fixed

- The game now ends when shields fall past zero, not only on exactly zero. A bad
  mushroom takes two shields at once, so one remaining shield landed on -1 and the
  equality test never matched - the game ran on with a negative shield count. The
  readout settles on 0 rather than showing a negative number.
- Clicking Play with a game already running no longer doubles the spawn rate. The
  handler clears the four spawn timers and the clock, and removes the blocks still
  falling, before starting the new game.
- A new game started with Play now begins at zero on the clock. The handler cleared the
  clock's timer but left its value, so a game whose score, men left, level and shields all
  read fresh carried on from the last game's time.
- The collision rectangle is read from the drawn ship instead of being tracked with its
  own arithmetic. A catch widened the element by 10px and the rectangle by 5, and a hit
  narrowed them by 4 and 3, so hits and catches drifted away from what the player saw.
- Clicking Stop before the first Play no longer throws. The interval handles that the Stop
  and Play handlers clear are now declared, where reading one before the first game
  raised a `ReferenceError`.
