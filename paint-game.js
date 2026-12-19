const statusPanel = document.querySelector("#paint-status");
const loadout = document.querySelector("#loadout");
const controls = document.querySelector("#controls");
const tank = document.querySelector("#tank");
const score = document.querySelector("#score");
const masks = new Map();
let equipped = null;
let shotTimer, refillTimer, scoreTimer, coverageTimer;

// 塗り率を軽く計算できるよう、縮小した画像にも塗り跡を記録する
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

// 全ページの塗り面積を集計し、割合を表示する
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

// リセット直前の塗り率を得点に変え、計測と残量を初期化する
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

// リセット完了後に得点を一定時間表示する
function showScore() {
  score.hidden = false;
  clearTimeout(scoreTimer);
  scoreTimer = setTimeout(() => (score.hidden = true), 3500);
}

// 抽選結果のブキを装備ボタンに紐付ける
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

// ブキの装備・解除に合わせて操作案内とボタンを更新する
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

// 装備を解除して通常のインクに戻す
document.querySelector("#unequip").onclick = (event) => {
  event.stopPropagation();
  equip(null);
};

// 装備中のブキに合わせた操作方法を返す
function hint() {
  const { type, charge } = equipped.profile;
  if (type === "fan") return "クリックで振る ・ ドラッグで塗る";
  if (charge && type !== "gun") return "長押しでチャージ ・ 離して撃つ";
  return "長押しで連射";
}

// 残量が足りる場合だけインクを消費する
function useInk(amount) {
  if (tank.value < amount) {
    controls.textContent = "インク不足 ・ 離して回復";
    return false;
  }
  tank.value -= amount;
  return true;
}

// ブキに応じて連射やチャージを始める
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
  // インクが続く間、一定間隔で射撃を繰り返す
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

// 射撃1回分のインクを消費し、照準位置に塗り跡を残す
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

// 照準を動かし、ローラーやフデなら移動経路を塗る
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

// 射撃を止め、必要なら離した瞬間に発射してインク回復を始める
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
