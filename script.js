const canvas = document.querySelector("#game-canvas");
const context = canvas.getContext("2d");
const overlay = document.querySelector("#game-overlay");
const overlayIcon = document.querySelector("#overlay-icon");
const overlayKicker = document.querySelector("#overlay-kicker");
const overlayTitle = document.querySelector("#overlay-title");
const overlayCopy = document.querySelector("#overlay-copy");
const playButton = document.querySelector("#play-button");
const levelValue = document.querySelector("#level-value");
const coinCount = document.querySelector("#coin-count");
const gateCount = document.querySelector("#gate-count");
const timeValue = document.querySelector("#time-value");
const livesValue = document.querySelector("#lives-value");
const gameMessage = document.querySelector("#game-message");

const WIDTH = canvas.width;
const HEIGHT = canvas.height;
const PLAYER_RADIUS = 13;
const levels = [
  {
    name: "The Garden Path",
    time: 48,
    start: { x: 64, y: 260 },
    exit: { x: 836, y: 260 },
    walls: [
      { x: 194, y: 0, w: 34, h: 222 },
      { x: 194, y: 298, w: 34, h: 222 },
      { x: 368, y: 0, w: 34, h: 142 },
      { x: 368, y: 218, w: 34, h: 302 },
      { x: 542, y: 0, w: 34, h: 282 },
      { x: 542, y: 358, w: 34, h: 162 },
      { x: 716, y: 0, w: 34, h: 178 },
      { x: 716, y: 254, w: 34, h: 266 },
    ],
    coins: [
      { x: 135, y: 260 },
      { x: 280, y: 260 },
      { x: 454, y: 180 },
      { x: 628, y: 320 },
      { x: 790, y: 215 },
    ],
    hazards: [
      { x: 300, y: 180, rangeX: 0, rangeY: 26, speed: 1.35, radius: 14, phase: 0 },
      { x: 635, y: 215, rangeX: 52, rangeY: 0, speed: 1.1, radius: 14, phase: 1.8 },
    ],
    enemies: [
      {
        x: 310,
        y: 260,
        speed: 118,
        vision: 215,
        radius: 14,
        patrol: [{ x: 265, y: 260 }, { x: 347, y: 260 }],
      },
    ],
  },
  {
    name: "Mossy Maze",
    time: 42,
    start: { x: 64, y: 260 },
    exit: { x: 836, y: 260 },
    walls: [
      { x: 158, y: 0, w: 35, h: 178 },
      { x: 158, y: 252, w: 35, h: 268 },
      { x: 320, y: 112, w: 35, h: 268 },
      { x: 482, y: 0, w: 35, h: 208 },
      { x: 482, y: 282, w: 35, h: 238 },
      { x: 644, y: 112, w: 35, h: 268 },
      { x: 790, y: 0, w: 35, h: 178 },
      { x: 790, y: 252, w: 35, h: 268 },
    ],
    coins: [
      { x: 120, y: 215 },
      { x: 265, y: 215 },
      { x: 405, y: 420 },
      { x: 565, y: 240 },
      { x: 720, y: 215 },
      { x: 860, y: 215 },
    ],
    hazards: [
      { x: 245, y: 320, rangeX: 0, rangeY: 55, speed: 1.7, radius: 15, phase: 0.6 },
      { x: 570, y: 240, rangeX: 57, rangeY: 0, speed: 1.55, radius: 15, phase: 2.2 },
      { x: 735, y: 215, rangeX: 0, rangeY: 54, speed: 1.8, radius: 14, phase: 4 },
    ],
    gates: [{ x: 482, y: 208, w: 35, h: 74 }],
    switches: [{ x: 455, y: 420, opens: [0] }],
    enemies: [
      {
        x: 260,
        y: 215,
        speed: 138,
        vision: 190,
        radius: 14,
        patrol: [{ x: 211, y: 215 }, { x: 278, y: 215 }],
      },
      {
        x: 566,
        y: 435,
        speed: 145,
        vision: 235,
        radius: 14,
        patrol: [{ x: 535, y: 435 }, { x: 620, y: 435 }],
      },
    ],
  },
  {
    name: "The Last Dash",
    time: 36,
    start: { x: 64, y: 260 },
    exit: { x: 836, y: 260 },
    walls: [
      { x: 140, y: 0, w: 35, h: 235 },
      { x: 140, y: 315, w: 35, h: 205 },
      { x: 286, y: 105, w: 35, h: 300 },
      { x: 432, y: 0, w: 35, h: 215 },
      { x: 432, y: 295, w: 35, h: 225 },
      { x: 578, y: 105, w: 35, h: 300 },
      { x: 724, y: 0, w: 35, h: 215 },
      { x: 724, y: 295, w: 35, h: 225 },
    ],
    coins: [
      { x: 105, y: 275 },
      { x: 230, y: 275 },
      { x: 360, y: 275 },
      { x: 505, y: 275 },
      { x: 650, y: 275 },
      { x: 805, y: 275 },
      { x: 505, y: 65 },
    ],
    hazards: [
      { x: 230, y: 360, rangeX: 0, rangeY: 30, speed: 2.1, radius: 15, phase: 0 },
      { x: 365, y: 275, rangeX: 0, rangeY: 62, speed: 2.3, radius: 15, phase: 2.5 },
      { x: 510, y: 65, rangeX: 25, rangeY: 0, speed: 2.2, radius: 15, phase: 4 },
      { x: 660, y: 275, rangeX: 0, rangeY: 61, speed: 2.4, radius: 15, phase: 1.3 },
    ],
    gates: [
      { x: 432, y: 215, w: 35, h: 80 },
      { x: 578, y: 405, w: 35, h: 115 },
    ],
    switches: [
      { x: 410, y: 255, opens: [0] },
      { x: 548, y: 440, opens: [1] },
    ],
    enemies: [
      {
        x: 226,
        y: 275,
        speed: 158,
        vision: 205,
        radius: 14,
        patrol: [{ x: 202, y: 275 }, { x: 268, y: 275 }],
      },
      {
        x: 510,
        y: 260,
        speed: 170,
        vision: 250,
        radius: 15,
        patrol: [{ x: 480, y: 260 }, { x: 550, y: 260 }],
      },
      {
        x: 655,
        y: 440,
        speed: 180,
        vision: 270,
        radius: 15,
        patrol: [{ x: 625, y: 440 }, { x: 700, y: 440 }],
      },
    ],
  },
];

