const colors = ["#dcff00", "#aa71ff", "#23ede7", "#ff6941", "#dcff00"];
const pages = [...document.querySelectorAll("section")];
const links = [...document.querySelectorAll("nav a")];
const menu = document.querySelector("#menu");
// スマホ用メニューの開閉とボタン表示を切り替える
menu.onclick = () => {
  const open = menu.getAttribute("aria-expanded") !== "true";
  menu.setAttribute("aria-expanded", open);
  menu.textContent = open ? "CLOSE ×" : "MENU ＋";
};
// リンクを選んだらメニューを閉じる
document.querySelector("header").addEventListener("click", (e) => {
  if (e.target.closest("a") && menu.getAttribute("aria-expanded") === "true")
    menu.click();
});

const weapons = [
  "スプラシューター",
  "ヒーローシューター レプリカ",
  "スプラシューターコラボ",
  "オーダーシューター レプリカ",
  "オクタシューター レプリカ",
  "スプラシューター煌",
  ".96ガロン",
  ".96ガロンデコ",
  ".96ガロン爪",
  "シャープマーカー",
  "シャープマーカーネオ",
  "シャープマーカーGECK",
  "わかばシューター",
  "もみじシューター",
  ".52ガロン",
  ".52ガロンデコ",
  "H3リールガン",
  "H3リールガンD",
  "H3リールガンSNAK",
  "L3リールガン",
  "L3リールガンD",
  "L3リールガン箔",
  "N-ZAP85",
  "N-ZAP89",
  "ジェットスイーパー",
  "ジェットスイーパーカスタム",
  "ジェットスイーパーCOBR",
  "プライムシューター",
  "プライムシューターコラボ",
  "プライムシューターFRZN",
  "プロモデラーMG",
  "プロモデラーRG",
  "プロモデラー彩",
  "ボールドマーカー",
  "ボールドマーカーネオ",
  "ボトルガイザー",
  "ボトルガイザーフォイル",
  "スペースシューター",
  "スペースシューターコラボ",
  "ダイナモローラー",
  "ダイナモローラーテスラ",
  "ダイナモローラー冥",
  "スプラローラー",
  "スプラローラーコラボ",
  "オーダーローラー レプリカ",
  "ヴァリアブルローラー",
  "ヴァリアブルローラーフォイル",
  "カーボンローラー",
  "カーボンローラーデコ",
  "カーボンローラーANGL",
  "ワイドローラー",
  "ワイドローラーコラボ",
  "ワイドローラー惑",
  "リッター4K",
  "リッター4Kカスタム",
  "4Kスコープカスタム",
  "スプラチャージャー",
  "スプラチャージャーコラボ",
  "オーダーチャージャー レプリカ",
  "スプラチャージャーFRST",
  "14式竹筒銃・甲",
  "スクイックリンα",
  "スクイックリンβ",
  "ソイチューバー",
  "ソイチューバーカスタム",
  "スプラスコープ",
  "スプラスコープコラボ",
  "スプラスコープFRST",
  "4Kスコープ",
  "R-PEN/5H",
  "R-PEN/5B",
  "14式竹筒銃・乙",
  "スクリュースロッシャー",
  "スクリュースロッシャーネオ",
  "エクスプロッシャー",
  "エクスプロッシャーカスタム",
  "オーバーフロッシャー",
  "オーバーフロッシャーデコ",
  "バケットスロッシャー",
  "バケットスロッシャーデコ",
  "オーダースロッシャー レプリカ",
  "ヒッセン",
  "ヒッセン・ヒュー",
  "ヒッセンASH",
  "モップリン",
  "モップリンD",
  "モップリン角",
  "ハイドラント",
  "ハイドラント圧",
  "クーゲルシュライバー",
  "クーゲルシュライバー・ヒュー",
  "スプラスピナー",
  "スプラスピナーコラボ",
  "スプラスピナーPYTN",
  "ノーチラス47",
  "ノーチラス79",
  "バレルスピナー",
  "バレルスピナーデコ",
  "オーダースピナー レプリカ",
  "イグザミナー",
  "イグザミナー・ヒュー",
  "ハイドラントカスタム",
  "ロングブラスター",
  "ホットブラスター",
  "ホットブラスターカスタム",
  "ホットブラスター艶",
  "クラッシュブラスター",
  "クラッシュブラスターネオ",
  "Rブラスターエリート",
  "Rブラスターエリートデコ",
  "RブラスターエリートWNTR",
  "ノヴァブラスター",
  "ノヴァブラスターネオ",
  "オーダーブラスター レプリカ",
  "ラピッドブラスター",
  "ラピッドブラスターデコ",
  "S-BLAST92",
  "S-BLAST91",
  "ロングブラスターカスタム",
  "パブロ",
  "パブロ・ヒュー",
  "ホクサイ",
  "ホクサイ・ヒュー",
  "オーダーブラシ レプリカ",
  "ホクサイ彗",
  "フィンセント",
  "フィンセント・ヒュー",
  "フィンセントBRNZ",
  "ケルビン525",
  "ケルビン525デコ",
  "クアッドホッパーブラック",
  "クアッドホッパーホワイト",
  "スパッタリー",
  "スパッタリー・ヒュー",
  "スパッタリーOWL",
  "スプラマニューバー",
  "スプラマニューバーコラボ",
  "オーダーマニューバー レプリカ",
  "スプラマニューバー耀",
  "デュアルスイーパー",
  "デュアルスイーパーカスタム",
  "デュアルスイーパー蹄",
  "ガエンFF",
  "ガエンFFカスタム",
  "スパイガジェット",
  "スパイガジェットソレーラ",
  "スパイガジェット繚",
  "キャンピングシェルター",
  "キャンピングシェルターソレーラ",
  "キャンピングシェルターCREM",
  "パラシェルター",
  "パラシェルターソレーラ",
  "オーダーパラシェルター レプリカ",
  "24式張替傘・甲",
  "24式張替傘・乙",
  "トライストリンガー",
  "トライストリンガーコラボ",
  "オーダーストリンガー レプリカ",
  "トライストリンガー燈",
  "LACT-450",
  "LACT-450デコ",
  "LACT-450MILK",
  "フルイドV",
  "フルイドVカスタム",
  "ドライブワイパー",
  "ドライブワイパーデコ",
  "ドライブワイパーRUST",
  "ジムワイパー",
  "ジムワイパー・ヒュー",
  "オーダーワイパー レプリカ",
  "ジムワイパー封",
  "デンタルワイパーミント",
  "デンタルワイパースミ",
];

