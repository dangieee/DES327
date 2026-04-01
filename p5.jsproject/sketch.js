let state = "start";
let arrowX = 50;

let objX = 100;
let objY = 200;
let objSize = 80;

let peekgreetingImg;
let showingImg;
let hugImg;
let music;

function preload() {
  peekgreetingImg = loadImage("images/peekgreeting.png");
  showingImg = loadImage("images/showing.png");
  hugImg = loadImage("images/hug.png");

  music = loadSound("sounds/music.mp3")
}

function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(240, 230, 255);

  if (state === "start") {
    drawStart();
  } else if (state === "object") {
    drawObjectScreen();
  } else if (state === "loading") {
    drawLoading();
  } else if (state === "done") {
    drawDone();
  }
}

//start screen
function drawStart() {
  textAlign(CENTER, CENTER);
  textSize(15);
  imageMode(CENTER);
  let imgWidth = 420;
  let imgHeight = 300;
  image(peekgreetingImg, width / 2, height - imgHeight / 2, imgWidth, imgHeight);

  text("Hey! I know we're far from each other, but I want you to click me", width / 2, height / 2);
}

//object screen
function drawObjectScreen() {
  textAlign(CENTER);
  textSize(18);
  text("I miss you! Here's a heart from me to you. Click it", width / 2, 50);

  drawHeart(objX, objY);
  imageMode (CENTER);
  image(showingImg, objX + 120, objY, 120, 120);
}

// loading screen
function drawLoading() {
  textAlign(CENTER);
  textSize(18);
  text("Press → for a suprise", width / 2, 50);

  // line path
  stroke(200);
  line(50, 200, width - 50, 200);

  // arrow
  drawArrow(arrowX, 200);
}

// last screen
function drawDone() {
  textAlign(CENTER);
  textSize(30);
  text("a hug from me to you💖", width / 2, 60);
    imageMode(CENTER);
    image(hugImg, width / 2, height / 2, 250, 250);
} 

// heart clickable object

function drawHeart(x, y) {
  fill(255, 100, 150);
  noStroke();

  beginShape();
  vertex(x, y);
  bezierVertex(x - 30, y - 30, x - 60, y + 20, x, y + 60);
  bezierVertex(x + 60, y + 20, x + 30, y - 30, x, y);
  endShape();
}

// arrow
function drawArrow(x, y) {
  fill(100);
  noStroke();

  triangle(x, y, x - 15, y - 10, x - 15, y + 10);
}

// mouse click
function mousePressed() {
  if (!music.isPlaying()) {
    music.loop(); // plays continuously
  }

  if (state === "start") {
    state = "object";
  } else if (state === "object") {
    let d = dist(mouseX, mouseY, objX, objY);
    if (d < objSize / 2) {
      state = "loading";
    }
  }
}

// key press
function keyPressed() {
  if (state === "loading") {
    if (keyCode === RIGHT_ARROW) {
      arrowX += 20;

      if (arrowX >= width - 50) {
        state = "done";
      }
    }
  }
}