$(document).ready(function () {
 //style/style.css owns every background image the game draws - the ship, the
 //play area and the four block classes - and carries the PNG alternative beside
 //each SVG as a comment. Nothing in this file sets artwork.
 //sets the variables
 var sec = 0;
 var min = 0;
 //limit, limitBad and speed are declared as Easy's own numbers, since style.css
 //draws #easy green before any difficulty handler has run
 var limit = 450;
 var limitBad = 500;
 var limitUgly = 10000;
 var limitUgliest = 5000;
 var speed = 4000;
 var score = 0;
 var boxLeft = 20;
 var level = 1;
 var lives = 5;
 //the width a new game's ship starts at, read by all four resets below;
 //style/style.css draws #box at the same width
 var boxWidth = '20px';
 //the narrowest an asteroid hit may leave the ship. Each hit takes 4px off, so
 //without a floor the opening 20px reaches 0 on the fifth hit and goes negative
 //after that, leaving a ship that draws nothing, catches nothing and cannot
 //finish the level.
 var minBoxWidth = 4;
 //the tuning numbers a new game starts from, rewritten whenever a difficulty is chosen
 var baseSpeed = speed;
 var baseLimit = limit;
 var baseLimitBad = limitBad;
 //the floors the per-level decrements stop at. Without them a long game takes
 //all three to 0 and then negative - from Extreme's 3000, 300 and 300 that is
 //the thirtieth level-up - where fallBlock animates over 0ms and jQuery runs
 //the whole tween on the first tick, so a block appears at the top of the frame
 //and is removed again without ever falling, while the two spawn timers drop to
 //the 4ms a nested timer is clamped to and flood the collision loop with clones.
 //At these values a block still crosses the frame in a second and each spawn
 //timer stays well clear of that clamp.
 var minSpeed = 1000;
 var minLimit = 150;
 var minLimitBad = 150;
 //interval handles, declared so clearing one before the first game cannot throw
 var myCounter;
 var dropBox;
 var baddropBox;
 var lifedropBox;
 var nolifedropBox;
 var collisionBox;


 //sets the dificulty by changing the variables
 $('#easy').click(function () {
  speed = baseSpeed = 4000;
  limit = baseLimit = 450;
  limitBad = baseLimitBad = 500;
  $('#easy').css('background-color', 'green');
  $('#easy').css('color', 'white');
  $('#hard').css('background-color', 'white');
  $('#hard').css('color', 'black');
  $('#extreme').css('background-color', 'white');
  $('#extreme').css('color', 'black');

 });

 $('#hard').click(function () {
  speed = baseSpeed = 3500;
  limit = baseLimit = 350;
  limitBad = baseLimitBad = 350;
  $('#easy').css('background-color', 'white');
  $('#easy').css('color', 'black');
  $('#hard').css('background-color', 'green');
  $('#hard').css('color', 'white');
  $('#extreme').css('background-color', 'white');
  $('#extreme').css('color', 'black');
 });

 $('#extreme').click(function () {
  speed = baseSpeed = 3000;
  limit = baseLimit = 300;
  //asteroids come faster here than at Hard's 350ms, so the threat rate rises
  //with the setting rather than staying flat across the top two
  limitBad = baseLimitBad = 300;
  $('#easy').css('background-color', 'white');
  $('#easy').css('color', 'black');
  $('#hard').css('background-color', 'white');
  $('#hard').css('color', 'black');
  $('#extreme').css('background-color', 'green');
  $('#extreme').css('color', 'white');
 });
 var box = $("#box");
 var boxSize = {
  height: box.height(),
  width: box.width()
 };
 //keeps the collision rectangle the same width as the drawn ship
 function syncBoxSize() {
  boxSize.width = box.width();
 }
 //sets the timer
 $('#bottom').html(min + " " + sec);
 //draws the rest of the panel from the declarations above, so a freshly loaded
 //page reports the state the game is actually in
 $('#score').html('Score<br/>' + score);
 $('#boxLeft').html('Men Left<br/>' + boxLeft);
 $('#level').html('Level<br/>' + level);
 $('#lives').html('Shields<br/>' + lives);
 //colision in the game																	
 function testCollision(position1, size1, position2, size2, el) {
  if (((position1.left + size1.width) > position2.left)
   && ((position1.top + size1.height) > position2.top)
   && ((position2.left + size2.width) > position1.left)
   && ((position2.top + size2.height) > position1.top)) {
   if (el.hasClass('newBlock')) {
    score++;
    boxLeft--;
    $('#score').html('Score<br/>' + score);
    $('#boxLeft').html('Men Left<br/>' + boxLeft);
    el.remove();
    $('#box').css("width", "+=10px");
    syncBoxSize();
   } else if (el.hasClass('badBlock')) {
    score--;
    lives--;
    $('#score').html('Score<br/>' + score);
    el.remove();
    box.width(Math.max(minBoxWidth, box.width() - 4));
    syncBoxSize();
    $('#lives').html('Shields<br/>' + lives);
   } else if (el.hasClass('lifeBlock')) {
    lives += 2;
    el.remove();
    $('#lives').html('Shields<br/>' + lives);
   } else if (el.hasClass('noLifeBlock')) {
    lives -= 2;
    el.remove();
    $('#lives').html('Shields<br/>' + lives);
   }
   if (boxLeft === 0) {
    level++;
    //a level-up past the floors still raises the level, the shield and the men
    //left; the three tuning numbers hold where they are, so the game settles at
    //its fastest rather than running out the bottom of them
    speed = Math.max(minSpeed, speed - 100);
    limit = Math.max(minLimit, limit - 10);
    limitBad = Math.max(minLimitBad, limitBad - 10);
    lives++;
    boxLeft = 20;
    $('#box').css('width', boxWidth);
    syncBoxSize();
    $('#level').html('Level<br/>' + level);
    $('#lives').html('Shields<br/>' + lives);
    $('#boxLeft').html('Men Left<br/>' + boxLeft);
    clearInterval(dropBox);
    clearInterval(baddropBox);
    $('#other').css('width', '100%');
    //calls function again
    function fallBlock(el) {
     el.animate({
      'top': '90%'
     }, speed, function () {
      $(this).remove();
     });
    }

    dropBox = setInterval(function () {
     var new_block = $('.good').clone().addClass('newBlock').addClass('col').removeClass('good').css({
      top: '-5px',
      left: Math.floor(Math.random() * 95) + "%"
     }).insertAfter($('.good'));
     fallBlock(new_block);
    }, limit);
    //inserts the bad bricks		
    baddropBox = setInterval(function () {
     var badBlock = $('.bad').clone().addClass('badBlock').addClass('col').removeClass('bad').css({
      top: '-5px',
      left: Math.floor(Math.random() * 95) + "%"
     }).insertAfter($('.bad'));
     fallBlock(badBlock);
    }, limitBad);
   }
   if (lives <= 0) {
    //a double hit can take the count past zero - the panel reads no shields left
    lives = 0;
    $('#lives').html('Shields<br/>' + lives);
    clearInterval(myCounter);
    clearInterval(dropBox);
    clearInterval(baddropBox);
    clearInterval(lifedropBox);
    clearInterval(nolifedropBox);
    clearInterval(collisionBox);
    $('#bottom').html(min + "          " + sec);
    $('#box').css('width', boxWidth);
    $('#score').html('Score<br/>' + score + '<br/>GAME OVER');
    $('.col').remove();
    syncBoxSize();
    //the difficulty the player chose stays chosen: only the three handlers paint
    //those buttons, and Play restores the tuning numbers from baseSpeed, baseLimit
    //and baseLimitBad, which no level-up touches
    min = 0;
    sec = 0;
    $('#other').css('width', '100%');
   }
  }
 }
 //starts the game
 $('#start').click(function () {
  //clears whatever the last game left running, so a second Play cannot double the spawn rate
  clearInterval(myCounter);
  clearInterval(dropBox);
  clearInterval(baddropBox);
  clearInterval(lifedropBox);
  clearInterval(nolifedropBox);
  clearInterval(collisionBox);
  $('.col').remove();
  //resets variables
  score = 0;
  boxLeft = 20;
  level = 1;
  lives = 5;
  //every level-up decrements these, so a new game starts from the chosen difficulty again
  speed = baseSpeed;
  limit = baseLimit;
  limitBad = baseLimitBad;
  //the ship kept the width the last game left it, which Stop and game over already put back
  $('#box').css('width', boxWidth);
  syncBoxSize();
  //Stop and game over both zero the clock, so a new game started with Play does too
  min = 0;
  sec = 0;
  $('#bottom').html(min + "          " + sec);
  $('#score').html('Score<br/>' + score);
  $('#lives').html('Shields<br/>' + lives);
  //detects collision
  $('#level').html('Level<br/>' + level);
  $('#boxLeft').html('Men Left<br/>' + boxLeft);
  //sets the box catcher movement - unbound first, or every Play would add another copy.
  //Half the collision rectangle's own width centres the ship on the cursor at whatever
  //width the catches and hits have left it, so nothing has to be held in step by hand;
  //the two edges keep it inside the play area, which a raw pageX carries it out of.
  $('#other').off('mousemove').mousemove(function (event) {
   var area = $('#other');
   var leftEdge = area.offset().left;
   var rightEdge = leftEdge + area.width() - boxSize.width;
   $('#box').offset({
    left: Math.max(leftEdge, Math.min(rightEdge, event.pageX - (boxSize.width / 2)))
   });
  });
  // clock timer

  myCounter = setInterval(function () {
   if (sec < 59) {
    sec += 1;
    $('#bottom').html(min + "          " + sec);
   } else {
    min += 1;
    sec -= 59;
    $('#bottom').html(min + "          " + sec);
   }
  }, 1000);

  function fallBlock(el) {
   el.animate({
    'top': '90%'
   }, speed, function () {
    $(this).remove();
   });
  }
  //inserts new good blocks

  dropBox = setInterval(function () {
   var new_block = $('.good').clone().addClass('newBlock').addClass('col').removeClass('good').css({
    top: '-5px',
    left: Math.floor(Math.random() * 95) + "%"
   }).insertAfter($('.good'));
   fallBlock(new_block);
  }, limit);
  //inserts the bad bricks		

  baddropBox = setInterval(function () {
   var badBlock = $('.bad').clone().addClass('badBlock').addClass('col').removeClass('bad').css({
    top: '-5px',
    left: Math.floor(Math.random() * 95) + "%"
   }).insertAfter($('.bad'));
   fallBlock(badBlock);
  }, limitBad);
  //inserts the lives blocks

  lifedropBox = setInterval(function () {
   var lifeBlock = $('.ugly').clone().addClass('lifeBlock').addClass('col').removeClass('ugly').css({
    top: '-5px',
    left: Math.floor(Math.random() * 95) + "%"
   }).insertAfter($('.ugly'));
   fallBlock(lifeBlock);
  }, limitUgly);
  //inserts the no lives blocks

  nolifedropBox = setInterval(function () {
   var noLifeBlock = $('.ugliest').clone().addClass('noLifeBlock').addClass('col').removeClass('ugliest').css({
    top: '-5px',
    left: Math.floor(Math.random() * 95) + "%"
   }).insertAfter($('.ugliest'));
   fallBlock(noLifeBlock);
  }, limitUgliest);
  //compares the ship against every falling block. Started here and cleared by Stop
  //and by game over, so it no longer runs for the life of the tab over a frame with
  //nothing in it
  collisionBox = setInterval(checkCollisions, 10);
 });

 function checkCollisions() {
  $('.col').each(function () {
   var new_blockSize = {
    height: $(this).height(),
    width: $(this).width()
   };

   // calls the function
   testCollision(box.position(), boxSize, $(this).position(), new_blockSize, $(this));
  });
 }
 //stops the game
 $('#stop').click(function () {
  min = 0;
  sec = 0;
  clearInterval(myCounter);
  clearInterval(dropBox);
  clearInterval(baddropBox);
  clearInterval(lifedropBox);
  clearInterval(nolifedropBox);
  clearInterval(collisionBox);
  $('#bottom').html(min + "          " + sec);
  $('#box').css('width', boxWidth);
  //Stop leaves the chosen difficulty chosen, green and in force for the next Play
  syncBoxSize();
  $('.col').remove();
  $('#other').css('width', '100%');
 });
});