const rollPage = document.querySelector("#roll");
const result = rollPage.querySelector("strong");
const draw = document.querySelector("#draw");

// 抽選した場所に合わせて射撃演出を再生する
function fireWeapon(name, output) {
  if (dive.open && !output?.isConnected) return;
  const host = dive.open ? dive : rollPage;
  const anchor = dive.open
    ? output.nextElementSibling
    : rollPage.querySelector("h2");
  weaponInk.play(name, host, anchor, reduced.matches);
}

// ブキ名をクリックまたはキー操作で再射撃できるようにする
function enableReplay(label) {
  label.setAttribute("role", "button");
  label.tabIndex = 0;
  label.title = "もう一度撃つ";
  label.onclick = (event) => {
    event.stopPropagation();
    if (!draw.disabled) fireWeapon(label.textContent, label);
  };
  label.onkeydown = (event) => {
    if (event.key === " " || event.key === "Enter") {
      event.preventDefault();
      label.click();
    }
  };
}
// 前回と違うブキを抽選し、結果と装備ボタンを更新する
async function drawWeapon(output) {
  if (draw.disabled) return;
  weaponInk.stop();
  const previous = result.textContent;
  const choices = weapons.filter((name) => name !== previous);
  const winner = choices[Math.floor(Math.random() * choices.length)];
  draw.disabled = true;
  for (const button of document.querySelectorAll(".equip"))
    button.disabled = true;
  draw.textContent = "抽選中…↻";
  result.setAttribute("aria-busy", "true");
  let index = weapons.indexOf(winner);
  for (const delay of [45, 45, 50, 55, 60, 70, 85, 110, 145, 190, 260]) {
    if (reduced.matches) break;
    index = (index + 1) % weapons.length;
    result.textContent = weapons[index];
    result.animate([{ translate: "0 -5px" }, { translate: "0 0" }], delay);
    await new Promise((resolve) => setTimeout(resolve, delay));
  }
  result.textContent = winner;
  result.setAttribute("aria-busy", "false");
  draw.textContent = "もう一度抽選↻";
  draw.disabled = false;
  for (const button of document.querySelectorAll(".equip"))
    button.disabled = false;
  if (!reduced.matches) {
    result.animate(
      [{ scale: ".8" }, { scale: "1.22", offset: 0.35 }, { scale: "1" }],
      { duration: 380, easing: "ease-out" },
    );
  }
  enableReplay(result);
  offerWeapon(rollPage, winner);
  if (output) {
    output.textContent = winner;
    enableReplay(output);
    offerWeapon(output.parentElement, winner);
  }
  fireWeapon(winner, output);
}
// メイン画面からブキ抽選を始める
draw.onclick = (event) => {
  event.stopPropagation();
  return drawWeapon();
};