const keys = new Set();
const player = { x: 64, y: 260, targetX: 64, targetY: 260 };

let levelIndex = 0;
let level = levels[levelIndex];
let collected = [];
let lives = 3;
let timeLeft = level.time;
let elapsed = 0;
let state = "ready";
let lastFrame = 0;
let hitCooldown = 0;
let pointerActive = false;
let enemies = [];
let gates = [];
let switches = [];

function updateHud() {
  levelValue.innerHTML = `${String(levelIndex + 1).padStart(2, "0")} <small>/ 03</small>`;
  coinCount.textContent = `${collected.filter(Boolean).length} / ${level.coins.length}`;
  gateCount.textContent = gates.length
    ? `${gates.filter((gate) => gate.open).length} / ${gates.length}`
    : "CLEAR";
  timeValue.textContent = String(Math.ceil(timeLeft)).padStart(2, "0");
  livesValue.textContent = `${"♥ ".repeat(lives).trim()}${"♡ ".repeat(3 - lives)}`.trim();
  livesValue.setAttribute("aria-label", `${lives} ${lives === 1 ? "life" : "lives"}`);
  timeValue.classList.toggle("is-low", timeLeft <= 10);
}

function setOverlay({ icon, kicker, title, copy, button, action }) {
  overlayIcon.textContent = icon;
  overlayKicker.textContent = kicker;
  overlayTitle.innerHTML = title;
  overlayCopy.textContent = copy;
  playButton.innerHTML = `${button} <span aria-hidden="true">→</span>`;
  playButton.dataset.action = action;
  overlay.classList.remove("is-hidden");
}

