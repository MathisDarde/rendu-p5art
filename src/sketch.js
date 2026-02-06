/* mathis dardé - Genuary Full Collection */

let currentSketchIndex = -1;
let sketches = [];
let w = 520;
let h = 520;

// Variables globales pour certains sketches
let jan21_ball = { x: 100, y: 100, dx: 3, dy: 2 };
let jan25_pos = { x: 260, y: 260 };
let jan28_scroll = 0;

function setup() {
  createCanvas(w, h);

  // Initialisation de la liste des sketches
  sketches = [
    { name: "Jan 1: V/H Lines Only", setup: jan1_setup, draw: jan1_draw },
    { name: "Jan 2: Layers on Layers", setup: jan2_setup, draw: jan2_draw },
    { name: "Jan 3: 42 Lines", setup: jan3_setup, draw: jan3_draw },
    { name: "Jan 4: Black on Black", setup: jan4_setup, draw: jan4_draw },
    { name: "Jan 5: Isometric Art", setup: jan5_setup, draw: jan5_draw },
    { name: "Jan 6: Primitive Landscape", setup: jan6_setup, draw: jan6_draw },
    { name: "Jan 7: Not for Art", setup: jan7_setup, draw: jan7_draw },
    { name: "Jan 8: One Million", setup: jan8_setup, draw: jan8_draw },
    { name: "Jan 9: Transport Seat", setup: jan9_setup, draw: jan9_draw },
    { name: "Jan 10: TAU Only", setup: jan10_setup, draw: jan10_draw },
    { name: "Jan 11: Impossible", setup: jan11_setup, draw: jan11_draw },
    { name: "Jan 12: Subdivision", setup: jan12_setup, draw: jan12_draw },
    { name: "Jan 13: Triangles Only", setup: jan13_setup, draw: jan13_draw },
    { name: "Jan 14: Black & White", setup: jan14_setup, draw: jan14_draw },
    { name: "Jan 15: Rug Design", setup: jan15_setup, draw: jan15_draw },
    { name: "Jan 16: Gen Palette", setup: jan16_setup, draw: jan16_draw },
    { name: "Jan 17: Pi=4", setup: jan17_setup, draw: jan17_draw },
    { name: "Jan 18: Wind", setup: jan18_setup, draw: jan18_draw },
    { name: "Jan 19: Op Art", setup: jan19_setup, draw: jan19_draw },
    { name: "Jan 20: Gen Architecture", setup: jan20_setup, draw: jan20_draw },
    { name: "Jan 21: Collision", setup: jan21_setup, draw: jan21_draw },
    { name: "Jan 22: Gradients Only", setup: jan22_setup, draw: jan22_draw },
    { name: "Jan 23: Brutalism", setup: jan23_setup, draw: jan23_draw },
    { name: "Jan 24: Circles Only", setup: jan24_setup, draw: jan24_draw },
    { name: "Jan 25: One Line", setup: jan25_setup, draw: jan25_draw },
    { name: "Jan 26: Symmetry", setup: jan26_setup, draw: jan26_draw },
    { name: "Jan 27: No Random/Noise", setup: jan27_setup, draw: jan27_draw },
    { name: "Jan 28: Infinite Scroll", setup: jan28_setup, draw: jan28_draw },
    { name: "Jan 29: Grid Design", setup: jan29_setup, draw: jan29_draw },
    { name: "Jan 30: Abstract Map", setup: jan30_setup, draw: jan30_draw },
    { name: "Jan 31: Pixel Sort", setup: jan31_setup, draw: jan31_draw },
  ];

  let selector = document.getElementById("sketch-selector");
  sketches.forEach((s, i) => {
    let opt = document.createElement("option");
    opt.value = i;
    opt.innerText = s.name;
    selector.appendChild(opt);
  });

  selector.addEventListener("change", (e) => {
    currentSketchIndex = parseInt(e.target.value);
    resetAndRun();
  });

  resetAndRun();
}

function resetAndRun() {
  randomSeed(millis());
  noiseSeed(millis());
  background(255);
  if (currentSketchIndex === -1) original_setup();
  else sketches[currentSketchIndex].setup();
}

function draw() {
  if (currentSketchIndex !== -1) {
    sketches[currentSketchIndex].draw();
  }
}

function keyPressed() {
  if (key === " ") saveCanvas("genuary_" + (currentSketchIndex + 1), "svg");
  if (key.toLowerCase() === "f")
    saveCanvas("genuary_" + (currentSketchIndex + 1), "png");
}

// --- ORIGINAL ---
function original_setup() {
  background(0);
  translate(width / 2, height * 0.95);
  drawFractalBranch(0, -1, 135, 10, 110);
}
function drawFractalBranch(angle, dir, len, minLen, spread) {
  if (len < minLen) return;
  push();
  rotate(angle);
  stroke(200, 120, 255, 180);
  line(0, 0, 0, -len);
  translate(0, -len);
  let nextLen = len * 0.75;
  drawFractalBranch(angle + 0.4, -dir, nextLen, minLen, spread);
  drawFractalBranch(angle - 0.4, -dir, nextLen, minLen, spread);
  pop();
}