const canvas = document.querySelector("#back");
const ctx = canvas.getContext("2d");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const next = document.querySelector("footer a");
let width,
  height,
  current = -1,
  pending = false;

// 突起の数と向きからインクの輪郭を作る
function makeSplash(seed, arms) {
  const path = new Path2D();
  path.arc(0, 0, 0.57, 0, Math.PI * 2);
  for (let j = 0; j < arms; j++) {
    const angle = (j * Math.PI * 2) / arms + seed;
    const length = 0.65 + 0.44 * Math.sin(j * 17 + seed) ** 2;
    const arm = new Path2D();
    arm.moveTo(0.43, -0.23);
    arm.bezierCurveTo(0.62, -0.03, length - 0.13, -0.04, length, -0.06);
    arm.bezierCurveTo(length + 0.13, -0.08, length + 0.11, 0.1, length, 0.06);
    arm.bezierCurveTo(length - 0.15, 0.02, 0.6, 0.04, 0.43, 0.23);
    arm.closePath();
    path.addPath(arm, new DOMMatrix().rotate((angle * 180) / Math.PI));
  }
  return path;
}
const shots = [
  { x: -0.24, y: 0.09, size: 0.42 },
  { x: 0.25, y: -0.1, size: 0.39, accent: true },
  { x: 0, y: 0, size: 0.48 },
  { x: -0.22, y: -0.17, size: 0.25, accent: true },
  { x: 0.23, y: 0.16, size: 0.26 },
];
// 背景に飛ばすインクの数、位置、形をランダムに決める
function createShots() {
  const count = 3 + Math.floor(Math.random() * 3);
  const impacts = shots.slice(0, count).map((shot, i) => {
    const offset = i === 2 ? 0 : 0.025;
    return {
      ...shot,
      x: shot.x + (Math.random() * 2 - 1) * offset,
      y: shot.y + (Math.random() * 2 - 1) * offset,
      size: shot.size * (0.93 + Math.random() * 0.14),
      rotation: Math.random() * Math.PI * 2,
      shape: makeSplash(
        Math.random() * Math.PI * 2,
        12 + Math.floor(Math.random() * 6),
      ),
      drops: 34 + Math.floor(Math.random() * 17),
    };
  });
  for (let i = count - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [impacts[i], impacts[j]] = [impacts[j], impacts[i]];
  }
  impacts.forEach((impact, i) => (impact.delay = (205 * i) / (count - 1)));
  return impacts;
}

const paintLayers = new Map();
const resetPaint = document.querySelector("#reset-paint");
let resetTimer;
// 射撃演出を止めて全ページの塗り跡を消す
function clearPaint() {
  weaponInk.stop();
  document.querySelectorAll("canvas.spray").forEach((mark) => mark.remove());
  for (const layer of paintLayers.values()) layer.remove();
  paintLayers.clear();
}

// 指定サイズの描画用キャンバスを作る
function createCanvas(width, height) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  canvas.setAttribute("aria-hidden", "true");
  return canvas;
}

