// =============================================================================
// sketch-day3-only.js — DAYS 1–3 (+ timer, progress, finish, WIN, R to restart)
// =============================================================================
// In index.html: <script src="./sketch-day3-only.js"></script>
// Full game: sketch.js
// =============================================================================

const characterOptions = [
  { name: "Red Falcon", imagePath: "assets/avionred.png" },
  { name: "Orange Comet", imagePath: "assets/avionorange.png" },
  { name: "Green Arrow", imagePath: "assets/aviongreen.png" },
];
let planeImages = [];
let gameOverImg;
let restartImg;
let fondoFinImg;
let fondoImg;
let backgroundScrollY = 0;
const backgroundScrollSpeed = 2;
let selectedCharacterIndex = 0;

function preload() {
  for (let i = 0; i < characterOptions.length; i++) {
    planeImages[i] = loadImage(characterOptions[i].imagePath);
  }
  gameOverImg = loadImage("assets/gameOver.png");
  restartImg = loadImage("assets/restart.png");
  fondoFinImg = loadImage("assets/fondoFin.png");
  fondoImg = loadImage("assets/fondo.png");
}

const GAME_STATE = {
  PLAYING: "playing",
  WIN: "win",
};

let gameState = GAME_STATE.PLAYING;

let player = null;
const laneLeft = 120;
const laneRight = 680;
const finishDistance = 8000;
let distanceTravelled = 0;
let startTime = 0;
let elapsedTime = 0;

const baseSpeed = 4.5;
let currentSpeed = baseSpeed;

function setup() {
  createCanvas(800, 500);
  rectMode(CENTER);
  textAlign(CENTER, CENTER);
  startNewGame();
}

function draw() {
  if (gameState === GAME_STATE.WIN) {
    drawEndScreen(true);
    return;
  }

  drawBackground();

  if (gameState === GAME_STATE.PLAYING) {
    updateGame();
    drawGame();
  }
}

function updateGame() {
  elapsedTime = (millis() - startTime) / 1000;
  handleInput();
  distanceTravelled += currentSpeed;

  if (distanceTravelled >= finishDistance) {
    gameState = GAME_STATE.WIN;
  }
}

function handleInput() {
  const horizontalSpeed = 6;
  const verticalSpeed = 4;
  if (keyIsDown(65)) player.x -= horizontalSpeed;
  if (keyIsDown(68)) player.x += horizontalSpeed;
  if (keyIsDown(87)) {
    player.y -= verticalSpeed;
  } else {
    player.y += 1.4;
  }
  player.x = constrain(player.x, laneLeft + player.w / 2, laneRight - player.w / 2);
  player.y = constrain(player.y, 50, height - 50);
}

function drawGame() {
  drawTrack();
  drawPlayer();
  drawHUD();
}

function drawScrollingBackground(img) {
  backgroundScrollY += backgroundScrollSpeed;
  const tileH = (img.height / img.width) * width;
  if (backgroundScrollY >= tileH) {
    backgroundScrollY -= tileH;
  }

  imageMode(CORNER);
  let y = -backgroundScrollY;
  while (y < height) {
    image(img, 0, y, width, tileH);
    y += tileH;
  }
}

function drawBackground() {
  drawScrollingBackground(fondoImg);
}

function drawTrack() {
  // laneLeft / laneRight still limit movement; fondo.png is the visible background.
}

function createPlayer() {
  player = {
    x: width / 2,
    y: height - 70,
    w: 55,
    h: 28,
    img: planeImages[selectedCharacterIndex],
  };
}

function drawPlayer() {
  imageMode(CENTER);
  image(player.img, player.x, player.y, player.w, player.h);
}

function drawHUD() {
  noStroke();
  fill(0, 0, 0, 110);
  rect(width / 2, 25, width, 50);
  fill(255);
  textSize(14);
  textAlign(LEFT, CENTER);
  text(`Time: ${elapsedTime.toFixed(2)} s`, 15, 24);
  text(`Speed: ${currentSpeed.toFixed(1)}`, 160, 24);
  const progress = constrain(distanceTravelled / finishDistance, 0, 1);
  text(`Progress: ${Math.floor(progress * 100)}%`, 300, 24);
  textAlign(CENTER, CENTER);
}

function drawEndScreen(isWin) {
  imageMode(CORNER);
  image(fondoFinImg, 0, 0, width, height);
  imageMode(CENTER);

  if (!isWin) {
    image(gameOverImg, width / 2, 95, 320, 100);
  }

  fill(255);
  textAlign(CENTER, CENTER);
  textSize(32);
  text(isWin ? "You Landed Safely!" : "Plane Destroyed!", width / 2, isWin ? 120 : 165);
  textSize(18);
  text(`Your time: ${elapsedTime.toFixed(2)} s`, width / 2, isWin ? 165 : 210);
  textSize(14);
  textAlign(LEFT, CENTER);
  const restartLabel = "Press R to play again";
  const iconSize = 40;
  const gap = 10;
  const labelW = textWidth(restartLabel);
  const startX = width / 2 - (iconSize + gap + labelW) / 2;
  imageMode(CENTER);
  image(restartImg, startX + iconSize / 2, 360, iconSize, iconSize);
  fill(255);
  text(restartLabel, startX + iconSize + gap, 360);
  textAlign(CENTER, CENTER);
}

function keyPressed() {
  if (gameState === GAME_STATE.WIN) {
    if (key === "r" || key === "R") {
      startNewGame();
    }
  }
}

function startNewGame() {
  createPlayer();
  distanceTravelled = 0;
  startTime = millis();
  elapsedTime = 0;
  currentSpeed = baseSpeed;
  gameState = GAME_STATE.PLAYING;
}