function loadLevel(index) {
  levelIndex = index;
  level = levels[levelIndex];
  collected = level.coins.map(() => false);
  gates = (level.gates || []).map((gate) => ({ ...gate, open: false }));
  switches = (level.switches || []).map((gameSwitch) => ({ ...gameSwitch, activated: false }));
  timeLeft = level.time;
  elapsed = 0;
  hitCooldown = 0;
  player.x = level.start.x;
  player.y = level.start.y;
  player.targetX = player.x;
  player.targetY = player.y;
  pointerActive = false;
  keys.clear();
  enemies = level.enemies.map((enemy) => ({
    ...enemy,
    patrolIndex: 0,
    chaseTimer: 0,
    lastSeen: { x: enemy.x, y: enemy.y },
    path: [],
    pathTargetCell: -1,
    pathTimer: 0,
    seesPlayer: false,
  }));
  updateHud();
}

function beginLevel() {
  if (state === "ready") {
    lives = 3;
  }
  if (state === "intermission") {
    loadLevel(levelIndex + 1);
  }
  state = "playing";
  overlay.classList.add("is-hidden");
  gameMessage.textContent = switches.length
    ? `${level.name} — find the glowing switches to open the gates.`
    : `${level.name} — collect every coin and reach the glowing exit.`;
  lastFrame = performance.now();
}

function restartGame() {
  lives = 3;
  loadLevel(0);
  state = "playing";
  overlay.classList.add("is-hidden");
  gameMessage.textContent = `${level.name} — collect every coin and reach the glowing exit.`;
  lastFrame = performance.now();
}

function endGame(won) {
  state = won ? "won" : "over";
  if (won) {
    gameMessage.textContent = "You did it! Every tiny trial, conquered.";
    setOverlay({
      icon: "✦",
      kicker: "ADVENTURE COMPLETE",
      title: "You did<br />it!",
      copy: "Every coin collected, every tricky level beaten. That tiny hero has a big heart.",
      button: "Play again",
      action: "restart",
    });
  } else {
    gameMessage.textContent = "Out of luck! Give it another try.";
    setOverlay({
      icon: "↻",
      kicker: "TRIAL OVER",
      title: "So close,<br />explorer.",
      copy: "The maze got the better of you this time. Take a breath and give it another go.",
      button: "Try again",
      action: "restart",
    });
  }
}

function completeLevel() {
  if (levelIndex === levels.length - 1) {
    endGame(true);
    return;
  }

  state = "intermission";
  const nextLevel = levels[levelIndex + 1];
  gameMessage.textContent = `${level.name} cleared! Take on ${nextLevel.name} next.`;
  setOverlay({
    icon: "★",
    kicker: `LEVEL ${String(levelIndex + 1).padStart(2, "0")} CLEAR`,
    title: "Nice work,<br />explorer!",
    copy: `You made it through ${level.name}. ${nextLevel.name} is a little trickier — ready?`,
    button: "Next level",
    action: "next",
  });
}

function circleHitsRect(x, y, radius, rect) {
  const nearestX = Math.max(rect.x, Math.min(x, rect.x + rect.w));
  const nearestY = Math.max(rect.y, Math.min(y, rect.y + rect.h));
  const dx = x - nearestX;
  const dy = y - nearestY;
  return dx * dx + dy * dy < radius * radius;
}

function isBlockedAt(x, y, radius) {
  return level.walls.some((wall) => circleHitsRect(x, y, radius, wall)) ||
    gates.some((gate) => !gate.open && circleHitsRect(x, y, radius, gate));
}

function isExitOpen() {
  return collected.every(Boolean) && gates.every((gate) => gate.open);
}

function movePlayer(dx, dy) {
  const nextX = Math.max(PLAYER_RADIUS + 5, Math.min(WIDTH - PLAYER_RADIUS - 5, player.x + dx));
  if (!isBlockedAt(nextX, player.y, PLAYER_RADIUS)) {
    player.x = nextX;
  }

  const nextY = Math.max(PLAYER_RADIUS + 5, Math.min(HEIGHT - PLAYER_RADIUS - 5, player.y + dy));
  if (!isBlockedAt(player.x, nextY, PLAYER_RADIUS)) {
    player.y = nextY;
  }
}

