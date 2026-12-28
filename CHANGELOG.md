# Changelog

> Release mode: dated - this project does not publish versions, tags, or releases.

All notable changes to Rocket Men are recorded here, newest first, keyed by the date
the work was applied.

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
