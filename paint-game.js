const statusPanel = document.querySelector("#paint-status");
const loadout = document.querySelector("#loadout");
const controls = document.querySelector("#controls");
const tank = document.querySelector("#tank");
const score = document.querySelector("#score");
const masks = new Map();
let equipped = null;
let shotTimer, refillTimer, scoreTimer, coverageTimer;

function trackPaint(page, mark, rect, left, top, size) {
  if (!masks.has(page)) {
    const mask = createCanvas(256, 160);
    masks.set(page, mask.getContext("2d", { willReadFrequently: true }));
  }
  const ctx = masks.get(page);
  ctx.setTransform(256 / rect.width, 0, 0, 160 / rect.height, 0, 0);
  ctx.drawImage(mark, left, top, size, size);
  coverageTimer ??= setTimeout(updateCoverage, 120);
}

function updateCoverage() {
  clearTimeout(coverageTimer);
  coverageTimer = null;
  let painted = 0;
  for (const ctx of masks.values()) {
    const pixels = ctx.getImageData(0, 0, 256, 160).data;
    for (let i = 3; i < pixels.length; i += 4) painted += pixels[i];
  }
  const fraction = painted / (255 * 256 * 160 * pages.length);
  statusPanel.hidden = !equipped && !masks.size;
  document.querySelector("#coverage").textContent =
    "全体の塗り率 " + (fraction * 100).toFixed(2) + "%";
  return fraction;
}

function finishRound() {
  const fraction = updateCoverage();
  score.textContent =
    "塗りポイント " +
    Math.round(fraction * 10000) +
    "p  /  " +
    (fraction * 100).toFixed(2) +
    "%";
  score.hidden = true;
  masks.clear();
  tank.value = 100;
  updateCoverage();
}

function showScore() {
  score.hidden = false;
  clearTimeout(scoreTimer);
  scoreTimer = setTimeout(() => (score.hidden = true), 3500);
}

function offerWeapon(container, name) {
  const button = container.querySelector(".equip");
  button.hidden = false;
  button.disabled = false;
  button.dataset.weapon = name;
  button.onclick = (event) => {
    event.stopPropagation();
    if (draw.disabled) return;
    equip(name);
    if (dive.open && !busy) surface();
  };
  button.textContent = equipped?.name === name ? "装備中" : "装備する";
}

function equip(name) {
  endDrag();
  const profile = name && weaponInk.lookup(name);
  equipped = profile ? { name, profile } : null;
  loadout.hidden = !equipped;
  if (equipped) {
    document.querySelector("#weapon-name").textContent = name;
    controls.textContent = hint();
  }
  for (const button of document.querySelectorAll(".equip")) {
    button.textContent = button.dataset.weapon === name ? "装備中" : "装備する";
  }
  updateCoverage();
}

document.querySelector("#unequip").onclick = (event) => {
  event.stopPropagation();
  equip(null);
};

function hint() {
  const { type, charge } = equipped.profile;
  if (type === "fan") return "クリックで振る ・ ドラッグで塗る";
  if (charge && type !== "gun") return "長押しでチャージ ・ 離して撃つ";
  return "長押しで連射";
}

function useInk(amount) {
  if (tank.value < amount) {
    controls.textContent = "インク不足 ・ 離して回復";
    return false;
  }
  tank.value -= amount;
  return true;
}

function startFiring(aim) {
  clearInterval(refillTimer);
  main.setPointerCapture(aim.id);
  aim.color = pickInk(aim.x, aim.y);
  aim.start = performance.now();
  aim.index = 0;
  const { type, frames, charge } = equipped.profile;
  if (type === "fan") return;
  if (charge && type !== "gun") {
    shotTimer = setInterval(() => {
      const ratio = Math.min(1, (performance.now() - aim.start) / charge);
      controls.textContent = "チャージ " + Math.round(ratio * 100) + "%";
      if (ratio === 1) clearInterval(shotTimer);
    }, 30);
    return;
  }
  const interval = frames ? (frames * 1000) / 60 : type === "blast" ? 540 : 380;
  function repeat() {
    if (shoot(1)) shotTimer = setTimeout(repeat, interval);
  }
  if (charge) {
    controls.textContent = "回転準備中…";
    shotTimer = setTimeout(() => {
      controls.textContent = hint();
      repeat();
    }, charge);
  } else repeat();
}

function shoot(charge) {
  const { profile } = equipped;
  const gun = profile.type === "gun";
  if (!useInk(gun ? 2 : 6 + 6 * charge)) return false;
  const { x, y, color } = drag;
  const side = gun ? 320 : profile.type === "fan" ? 960 : 720;
  const mark = createCanvas(side, side);
  const ctx = mark.getContext("2d");
  ctx.translate(side / 2, side / 2);
  weaponInk.paintShot(ctx, profile, color, charge, drag.index++);
  const size = side * Math.min(1, Math.max(0.52, width / 1050));
  showMark(mark, x, y, size);
  return true;
}

function moveAim(x, y) {
  const { profile } = equipped;
  if (profile.type === "fan") {
    const distance = Math.hypot(x - drag.x, y - drag.y);
    if (distance < 4) return;
    drag.rolled = true;
    const diameter = profile.swings > 1 ? 42 : profile.reach * 0.58;
    const steps = Math.ceil(distance / (diameter * 0.28));
    if (useInk(distance / 28)) {
      const mark = createCanvas(256, 256);
      const ctx = mark.getContext("2d");
      for (let i = drag.trailStarted ? 1 : 0; i <= steps; i++) {
        ctx.clearRect(0, 0, 256, 256);
        drawSplash(ctx, drag.color, 128, 128, 65);
        drag.trailStarted = true;
        const t = i / steps;
        stamp(
          mark,
          drag.x + (x - drag.x) * t,
          drag.y + (y - drag.y) * t,
          diameter * 2.6,
        );
      }
    }
  }
  drag.x = x;
  drag.y = y;
}

function stopFiring(released) {
  clearTimeout(shotTimer);
  if (released && !drag.rolled && !drag.index) {
    const charge = equipped.profile.charge || 1;
    shoot(Math.min(1, (performance.now() - drag.start) / charge));
  }
  controls.textContent = hint();
  refillTimer = setInterval(() => {
    tank.value = Math.min(100, tank.value + 2);
    if (tank.value === 100) clearInterval(refillTimer);
  }, 50);
}
