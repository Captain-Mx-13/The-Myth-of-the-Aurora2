let = canvas;

function setup() {
  canvas = createCanvas(400, 200);
  canvas.parent("sketch-holder");
  noStroke();
  background(55);
}

function draw() {
  fill(80, 103, 125);
  rect(150, 30, 230, 140);
  circle(75, 100, 70);

  fill(200);
  circle(75, 100, 50);
  rect(160, 40, 210, 120);

  fill(80, 103, 125);
  circle(75, 100, 40);
  rect(165, 45, 200, 110);
}