// --- JAN 1 A 31 (Version compressée pour l'espace) ---

function jan1_setup() {
  background(255);
  for (let i = 0; i < 100; i++) {
    let x = random(w),
      y = random(h);
    if (random() > 0.5) line(x, 0, x, h);
    else line(0, y, w, y);
  }
}
function jan1_draw() {}

function jan2_setup() {
  background(240);
  noStroke();
  for (let i = 0; i < 15; i++) {
    fill(random(255), 50);
    beginShape();
    vertex(0, h);
    for (let x = 0; x <= w; x += 20)
      vertex(x, h - i * 30 - noise(x * 0.01, i) * 100);
    vertex(w, h);
    endShape(CLOSE);
  }
}
function jan2_draw() {}

function jan3_setup() {
  background(255);
  for (let i = 0; i < 42; i++) line(i * 12, 0, w - i * 12, h);
}
function jan3_draw() {}

function jan4_setup() {
  background(0);
  noStroke();
  for (let i = 0; i < 100; i++) {
    fill(random(15));
    rect(random(w), random(h), random(50), random(50));
  }
}
function jan4_draw() {}

function jan5_setup() {
  background(220);
  for (let x = 0; x < 10; x++)
    for (let y = 0; y < 10; y++)
      drawIso(150 + x * 20 - y * 20, 150 + x * 10 + y * 10, 20, random(20, 80));
}
function drawIso(x, y, s, h_) {
  fill(255);
  quad(x, y, x + s, y - s / 2, x, y - s, x - s, y - s / 2);
  fill(150);
  quad(x, y, x - s, y - s / 2, x - s, y - s / 2 + h_, x, y + h_);
  fill(100);
  quad(x, y, x + s, y - s / 2, x + s, y - s / 2 + h_, x, y + h_);
}
function jan5_draw() {}

function jan6_setup() {
  background(135, 206, 235);
  fill(255, 255, 0);
  circle(400, 80, 60);
  fill(34, 139, 34);
  rect(0, 400, w, 120);
  fill(139, 69, 19);
  rect(100, 340, 30, 60);
  fill(0, 100, 0);
  triangle(70, 340, 115, 240, 160, 340);
}
function jan6_draw() {}

function jan7_setup() {
  background(255);
  stroke(220);
  for (let i = 0; i < w; i += 40) line(i, 0, i, h);
  for (let j = 0; j < h; j += 20) line(0, j, w, j);
  fill(0);
  text("A1: DATA", 10, 15);
}
function jan7_draw() {}

function jan8_setup() {
  background(0);
  stroke(255, 30);
  for (let i = 0; i < 100000; i++) point(random(w), random(h));
}
function jan8_draw() {
  if (frameCount < 10) {
    for (let i = 0; i < 100000; i++) point(random(w), random(h));
  }
}

function jan9_setup() {
  background(20, 20, 60);
  noStroke();
  for (let i = 0; i < 1000; i++) {
    fill(random([color(200, 0, 0), color(0, 150, 0), color(255, 255, 0)]));
    ellipse(random(w), random(h), 4, 8);
  }
}
function jan9_draw() {}

function jan10_setup() {
  background(TAU * 10);
  stroke(255);
  noFill();
  for (let i = TAU; i < w; i += TAU) ellipse(w / 2, h / 2, i * TAU);
}
function jan10_draw() {}

function jan11_setup() {
  background(255);
  translate(w / 2, h / 2);
  for (let i = 0; i < 3; i++) {
    rotate(TWO_PI / 3);
    line(0, 0, 100, 0);
    line(100, 0, 80, 20);
  }
}
function jan11_draw() {}

function jan12_setup() {
  background(255);
  subD(0, 0, w, h, 5);
}
function subD(x, y, w_, h_, d) {
  if (d < 0) return;
  stroke(0);
  noFill();
  rect(x, y, w_, h_);
  if (random() > 0.5) {
    let s = random(0.3, 0.7) * w_;
    subD(x, y, s, h_, d - 1);
    subD(x + s, y, w_ - s, h_, d - 1);
  } else {
    let s = random(0.3, 0.7) * h_;
    subD(x, y, w_, s, d - 1);
    subD(x, y + s, w_, h_ - s, d - 1);
  }
}
function jan12_draw() {}

function jan13_setup() {
  background(255);
  for (let i = 0; i < 50; i++) {
    fill(random(255), 100);
    triangle(random(w), random(h), random(w), random(h), random(w), random(h));
  }
}
function jan13_draw() {}

function jan14_setup() {
  background(255);
  fill(0);
  for (let x = 0; x < w; x += 20)
    for (let y = 0; y < h; y += 20) if (random() > 0.5) rect(x, y, 20, 20);
}
function jan14_draw() {}

