/* ============================================================
   canvas-fx.js — Interactive Fireworks, Confetti, Wish Lanterns
   & Subtle Tech Constellation Sky Engine
   ============================================================ */
(function (global) {
  "use strict";

  const PALETTES = {
    twilight: [
      ["#FFD166", "#FFF3B0", "#FF9F43"],
      ["#FF5E62", "#FF9966", "#FFD166"],
      ["#FF75A0", "#FFC2D4", "#FFD166"],
      ["#56CCF2", "#B8F2FF", "#A78BFA"],
      ["#34D399", "#A7F3D0", "#FFD166"],
      ["#C4B5FD", "#FF75A0", "#56CCF2"],
    ],
    carnival: [
      ["#E11D48", "#F97316", "#FACC15"],
      ["#F59E0B", "#EF4444", "#EC4899"],
      ["#0284C7", "#06B6D4", "#7C3AED"],
      ["#059669", "#10B981", "#F59E0B"],
      ["#DB2777", "#F43F5E", "#FB923C"],
    ],
  };

  class SkyFXEngine {
    constructor(canvas, onBurst) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.onBurst = onBurst || function () {};
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);

      this.theme = "twilight";
      this.reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      this.rockets = [];
      this.sparks = [];
      this.confetti = [];
      this.lanterns = [];
      this.stars = [];
      this.nodes = [];
      this.pointer = { x: -999, y: -999 };
      this.lastTime = performance.now();
      this.autoTimer = 1.6;
      this.rafId = null;

      this.resize();
      this.seedBackground();
      this.bindEvents();
      this.loop = this.loop.bind(this);
      this.rafId = requestAnimationFrame(this.loop);
    }

    setTheme(theme) {
      this.theme = theme === "carnival" ? "carnival" : "twilight";
    }

    setReducedMotion(flag) {
      this.reducedMotion = Boolean(flag);
    }

    resize() {
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.canvas.width = Math.floor(this.width * this.dpr);
      this.canvas.height = Math.floor(this.height * this.dpr);
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      this.seedBackground();
    }

    seedBackground() {
      const area = this.width * this.height;
      const starCount = Math.min(95, Math.max(40, Math.floor(area / 18000)));
      this.stars = Array.from({ length: starCount }, () => ({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        r: 0.7 + Math.random() * 1.7,
        phase: Math.random() * Math.PI * 2,
        speed: 0.6 + Math.random() * 1.4,
      }));

      const nodeCount = Math.min(28, Math.max(12, Math.floor(area / 52000)));
      this.nodes = Array.from({ length: nodeCount }, () => ({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        vx: (Math.random() - 0.5) * 14,
        vy: -4 - Math.random() * 12,
        r: 1.5 + Math.random() * 1.8,
      }));
    }

    bindEvents() {
      let resizeTimer = null;
      window.addEventListener("resize", () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => this.resize(), 120);
      });

      window.addEventListener("pointermove", (e) => {
        this.pointer.x = e.clientX;
        this.pointer.y = e.clientY;
      }, { passive: true });

      window.addEventListener("pointerleave", () => {
        this.pointer.x = -999;
        this.pointer.y = -999;
      });
    }

    pickPalette() {
      const list = PALETTES[this.theme] || PALETTES.twilight;
      return list[Math.floor(Math.random() * list.length)];
    }

    launchFirework(targetX, targetY, options = {}) {
      const tx = typeof targetX === "number" ? targetX : this.width * (0.14 + Math.random() * 0.72);
      const ty = typeof targetY === "number" ? targetY : this.height * (0.14 + Math.random() * 0.42);
      const palette = options.palette || this.pickPalette();
      const big = Boolean(options.big);
      const shape = options.shape || this.pickShape();

      if (this.reducedMotion) {
        this.explode(tx, ty, palette, { big: false, shape: "ring", quiet: options.quiet, reduced: true });
        return;
      }

      if (options.instant) {
        this.explode(tx, ty, palette, { big, shape, quiet: options.quiet });
        return;
      }

      const startX = tx + (Math.random() - 0.5) * 140;
      const startY = this.height + 16;
      const flightTime = 0.52 + Math.random() * 0.28;
      this.rockets.push({
        x: startX,
        y: startY,
        tx,
        ty,
        sx: startX,
        sy: startY,
        t: 0,
        dur: flightTime,
        color: palette[0],
        palette,
        big,
        shape,
        quiet: Boolean(options.quiet),
        trail: [],
      });
    }

    pickShape() {
      const r = Math.random();
      if (r < 0.45) return "chrysanthemum";
      if (r < 0.68) return "ring";
      if (r < 0.84) return "star";
      return "heart";
    }

    explode(x, y, palette, opts = {}) {
      const big = Boolean(opts.big);
      const shape = opts.shape || "chrysanthemum";
      const count = opts.reduced ? 18 : big ? 76 : 48;

      if (!opts.quiet) {
        this.onBurst({ x, y, big, count: 1 });
        if (global.JoyAudio) global.JoyAudio.playFireworkPop(big);
      }

      for (let i = 0; i < count; i++) {
        const angleBase = (Math.PI * 2 * i) / count;
        let vx = 0;
        let vy = 0;
        const speedBase = big ? 175 : 120;

        if (shape === "ring") {
          const speed = speedBase * (0.9 + Math.random() * 0.2);
          vx = Math.cos(angleBase) * speed;
          vy = Math.sin(angleBase) * speed;
        } else if (shape === "star") {
          const spikes = 5;
          const mod = 0.52 + 0.58 * Math.pow(Math.abs(Math.cos((angleBase * spikes) / 2)), 0.7);
          const speed = speedBase * mod * (0.92 + Math.random() * 0.16);
          vx = Math.cos(angleBase) * speed;
          vy = Math.sin(angleBase) * speed;
        } else if (shape === "heart") {
          const t = angleBase;
          const hx = 16 * Math.pow(Math.sin(t), 3);
          const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
          const scale = (big ? 11.5 : 8.2) * (0.92 + Math.random() * 0.16);
          vx = hx * scale;
          vy = hy * scale;
        } else {
          const jitterAngle = angleBase + (Math.random() - 0.5) * 0.18;
          const layer = i % 3 === 0 ? 0.58 : 1;
          const speed = speedBase * layer * (0.72 + Math.random() * 0.58);
          vx = Math.cos(jitterAngle) * speed;
          vy = Math.sin(jitterAngle) * speed;
        }

        this.sparks.push({
          x,
          y,
          vx,
          vy,
          color: palette[i % palette.length],
          size: opts.reduced ? 2.5 : big ? 2.4 + Math.random() * 2.2 : 1.9 + Math.random() * 1.9,
          life: 0,
          maxLife: opts.reduced ? 0.65 : (big ? 1.25 : 0.92) + Math.random() * 0.55,
          drag: 0.965,
          gravity: big ? 96 : 112,
          twinkle: Math.random() > 0.45,
          trail: [],
        });
      }

      // Soft central flash particle
      this.sparks.push({
        x,
        y,
        vx: 0,
        vy: 0,
        color: "#FFFDF7",
        size: big ? 26 : 18,
        life: 0,
        maxLife: 0.2,
        drag: 1,
        gravity: 0,
        isFlash: true,
        trail: [],
      });

      // Keep spark buffer bounded for rock-solid 60fps
      if (this.sparks.length > 900) {
        this.sparks.splice(0, this.sparks.length - 900);
      }
    }

    fireConfetti(originX, originY, amount = 54) {
      const palette = ["#FFD166", "#FF5E62", "#FF75A0", "#56CCF2", "#34D399", "#A78BFA", "#FF9F43"];
      const actual = this.reducedMotion ? Math.min(18, amount) : amount;

      for (let i = 0; i < actual; i++) {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.45;
        const speed = 260 + Math.random() * 440;
        const ox = typeof originX === "number" ? originX : this.width * (i % 2 === 0 ? 0.2 : 0.8);
        const oy = typeof originY === "number" ? originY : this.height * 0.55;

        this.confetti.push({
          x: ox + (Math.random() - 0.5) * 32,
          y: oy + (Math.random() - 0.5) * 20,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 80,
          w: 7 + Math.random() * 7,
          h: 4 + Math.random() * 5,
          color: palette[i % palette.length],
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 14,
          life: 0,
          maxLife: 2.3 + Math.random() * 1.5,
          shape: i % 4 === 0 ? "circle" : "rect",
        });
      }

      if (this.confetti.length > 260) {
        this.confetti.splice(0, this.confetti.length - 260);
      }
      if (global.JoyAudio) global.JoyAudio.playConfetti();
    }

    launchFinale(rainbow = false) {
      const waves = rainbow ? 9 : 6;
      for (let i = 0; i < waves; i++) {
        setTimeout(() => {
          const x = this.width * (0.14 + (i % 5) * 0.18 + (Math.random() - 0.5) * 0.08);
          const y = this.height * (0.14 + Math.random() * 0.34);
          const palette = rainbow
            ? [["#FFD166", "#FF5E62", "#56CCF2", "#34D399", "#FF75A0", "#A78BFA"][i % 6], "#FFFDF7", "#FFD166"]
            : this.pickPalette();
          this.launchFirework(x, y, { big: i % 2 === 0, palette });
        }, i * 190);
      }
      setTimeout(() => {
        this.fireConfetti(this.width * 0.22, this.height * 0.62, 42);
        this.fireConfetti(this.width * 0.78, this.height * 0.62, 42);
      }, 280);
    }

    spawnWishLantern(text) {
      const safeText = String(text || "2027 新年快乐").slice(0, 28);
      const colors = ["#FFD166", "#FF9F43", "#FF75A0", "#FF6B6B"];
      const glow = colors[Math.floor(Math.random() * colors.length)];
      this.lanterns.push({
        x: this.width * (0.18 + Math.random() * 0.64),
        y: this.height + 50,
        vx: (Math.random() - 0.5) * 14,
        vy: -36 - Math.random() * 22,
        swayPhase: Math.random() * Math.PI * 2,
        text: safeText,
        glow,
        scale: 0.92 + Math.random() * 0.18,
        alpha: 0,
      });
      if (this.lanterns.length > 14) {
        this.lanterns.shift();
      }
      if (global.JoyAudio) global.JoyAudio.playLaunchWhoosh();
    }

    loop(now) {
      const dt = Math.min(0.05, Math.max(0.001, (now - this.lastTime) / 1000));
      this.lastTime = now;
      this.update(dt, now * 0.001);
      this.render(now * 0.001);
      this.rafId = requestAnimationFrame(this.loop);
    }

    update(dt, elapsed) {
      // Gentle ambient auto-fireworks so the sky always feels alive & joyful
      if (!this.reducedMotion) {
        this.autoTimer -= dt;
        if (this.autoTimer <= 0) {
          this.autoTimer = 2.8 + Math.random() * 2.6;
          this.launchFirework(undefined, undefined, { quiet: true });
        }
      }

      // Tech constellation drifting nodes
      for (const n of this.nodes) {
        n.x += n.vx * dt;
        n.y += n.vy * dt;
        if (n.x < -12) n.x = this.width + 12;
        if (n.x > this.width + 12) n.x = -12;
        if (n.y < -12) n.y = this.height + 12;
      }

      // Rockets
      for (let i = this.rockets.length - 1; i >= 0; i--) {
        const r = this.rockets[i];
        r.t += dt;
        const p = Math.min(1, r.t / r.dur);
        const eased = 1 - Math.pow(1 - p, 2.4);
        r.x = r.sx + (r.tx - r.sx) * eased;
        r.y = r.sy + (r.ty - r.sy) * eased;
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 9) r.trail.shift();

        if (p >= 1) {
          this.explode(r.tx, r.ty, r.palette, { big: r.big, shape: r.shape, quiet: r.quiet });
          this.rockets.splice(i, 1);
        }
      }

      // Sparks
      for (let i = this.sparks.length - 1; i >= 0; i--) {
        const s = this.sparks[i];
        s.life += dt;
        if (s.life >= s.maxLife) {
          this.sparks.splice(i, 1);
          continue;
        }
        if (s.isFlash) continue;

        s.trail.push({ x: s.x, y: s.y });
        if (s.trail.length > 6) s.trail.shift();

        const dragPow = Math.pow(s.drag, dt * 60);
        s.vx *= dragPow;
        s.vy = s.vy * dragPow + s.gravity * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
      }

      // Confetti
      for (let i = this.confetti.length - 1; i >= 0; i--) {
        const c = this.confetti[i];
        c.life += dt;
        if (c.life >= c.maxLife || c.y > this.height + 60) {
          this.confetti.splice(i, 1);
          continue;
        }
        c.vx *= Math.pow(0.985, dt * 60);
        c.vy += 420 * dt;
        c.x += c.vx * dt + Math.sin(elapsed * 4 + c.rot) * 18 * dt;
        c.y += c.vy * dt;
        c.rot += c.vrot * dt;
      }

      // Sky lanterns carrying wishes
      for (let i = this.lanterns.length - 1; i >= 0; i--) {
        const l = this.lanterns[i];
        l.x += (l.vx + Math.sin(elapsed * 1.1 + l.swayPhase) * 14) * dt;
        l.y += l.vy * dt;
        l.alpha = Math.min(1, l.alpha + dt * 1.4);
        if (l.y < -120) {
          this.lanterns.splice(i, 1);
        }
      }
    }

    render(elapsed) {
      const ctx = this.ctx;
      const isDark = this.theme === "twilight";
      ctx.clearRect(0, 0, this.width, this.height);

      // 1. Twinkling stars / sunny soft bokeh dots
      for (const s of this.stars) {
        const alpha = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(elapsed * s.speed + s.phase));
        ctx.fillStyle = isDark
          ? `rgba(255, 240, 200, ${alpha.toFixed(3)})`
          : `rgba(245, 158, 11, ${(alpha * 0.42).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, isDark ? s.r : s.r * 1.6, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Subtle tech constellation lines (cursor-reactive)
      const maxLink = 135;
      ctx.lineWidth = 1;
      for (let i = 0; i < this.nodes.length; i++) {
        const a = this.nodes[i];
        ctx.fillStyle = isDark ? "rgba(86, 204, 242, 0.34)" : "rgba(2, 132, 199, 0.22)";
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < this.nodes.length; j++) {
          const b = this.nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < maxLink) {
            const alpha = (1 - d / maxLink) * (isDark ? 0.14 : 0.1);
            ctx.strokeStyle = isDark
              ? `rgba(167, 139, 250, ${alpha.toFixed(3)})`
              : `rgba(234, 88, 12, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        const pd = Math.hypot(a.x - this.pointer.x, a.y - this.pointer.y);
        if (pd < 180) {
          const alpha = (1 - pd / 180) * (isDark ? 0.3 : 0.22);
          ctx.strokeStyle = isDark
            ? `rgba(255, 209, 102, ${alpha.toFixed(3)})`
            : `rgba(225, 29, 72, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(this.pointer.x, this.pointer.y);
          ctx.stroke();
        }
      }

      // 3. Wish lanterns floating softly upward
      for (const l of this.lanterns) {
        ctx.save();
        ctx.translate(l.x, l.y);
        ctx.scale(l.scale, l.scale);
        ctx.globalAlpha = l.alpha * (isDark ? 0.94 : 0.88);

        // Warm halo
        const halo = ctx.createRadialGradient(0, 0, 6, 0, 0, 56);
        halo.addColorStop(0, l.glow + "88");
        halo.addColorStop(1, l.glow + "00");
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(0, 0, 56, 0, Math.PI * 2);
        ctx.fill();

        // Lantern body
        const bodyGrad = ctx.createLinearGradient(0, -26, 0, 24);
        bodyGrad.addColorStop(0, "#FFF4CC");
        bodyGrad.addColorStop(0.55, l.glow);
        bodyGrad.addColorStop(1, "#D94848");
        ctx.fillStyle = bodyGrad;
        this.roundRect(ctx, -20, -26, 40, 46, 12);
        ctx.fill();

        // Flame core
        ctx.fillStyle = "#FFFDF7";
        ctx.beginPath();
        ctx.arc(0, 12, 4.5, 0, Math.PI * 2);
        ctx.fill();

        // Bottom tassel string
        ctx.strokeStyle = "rgba(255, 218, 140, 0.7)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(0, 20);
        ctx.lineTo(0, 32);
        ctx.stroke();

        // Wish text pill floating next to lantern
        ctx.font = '600 13px "PingFang SC", "Microsoft YaHei UI", sans-serif';
        const tw = Math.min(200, ctx.measureText(l.text).width);
        ctx.fillStyle = isDark ? "rgba(24, 15, 44, 0.78)" : "rgba(255, 255, 255, 0.88)";
        this.roundRect(ctx, -(tw + 20) / 2, 34, tw + 20, 24, 12);
        ctx.fill();
        ctx.strokeStyle = l.glow + "AA";
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.fillStyle = isDark ? "#FFF9F0" : "#241840";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(l.text, 0, 46, 196);
        ctx.restore();
      }

      // 4. Rockets & Fireworks Sparks
      ctx.save();
      if (isDark) ctx.globalCompositeOperation = "lighter";

      for (const r of this.rockets) {
        if (r.trail.length > 1) {
          ctx.beginPath();
          ctx.moveTo(r.trail[0].x, r.trail[0].y);
          for (let k = 1; k < r.trail.length; k++) ctx.lineTo(r.trail[k].x, r.trail[k].y);
          ctx.strokeStyle = r.color;
          ctx.lineWidth = 2.6;
          ctx.globalAlpha = isDark ? 0.8 : 0.65;
          ctx.stroke();
        }
        ctx.fillStyle = isDark ? "#FFFDF7" : r.color;
        ctx.globalAlpha = 1;
        ctx.beginPath();
        ctx.arc(r.x, r.y, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }

      for (const s of this.sparks) {
        const progress = s.life / s.maxLife;
        let alpha = Math.pow(1 - progress, 1.35);
        if (s.twinkle && progress > 0.45) {
          alpha *= 0.45 + 0.55 * Math.abs(Math.sin(elapsed * 26 + s.x));
        }
        if (s.isFlash) {
          const g = ctx.createRadialGradient(s.x, s.y, 1, s.x, s.y, s.size * (1 + progress));
          g.addColorStop(0, isDark ? "rgba(255,253,240,0.9)" : "rgba(255,209,102,0.5)");
          g.addColorStop(1, "rgba(255,253,240,0)");
          ctx.globalAlpha = alpha;
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size * (1 + progress), 0, Math.PI * 2);
          ctx.fill();
          continue;
        }

        if (s.trail.length > 1) {
          ctx.beginPath();
          ctx.moveTo(s.trail[0].x, s.trail[0].y);
          for (let k = 1; k < s.trail.length; k++) ctx.lineTo(s.trail[k].x, s.trail[k].y);
          ctx.strokeStyle = s.color;
          ctx.lineWidth = Math.max(1, s.size * (1 - progress * 0.6));
          ctx.globalAlpha = alpha * (isDark ? 0.58 : 0.48);
          ctx.stroke();
        }

        ctx.globalAlpha = Math.max(0, alpha);
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, Math.max(0.8, s.size * (1 - progress * 0.35)), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // 5. Confetti ribbons
      for (const c of this.confetti) {
        const fade = Math.max(0, 1 - Math.max(0, c.life - c.maxLife * 0.7) / (c.maxLife * 0.3));
        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rot);
        ctx.scale(1, Math.cos(c.rot * 1.7));
        ctx.globalAlpha = fade;
        ctx.fillStyle = c.color;
        if (c.shape === "circle") {
          ctx.beginPath();
          ctx.arc(0, 0, c.h * 0.8, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
        }
        ctx.restore();
      }
    }

    roundRect(ctx, x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    }
  }

  global.SkyFXEngine = SkyFXEngine;
})(window);
