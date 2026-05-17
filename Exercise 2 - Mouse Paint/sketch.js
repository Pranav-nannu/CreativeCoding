let brushType = 0;
let currentColor = 0;

let eraserSize = 20;

let colors = [
  [255, 80, 120],
  [80, 180, 255],
  [120, 255, 180],
  [255, 200, 80],
  [180, 120, 255],
  [255, 255, 255]
];

function setup() {
  createCanvas(windowWidth, windowHeight);
  background(18);

  hideColorBar();
}

function draw() {

  if (mouseIsPressed && brushType !== 0) {

    if (brushType === 1) inkBrush();
    if (brushType === 2) smoothRibbon();
    if (brushType === 3) orbitBrush();
    if (brushType === 4) bloomBrush();
    if (brushType === 5) vectorBrush();
    if (brushType === 6) elasticBrush();
    if (brushType === 7) symmetryBrush();
    if (brushType === 8) spiralBrush();
    if (brushType === 9) eraserBrush();
  }
}

function inkBrush() {
  stroke(...colors[currentColor], 180);
  strokeWeight(random(2, 6));
  line(mouseX, mouseY, pmouseX, pmouseY);

  stroke(...colors[currentColor], 40);
  strokeWeight(10);
  line(mouseX, mouseY, pmouseX, pmouseY);
}

function smoothRibbon() {
  stroke(...colors[currentColor]);
  strokeWeight(2);

  let dx = mouseX - pmouseX;
  let dy = mouseY - pmouseY;

  for (let i = 0; i < 5; i++) {
    line(
      mouseX + sin(frameCount * 0.1 + i) * 10,
      mouseY + cos(frameCount * 0.1 + i) * 10,
      mouseX - dx * i * 0.2,
      mouseY - dy * i * 0.2
    );
  }
}

function orbitBrush() {
  noFill();
  stroke(...colors[currentColor], 200);

  for (let i = 0; i < 6; i++) {
    let angle = frameCount * 0.05 + i;

    let x = mouseX + cos(angle) * 15;
    let y = mouseY + sin(angle) * 15;

    circle(x, y, 6);
  }
}

function bloomBrush() {
  noStroke();

  for (let i = 0; i < 5; i++) {
    fill(...colors[currentColor], 40);

    circle(
      mouseX + random(-10, 10),
      mouseY + random(-10, 10),
      random(10, 30)
    );
  }
}

function vectorBrush() {
  stroke(...colors[currentColor]);
  strokeWeight(3);

  line(mouseX, mouseY, pmouseX, pmouseY);
}

function elasticBrush() {
  stroke(...colors[currentColor]);
  strokeWeight(2);
  noFill();

  let offset = sin(frameCount * 0.2) * 10;

  line(
    mouseX + offset,
    mouseY - offset,
    pmouseX,
    pmouseY
  );
}

function symmetryBrush() {
  stroke(...colors[currentColor]);
  strokeWeight(3);

  line(mouseX, mouseY, pmouseX, pmouseY);
  line(width - mouseX, mouseY, width - pmouseX, pmouseY);
  line(mouseX, height - mouseY, pmouseX, height - pmouseY);
}

function spiralBrush() {
  noFill();
  stroke(...colors[currentColor]);
  strokeWeight(2);

  beginShape();

  for (let a = 0; a < 360; a += 20) {
    let r = a * 0.1;

    let x = mouseX + cos(a + frameCount) * r;
    let y = mouseY + sin(a + frameCount) * r;

    vertex(x, y);
  }

  endShape();
}

function eraserBrush() {

  stroke(18); // background color
  strokeWeight(eraserSize);

  line(mouseX, mouseY, pmouseX, pmouseY);
}

function setBrush(type) {
  brushType = type;
  showColorBar();
}

function setColor(index) {
  currentColor = index;
  hideColorBar();
}

function clearCanvas() {
  background(18);
}

function showColorBar() {
  document.getElementById("colorbar").style.display = "flex";
}

function hideColorBar() {
  document.getElementById("colorbar").style.display = "none";
}

function mouseWheel(event) {

  if (brushType === 9) {

    eraserSize += -event.delta * 0.05;
    eraserSize = constrain(eraserSize, 5, 80);
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}