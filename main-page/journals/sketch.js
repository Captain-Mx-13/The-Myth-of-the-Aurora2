let img;

function setup() {
  img = await
    loadImage("/assets/logoDithered.png");
  createCanvas(400, 400);

  background(220);
  image(img, 0, 0);
}