// リセット時に画面を覆うインクの模様を作る
function resetTexture(w, h) {
  const size = Math.round(Math.min(160, Math.max(72, Math.min(w, h) * 0.19)));
  const tile = createCanvas(size, size);
  const ink = tile.getContext("2d");
  ink.scale(size / 160, size / 160);
  ink.fillStyle = colors[current];
  ink.fillRect(0, 0, 160, 160);
  const splash = makeSplash(2.1, 8);
  for (let row = -1; row <= 4; row++) {
    for (let col = -1; col <= 4; col++) {
      const n = ((row + 4) % 4) * 4 + ((col + 4) % 4);
      ink.save();
      ink.translate(col * 40 + (row % 2 ? 20 : 0), row * 40);
      ink.rotate(n * 1.75);
      ink.fillStyle = "#11101b26";
      ink.strokeStyle = ink.fillStyle;
      ink.lineWidth = 8;
      ink.lineCap = "round";
      if (n % 3 === 0) {
        ink.scale(22, 22);
        ink.fill(splash);
      } else if (n % 3 === 1) {
        ink.beginPath();
        ink.arc(0, 0, 12, 0.4, 5.6);
        ink.stroke();
      } else {
        ink.stroke(new Path2D("M-12 10L-4 -12L4 10L12 -12"));
      }
      ink.restore();
    }
  }
  const texture = createCanvas(w, h);
  const ctx = texture.getContext("2d");
  const pattern = ctx.createPattern(tile, "repeat");
  pattern.setTransform(new DOMMatrix().rotate(-13));
  ctx.fillStyle = pattern;
  ctx.fillRect(0, 0, w, h);
  const light = ctx.createLinearGradient(0, 0, w, h * 0.25);
  light.addColorStop(0, "#ffffff24");
  light.addColorStop(0.48, "#ffffff00");
  light.addColorStop(1, "#10072547");
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, w, h);
  return texture;
}

// 画面を上からインクで覆い、塗り跡を消してから流し切る
function pourInk() {
  const w = innerWidth;
  const h = innerHeight;
  const sheet = createCanvas(w, h);
  sheet.id = "ink-reset";
  const brush = sheet.getContext("2d");
  const texture = resetTexture(w, h);
  const amplitude = Math.min(h * 0.04, w * 0.045);
  const waves = Math.max(4, w / Math.min(200, h * 0.28));
  const incoming = Math.random() * Math.PI * 2;
  const outgoing = Math.random() * Math.PI * 2;
  document.body.append(sheet);

  // 波を重ねて流れるインクの不規則な縁を描く
  function edge(progress, seed, reverse) {
    const center = (h + 4 * amplitude + 4) * progress - 2 * amplitude - 2;
    const steps = Math.ceil(w / 3);
    for (let i = 0; i <= steps; i++) {
      const u = reverse ? 1 - i / steps : i / steps;
      const angle = u * waves * Math.PI * 2 + seed;
      const phase =
        angle + 0.55 * Math.sin(angle * 0.63 + seed) + progress * 1.6;
      const ripple =
        0.88 * Math.sin(phase) +
        0.27 * Math.sin(2.2 * angle - progress * 3) +
        0.15 * Math.sin(3.4 * angle + seed + progress * 4);
      brush.lineTo(u * w, center + amplitude * ripple);
    }
  }

  return new Promise((resolve) => {
    let start;
    let cleared = false;
    // 経過時間に合わせてインクが覆う範囲を更新する
    function frame(now) {
      start ??= now;
      const elapsed = reduced.matches
        ? 550
        : Math.min(now - start, cleared ? 550 : 245);
      const fill = Math.min(1, elapsed / 245);
      const drain = Math.min(1, Math.max(0, (elapsed - 295) / 255));
      brush.clearRect(0, 0, w, h);
      brush.save();
      brush.beginPath();
      edge(fill, incoming, false);
      edge(drain, outgoing, true);
      brush.closePath();
      brush.clip();
      brush.drawImage(texture, 0, 0);
      brush.restore();
      if (fill === 1 && !cleared) {
        clearPaint();
        cleared = true;
        start = now - 245;
      }
      if (drain < 1) requestAnimationFrame(frame);
      else {
        sheet.remove();
        resolve();
      }
    }
    requestAnimationFrame(frame);
  });
}

// 塗りを集計し、リセット後にスコアを表示する
resetPaint.onclick = async (event) => {
  event.stopPropagation();
  if (resetPaint.disabled) return;
  endDrag();
  finishRound();
  clearTimeout(resetTimer);
  resetPaint.disabled = true;
  resetPaint.textContent = "リセット中…";
  if (reduced.matches) clearPaint();
  else await pourInk();
  showScore();
  resetPaint.disabled = false;
  resetPaint.textContent = "✓ リセット完了";
  resetTimer = setTimeout(
    () => (resetPaint.textContent = "↺ 塗りリセット"),
    1000,
  );
};
// 着弾した範囲をページごとに描き、塗り率の計測にも反映する
function stamp(mark, x, y, size) {
  for (const page of pages) {
    const rect = page.getBoundingClientRect();
    const top = y - rect.top - size / 2;
    if (top >= rect.height || top + size <= 0) continue;
    let layer = paintLayers.get(page);
    if (!layer) {
      layer = createCanvas(Math.round(rect.width), Math.round(rect.height));
      layer.className = "paint";
      page.append(layer);
      paintLayers.set(page, layer);
    }
    const brush = layer.getContext("2d");
    brush.setTransform(
      layer.width / rect.width,
      0,
      0,
      layer.height / rect.height,
      0,
      0,
    );
    const left = x - rect.left - size / 2;
    brush.drawImage(mark, left, top, size, size);
    trackPaint(page, mark, rect, left, top, size);
  }
}