function updateSwitches() {
  for (const gameSwitch of switches) {
    if (gameSwitch.activated) continue;
    if (Math.hypot(player.x - gameSwitch.x, player.y - gameSwitch.y) >= PLAYER_RADIUS + 12) continue;

    gameSwitch.activated = true;
    for (const gateIndex of gameSwitch.opens) {
      if (gates[gateIndex]) gates[gateIndex].open = true;
    }
    updateHud();
    gameMessage.textContent = `Switch activated! ${gates.filter((gate) => !gate.open).length} gate${gates.filter((gate) => !gate.open).length === 1 ? "" : "s"} left to open.`;
  }
}

function hazardPosition(hazard) {
  const angle = elapsed * hazard.speed + hazard.phase;
  return {
    x: hazard.x + Math.cos(angle) * hazard.rangeX,
    y: hazard.y + Math.sin(angle) * hazard.rangeY,
  };
}

function canSeePlayer(enemy) {
  const distance = Math.hypot(player.x - enemy.x, player.y - enemy.y);
  if (distance > enemy.vision) return false;

  const samples = Math.ceil(distance / 8);
  for (let step = 1; step < samples; step += 1) {
    const ratio = step / samples;
    const x = enemy.x + (player.x - enemy.x) * ratio;
    const y = enemy.y + (player.y - enemy.y) * ratio;
    if (isBlockedAt(x, y, 1)) {
      return false;
    }
  }
  return true;
}

function cellPoint(index) {
  const columns = Math.floor(WIDTH / 30);
  return {
    x: (index % columns) * 30 + 15,
    y: Math.floor(index / columns) * 30 + 15,
  };
}

function nearestOpenCell(x, y, radius) {
  const columns = Math.floor(WIDTH / 30);
  const rows = Math.floor(HEIGHT / 30);
  let nearest = -1;
  let nearestDistance = Infinity;

  for (let row = 0; row < rows; row += 1) {
    for (let column = 0; column < columns; column += 1) {
      const point = { x: column * 30 + 15, y: row * 30 + 15 };
      if (isBlockedAt(point.x, point.y, radius)) continue;
      const distance = (point.x - x) ** 2 + (point.y - y) ** 2;
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearest = row * columns + column;
      }
    }
  }
  return nearest;
}

function findPath(startX, startY, targetX, targetY, radius) {
  const columns = Math.floor(WIDTH / 30);
  const rows = Math.floor(HEIGHT / 30);
  const start = nearestOpenCell(startX, startY, radius);
  const target = nearestOpenCell(targetX, targetY, radius);
  if (start < 0 || target < 0) return [];

  const parents = new Int16Array(columns * rows);
  parents.fill(-1);
  parents[start] = start;
  const queue = [start];
  const directions = [[1, 0], [-1, 0], [0, 1], [0, -1]];

  for (let cursor = 0; cursor < queue.length && parents[target] === -1; cursor += 1) {
    const current = queue[cursor];
    const currentX = current % columns;
    const currentY = Math.floor(current / columns);
    for (const [offsetX, offsetY] of directions) {
      const nextX = currentX + offsetX;
      const nextY = currentY + offsetY;
      if (nextX < 0 || nextX >= columns || nextY < 0 || nextY >= rows) continue;
      const next = nextY * columns + nextX;
      if (parents[next] !== -1) continue;
      const point = cellPoint(next);
      if (isBlockedAt(point.x, point.y, radius)) continue;
      parents[next] = current;
      queue.push(next);
    }
  }

  if (parents[target] === -1) return [];
  const path = [];
  for (let current = target; current !== start; current = parents[current]) {
    path.push(cellPoint(current));
  }
  path.push(cellPoint(start));
  path.reverse();
  return path;
}

function moveEntity(entity, dx, dy, radius) {
  const nextX = Math.max(radius + 5, Math.min(WIDTH - radius - 5, entity.x + dx));
  if (!isBlockedAt(nextX, entity.y, radius)) {
    entity.x = nextX;
  }
  const nextY = Math.max(radius + 5, Math.min(HEIGHT - radius - 5, entity.y + dy));
  if (!isBlockedAt(entity.x, nextY, radius)) {
    entity.y = nextY;
  }
}

