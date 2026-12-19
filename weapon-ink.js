const weaponInk = (() => {
  const profiles = [];
  const register = (names, type, options) => {
    const prefixes = names.split("|");
    profiles.push({ prefixes, type, ...options });
  };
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

  const dual = (names, frames, radius, spread, count) =>
    gun(names, frames, radius, spread, count, { dual: true });
  dual("ケルビン525", 9, 38, 35, 6);
  dual("クアッドホッパー", 6, 31, 44, 8);
  dual("スパッタリー", 5, 36, 48, 10);
  dual("スプラマニューバー|オーダーマニューバー", 5, 32, 38, 10);
  dual("デュアルスイーパー", 6, 30, 29, 8);
  dual("ガエンFF", 8, 34, 20, 6);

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

  const sniper = (names, charge, radius, count = 1) =>
    register(names, "beam", { charge, radius, count });
  sniper("リッター4K|4Kスコープ", 530, 86);
  sniper("スプラチャージャー|スプラスコープ|オーダーチャージャー", 390, 73);
  sniper("14式竹筒銃", 145, 40);
  sniper("スクイックリン", 225, 58);
  sniper("ソイチューバー", 465, 68);
  sniper("R-PEN/", 360, 34, 5);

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
  const random = (n) => (Math.random() * 2 - 1) * n;
  const clamp = (t) => Math.max(0, Math.min(1, t));
  const lookup = (name) =>
    profiles.find((p) => p.prefixes.some((prefix) => name.startsWith(prefix)));

  const patterns = {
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
    bubble(fire) {
      for (let i = 0; i < 4; i++)
        fire(i * 83, i * 79 - 118, 35 * Math.cos(i * 2), 32, {
          travel: 260,
          bubble: true,
          arc: 105,
        });
    },
    spiral(fire, { radius }) {
      fire(0, 0, 0, radius, { spin: true, travel: 335, arc: 95 });
    },
    blast(fire, { count, radius, travel, lob }) {
      for (let i = 0; i < count; i++)
        fire(i * 333, (i - (count - 1) / 2) * 149, 0, radius, {
          blast: true,
          travel,
          arc: lob ? 216 : 0,
        });
    },
  };

  function plan(p) {
    const hits = [];
    function fire(delay, x, y, radius, attrs = {}) {
      hits.push({ delay, x, y, radius, travel: 155, side: 1, ...attrs });
    }
    patterns[p.type](fire, p);
    return hits;
  }

  function splat(hit, p) {
    const explosive = hit.blast || hit.fuse;
    const round = hit.bubble || (p.rings && p.rings[0] === 2);
    const path = new Path2D();
    const dots = [];
    const arms = (explosive ? 13 : 7) + Math.floor(Math.random() * 5);
    const step = tau / arms;
    path.moveTo(0.8, 0);
    for (let i = 0; i < arms; i++) {
      const reach = round
        ? 0.87 + random(0.09)
        : (explosive ? 1.19 : 0.98) + random(0.43);
      const a = (i + 0.5) * step;
      const point = (d, offset) => [
        d * Math.cos(a + step * offset),
        d * Math.sin(a + step * offset),
      ];
      const thick = 0.19 + random(0.11);
      const lean = random(0.16);
      path.bezierCurveTo(
        ...point(0.79, -0.22),
        ...point(reach, lean - thick),
        ...point(reach, lean),
      );
      path.bezierCurveTo(
        ...point(reach, lean + thick),
        ...point(0.79, 0.22),
        ...point(0.8, 0.5),
      );
      const d = reach + 0.29 + Math.random() * 0.48;
      const r = 0.033 + Math.random() * 0.095;
      dots.push({ a, d, r });
    }
    path.closePath();
    const drips = [];
    if (!round && !hit.fuse && !hit.beam && p.type !== "slash") {
      const large = hit.radius > 64;
      const n = large ? 3 : Math.random() < 0.42 ? 1 : 0;
      for (let i = 0; i < n; i++) {
        drips.push({
          offset: random(0.56),
          length: 0.8 + Math.random() * (large ? 0.62 : 1.14),
          width: 0.042 + Math.random() * 0.065,
        });
      }
    }
    return { path, dots, drips };
  }

  const ellipse = (ctx, x, y, rx, ry, angle = 0) => {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, angle, 0, tau);
    ctx.fill();
  };

  function projectile(ctx, hit, t, color) {
    const { x, y, side, arc = 0, beam, bubble, spin } = hit;
    const startX = 275 * side;
    const startY = 405;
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

  function impact(ctx, hit, age, color, explode) {
    const { x, y, sx = 1, sy = 1, angle = 0, path, dots } = hit;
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
    ctx.fillStyle = color;
    for (const drip of hit.drips) {
      const flow = clamp((age - 60) / 480);
      const x = drip.offset * size * sx;
      const y = size * (0.46 + (drip.length - 0.46) * flow ** 0.65);
      const r = size * drip.width;
      ctx.beginPath();
      ctx.moveTo(x - 2.2 * r, 0);
      ctx.quadraticCurveTo(x - 0.4 * r, y * 0.67, x - r, y);
      ctx.arc(x, y, r, Math.PI, 0, true);
      ctx.quadraticCurveTo(x + 0.4 * r, y * 0.67, x + 2.2 * r, 0);
      ctx.fill();
    }
    ctx.rotate(angle);
    ctx.scale(size * (explode ? 1 : sx), size * (explode ? 1 : sy));
    ctx.strokeStyle = "#160c3259";
    ctx.lineWidth = 2.3 / size;
    ctx.stroke(path);
    ctx.fill(path);
    const fly = 1 - (1 - clamp(age / 340)) ** 3;
    for (const { a, d, r } of dots) {
      const length = d * fly;
      ellipse(
        ctx,
        Math.cos(a) * length,
        Math.sin(a) * length + 0.18 * fly ** 3,
        r * (2.3 - fly),
        r,
        a,
      );
    }
    ctx.fillStyle = "#ffffff65";
    ellipse(ctx, -0.34, -0.49, 0.23, 0.066, -0.57);
    ellipse(ctx, -0.56, -0.26, 0.055, 0.043);
    ctx.restore();
  }

  let cancel = () => {};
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
      modal ? "output, #details button" : "strong, #draw",
    );
    const cy = modal
      ? Math.min(h * 0.72, box.bottom - bounds.top + h * 0.24)
      : (box.top + box.bottom) / 2 - bounds.top;
    const color = ["#30f4e2", "#fc4baa", "#b390ff"][
      Math.floor(Math.random() * 3)
    ];
    const hits = plan(p).map((hit) => ({ ...hit, ...splat(hit, p) }));
    const end = Math.max(
      ...hits.map((hit) => hit.delay + hit.travel + (hit.fuse || 0)),
    );
    let id;
    const start = performance.now();
    cancel = () => {
      cancelAnimationFrame(id);
      canvas.remove();
      cancel = () => {};
    };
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
  return { play, stop: () => cancel() };
})();
