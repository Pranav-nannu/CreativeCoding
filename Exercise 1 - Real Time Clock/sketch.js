function setup() {
  createCanvas(windowWidth, windowHeight);
  angleMode(DEGREES);
}
function draw() {
  background(18, 20, 35);
  
  translate(width / 2, height / 2);
  
  let hr = hour() % 12;
  let mn = minute();
  let sc = second();
  
  let hrAngle = map(hr + mn / 60, 0, 12, 0, 360);
  let mnAngle = map(mn + sc / 60, 0, 60, 0, 360);
  let scAngle = map(sc, 0, 60, 0, 360);
  
  noStroke();
  
  for (let i = 300; i > 0; i -= 20) {
    fill(80, 120, 255, 8);
    ellipse(0, 0, i);
  }
  
  stroke(255, 255, 255, 80);
  strokeWeight(10);
  noFill();
  ellipse(0, 0, 320);

  push();
  rotate(hrAngle - 90);

  fill(255, 200, 150);
  noStroke();
  ellipse(160, 0, 20);

  pop();
  
  stroke(180, 220, 255, 100);
  strokeWeight(6);
  ellipse(0, 0, 240);

  push();
  rotate(mnAngle - 90);

  fill(180, 220, 255);
  noStroke();
  ellipse(120, 0, 16);

  pop();
  
  stroke(150, 255, 220, 120);
  strokeWeight(3);
  ellipse(0, 0, 160);

  push();
  rotate(scAngle - 90);

  fill(150, 255, 220);
  noStroke();
  ellipse(80, 0, 10);

  pop();
  
  fill(255, 255, 255, 30);
  stroke(255, 255, 255, 50);
  strokeWeight(1);
  ellipse(0, 0, 90);
  
  fill(255);
  noStroke();
  textAlign(CENTER);
  textSize(32);

  text(
    nf(hour(), 2) + ":" +
    nf(mn, 2) + ":" +
    nf(sc, 2),
    0,
    10
  );
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}