function updateEnemies(delta) {
  for (const enemy of enemies) {
    const seesPlayer = canSeePlayer(enemy);
    if (seesPlayer && !enemy.seesPlayer) {
      gameMessage.textContent = "Spotted! Hide behind a wall to lose the scout.";
    }
    enemy.seesPlayer = seesPlayer;
    if (enemy.seesPlayer) {
      enemy.chaseTimer = 3.5;
      enemy.lastSeen = { x: player.x, y: player.y };
    } else {
      enemy.chaseTimer = Math.max(0, enemy.chaseTimer - delta);
    }

    if (enemy.chaseTimer > 0) {
      const destinationCell = nearestOpenCell(enemy.lastSeen.x, enemy.lastSeen.y, enemy.radius);
      if (enemy.pathTimer <= 0 || destinationCell !== enemy.pathTargetCell || enemy.path.length === 0) {
        enemy.path = findPath(enemy.x, enemy.y, enemy.lastSeen.x, enemy.lastSeen.y, enemy.radius);
        enemy.pathTargetCell = destinationCell;
        enemy.pathTimer = 0.3;
      }
      enemy.pathTimer -= delta;

      let destination = enemy.lastSeen;
      if (enemy.path.length > 1) {
        if (Math.hypot(enemy.path[1].x - enemy.x, enemy.path[1].y - enemy.y) < 10) {
          enemy.path.shift();
        }
        if (enemy.path.length > 1) destination = enemy.path[1];
      }

      const dx = destination.x - enemy.x;
      const dy = destination.y - enemy.y;
      const distance = Math.hypot(dx, dy);
      if (distance > 0) {
        const step = Math.min(distance, enemy.speed * delta);
        moveEntity(enemy, (dx / distance) * step, (dy / distance) * step, enemy.radius);
      }
    } else {
      const destination = enemy.patrol[enemy.patrolIndex];
      const dx = destination.x - enemy.x;
      const dy = destination.y - enemy.y;
      const distance = Math.hypot(dx, dy);
      if (distance < 8) {
        enemy.patrolIndex = (enemy.patrolIndex + 1) % enemy.patrol.length;
      } else {
        const step = Math.min(distance, enemy.speed * 0.48 * delta);
        moveEntity(enemy, (dx / distance) * step, (dy / distance) * step, enemy.radius);
      }
    }
  }
}

function loseLife() {
  lives -= 1;
  updateHud();
  if (lives <= 0) {
    endGame(false);
    return;
  }
  player.x = level.start.x;
  player.y = level.start.y;
  player.targetX = player.x;
  player.targetY = player.y;
  pointerActive = false;
  hitCooldown = 1.35;
  gameMessage.textContent = `Ouch! ${lives} ${lives === 1 ? "life" : "lives"} left — your coins are still yours.`;
}

function update(delta) {
  elapsed += delta;
  timeLeft = Math.max(0, timeLeft - delta);
  hitCooldown = Math.max(0, hitCooldown - delta);

  let dx = 0;
  let dy = 0;
  if (keys.size > 0) {
    if (keys.has("arrowleft") || keys.has("a")) dx -= 1;
    if (keys.has("arrowright") || keys.has("d")) dx += 1;
    if (keys.has("arrowup") || keys.has("w")) dy -= 1;
    if (keys.has("arrowdown") || keys.has("s")) dy += 1;
    const length = Math.hypot(dx, dy) || 1;
    const speed = 250 * delta;
    dx = (dx / length) * speed;
    dy = (dy / length) * speed;
  } else if (pointerActive) {
    const targetDx = player.targetX - player.x;
    const targetDy = player.targetY - player.y;
    const distance = Math.hypot(targetDx, targetDy);
    const step = Math.min(distance, 330 * delta);
    if (distance > 0) {
      dx = (targetDx / distance) * step;
      dy = (targetDy / distance) * step;
    }
  }
  movePlayer(dx, dy);
  updateEnemies(delta);
  updateSwitches();

  level.coins.forEach((coin, index) => {
    if (!collected[index] && Math.hypot(player.x - coin.x, player.y - coin.y) < PLAYER_RADIUS + 13) {
      collected[index] = true;
      updateHud();
      gameMessage.textContent = collected.every(Boolean)
        ? "All coins found! Open any remaining gates, then reach the exit."
        : `${collected.filter(Boolean).length} of ${level.coins.length} coins — keep going!`;
    }
  });

  if (hitCooldown === 0) {
    for (const hazard of level.hazards) {
      const position = hazardPosition(hazard);
      if (Math.hypot(player.x - position.x, player.y - position.y) < PLAYER_RADIUS + hazard.radius - 2) {
        loseLife();
        break;
      }
    }
    if (hitCooldown === 0) {
      for (const enemy of enemies) {
        if (Math.hypot(player.x - enemy.x, player.y - enemy.y) < PLAYER_RADIUS + enemy.radius - 2) {
          loseLife();
          break;
        }
      }
    }
  }

  if (state !== "playing") return;

  if (timeLeft <= 0) {
    endGame(false);
  } else if (isExitOpen()) {
    const exit = level.exit;
    if (Math.abs(player.x - exit.x) < 28 && Math.abs(player.y - exit.y) < 42) {
      completeLevel();
    }
  }

  updateHud();
}

