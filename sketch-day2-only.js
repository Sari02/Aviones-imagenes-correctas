// =============================================================================
// sketch-day2-only.js — DAYS 1 + 2 (steering: A / W / D)
// =============================================================================
// In index.html: <script src="./sketch-day2-only.js"></script>
// Full game: sketch.js
// =============================================================================

const characterOptions = [
  { name: "Red Falcon", imagePath: "assets/avionred.png" },
  { name: "Orange Comet", imagePath: "assets/avionorange.png" },
  { name: "Green Arrow", imagePath: "assets/aviongreen.png" },
];
let planeImages = [];
let fondoImg;
let backgroundScrollY = 0;
const backgroundScrollSpeed = 2;
let selectedCharacterIndex = 0;

function preload() {
  for (let i = 0; i < characterOptions.length; i++) {
    planeImages[i] = loadImage(characterOptions[i].imagePath);
  }
  fondoImg = loadImage("assets/fondo.png");
}

const GAME_STATE = { PLAYING: "playing" };
let gameState = GAME_STATE.PLAYING;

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
