// =============================================================================
// sketch-day5-only.js — DAYS 1–5 (+ gold coins = 3 second speed boost)
// =============================================================================
// In index.html: <script src="./sketch-day5-only.js"></script>
// Full game: sketch.js
// =============================================================================

const characterOptions = [
  { name: "Red Falcon", imagePath: "assets/avionred.png" },
  { name: "Orange Comet", imagePath: "assets/avionorange.png" },
  { name: "Green Arrow", imagePath: "assets/aviongreen.png" },
];
let planeImages = [];
let birdImg;
let dieSound;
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
  birdImg = loadImage("assets/icons8-pato-volador-100.png");
  dieSound = loadSound("assets/die.mp3");
  gameOverImg = loadImage("assets/gameOver.png");
  restartImg = loadImage("assets/restart.png");
  fondoFinImg = loadImage("assets/fondoFin.png");
  fondoImg = loadImage("assets/fondo.png");
}

const GAME_STATE = {
  PLAYING: "playing",
  GAME_OVER: "game_over",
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
let speedPenaltyTimer = 0;
let boostTimer = 0;

let birds = [];
let birdSpawnTimer = 0;
let birdHits = 0;

let coins = [];
let coinSpawnTimer = 0;

function setup() {
  createCanvas(800, 500);
  rectMode(CENTER);
  textAlign(CENTER, CENTER);
  startNewGame();
}

function draw() {
  if (gameState === GAME_STATE.GAME_OVER) {
    drawEndScreen(false);
    return;
  }

  if (gameState === GAME_STATE.WIN) {
    drawEndScreen(true);
    return;
  }

  drawBackground();

  if (gameState === GAME_STATE.PLAYING) {
    updateGame();
    drawGame();
    return;
  }

}

function updateGame() {
  elapsedTime = (millis() - startTime) / 1000;
  handleInput();
  updateSpeedEffects();
  distanceTravelled += currentSpeed;

  spawnEntities();
  updateEntities();
  checkCollisions();
  cleanupEntities();

  if (distanceTravelled >= finishDistance) {
    gameState = GAME_STATE.WIN;
  }
}

function updateSpeedEffects() {
  if (boostTimer > 0) boostTimer--;
  if (speedPenaltyTimer > 0) speedPenaltyTimer--;

  currentSpeed = baseSpeed;
  if (speedPenaltyTimer > 0) {
    currentSpeed = baseSpeed * 0.6;
  }
  if (boostTimer > 0) {
    currentSpeed = baseSpeed * 1.8;
  }
}

function spawnEntities() {
  birdSpawnTimer++;
  coinSpawnTimer++;

  if (birdSpawnTimer >= 60) {
    birdSpawnTimer = 0;
    birds.push({
      x: laneLeft - 30,
      y: random(80, height - 120),
      w: 28,
      h: 18,
      vx: random(3.5, 5.5),
    });
  }

  if (coinSpawnTimer >= 130) {
    coinSpawnTimer = 0;
    coins.push({
      x: random(laneLeft + 40, laneRight - 40),
      y: -20,
      size: 20,
      vy: random(2.4, 3.4),
    });
  }
}

function updateEntities() {
  for (let i = 0; i < birds.length; i++) {
    birds[i].x += birds[i].vx;
  }
  for (let i = 0; i < coins.length; i++) {
    coins[i].y += coins[i].vy;
  }
}

function setGameOver() {
  if (gameState === GAME_STATE.GAME_OVER) return;
  gameState = GAME_STATE.GAME_OVER;
  dieSound.play();
}

function checkCollisions() {
  for (let i = birds.length - 1; i >= 0; i--) {
    if (isCollidingRect(player, birds[i])) {
      birds.splice(i, 1);
      birdHits++;
      speedPenaltyTimer = 90;
    }
  }

  for (let i = coins.length - 1; i >= 0; i--) {
    if (isCollidingCircleRect(coins[i], player)) {
      coins.splice(i, 1);
      boostTimer = 180;
    }
  }

  if (birdHits >= 4) {
    setGameOver();
  }
}

function cleanupEntities() {
  birds = birds.filter((b) => b.x < laneRight + 50);
  coins = coins.filter((c) => c.y < height + 30);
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
  drawEntities();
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

function drawEntities() {
  for (let i = 0; i < birds.length; i++) {
    imageMode(CENTER);
    image(birdImg, birds[i].x, birds[i].y, birds[i].w, birds[i].h);
  }
  for (let i = 0; i < coins.length; i++) {
    fill("#ffd166");
    stroke("#b08900");
    strokeWeight(2);
    ellipse(coins[i].x, coins[i].y, coins[i].size, coins[i].size);
  }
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
  text(`Bird hits: ${birdHits}/4`, 300, 24);
  text(`Boost: ${boostTimer > 0 ? "ON" : "OFF"}`, 450, 24);
  const progress = constrain(distanceTravelled / finishDistance, 0, 1);
  text(`Progress: ${Math.floor(progress * 100)}%`, 600, 24);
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

function isCollidingRect(a, b) {
  return (
    abs(a.x - b.x) * 2 < a.w + b.w &&
    abs(a.y - b.y) * 2 < a.h + b.h
  );
}

function isCollidingCircleRect(circleObj, rectObj) {
  const cx = circleObj.x;
  const cy = circleObj.y;
  const r = circleObj.size / 2;
  const rx = rectObj.x - rectObj.w / 2;
  const ry = rectObj.y - rectObj.h / 2;
  const rw = rectObj.w;
  const rh = rectObj.h;
  const nearestX = constrain(cx, rx, rx + rw);
  const nearestY = constrain(cy, ry, ry + rh);
  const dx = cx - nearestX;
  const dy = cy - nearestY;
  return dx * dx + dy * dy < r * r;
}

function keyPressed() {
  if (gameState === GAME_STATE.GAME_OVER || gameState === GAME_STATE.WIN) {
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
  speedPenaltyTimer = 0;
  boostTimer = 0;
  birdHits = 0;
  birds = [];
  coins = [];
  birdSpawnTimer = 0;
  coinSpawnTimer = 0;
  gameState = GAME_STATE.PLAYING;
}