function drawBackground() {
  const gradient = context.createLinearGradient(0, 0, WIDTH, HEIGHT);
  gradient.addColorStop(0, "#1c2b1d");
  gradient.addColorStop(1, "#142119");
  context.fillStyle = gradient;
  context.fillRect(0, 0, WIDTH, HEIGHT);

  context.save();
  context.fillStyle = "rgb(200 241 166 / 7%)";
  for (let x = 26; x < WIDTH; x += 32) {
    for (let y = 24; y < HEIGHT; y += 32) {
      context.beginPath();
      context.arc(x, y, 1, 0, Math.PI * 2);
      context.fill();
    }
  }
  context.restore();

  context.strokeStyle = "rgb(192 225 169 / 12%)";
  context.lineWidth = 2;
  context.strokeRect(13, 13, WIDTH - 26, HEIGHT - 26);
}

function drawWalls() {
  for (const wall of level.walls) {
    context.save();
    context.shadowColor = "rgb(0 0 0 / 28%)";
    context.shadowBlur = 9;
    context.shadowOffsetY = 3;
    context.fillStyle = "#526447";
    context.beginPath();
    context.roundRect(wall.x, wall.y, wall.w, wall.h, 7);
    context.fill();
    context.shadowColor = "transparent";
    context.fillStyle = "#6b8158";
    context.beginPath();
    context.roundRect(wall.x + 5, wall.y + 4, wall.w - 10, wall.h - 8, 4);
    context.fill();
    context.restore();
  }
}

function drawGates() {
  for (const gate of gates) {
    if (gate.open) continue;
    context.save();
    context.shadowColor = "rgb(255 191 96 / 35%)";
    context.shadowBlur = 10;
    context.fillStyle = "#a85d43";
    context.strokeStyle = "#ffc071";
    context.lineWidth = 2;
    context.beginPath();
    context.roundRect(gate.x, gate.y, gate.w, gate.h, 5);
    context.fill();
    context.stroke();
    context.shadowBlur = 0;
    context.strokeStyle = "rgb(255 225 173 / 75%)";
    context.lineWidth = 2;
    for (let x = gate.x + 8; x < gate.x + gate.w; x += 10) {
      context.beginPath();
      context.moveTo(x, gate.y + 4);
      context.lineTo(x, gate.y + gate.h - 4);
      context.stroke();
    }
    context.restore();
  }
}

function drawSwitches() {
  for (const gameSwitch of switches) {
    context.save();
    context.translate(gameSwitch.x, gameSwitch.y);
    context.shadowColor = gameSwitch.activated ? "rgb(196 244 109 / 55%)" : "rgb(113 235 214 / 55%)";
    context.shadowBlur = 13;
    context.fillStyle = gameSwitch.activated ? "#c4f46d" : "#62d9c4";
    context.strokeStyle = gameSwitch.activated ? "#e4ffb4" : "#b5fff0";
    context.lineWidth = 2;
    context.beginPath();
    context.roundRect(-11, -11, 22, 22, 6);
    context.fill();
    context.stroke();
    context.shadowBlur = 0;
    context.fillStyle = "#173029";
    context.font = "bold 13px sans-serif";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillText(gameSwitch.activated ? "✓" : "↻", 0, 0.5);
    context.restore();
  }
}