function jan15_setup() {
  background(100, 0, 0);
  rectMode(CENTER);
  for (let i = 0; i < 10; i++) {
    stroke(255, 200);
    noFill();
    rect(w / 2, h / 2, w - i * 40, h - i * 40);
  }
  rectMode(CORNER);
}
function jan15_draw() {}

function jan16_setup() {
  colorMode(HSB);
  let b = random(360);
  for (let i = 0; i < w; i += 40) {
    fill((b + i) % 360, 80, 90);
    rect(i, 0, 40, h);
  }
  colorMode(RGB);
}
function jan16_draw() {}

function jan17_setup() {
  background(255);
  noFill();
  for (let r = 20; r < 200; r += 20) rect(w / 2 - r, h / 2 - r, r * 2, r * 2);
}
function jan17_draw() {}

function jan18_setup() {
  background(240);
}
function jan18_draw() {
  stroke(0, 20);
  let x = random(w),
    y = random(h);
  for (let i = 0; i < 10; i++) {
    let nx = x + cos(noise(x * 0.01, y * 0.01) * TAU) * 15;
    let ny = y + sin(noise(x * 0.01, y * 0.01) * TAU) * 15;
    line(x, y, nx, ny);
    x = nx;
    y = ny;
  }
}

function jan19_setup() {
  background(255);
  fill(0);
  for (let i = 0; i < w; i += 20) rect(i, 0, 10, h);
}
function jan19_draw() {
  fill(255, 0, 0, 150);
  ellipse(mouseX, mouseY, 100);
}

function jan20_setup() {
  background(200);
  for (let i = 0; i < 5; i++) {
    fill(100 + i * 20);
    rect(80 + i * 60, h - 50 - i * 70, 100, 400);
  }
}
function jan20_draw() {}

function jan21_setup() {
  jan21_ball = { x: w / 2, y: h / 2, dx: 4, dy: 3 };
}
function jan21_draw() {
  background(255);
  jan21_ball.x += jan21_ball.dx;
  jan21_ball.y += jan21_ball.dy;
  if (jan21_ball.x < 0 || jan21_ball.x > w) jan21_ball.dx *= -1;
  if (jan21_ball.y < 0 || jan21_ball.y > h) jan21_ball.dy *= -1;
  ellipse(jan21_ball.x, jan21_ball.y, 30);
}

function jan22_setup() {
  for (let i = 0; i < h; i++) {
    stroke(map(i, 0, h, 0, 255), 150, 255);
    line(0, i, w, i);
  }
}
function jan22_draw() {}

function jan23_setup() {
  background(120);
  fill(150);
  rect(100, 100, 200, 350);
  fill(80);
  rect(250, 50, 150, 200);
}
function jan23_draw() {}

function jan24_setup() {
  background(255);
  for (let i = 0; i < 100; i++) ellipse(random(w), random(h), random(10, 40));
}
function jan24_draw() {}

function jan25_setup() {
  background(255);
  jan25_pos = { x: w / 2, y: h / 2 };
}
function jan25_draw() {
  let nx = jan25_pos.x + random(-10, 10),
    ny = jan25_pos.y + random(-10, 10);
  line(jan25_pos.x, jan25_pos.y, nx, ny);
  jan25_pos = { x: nx, y: ny };
}

function jan26_setup() {
  background(255);
}
function jan26_draw() {
  translate(w / 2, h / 2);
  let x = mouseX - w / 2,
    y = mouseY - h / 2;
  ellipse(x, y, 5);
  ellipse(-x, y, 5);
}

function jan27_setup() {
  background(255);
  for (let i = 0; i < w; i += 5)
    for (let j = 0; j < h; j += 5) if ((i ^ j) % 7 == 0) rect(i, j, 3, 3);
}
function jan27_draw() {}

function jan28_setup() {
  jan28_scroll = 0;
}
function jan28_draw() {
  background(255);
  jan28_scroll++;
  for (let i = 0; i < 10; i++) rect(100, (i * 100 + jan28_scroll) % h, 300, 50);
}

function jan29_setup() {
  background(255);
  for (let x = 0; x < w; x += 50)
    for (let y = 0; y < h; y += 50) {
      if ((x + y) % 100 == 0) fill(0);
      else fill(255);
      rect(x, y, 50, 50);
    }
}
function jan29_draw() {}

function jan30_setup() {
  background(210, 180, 140);
  noFill();
  stroke(0, 50);
  for (let i = 0; i < h; i += 10) {
    beginShape();
    for (let x = 0; x <= w; x += 20)
      vertex(x, i + noise(x * 0.01, i * 0.01) * 30);
    endShape();
  }
}
function jan30_draw() {}

function jan31_setup() {
  background(255);
  for (let i = 0; i < w; i++) {
    stroke(random(255));
    line(i, 0, i, random(h));
  }
}
function jan31_draw() {}
