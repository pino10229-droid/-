// ブキの射撃設定と、ガチャ・装備時の描画処理をまとめる
const weaponInk = (() => {
  const profiles = [];
  // ブキ名の先頭部分と射撃パターンを対応付ける
  const register = (names, type, options) => {
    const prefixes = names.split("|");
    profiles.push({ prefixes, type, ...options });
  };
  // 連射間隔や弾のばらつきを登録する
  const gun = (names, frames, radius, spread, count, extra = {}) =>
    register(names, "gun", { frames, radius, spread, count, ...extra });
  gun(
    "スプラシューター|ヒーローシューター|オーダーシューター|オクタシューター",
    6,
    36,
    36,
    8,
  );
  gun(".96ガロン", 12, 54, 49, 4);
  gun(".52ガロン", 9, 45, 42, 5);
  gun("シャープマーカー", 5, 29, 0, 10);
  gun("わかばシューター|もみじシューター", 5, 35, 62, 11);
  gun("H3リールガン", 5, 45, 5, 3);
  gun("L3リールガン", 4, 29, 6, 3);
  gun("N-ZAP", 5, 28, 32, 10);
  gun("ジェットスイーパー", 8, 29, 18, 6);
  gun("プライムシューター", 8, 38, 10, 6);
  gun("プロモデラー", 4, 32, 79, 13);
  gun("ボールドマーカー", 5, 41, 60, 9);
  gun("ボトルガイザー", 7, 32, 43, 7, { first: true });
  gun("スペースシューター", 6, 31, 55, 9);

  // 左右交互に撃つマニューバーの設定を登録する
  const dual = (names, frames, radius, spread, count) =>
    gun(names, frames, radius, spread, count, { dual: true });
  dual("ケルビン525", 9, 38, 35, 6);
  dual("クアッドホッパー", 6, 31, 44, 8);
  dual("スパッタリー", 5, 36, 48, 10);
  dual("スプラマニューバー|オーダーマニューバー", 5, 32, 38, 10);
  dual("デュアルスイーパー", 6, 30, 29, 8);
  dual("ガエンFF", 8, 34, 20, 6);

  // チャージ後に連射するスピナーの設定を登録する
  const spin = (
    names,
    charge,
    radius,
    spread,
    count,
    frames = 4,
    shift = false,
  ) => gun(names, frames, radius, spread, count, { charge, shift });
  spin("ハイドラント", 480, 38, 35, 19);
  spin("クーゲルシュライバー", 290, 32, 56, 16, 3, true);
  spin("スプラスピナー", 175, 30, 43, 11);
  spin("ノーチラス", 270, 32, 20, 13);
  spin("バレルスピナー|オーダースピナー", 340, 33, 30, 16);
  spin("イグザミナー", 390, 32, 42, 19, 3);

  // チャージャーの溜め時間や弾の大きさを登録する
  const sniper = (names, charge, radius, count = 1) =>
    register(names, "beam", { charge, radius, count });
  sniper("リッター4K|4Kスコープ", 530, 86);
  sniper("スプラチャージャー|スプラスコープ|オーダーチャージャー", 390, 73);
  sniper("14式竹筒銃", 145, 40);
  sniper("スクイックリン", 225, 58);
  sniper("ソイチューバー", 465, 68);
  sniper("R-PEN/", 360, 34, 5);

  // ローラーやフデの振り幅と振る回数を登録する
  const fan = (names, count, reach, radius, charge, swings = 1) =>
    register(names, "fan", { count, reach, radius, charge, swings });
  fan("ダイナモローラー", 18, 306, 52, 380);
  fan("スプラローラー|オーダーローラー", 13, 256, 45, 180);
  fan("ヴァリアブルローラー", 11, 241, 44, 155);
  fan("カーボンローラー", 13, 214, 38, 90);
  fan("ワイドローラー", 16, 345, 40, 160);
  fan("パブロ", 3, 135, 47, 0, 3);
  fan("ホクサイ|オーダーブラシ", 5, 195, 48, 50, 2);
  fan("フィンセント", 8, 249, 54, 210, 2);

  // ブラスターの爆発範囲や着弾までの時間を登録する
  const blast = (names, radius, travel, count = 1) =>
    register(names, "blast", { radius, travel, count });
  blast("ロングブラスター", 139, 290);
  blast("ホットブラスター", 134, 217);
  blast("クラッシュブラスター", 81, 165, 3);
  blast("Rブラスターエリート", 97, 300);
  blast("ノヴァブラスター|オーダーブラスター", 148, 140);
  blast("ラピッドブラスター", 101, 255);
  blast("S-BLAST", 88, 265);

  register("パラシェルター|オーダーパラシェルター", "pellets", {
    rings: [6, 4],
    reach: 147,
  });
  register("キャンピングシェルター", "pellets", { rings: [6, 6], reach: 182 });
  register("スパイガジェット", "pellets", { rings: [2, 4], reach: 130 });
  register("24式張替傘", "pellets", { rings: [6, 4], reach: 106 });
  register("トライストリンガー|オーダーストリンガー", "arrow", {
    count: 3,
    charge: 285,
    reach: 138,
  });
  register("フルイドV", "arrow", { count: 5, charge: 365, reach: 237 });
  register("LACT-450", "arrow", { count: 3, charge: 0, reach: 156 });
  register("ドライブワイパー", "slash", {
    charge: 180,
    reach: 147,
    radius: 31,
  });
  register("ジムワイパー|オーダーワイパー", "slash", {
    charge: 290,
    reach: 163,
    radius: 41,
  });
  register("デンタルワイパー", "slash", {
    charge: 350,
    reach: 263,
    radius: 39,
    horizontal: true,
  });
  register("バケットスロッシャー|オーダースロッシャー", "bucket", { count: 1 });
  register("ヒッセン", "bucket", { count: 3 });
  register("モップリン", "bucket", { count: 2 });
  register("オーバーフロッシャー", "bubble", { count: 4 });
  register("エクスプロッシャー", "blast", {
    radius: 152,
    travel: 335,
    count: 1,
    lob: true,
  });
  register("スクリュースロッシャー", "spiral", { radius: 80 });

  const tau = Math.PI * 2;
  // ゼロを中心に正負のランダムな値を返す
  const random = (n) => (Math.random() * 2 - 1) * n;
  // アニメーションの進み具合を0〜1に収める
  const clamp = (t) => Math.max(0, Math.min(1, t));
  // ブキ名に一致する射撃設定を探す
  const lookup = (name) =>
    profiles.find((p) => p.prefixes.some((prefix) => name.startsWith(prefix)));

  const patterns = {
    // 連射の間隔と各弾のばらつきを決める
    gun(fire, profile) {
      const { count, radius, charge = 0, dual, frames } = profile;
      let at = charge;
      for (let i = 0; i < count; i++) {
        const side = i % 2 ? 1 : -1;
        const tight = profile.shift && i >= 9;
        const spread = tight ? 9 : profile.spread;
        const sweep = i / (count - 1) - 0.5;
        const x = dual
          ? side * 100 + sweep * 65
          : sweep * (count === 3 ? 145 : 285);
        const first = profile.first && !i;
        fire(
          at,
          x + (first ? 0 : random(spread)),
          -sweep * 68 + (first ? 0 : random(spread)),
          first ? 46 : radius,
          { side: dual ? side : 1 },
        );
        at += ((first ? 9 : tight ? 5 : frames) * 1000) / 60;
      }
    },
    // チャージ後に直線状の弾を撃つ
    beam(fire, { count, radius, charge = 0 }) {
      for (let i = 0; i < count; i++) {
        fire(
          charge + i * 160,
          (i - (count - 1) / 2) * 69,
          count > 1 ? random(23) : 0,
          radius,
          { travel: 70, beam: true, sy: 1.22 },
        );
      }
    },
    // ローラーやフデを振った方向に扇状に飛ばす
    fan(fire, { count, radius, charge = 0, reach, swings }) {
      for (let j = 0; j < swings; j++) {
        const side = j % 2 ? -1 : 1;
        const brush = swings > 1;
        for (let i = 0; i < count; i++) {
          const u = (2 * i) / (count - 1) - 1;
          const y = brush
            ? (j - (swings - 1) / 2) * 68 + u * side * 48
            : u * u * 54 - 24;
          fire(
            charge + j * 215 + (u + 1) * (brush ? 54 : 12),
            u * reach * side,
            y + random(18),
            radius + random(8),
            {
              arc: 120,
              side: brush ? -side : u,
              sy: brush ? 0.69 : 1.45,
              sx: brush ? 1.65 : 1,
              angle: brush ? side * 0.29 : u * -0.23,
            },
          );
        }
      }
    },
    // シェルターの散弾を中心とその周囲に配置する
    pellets(fire, { rings, reach }) {
      fire(0, 0, 0, 39);
      rings.forEach((num, ring) => {
        for (let i = 0; i < num; i++) {
          const a = (tau * i) / num + ring * 0.72 + random(0.11);
          const d = reach * (ring ? 1 : 0.54);
          fire(0, Math.cos(a) * d, Math.sin(a) * d * 0.72, ring ? 25 : 31, {
            travel: 135,
          });
        }
      });
    },
    // 弓の矢を横に並べ、爆発までの時間を設定する
    arrow(fire, { count, charge = 0, reach }) {
      for (let i = 0; i < count; i++) {
        const u = (2 * i) / (count - 1) - 1;
        fire(charge, u * reach, 22 * u * u, charge ? 21 : 49, {
          travel: 130,
          fuse: charge ? 767 : 0,
          sy: 1.38,
          side: u,
        });
      }
    },
    // ワイパーの斬撃を縦または横に並べる
    slash(fire, { radius, charge = 0, reach, horizontal }) {
      for (let i = -3; i <= 3; i++) {
        const u = i / 3,
          d = reach * u;
        fire(
          charge + i * 9,
          horizontal ? d : d * 0.08,
          horizontal ? -12 * u : d,
          radius * (1 - 0.25 * u * u),
          {
            sx: horizontal ? 1.95 : 1,
            sy: horizontal ? 1 : 1.55,
            travel: 105,
          },
        );
      }
    },
    // バケツから放物線を描いて飛ぶインクを配置する
    bucket(fire, { count }) {
      for (let i = 0; i < count; i++) {
        const offset = i - (count - 1) / 2;
        fire(
          count === 2 ? i * 133 : 0,
          offset * 146,
          random(18),
          count === 1 ? 97 : 66,
          {
            sy: 1.52,
            angle: offset * 0.34,
            arc: 220,
            travel: 290,
            side: offset,
          },
        );
      }
    },
    // 泡を時間差で4つ飛ばす
    bubble(fire) {
      for (let i = 0; i < 4; i++)
        fire(i * 83, i * 79 - 118, 35 * Math.cos(i * 2), 32, {
          travel: 260,
          bubble: true,
          arc: 105,
        });
    },
    // 回転しながら飛ぶ弾を設定する
    spiral(fire, { radius }) {
      fire(0, 0, 0, radius, { spin: true, travel: 335, arc: 95 });
    },
    // ブラスターの爆発位置と発射間隔を決める
    blast(fire, { count, radius, travel, lob }) {
      for (let i = 0; i < count; i++)
        fire(i * 333, (i - (count - 1) / 2) * 149, 0, radius, {
          blast: true,
          travel,
          arc: lob ? 216 : 0,
        });
    },
  };

  // ブキの設定から一連の射撃データを作る
  function plan(p) {
    const hits = [];
    // 発射時刻や着弾位置などを1発分追加する
    function fire(delay, x, y, radius, attrs = {}) {
      hits.push({ delay, x, y, radius, travel: 155, side: 1, ...attrs });
    }
    patterns[p.type](fire, p);
    return hits;
  }

  // 着弾ごとに飛沫を一度だけ描き、再生中の形を固定する
  function splashTexture(color) {
    const tile = createCanvas(384, 384);
    drawSplash(tile.getContext("2d"), color, 192, 192, 96);
    return tile;
  }

  // 泡や光の表現に使う楕円を塗りつぶす
  const ellipse = (ctx, x, y, rx, ry, angle = 0) => {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, angle, 0, tau);
    ctx.fill();
  };

  // 飛んでいる弾とその軌跡を描く
  function projectile(ctx, hit, t, color) {
    const { x, y, side, arc = 0, beam, bubble, spin } = hit;
    const startX = 275 * side;
    const startY = 405;
    // 飛行の進み具合から弾の座標を求める
    const point = (s) => [
      x + (startX - x) * (1 - s),
      y + (startY - y) * (1 - s) - arc * 4 * s * (1 - s),
    ];
    const [px, py] = point(t);
    const r = Math.min(40, hit.radius * 0.55) * (2.7 - t * 1.85);
    ctx.save();
    ctx.lineCap = "round";
    if (!bubble) {
      ctx.beginPath();
      ctx.moveTo(...point(beam ? 0 : t * 0.68));
      ctx.lineTo(px, py);
      ctx.lineWidth = beam ? 22 : r * 0.85;
      ctx.strokeStyle = color + "9c";
      ctx.stroke();
      ctx.lineWidth = beam ? 6 : r * 0.15;
      ctx.strokeStyle = "#ffffffba";
      ctx.stroke();
    }
    ctx.translate(px, py);
    if (spin) {
      ctx.rotate(t * 13);
      for (let i = 0; i < 3; i++) {
        ctx.rotate(tau / 3);
        ctx.beginPath();
        ctx.arc(0, 0, r * 1.6, 0, 1.64);
        ctx.strokeStyle = color;
        ctx.lineWidth = 13;
        ctx.stroke();
      }
    }
    const radius = bubble ? r * 1.62 : r;
    ctx.fillStyle = bubble ? color + "85" : color;
    ellipse(ctx, 0, 0, radius, radius);
    ctx.lineWidth = bubble ? 4 : 2;
    ctx.strokeStyle = bubble ? "#ffffffd9" : "#17102566";
    ctx.stroke();
    ctx.fillStyle = "#ffffffcb";
    ellipse(
      ctx,
      -radius * 0.36,
      -radius * 0.52,
      radius * 0.31,
      radius * 0.12,
      -0.6,
    );
    ctx.restore();
  }

  // 着弾からの時間に合わせてインクや爆発を広げる
  function impact(ctx, hit, age, color, explode) {
    const { x, y, sx = 1, sy = 1, angle = 0, texture } = hit;
    const power = explode ? 70 : hit.radius;
    const t = clamp(age / 215);
    const size =
      power * (1 - 0.85 * (1 - t) ** 5 + 0.105 * Math.sin(t * Math.PI));
    ctx.save();
    ctx.translate(x, y);
    if ((explode || hit.blast || hit.beam) && t < 1) {
      ctx.beginPath();
      ctx.arc(0, 0, power * (0.7 + 1.2 * t), 0, tau);
      ctx.strokeStyle = "#ffffffb0";
      ctx.lineWidth = 11 * (1 - t);
      ctx.stroke();
    }
    ctx.rotate(angle);
    const radius = size * 1.3;
    ctx.scale(radius * (explode ? 1 : sx), radius * (explode ? 1 : sy));
    ctx.drawImage(texture, -2, -2, 4, 4);
    ctx.restore();
  }

  let cancel = () => {};
  // ガチャ結果の表示位置に合わせて射撃演出を始める
  function play(name, host, anchor, reduced) {
    cancel();
    const p = lookup(name);
    if (!p || !host.isConnected || !anchor.isConnected) return;
    const modal = host.tagName === "DIALOG";
    const bounds = host.getBoundingClientRect();
    const box = anchor.getBoundingClientRect();
    if (box.bottom < 0 || box.top > innerHeight || !bounds.width) return;
    const canvas = document.createElement("canvas");
    canvas.className = "weapon-ink";
    canvas.setAttribute("aria-hidden", "true");
    const w = bounds.width,
      h = bounds.height;
    const ratio = Math.min(2, devicePixelRatio, 2200 / Math.max(w, h));
    canvas.width = w * ratio;
    canvas.height = h * ratio;
    host.append(canvas);
    const ctx = canvas.getContext("2d");
    const tall =
      (p.type === "slash" && !p.horizontal) ||
      p.type === "blast" ||
      p.type === "bucket";
    const scale = Math.min(w / 875, h / (tall ? 965 : 755), 1.5);
    const protectedItems = host.querySelectorAll(
      modal ? "output, #details button" : "strong, #draw, .equip",
    );
    const cy = modal
      ? Math.min(h * 0.72, box.bottom - bounds.top + h * 0.24)
      : (box.top + box.bottom) / 2 - bounds.top;
    const color = ["#30f4e2", "#fc4baa", "#b390ff"][
      Math.floor(Math.random() * 3)
    ];
    const hits = plan(p).map((hit) => ({
      ...hit,
      texture: splashTexture(color),
    }));
    const end = Math.max(
      ...hits.map((hit) => hit.delay + hit.travel + (hit.fuse || 0)),
    );
    let id;
    const start = performance.now();
    // 再生を止めて演出用のキャンバスを取り除く
    cancel = () => {
      cancelAnimationFrame(id);
      canvas.remove();
      cancel = () => {};
    };
    // チャージ、飛行、着弾を時刻に合わせて描き直す
    function frame(now) {
      const elapsed = Math.max(0, now - start);
      const time = reduced ? end + 380 : elapsed;
      const hold = reduced ? 980 : end + 620;
      if (
        !host.isConnected ||
        (modal && !host.open) ||
        elapsed >= hold + (reduced ? 0 : 390)
      ) {
        cancel();
        return;
      }
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.globalAlpha = clamp(1 - (elapsed - hold) / 390);
      ctx.translate(w / 2, cy);
      ctx.scale(scale, scale);
      if (p.charge && time < p.charge) {
        const amount = time / p.charge;
        ctx.beginPath();
        ctx.arc(0, 0, 90 - 52 * amount, -tau / 4, amount * tau - tau / 4);
        ctx.strokeStyle = color;
        ctx.lineWidth = 8;
        ctx.stroke();
        ctx.fillStyle = "#fff";
        ellipse(ctx, 0, 0, 6 + amount * 5, 6 + amount * 5);
      }
      for (const hit of hits) {
        const age = time - hit.delay - hit.travel;
        if (age < 0) continue;
        if (hit.fuse && age >= hit.fuse) {
          impact(ctx, hit, age - hit.fuse, color, true);
        } else {
          impact(ctx, hit, age, color, false);
          if (hit.fuse) {
            ctx.fillStyle = "#fff";
            ellipse(ctx, hit.x, hit.y, 5 + 3 * Math.cos(age / 51), 12, -0.24);
          }
        }
      }
      for (const hit of hits) {
        const t = (time - hit.delay) / hit.travel;
        if (t >= 0 && t < 1) projectile(ctx, hit, t, color);
        if (hit.bubble && t >= 1 && t < 2.3) {
          const bounce = (t - 1) / 1.3;
          projectile(
            ctx,
            {
              ...hit,
              x: hit.x - 550 * bounce,
              y: hit.y + 700 * bounce ** 2 - 170 * bounce,
              radius: 36 + bounce * 68,
            },
            1,
            color,
          );
        }
      }
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      const area = host.getBoundingClientRect();
      for (const item of protectedItems) {
        const rect = item.getBoundingClientRect();
        ctx.clearRect(
          rect.left - area.left - 3,
          rect.top - area.top - 3,
          rect.width + 6,
          rect.height + 6,
        );
      }
      id = requestAnimationFrame(frame);
    }
    id = requestAnimationFrame(frame);
  }
  // 装備中のブキの弾や飛沫を塗り跡用の画像に描く
  function paintShot(ctx, profile, color, charge, index) {
    const hits = plan(profile);
    const gun = profile.type === "gun";
    const scale = profile.type === "beam" ? 0.45 + charge * 0.75 : 1;
    ctx.scale(scale, scale);
    for (const hit of gun ? [hits[index % hits.length]] : hits) {
      if (gun) {
        hit.x =
          (profile.dual ? hit.side * 32 : 0) + random(profile.spread * 0.45);
        hit.y = random(profile.spread * 0.45);
      }
      const burst = hit.fuse && charge > 0.8;
      const radius = Math.min(180, (burst ? 70 : hit.radius) * 1.3);
      if (burst) drawSplash(ctx, color, hit.x, hit.y, radius);
      else
        drawSplash(ctx, color, hit.x, hit.y, radius, hit.sx, hit.sy, hit.angle);
    }
  }

  return { play, stop: () => cancel(), lookup, paintShot };
})();