function drawCoins() {
  level.coins.forEach((coin, index) => {
    if (collected[index]) return;
    const bob = Math.sin(elapsed * 4 + index) * 2;
    context.save();
    context.translate(coin.x, coin.y + bob);
    context.shadowColor = "rgb(255 209 102 / 58%)";
    context.shadowBlur = 15;
    context.fillStyle = "#ffca62";
    context.beginPath();
    context.arc(0, 0, 10, 0, Math.PI * 2);
    context.fill();
    context.shadowBlur = 0;
    context.strokeStyle = "#fff0b0";
    context.lineWidth = 2;
    context.stroke();
    context.fillStyle = "#fff1bd";
    context.font = "bold 11px sans-serif";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillText("¢", 0, 0.5);
    context.restore();
  });
}

function drawHazards() {
  for (const hazard of level.hazards) {
    const { x, y } = hazardPosition(hazard);
    context.save();
    context.shadowColor = "rgb(255 112 102 / 45%)";
    context.shadowBlur = 14;
    context.fillStyle = "#ee776d";
    context.beginPath();
    context.arc(x, y, hazard.radius, 0, Math.PI * 2);
    context.fill();
    context.shadowBlur = 0;
    context.fillStyle = "#fff0df";
    context.beginPath();
    context.arc(x - 4, y - 2, 2, 0, Math.PI * 2);
    context.arc(x + 4, y - 2, 2, 0, Math.PI * 2);
    context.fill();
    context.strokeStyle = "#7a3d3b";
    context.lineWidth = 2;
    context.beginPath();
    context.arc(x, y + 3, 5, 0.2, Math.PI - 0.2);
    context.stroke();
    context.restore();
  }
}

