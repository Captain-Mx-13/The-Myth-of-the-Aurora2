let = canvas;
let = mySound;

 async function setup() {
  canvas = createCanvas(400, 200);
  canvas.parent("sketch-holder");
  noStroke();
  background(55);

  mySound = await loadSound('/assets/Aurora2_mix.wav')
}

function draw() {
  // blue base circle and rectangle
  fill(80, 103, 125);
  rect(150, 30, 230, 140);
  circle(75, 100, 70);

  // white ring for circle and rect
  fill(200);
  circle(75, 100, 50);
  rect(160, 40, 210, 120);

  //blue top layer for circle and rect
  fill(80, 103, 125);
  circle(75, 100, 40);
  rect(165, 45, 200, 110);

  //text
  fill(200);
  textSize(30);
  text('1 to Listen', 190, 110);
}

// sound plays when 1 is pressed
function keyPressed() {
  if (key === '1') {
     if(mySound.isPlaying()) {
      mySound.stop();
     }
    else {
      mySound.start();
     }
  }
}