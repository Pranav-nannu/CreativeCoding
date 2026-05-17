let state = "menu"; 

let p1Score = 0;
let p2Score = 0;

let winner = "";

let waitStart = 0;
let waitTime = 0;

function setup() {
  createCanvas(windowWidth, windowHeight);

  textAlign(CENTER, CENTER);
  rectMode(CENTER);
}

function draw() {

  background(15);

  if (state === "menu") {
    drawMenu();
  }

  if (state === "wait") {
    drawWait();
  }

  if (state === "go") {
    drawGame();
  }

  if (state === "roundWin") {
    drawRoundWin();
  }

  if (state === "result") {
    drawResult();
  }
}

function drawMenu() {

  fill(255);

  textSize(60);
  text("⚡ REACTION DUEL ⚡", width / 2, height * 0.2);

  fill(225);

  textSize(20);

  text(
    "HOW TO PLAY\n" +
    "Player 1 → Press A\n" +
    "Player 2 → Press L\n\n" +
    "Wait until the GREEN GO signal appears.\n" +
    "First player to react wins the round.\n\n" +
    "First player to reach 5 points wins the game.\n\n" +
    "Press SPACE to start",
    width / 2,
    height / 2
  );
}

function drawWait() {

  fill(255);

  textSize(30);
  text("Get Ready...", width / 2, height / 2);

  drawScores();

  if (millis() - waitStart > waitTime) {
    state = "go";
  }
}

function drawGame() {

  drawScores();

  fill(0, 255, 100);

  textSize(100);
  text("GO!", width / 2, height / 2);
}

function drawRoundWin() {

  drawScores();

  fill(255, 200, 0);

  textSize(50);
  text(winner, width / 2, height / 2);
}

function drawResult() {

  background(10);

  fill(255);

  textSize(60);
  text(winner, width / 2, height / 2 - 40);

  fill(180);

  textSize(24);
  text("Press R to restart", width / 2, height / 2 + 60);
}

function drawScores() {

  fill(255);

  textSize(30);

  text("Player 1", width * 0.2, 60);
  text("Player 2", width * 0.8, 60);

  textSize(50);

  text(p1Score, width * 0.2, 120);
  text(p2Score, width * 0.8, 120);
}

function keyPressed() {

  if (state === "menu" && key === " ") {
    startRound();
  }

  if (state === "go") {

    if (key === "a" || key === "A") {

      p1Score++;

      checkWin("PLAYER 1 WINS THE ROUND!");
    }

    if (key === "l" || key === "L") {

      p2Score++;

      checkWin("PLAYER 2 WINS THE ROUND!");
    }
  }

  if (state === "result" && (key === "r" || key === "R")) {
    resetGame();
  }
}

function startRound() {

  state = "wait";

  waitStart = millis();

  waitTime = random(1000, 3000);
}

function checkWin(roundWinner) {

  winner = roundWinner;

  state = "roundWin";

  if (p1Score >= 5) {

    winner = "🏆 PLAYER 1 WINS THE GAME!";
    state = "result";

    return;
  }

  if (p2Score >= 5) {

    winner = "🏆 PLAYER 2 WINS THE GAME!";
    state = "result";

    return;
  }

  setTimeout(() => {

    startRound();

  }, 1200);
}

function resetGame() {

  p1Score = 0;
  p2Score = 0;

  winner = "";

  state = "menu";
}

function windowResized() {

  resizeCanvas(windowWidth, windowHeight);
}