function drawEnemies() {
  for (const enemy of enemies) {
    context.save();
    context.translate(enemy.x, enemy.y);
    if (enemy.chaseTimer > 0) {
      context.shadowColor = enemy.seesPlayer ? "rgb(255 100 82 / 70%)" : "rgb(255 156 82 / 45%)";
      context.shadowBlur = enemy.seesPlayer ? 17 : 10;
    }

    context.fillStyle = "#e97866";
    context.beginPath();
    context.moveTo(-enemy.radius + 3, -5);
    context.lineTo(-enemy.radius - 3, -enemy.radius - 5);
    context.lineTo(-3, -enemy.radius + 1);
    context.lineTo(5, -enemy.radius - 2);
    context.lineTo(enemy.radius + 3, -enemy.radius + 2);
    context.lineTo(enemy.radius - 2, 4);
    context.quadraticCurveTo(enemy.radius - 3, enemy.radius, 0, enemy.radius);
    context.quadraticCurveTo(-enemy.radius, enemy.radius - 1, -enemy.radius + 3, -5);
    context.fill();
    context.shadowBlur = 0;
    context.fillStyle = "#fff1df";
    context.beginPath();
    context.arc(-4, -2, 2.5, 0, Math.PI * 2);
    context.arc(4, -2, 2.5, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = "#442c2a";
    context.beginPath();
    context.arc(-4, -2, 1, 0, Math.PI * 2);
    context.arc(4, -2, 1, 0, Math.PI * 2);
    context.fill();
    context.restore();

    if (enemy.chaseTimer > 0) {
      const markerY = enemy.y - enemy.radius - 13 + Math.sin(elapsed * 7) * 2;
      context.save();
      context.fillStyle = enemy.seesPlayer ? "#ff8171" : "#ffd27a";
      context.font = "bold 17px 'DM Sans', sans-serif";
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.fillText(enemy.seesPlayer ? "!" : "?", enemy.x, markerY);
      context.restore();
    }
  }
}

function drawExit() {
  const unlocked = isExitOpen();
  const { x, y } = level.exit;
  context.save();
  context.translate(x, y);
  context.shadowColor = unlocked ? "rgb(196 244 109 / 65%)" : "rgb(158 174 145 / 28%)";
  context.shadowBlur = unlocked ? 20 : 8;
  context.fillStyle = unlocked ? "rgb(196 244 109 / 25%)" : "rgb(154 169 143 / 15%)";
  context.strokeStyle = unlocked ? "#c4f46d" : "#7d8b78";
  context.lineWidth = 2;
  context.beginPath();
  context.roundRect(-17, -34, 34, 68, 8);
  context.fill();
  context.stroke();
  context.shadowBlur = 0;
  context.fillStyle = unlocked ? "#d9ff9d" : "#acb6a4";
  context.font = "bold 19px sans-serif";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText(unlocked ? "↗" : "•", 0, 0);
  context.restore();
}

function drawPlayer() {
  if (hitCooldown > 0 && Math.floor(elapsed * 12) % 2 === 0) return;
  context.save();
  context.translate(player.x, player.y);
  context.shadowColor = "rgb(0 0 0 / 35%)";
  context.shadowBlur = 9;
  context.shadowOffsetY = 3;
  context.fillStyle = "#c4f46d";
  context.beginPath();
  context.arc(0, 0, PLAYER_RADIUS, 0, Math.PI * 2);
  context.fill();
  context.shadowColor = "transparent";
  context.fillStyle = "#f5ffd9";
  context.beginPath();
  context.arc(-4, -2, 2, 0, Math.PI * 2);
  context.arc(4, -2, 2, 0, Math.PI * 2);
  context.fill();
  context.strokeStyle = "#5b783a";
  context.lineWidth = 1.7;
  context.beginPath();
  context.arc(0, 2, 4, 0.2, Math.PI - 0.2);
  context.stroke();
  context.restore();
}

function drawBoard() {
  drawBackground();
  drawWalls();
  drawGates();
  drawSwitches();
  drawCoins();
  drawExit();
  drawHazards();
  drawEnemies();
  drawPlayer();
  context.fillStyle = "rgb(235 242 224 / 70%)";
  context.font = "600 11px 'DM Sans', sans-serif";
  context.textAlign = "left";
  context.textBaseline = "top";
  context.fillText(level.name.toUpperCase(), 25, 21);
  context.textAlign = "right";
  context.fillText("MOVE  •  COLLECT  •  ESCAPE", WIDTH - 25, 21);
}

function getCanvasPosition(event) {
  const bounds = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - bounds.left) / bounds.width) * WIDTH,
    y: ((event.clientY - bounds.top) / bounds.height) * HEIGHT,
  };
}

canvas.addEventListener("pointermove", (event) => {
  if (state !== "playing") return;
  const position = getCanvasPosition(event);
  player.targetX = position.x;
  player.targetY = position.y;
  pointerActive = true;
});

canvas.addEventListener("pointerdown", (event) => {
  if (state !== "playing") return;
  const position = getCanvasPosition(event);
  player.targetX = position.x;
  player.targetY = position.y;
  pointerActive = true;
  canvas.setPointerCapture(event.pointerId);
});

window.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();
  if (["arrowleft", "arrowright", "arrowup", "arrowdown", "w", "a", "s", "d"].includes(key)) {
    event.preventDefault();
    if (state === "playing") {
      pointerActive = false;
      keys.add(key);
    }
  }
});

window.addEventListener("keyup", (event) => {
  keys.delete(event.key.toLowerCase());
});

window.addEventListener("blur", () => keys.clear());

playButton.addEventListener("click", () => {
  if (playButton.dataset.action === "next") {
    beginLevel();
  } else if (playButton.dataset.action === "restart") {
    restartGame();
  } else {
    beginLevel();
  }
});

function frame(timestamp) {
  const delta = Math.min((timestamp - (lastFrame || timestamp)) / 1000, 0.05);
  lastFrame = timestamp;
  if (state === "playing") {
    update(delta);
  }
  drawBoard();
  requestAnimationFrame(frame);
}

loadLevel(0);
setOverlay({
  icon: "✦",
  kicker: "READY, EXPLORER?",
  title: "Tiny trials<br />await.",
  copy: "Move your cursor to guide your explorer. Collect every coin, dodge the scouts, and reach the exit. Later maps add switches and gates - step on a glowing switch to open its gate.",
  button: "Start adventure",
  action: "start",
});
requestAnimationFrame(frame);