// 通常クリック用にランダムな大きさのインクを作る
function burstAt(x, y, color) {
  const mark = createCanvas(256, 256);
  const size = 90 + Math.floor(Math.random() * 91);
  drawSplash(mark.getContext("2d"), color, 128, 128, 65);
  showMark(mark, x, y, size);
}

// 通常射撃・装備・ガチャ共通のインクと飛沫を描く
function drawSplash(ink, color, x, y, radius, sx = 1, sy = 1, angle = 0) {
  ink.save();
  ink.translate(x, y);
  ink.rotate(angle);
  ink.scale(sx, sy);
  ink.rotate(Math.random() * Math.PI * 2);
  ink.scale(radius, radius * ((46 + Math.random() * 19) / 65));
  ink.fillStyle = color;
  const arms = 7 + Math.floor(Math.random() * 12);
  ink.fill(makeSplash(Math.random() * Math.PI * 2, arms));
  const drops = 12 + Math.floor(Math.random() * 23);
  for (let i = 0; i < drops; i++) {
    ink.rotate(2.4);
    ink.beginPath();
    ink.ellipse(
      1 + Math.random() * 0.78,
      0,
      0.04 + Math.random() * 0.11,
      0.045,
      0,
      0,
      Math.PI * 2,
    );
    ink.fill();
  }
  ink.restore();
}

// 塗り跡を残し、その上で着弾のアニメーションを再生する
function showMark(mark, x, y, size) {
  stamp(mark, x, y, size);
  if (reduced.matches) return;
  mark.className = "hit";
  mark.style.left = x + "px";
  mark.style.top = y + scrollY + "px";
  mark.style.width = mark.style.height = size + "px";
  mark.classList.add("spray");
  main.append(mark);
  const effect = mark.animate(
    [
      { scale: ".1", opacity: 1 },
      { scale: ".84", opacity: 0.9, offset: 0.25 },
      { scale: "1.12", opacity: 0 },
    ],
    { duration: 470, easing: "ease-out" },
  );
  effect.onfinish = effect.oncancel = () => mark.remove();
}
const clickColors = [
  ...new Set(colors),
  "#ff389d",
  "#3478ff",
  "#35ef69",
  "#ffbf00",
  "#ff2945",
  "#f6f4ff",
];
const palette = clickColors.map((color) => ({
  color,
  rgb: [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16)),
}));

// 指定位置の色に最も近いインク色を調べる
function inkAt(layer, x, y) {
  const rect = layer.getBoundingClientRect();
  if (x < rect.left || x >= rect.right || y < rect.top || y >= rect.bottom)
    return null;
  const px = Math.floor(((x - rect.left) * layer.width) / rect.width);
  const py = Math.floor(((y - rect.top) * layer.height) / rect.height);
  const pixel = layer.getContext("2d").getImageData(px, py, 1, 1).data;
  if (!pixel[3]) return null;
  let closest,
    best = Infinity;
  for (const { color, rgb } of palette) {
    const distance =
      (rgb[0] - pixel[0]) ** 2 +
      (rgb[1] - pixel[1]) ** 2 +
      (rgb[2] - pixel[2]) ** 2;
    if (distance === 0) return color;
    if (distance < best) {
      best = distance;
      closest = color;
    }
  }
  return closest;
}

// ブキ未装備時のクリックでインクを撃つ
document.addEventListener("click", (event) => {
  if (!equipped && event.detail) sprayAt(event.clientX, event.clientY);
});

// リセット中を除き、指定位置に通常のインクを飛ばす
function sprayAt(x, y) {
  if (resetPaint.disabled) return;
  burstAt(x, y, pickInk(x, y));
}

