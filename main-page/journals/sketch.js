let img;

async function setup() {
  img = await
  loadImage('/assets/smallDithered.png');
  createCanvas(400, 400);

  image(img, 80, 40);
}