// =============================================================================
// sketch-day1-only.js — DAY 1 ONLY (then copy forward and add day 2, 3, …)
// =============================================================================
// In index.html: <script src="./sketch-day1-only.js"></script>
// This file: sky, lane, plane, gentle drift, race distance, speed in HUD.
// Full game with all teaching comments: sketch.js
// =============================================================================

const GAME_STATE = { PLAYING: "playing" };
let gameState = GAME_STATE.PLAYING;

let fondoImg;
let backgroundScrollY = 0;
const backgroundScrollSpeed = 2;

function preload() {
  fondoImg = loadImage("assets/fondo.png");
}

let player = null;
const laneLeft = 120;
const laneRight = 680;
let distanceTravelled = 0;

const baseSpeed = 4.5;
let currentSpeed = baseSpeed;

function setup() {
  createCanvas(800, 500);
  rectMode(CENTER);
  textAlign(CENTER, CENTER);
  startNewGame();
}

function draw() {
  drawBackground();
  if (gameState === GAME_STATE.PLAYING) {
    updateGame();
    drawGame();
  }
}

function updateGame() {
  handleInput();
  distanceTravelled += currentSpeed;
}

function handleInput() {
  player.y += 0.8;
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
    color: "#e63946",
  };
}

function drawPlayer() {
  noStroke();
  fill(player.color);
  rect(player.x, player.y, player.w, player.h, 6);
  fill("#f8f9fa");
  triangle(
    player.x,
    player.y - player.h / 2 - 10,
    player.x - 8,
    player.y - player.h / 2,
    player.x + 8,
    player.y - player.h / 2
  );
}

function drawHUD() {
  noStroke();
  fill(0, 0, 0, 110);
  rect(width / 2, 25, width, 50);
  fill(255);
  textSize(14);
  textAlign(LEFT, CENTER);
  text(`Distance: ${Math.floor(distanceTravelled)}`, 15, 24);
  text(`Speed: ${currentSpeed.toFixed(1)}`, 220, 24);
  textAlign(CENTER, CENTER);
}

function startNewGame() {
  createPlayer();
  distanceTravelled = 0;
  currentSpeed = baseSpeed;
  gameState = GAME_STATE.PLAYING;
}