// すでにその場所にあるインクと違う色を選ぶ
function pickInk(x, y) {
  const page = pages[Math.floor((scrollY + y) / height)];
  const layer = paintLayers.get(page);
  const background = (layer && inkAt(layer, x, y)) || inkAt(canvas, x, y);
  let choices = clickColors.filter((color) => color !== background);
  const hits = document.querySelectorAll("canvas.hit");
  for (let i = hits.length - 1; i >= 0 && choices.length > 1; i--) {
    const hit = inkAt(hits[i], x, y);
    if (hit) choices = choices.filter((color) => color !== hit);
  }
  return choices[Math.floor(Math.random() * choices.length)];
}
const scenes = new Map();
// 動きが終わりに近づくほどゆっくりになるようにする
const easeOut = (t) => 1 - (1 - t) ** 3;

// 各ページの背景にインクが飛んで広がる様子を描く
function paint(index, center, elapsed, impacts) {
  const span = Math.min(width, height * 1.48);
  impacts.forEach(
    ({ x, y, delay, size, rotation, shape, drops, accent }, j) => {
      const time = elapsed - delay;
      if (time < 0) return;
      const tx = width / 2 + x * span;
      const ty = center + y * span;
      ctx.save();
      ctx.translate(tx, ty);
      ctx.fillStyle = accent ? colors[(index + 1) % 4] : colors[index];
      if (time < 190) {
        const dx = width * (index % 2 ? 0.12 : 0.88) - tx;
        const dy = height * 1.12 - ty;
        const distance = Math.hypot(dx, dy);
        ctx.rotate(Math.atan2(dy, dx));
        for (let k = 5; k >= 0; k--) {
          const t = 1 - time / 190 + k * 0.055;
          const r = (span * (0.023 + t * 0.052)) / (1 + k * 0.75);
          ctx.beginPath();
          ctx.ellipse(distance * t, 0, r * 1.7, r, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        const t = Math.min(1, (time - 190) / 310);
        const radius = size * span;
        ctx.rotate(rotation);
        ctx.scale(radius, radius);
        ctx.save();
        const scale =
          easeOut(Math.min(1, t * 1.65)) + 0.09 * Math.sin(Math.PI * t);
        ctx.scale(scale, scale);
        ctx.fill(shape);
        ctx.restore();
        const spread = easeOut(t);
        const growth = Math.min(1, t * 6);
        for (let k = 1; k <= drops; k++) {
          const a = k * 2.4 + j;
          const d = (0.82 + 0.64 * Math.sin(k * 13) ** 2) * spread;
          const r = (0.006 + 0.038 * ((k % 7) / 7) ** 2) * growth;
          ctx.beginPath();
          ctx.ellipse(
            d * Math.cos(a),
            d * Math.sin(a),
            r * (2 - t),
            r,
            a,
            0,
            Math.PI * 2,
          );
          ctx.fill();
        }
      }
      ctx.restore();
    },
  );
}
// スクロール位置に合わせて背景とページ表示を更新する
function render() {
  pending = false;
  const pos = Math.max(0, Math.min(pages.length - 1, scrollY / height));
  const active = Math.round(pos);
  if (active !== current) {
    current = active;
    document.documentElement.style.setProperty("--ink", colors[current]);
    links.forEach((a, i) => {
      if (i === current) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    });
    document.querySelector("footer span").textContent =
      "0" + (active + 1) + " / 05";
    next.href = "#" + pages[(active + 1) % pages.length].id;
    next.textContent = active === pages.length - 1 ? "TOP↑" : "SCROLL↓";
  }
  ctx.clearRect(0, 0, width, height);
  const now = performance.now();
  pages.forEach((page, i) => {
    const distance = Math.abs(i - pos);
    const content = page.firstElementChild;
    if (distance >= 1) {
      scenes.delete(i);
      return;
    }
    if (!scenes.has(i)) {
      if (
        distance > 0.72 &&
        !reduced.matches &&
        !page.matches(":focus-within")
      ) {
        content.style.opacity = "0";
        return;
      }
      scenes.set(i, { start: now, impacts: createShots() });
    }
    const scene = scenes.get(i);
    const elapsed = reduced.matches ? 800 : now - scene.start;
    ctx.globalAlpha = Math.min(1, (1 - distance) * 5);
    paint(i, height * (0.5 + i - pos), elapsed, scene.impacts);
    const reveal = Math.min(1, Math.max(0, (elapsed - 325) / 240));
    content.style.opacity = Math.min(1, reveal * 3);
    content.style.scale =
      0.78 + 0.22 * easeOut(reveal) + 0.06 * Math.sin(Math.PI * reveal);
    if (elapsed < 710) schedule();
  });
}
// 連続したスクロールの描画を次のフレームにまとめる
function schedule() {
  if (!pending) requestAnimationFrame(render);
  pending = true;
}
// 画面サイズと解像度に合わせて背景を描き直す
function resize() {
  width = document.documentElement.clientWidth;
  height = pages[0].getBoundingClientRect().height;
  const ratio = Math.min(devicePixelRatio, 2);
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  render();
}
pages.forEach((page, i) => page.style.setProperty("--ink", colors[i]));
window.addEventListener("resize", resize);
reduced.addEventListener("change", render);
window.addEventListener("scroll", schedule, { passive: true });
resize();
const main = document.querySelector("main");
let drag = null;
let dragged = false;
// 押した位置を記録し、装備中なら射撃を始める
document.addEventListener("pointerdown", (event) => {
  dragged = false;
  if (
    (event.pointerType !== "mouse" && !equipped) ||
    !event.isPrimary ||
    resetPaint.disabled ||
    event.button !== 0 ||
    !main.contains(event.target) ||
    event.target.closest("a, button:not(.enter), [role='button']")
  )
    return;
  if (equipped && event.target.closest("button")) return;
  drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
  if (equipped) startFiring(drag);
});
// 塗っている間はブラウザ標準のドラッグを防ぐ
main.addEventListener("dragstart", (event) => {
  if (drag) event.preventDefault();
});
// ポインターに照準を合わせ、未装備なら移動に沿って塗る
window.addEventListener("pointermove", (event) => {
  if (!drag || event.pointerId !== drag.id) return;
  if (!(event.buttons & 1)) return endDrag();
  const { clientX: x, clientY: y, timeStamp: time } = event;
  if (equipped) return moveAim(x, y);
  if (!dragged) {
    if (Math.hypot(x - drag.x, y - drag.y) < 5) return;
    dragged = true;
    main.setPointerCapture(drag.id);
  }
  const last = drag.lastDrop;
  if (
    !last ||
    (time - last.time >= 45 && Math.hypot(x - last.x, y - last.y) >= 48)
  ) {
    sprayAt(x, y);
    drag.lastDrop = { x, y, time };
  }
});
// ドラッグや射撃を終了し、ポインターの捕捉を解除する
function endDrag(event) {
  if (!drag || (event?.pointerId != null && event.pointerId !== drag.id))
    return;
  if (equipped) stopFiring(event?.type === "pointerup");
  if (main.hasPointerCapture(drag.id)) main.releasePointerCapture(drag.id);
  drag = null;
}
window.addEventListener("pointerup", endDrag);
window.addEventListener("pointercancel", endDrag);
window.addEventListener("blur", endDrag);
// ドラッグ直後のクリックで誤操作が起きるのを防ぐ
document.addEventListener(
  "click",
  (event) => {
    if (dragged && event.detail) {
      event.preventDefault();
      event.stopImmediatePropagation();
      dragged = false;
    }
  },
  true,
);

const dive = document.querySelector("#dive");
const water = dive.querySelector("canvas");
const panel = dive.querySelector("article");
const details = document.querySelector("#details");

// 指定したHTMLテンプレートの中身を複製する
function cloneTemplate(id) {
  return document.getElementById(id).content.firstElementChild.cloneNode(true);
}

// 投稿や抽選結果をリストの先頭に追加する
function addRow(list, text) {
  const row = document.createElement("li");
  row.textContent = text;
  list.prepend(row);
  return row;
}

// 詳細画面のブキ抽選と履歴を準備する
function createRollBoard() {
  const board = cloneTemplate("roll-template");
  const list = board.querySelector("ul");
  const output = board.querySelector("output");
  const button = board.querySelector("button");
  button.onclick = async () => {
    if (draw.disabled) return;
    button.disabled = true;
    output.textContent = "抽選中…";
    await drawWeapon(output);
    addRow(list, result.textContent);
    button.disabled = false;
  };
  return board;
}

// 募集・動画共有のページに合わせて投稿フォームを作る
function createPostBoard(page) {
  const board = cloneTemplate("post-template");
  const list = board.querySelector("ul");
  const form = board.querySelector("form");
  const [title, body] = form.querySelectorAll("input");
  const video = page.id === "clips";
  if (video) {
    title.placeholder = "プレイの見どころ";
    body.type = "url";
    body.placeholder = "https://youtu.be/…";
    body.pattern = "https://([a-zA-Z0-9]+\\.)*(youtube\\.com|youtu\\.be)/.+";
    body.parentElement.firstChild.textContent = "YouTubeのURL";
  } else {
    body.placeholder =
      page.id === "coach"
        ? "ウデマエ・練習したいこと"
        : "時間帯・通話の有無など";
  }
  // 入力内容を投稿一覧に追加してフォームを空にする
  form.onsubmit = (event) => {
    event.preventDefault();
    const row = addRow(list, title.value.trim());
    row.append(document.createElement("br"));
    if (video) {
      const link = document.createElement("a");
      link.href = body.value;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "YouTubeで見る ↗";
      row.append(link);
    } else row.append(body.value.trim());
    form.reset();
  };
  addRow(list, page.querySelector("p").innerText);
  return board;
}

let origin,
  busy = false;
const pool = makeSplash(1.3, 13);
// インクに潜る演出と浮上する演出を切り替える
function transition(opening) {
  endDrag();
  weaponInk.stop();
  busy = true;
  const brush = water.getContext("2d");
  const w = (water.width = dive.clientWidth);
  const h = (water.height = dive.clientHeight);
  const start = performance.now();
  const radius = Math.hypot(w, h) * 1.85;
  const color = dive.style.getPropertyValue("--ink");
  // インクの広がりに合わせて詳細画面の表示範囲を変える
  function frame(now) {
    const progress = reduced.matches ? 1 : Math.min(1, (now - start) / 760);
    const t = opening ? progress : 1 - progress;
    const swell = Math.min(1, t / 0.58);
    const depth = easeOut(Math.max(0, (t - 0.48) / 0.52));
    const x = origin.x + (w / 2 - origin.x) * swell;
    const y = origin.y + (h / 2 - origin.y) * swell;
    brush.clearRect(0, 0, w, h);
    brush.save();
    brush.translate(x, y);
    brush.rotate(t * 0.55);
    const size = radius * swell ** 2;
    brush.scale(size, size);
    brush.fillStyle = color;
    brush.fill(pool);
    brush.restore();
    for (let i = 1; i <= 26; i++) {
      const a = i * 2.4;
      const d = ((i % 7) + 2) * size * 0.15;
      brush.beginPath();
      brush.arc(
        x + d * Math.cos(a),
        y + d * Math.sin(a) - t * h * 0.12,
        size * (0.012 + (i % 4) * 0.01),
        0,
        Math.PI * 2,
      );
      brush.fillStyle = i % 3 ? color : "#ffffff66";
      brush.fill();
    }
    panel.style.clipPath = "circle(" + depth * radius * 0.4 + "px at 50% 50%)";
    panel.style.opacity = depth;
    panel.style.transform = "scale(" + (0.74 + depth * 0.26) + ")";
    if (progress < 1) return requestAnimationFrame(frame);
    busy = false;
    if (!opening) dive.close();
    else panel.style.clipPath = "none";
  }
  frame(start);
}
pages.slice(1).forEach((page) => {
  const heading = page.querySelector("h2");
  const label = page.querySelector("small").textContent;
  let board;
  const enter = cloneTemplate("enter-template");
  enter.setAttribute("aria-label", label + "を開く");
  heading.append(enter);
  // 選んだページの詳細を開き、潜る演出を始める
  enter.onclick = (event) => {
    event.stopPropagation();
    if (busy || dive.open) return;
    const rect = heading.getBoundingClientRect();
    origin = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
    dive.style.setProperty("--ink", page.style.getPropertyValue("--ink"));
    document.querySelector("#dive-title").textContent = label;
    board ??= page.id === "roll" ? createRollBoard() : createPostBoard(page);
    details.replaceChildren(board);
    if (page === rollPage && board.querySelector(".equip").dataset.weapon) {
      offerWeapon(board, board.querySelector("output").textContent);
    }
    dive.showModal();
    panel.scrollTop = 0;
    transition(true);
  };
});
// 演出中でなければ浮上して詳細画面を閉じる
function surface() {
  if (!busy) transition(false);
}
document.querySelector("#surface").onclick = surface;
// Escキーでも浮上の演出を通して閉じる
dive.addEventListener("cancel", (event) => {
  event.preventDefault();
  surface();
});
dive.addEventListener("click", (event) => event.stopPropagation());
