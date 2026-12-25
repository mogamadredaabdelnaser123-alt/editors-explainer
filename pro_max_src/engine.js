// Pro-Max Deterministic Motion Engine (1920x1080 @ 30fps)
window.PRO_MAX = window.PRO_MAX || {};

const SCENES = [
  { id: 1, start: 0,   end: 14,  name: '01 // HOOK & TIERS',    badge: 'INTRO',        accent: '#00F5D4', bgA: '#080D1F', bgB: '#121B38' },
  { id: 2, start: 14,  end: 34,  name: '02 // SHOTCUT',         badge: 'EASY · 3/10',  accent: '#FF4D6D', bgA: '#130912', bgB: '#261124' },
  { id: 3, start: 34,  end: 54,  name: '03 // KINEMASTER',      badge: 'EASY · 4/10',  accent: '#FB5607', bgA: '#170B08', bgB: '#2D150D' },
  { id: 4, start: 54,  end: 74,  name: '04 // INSHOT',          badge: 'MEDIUM TIER',  accent: '#38BDF8', bgA: '#07131E', bgB: '#0E243B' },
  { id: 5, start: 74,  end: 94,  name: '05 // CAPCUT',          badge: 'HOT · 8.5/10', accent: '#00F5D4', bgA: '#061519', bgB: '#0C2B33' },
  { id: 6, start: 94,  end: 114, name: '06 // NODE VIDEO',      badge: 'HARD · 6/10',  accent: '#F59E0B', bgA: '#161006', bgB: '#2B1F0A' },
  { id: 7, start: 114, end: 126, name: '07 // ADOBE PREMIERE',  badge: 'PRO · 8/10',   accent: '#A855F7', bgA: '#100921', bgB: '#221347' },
  { id: 8, start: 126, end: 136, name: '08 // ALIGHT MOTION',   badge: '#1 KING · 9/10', accent: '#FFD60A', bgA: '#161205', bgB: '#2B2208' },
];

// Micro-cut beat table (every 1.2s - 2.3s) for camera whip-pans, zoom-punches, match-cuts & speed-ramps
const MICRO_BEATS = [
  { t: 0.00, type: 'punch' }, { t: 1.65, type: 'whip' }, { t: 3.30, type: 'match' },
  { t: 5.05, type: 'punch' }, { t: 6.45, type: 'ramp' }, { t: 7.85, type: 'slam' },
  { t: 9.75, type: 'slam' },  { t: 11.75, type: 'slam' },
  // Shotcut
  { t: 14.00, type: 'whip' }, { t: 16.45, type: 'punch' }, { t: 18.10, type: 'match' },
  { t: 19.75, type: 'cut' },  { t: 21.40, type: 'ramp' },  { t: 23.05, type: 'punch' },
  { t: 24.75, type: 'shake' },{ t: 26.35, type: 'cut' },   { t: 28.05, type: 'match' },
  { t: 29.75, type: 'ramp' }, { t: 32.00, type: 'slam' },
  // KineMaster
  { t: 34.00, type: 'punch' },{ t: 36.85, type: 'whip' },  { t: 38.50, type: 'ramp' },
  { t: 40.15, type: 'match' },{ t: 41.80, type: 'cut' },   { t: 43.35, type: 'shake' },
  { t: 45.10, type: 'cut' },  { t: 46.85, type: 'punch' }, { t: 48.60, type: 'shake' },
  { t: 50.35, type: 'match' },{ t: 52.10, type: 'slam' },
  // InShot
  { t: 54.00, type: 'whip' }, { t: 57.25, type: 'punch' }, { t: 59.00, type: 'ramp' },
  { t: 60.75, type: 'match' },{ t: 62.50, type: 'cut' },   { t: 64.25, type: 'punch' },
  { t: 66.05, type: 'cut' },  { t: 67.85, type: 'shake' }, { t: 69.55, type: 'match' },
  { t: 71.25, type: 'ramp' }, { t: 72.55, type: 'slam' },
  // CapCut
  { t: 74.00, type: 'punch' },{ t: 77.15, type: 'whip' },  { t: 79.10, type: 'match' },
  { t: 81.05, type: 'ramp' }, { t: 82.95, type: 'cut' },   { t: 84.85, type: 'punch' },
  { t: 86.75, type: 'pop' },  { t: 88.35, type: 'match' }, { t: 89.85, type: 'ramp' },
  { t: 91.35, type: 'cut' },  { t: 92.45, type: 'slam' },
  // Node Video
  { t: 94.00, type: 'whip' }, { t: 96.85, type: 'punch' }, { t: 98.65, type: 'ramp' },
  { t: 100.45, type: 'match'},{ t: 102.10, type: 'cut' },  { t: 103.75, type: 'punch' },
  { t: 105.35, type: 'slam' },{ t: 107.45, type: 'cut' },  { t: 109.10, type: 'shake' },
  { t: 110.75, type: 'match'},{ t: 112.40, type: 'slam' },
  // Adobe Premiere
  { t: 114.00, type: 'match'},{ t: 115.65, type: 'cut' },  { t: 117.25, type: 'whip' },
  { t: 118.85, type: 'ramp' },{ t: 120.35, type: 'punch' },{ t: 121.95, type: 'cut' },
  { t: 123.45, type: 'match'},{ t: 124.50, type: 'slam' },
  // Alight Motion + Climax
  { t: 126.00, type: 'punch'},{ t: 128.45, type: 'ramp' }, { t: 130.85, type: 'slam' },
  { t: 132.10, type: 'slam' },{ t: 133.75, type: 'match' },
];

const M = {
  clamp: (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)),
  lerp: (a, b, t) => a + (b - a) * t,
  remap: (v, inMin, inMax, outMin = 0, outMax = 1) => {
    const p = M.clamp((v - inMin) / (inMax - inMin || 1), 0, 1);
    return outMin + (outMax - outMin) * p;
  },
  easeOutCubic: (t) => 1 - Math.pow(1 - M.clamp(t), 3),
  easeInOutCubic: (t) => {
    t = M.clamp(t);
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  },
  easeOutExpo: (t) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * M.clamp(t))),
  easeOutBack: (t, s = 1.75) => {
    t = M.clamp(t);
    return 1 + (s + 1) * Math.pow(t - 1, 3) + s * Math.pow(t - 1, 2);
  },
  spring: (t, freq = 14, decay = 7.5) => {
    if (t <= 0) return 0;
    if (t > 1.5) return 1;
    return 1 - Math.exp(-decay * t) * Math.cos(freq * t);
  },

  roundRect(ctx, x, y, w, h, r = 16) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
  },

  drawCard(ctx, x, y, w, h, r = 24, border = 'rgba(255,255,255,0.16)', fill = 'rgba(13,18,35,0.88)') {
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.48)';
    ctx.shadowBlur = 34;
    ctx.shadowOffsetY = 14;
    M.roundRect(ctx, x, y, w, h, r);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.lineWidth = 2;
    ctx.strokeStyle = border;
    ctx.stroke();
    ctx.restore();
  },

  drawBadge(ctx, text, x, y, bg, fg = '#060913', font = '700 22px SpaceLocal, CairoLocal') {
    ctx.save();
    ctx.font = font;
    const tw = ctx.measureText(text).width;
    const pw = tw + 36;
    const ph = 44;
    ctx.shadowColor = bg;
    ctx.shadowBlur = 18;
    M.roundRect(ctx, x - pw / 2, y - ph / 2, pw, ph, 22);
    ctx.fillStyle = bg;
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.fillStyle = fg;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, x, y + 1);
    ctx.restore();
  },

  drawStamp(ctx, label, x, y, color, localT, angle = -0.14) {
    if (localT < 0) return;
    const s = M.lerp(2.6, 1.0, M.easeOutBack(M.clamp(localT / 0.24), 1.4));
    const alpha = M.clamp(localT / 0.10);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(s, s);
    ctx.globalAlpha = alpha;

    // Shockwave ring on impact
    if (localT < 0.55) {
      const rp = localT / 0.55;
      ctx.beginPath();
      ctx.arc(0, 0, 120 + rp * 200, 0, Math.PI * 2);
      ctx.strokeStyle = color;
      ctx.globalAlpha = (1 - rp) * 0.65;
      ctx.lineWidth = 8 * (1 - rp);
      ctx.stroke();
      ctx.globalAlpha = alpha;
    }

    ctx.shadowColor = color;
    ctx.shadowBlur = 32;
    M.roundRect(ctx, -175, -72, 350, 144, 24);
    ctx.fillStyle = 'rgba(8,10,18,0.92)';
    ctx.fill();
    ctx.lineWidth = 7;
    ctx.strokeStyle = color;
    ctx.stroke();

    // Inner stamp frame
    M.roundRect(ctx, -161, -58, 322, 116, 16);
    ctx.lineWidth = 2;
    ctx.strokeStyle = color + '88';
    ctx.stroke();

    ctx.fillStyle = color;
    ctx.font = '800 68px SpaceLocal, CairoLocal';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, 0, 4);
    ctx.restore();
  },

  drawLockBadge(ctx, x, y, scale = 1, color = '#FF4D6D', cracked = false, pulse = 0) {
    ctx.save();
    ctx.translate(x, y);
    const s = scale * (1 + Math.sin(pulse) * 0.04);
    ctx.scale(s, s);
    ctx.shadowColor = color;
    ctx.shadowBlur = 24;

    // Shackle
    ctx.beginPath();
    ctx.arc(0, -18, 22, Math.PI, 0);
    ctx.lineWidth = 9;
    ctx.strokeStyle = '#E2E8F0';
    ctx.stroke();

    // Body
    M.roundRect(ctx, -34, -14, 68, 56, 14);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#FFFFFF';
    ctx.stroke();

    // Keyhole
    ctx.fillStyle = '#070912';
    ctx.beginPath();
    ctx.arc(0, 9, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(-4, 12, 8, 16);

    if (cracked) {
      ctx.beginPath();
      ctx.moveTo(-24, -10);
      ctx.lineTo(-4, 6);
      ctx.lineTo(-14, 18);
      ctx.lineTo(12, 36);
      ctx.strokeStyle = '#070912';
      ctx.lineWidth = 4;
      ctx.stroke();
    }
    ctx.restore();
  },

  drawPhone(ctx, x, y, w, h, accent = '#38BDF8', landscape = false) {
    ctx.save();
    ctx.translate(x, y);
    const rw = landscape ? h : w;
    const rh = landscape ? w : h;
    ctx.shadowColor = 'rgba(0,0,0,0.6)';
    ctx.shadowBlur = 40;
    M.roundRect(ctx, -rw / 2, -rh / 2, rw, rh, 38);
    ctx.fillStyle = '#0B1020';
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = accent;
    ctx.stroke();
    ctx.shadowBlur = 0;

    // Inner bezel
    M.roundRect(ctx, -rw / 2 + 12, -rh / 2 + 12, rw - 24, rh - 24, 28);
    ctx.fillStyle = '#0F172A';
    ctx.fill();

    // Notch / island
    ctx.fillStyle = '#020617';
    if (landscape) {
      M.roundRect(ctx, -rw / 2 + 20, -40, 14, 80, 7);
    } else {
      M.roundRect(ctx, -45, -rh / 2 + 20, 90, 16, 8);
    }
    ctx.fill();
    ctx.restore();
  },

  drawLaptop(ctx, x, y, w, h, accent = '#FFD60A') {
    ctx.save();
    ctx.translate(x, y);
    ctx.shadowColor = accent + '44';
    ctx.shadowBlur = 45;
    // Screen lid
    M.roundRect(ctx, -w / 2, -h / 2, w, h * 0.78, 22);
    ctx.fillStyle = '#0B1120';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = accent;
    ctx.stroke();
    ctx.shadowBlur = 0;

    // Inner display
    M.roundRect(ctx, -w / 2 + 14, -h / 2 + 14, w - 28, h * 0.78 - 28, 12);
    ctx.fillStyle = '#111936';
    ctx.fill();

    // Base deck
    const baseY = h * 0.28;
    ctx.beginPath();
    ctx.moveTo(-w * 0.54, baseY);
    ctx.lineTo(w * 0.54, baseY);
    ctx.lineTo(w * 0.60, baseY + h * 0.14);
    ctx.lineTo(-w * 0.60, baseY + h * 0.14);
    ctx.closePath();
    ctx.fillStyle = '#1E293B';
    ctx.fill();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 3;
    ctx.stroke();

    // Trackpad notch
    M.roundRect(ctx, -55, baseY + 6, 110, 10, 5);
    ctx.fillStyle = accent;
    ctx.fill();
    ctx.restore();
  },

  drawExportBar(ctx, x, y, w, progress, label, color, locked = false) {
    ctx.save();
    M.drawCard(ctx, x - w / 2, y - 46, w, 92, 20, color + '66', 'rgba(10,14,28,0.92)');
    ctx.fillStyle = '#E2E8F0';
    ctx.font = '700 22px SpaceLocal, CairoLocal';
    ctx.textAlign = 'left';
    ctx.fillText(label, x - w / 2 + 24, y - 14);

    ctx.textAlign = 'right';
    ctx.fillStyle = color;
    ctx.font = '800 24px MonoLocal, monospace';
    ctx.fillText(Math.round(progress * 100) + '%', x + w / 2 - 24, y - 14);

    // Track
    M.roundRect(ctx, x - w / 2 + 24, y + 8, w - 48, 20, 10);
    ctx.fillStyle = 'rgba(255,255,255,0.1)';
    ctx.fill();

    const fillW = Math.max(20, (w - 48) * M.clamp(progress));
    M.roundRect(ctx, x - w / 2 + 24, y + 8, fillW, 20, 10);
    ctx.fillStyle = color;
    ctx.fill();

    if (locked) {
      M.drawLockBadge(ctx, x + w / 2 - 48, y - 44, 0.55, '#FF4D6D', false);
    }
    ctx.restore();
  },

  drawCrown(ctx, x, y, scale = 1, glow = '#FFD60A') {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.shadowColor = glow;
    ctx.shadowBlur = 35;

    ctx.beginPath();
    ctx.moveTo(-75, 40);
    ctx.lineTo(-92, -32);
    ctx.lineTo(-36, 8);
    ctx.lineTo(0, -58);
    ctx.lineTo(36, 8);
    ctx.lineTo(92, -32);
    ctx.lineTo(75, 40);
    ctx.closePath();

    const g = ctx.createLinearGradient(-80, -60, 80, 45);
    g.addColorStop(0, '#FFF3B0');
    g.addColorStop(0.5, '#FFD60A');
    g.addColorStop(1, '#F59E0B');
    ctx.fillStyle = g;
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#FFFFFF';
    ctx.stroke();

    // Base band
    M.roundRect(ctx, -78, 34, 156, 22, 10);
    ctx.fillStyle = '#D97706';
    ctx.fill();
    ctx.strokeStyle = '#FFFBEB';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Jewels
    [[-92, -32], [0, -58], [92, -32]].forEach(([jx, jy]) => {
      ctx.beginPath();
      ctx.arc(jx, jy, 10, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
    });
    ctx.restore();
  },

  drawArabicTitle(ctx, text, x, y, size = 46, color = '#FFFFFF', align = 'center') {
    ctx.save();
    ctx.direction = 'rtl';
    ctx.textAlign = align;
    ctx.textBaseline = 'middle';
    ctx.font = `800 ${size}px CairoLocal, SpaceLocal, sans-serif`;
    ctx.shadowColor = 'rgba(0,0,0,0.55)';
    ctx.shadowBlur = 16;
    ctx.fillStyle = color;
    ctx.fillText(text, x, y);
    ctx.restore();
  }
};

window.PRO_MAX.M = M;
window.PRO_MAX.SCENES = SCENES;

let TIMELINE = null;
const bgCanvas = document.getElementById('bgCanvas');
const bgCtx = bgCanvas.getContext('2d');
const sceneCanvas = document.getElementById('sceneCanvas');
const sCtx = sceneCanvas.getContext('2d');
const fxCanvas = document.getElementById('fxOverlay');
const fxCtx = fxCanvas.getContext('2d');
const cameraRig = document.getElementById('cameraRig');
const blurVal = document.getElementById('blurXVal');
const captionPill = document.getElementById('captionPill');
const domStage = document.getElementById('domStage');

function getSceneAt(t) {
  for (let i = 0; i < SCENES.length; i++) {
    if (t >= SCENES[i].start && t < SCENES[i].end) return SCENES[i];
  }
  return SCENES[SCENES.length - 1];
}

function getActiveBeat(t) {
  let latest = MICRO_BEATS[0];
  for (let i = 0; i < MICRO_BEATS.length; i++) {
    if (t >= MICRO_BEATS[i].t) latest = MICRO_BEATS[i];
    else break;
  }
  return { beat: latest, dt: t - latest.t };
}

function drawBackground(t, scene, voEnergy) {
  const g = bgCtx.createRadialGradient(960 + Math.sin(t * 0.7) * 140, 420 + Math.cos(t * 0.5) * 90, 60, 960, 540, 1250);
  g.addColorStop(0, scene.bgB);
  g.addColorStop(1, scene.bgA);
  bgCtx.fillStyle = g;
  bgCtx.fillRect(0, 0, 1920, 1080);

  // Subtle audio-reactive ambient glow
  bgCtx.save();
  const glowR = 440 + voEnergy * 240;
  const rg = bgCtx.createRadialGradient(960, 460, 20, 960, 460, glowR);
  rg.addColorStop(0, scene.accent + (voEnergy > 0.1 ? '2A' : '14'));
  rg.addColorStop(1, 'transparent');
  bgCtx.fillStyle = rg;
  bgCtx.fillRect(0, 0, 1920, 1080);
  bgCtx.restore();

  // Animated perspective motion grid (never static)
  bgCtx.save();
  bgCtx.strokeStyle = 'rgba(255,255,255,0.045)';
  bgCtx.lineWidth = 1.5;
  const shiftX = (t * 48) % 80;
  const shiftY = (t * 32) % 80;
  for (let x = -80 + shiftX; x < 1920; x += 80) {
    bgCtx.beginPath();
    bgCtx.moveTo(x, 0);
    bgCtx.lineTo(x, 1080);
    bgCtx.stroke();
  }
  for (let y = -80 + shiftY; y < 1080; y += 80) {
    bgCtx.beginPath();
    bgCtx.moveTo(0, y);
    bgCtx.lineTo(1920, y);
    bgCtx.stroke();
  }
  bgCtx.restore();

  // Floating ambient kinetic specks
  bgCtx.save();
  for (let i = 0; i < 24; i++) {
    const px = ((i * 211 + t * (28 + (i % 5) * 14)) % 1960) - 20;
    const py = ((i * 137 + Math.sin(t * 1.4 + i) * 65 + t * 18) % 1100) - 10;
    const r = 2 + (i % 4) * 1.4;
    bgCtx.fillStyle = i % 3 === 0 ? scene.accent + '66' : 'rgba(255,255,255,0.18)';
    bgCtx.beginPath();
    bgCtx.arc(px, py, r, 0, Math.PI * 2);
    bgCtx.fill();
  }
  bgCtx.restore();
}

function applyCameraDynamics(t, scene) {
  const { beat, dt } = getActiveBeat(t);
  // Continuous subtle living drift so zero frames are frozen
  let tx = Math.sin(t * 1.1) * 7;
  let ty = Math.cos(t * 0.85) * 5;
  let scale = 1.0 + Math.sin(t * 0.65) * 0.012;
  let rot = Math.sin(t * 0.5) * 0.35;
  let blurX = 0;

  // Transition impulse on every beat (0.0s .. 0.35s)
  if (dt < 0.28) {
    const p = dt / 0.28;
    const decay = 1 - M.easeOutExpo(p);
    if (beat.type === 'whip') {
      tx += (1 - M.easeOutCubic(p)) * 180;
      blurX = decay * 22;
    } else if (beat.type === 'punch') {
      scale += decay * 0.11;
    } else if (beat.type === 'slam') {
      const shake = Math.sin(dt * 95) * decay * 14;
      tx += shake;
      ty += Math.cos(dt * 85) * decay * 12;
      scale += decay * 0.05;
    } else if (beat.type === 'shake') {
      tx += Math.sin(dt * 110) * decay * 11;
      rot += Math.sin(dt * 80) * decay * 0.9;
    } else if (beat.type === 'ramp') {
      scale += (1 - M.easeOutCubic(p)) * -0.06;
    } else if (beat.type === 'match' || beat.type === 'cut' || beat.type === 'pop') {
      scale += decay * 0.04;
    }
  }

  cameraRig.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${scale.toFixed(4)}) rotate(${rot.toFixed(3)}deg)`;
  if (blurX > 0.8) {
    blurVal.setAttribute('stdDeviation', `${blurX.toFixed(1)},0`);
    cameraRig.style.filter = 'url(#motionBlurX)';
  } else {
    cameraRig.style.filter = 'none';
  }

  // Subtle flash/vignette pulse on fxOverlay
  fxCtx.clearRect(0, 0, 1920, 1080);
  if (dt < 0.16 && (beat.type === 'whip' || beat.type === 'punch' || beat.type === 'slam')) {
    const flashAlpha = (1 - dt / 0.16) * 0.16;
    fxCtx.fillStyle = scene.accent;
    fxCtx.globalAlpha = flashAlpha;
    fxCtx.fillRect(0, 0, 1920, 1080);
    fxCtx.globalAlpha = 1;
  }

  // Subtle vignette framing
  const vg = fxCtx.createRadialGradient(960, 540, 620, 960, 540, 1180);
  vg.addColorStop(0, 'transparent');
  vg.addColorStop(1, 'rgba(3,5,12,0.52)');
  fxCtx.fillStyle = vg;
  fxCtx.fillRect(0, 0, 1920, 1080);
}

function updateHud(t, scene, voEnergy) {
  document.getElementById('hudChapter').textContent = scene.name;
  const badge = document.getElementById('hudBadge');
  badge.textContent = scene.badge;
  badge.style.color = scene.accent;
  badge.style.borderColor = scene.accent + '88';
  badge.style.background = scene.accent + '22';

  const dot = document.getElementById('hudDot');
  dot.style.background = scene.accent;
  dot.style.boxShadow = `0 0 ${10 + voEnergy * 14}px ${scene.accent}`;

  const mins = Math.floor(t / 60);
  const secs = (t % 60).toFixed(1).padStart(4, '0');
  document.getElementById('hudTime').textContent = `${String(mins).padStart(2, '0')}:${secs} / 02:16.0`;

  const fills = document.querySelectorAll('.hud-seg-fill');
  fills.forEach((el, idx) => {
    const sc = SCENES[idx];
    const p = M.clamp((t - sc.start) / (sc.end - sc.start));
    el.style.width = (p * 100).toFixed(1) + '%';
    el.style.background = sc.accent;
  });

  const bars = document.querySelectorAll('#hudEq span');
  bars.forEach((b, i) => {
    const h = 5 + Math.max(0.08, voEnergy) * (10 + Math.abs(Math.sin(t * 14 + i * 1.3)) * 12);
    b.style.height = Math.min(22, h).toFixed(1) + 'px';
    b.style.background = scene.accent;
  });
}

let lastSegId = null;
function updateCaptions(t, scene) {
  if (!TIMELINE) return;
  let activeSeg = null;
  for (let i = 0; i < TIMELINE.segments.length; i++) {
    const seg = TIMELINE.segments[i];
    if (t >= seg.start - 0.10 && t <= seg.end + 0.35) {
      activeSeg = seg;
      break;
    }
  }

  if (!activeSeg) {
    captionPill.style.opacity = '0';
    captionPill.style.transform = 'translateY(14px) scale(0.96)';
    return;
  }

  captionPill.style.setProperty('--accent', scene.accent);
  captionPill.style.setProperty('--accentGlow', scene.accent + '88');
  captionPill.style.borderColor = scene.accent + '55';

  const enterP = M.easeOutBack(M.clamp((t - (activeSeg.start - 0.10)) / 0.18));
  captionPill.style.opacity = M.clamp((t - (activeSeg.start - 0.10)) / 0.10).toFixed(2);
  captionPill.style.transform = `translateY(${((1 - enterP) * 14).toFixed(1)}px) scale(${(0.96 + enterP * 0.04).toFixed(3)})`;

  if (lastSegId !== activeSeg.id) {
    lastSegId = activeSeg.id;
    captionPill.innerHTML = '';
    activeSeg.words.forEach((w, idx) => {
      const span = document.createElement('span');
      const isLatin = /^[A-Za-z0-9._:/-]+$/.test(w.word);
      span.className = 'cap-word' + (isLatin ? ' ltr' : '');
      span.dataset.idx = idx;
      span.textContent = w.word;
      captionPill.appendChild(span);
    });
  }

  const children = captionPill.children;
  for (let i = 0; i < activeSeg.words.length; i++) {
    const w = activeSeg.words[i];
    const el = children[i];
    if (!el) continue;
    const isCurrent = t >= w.start && t <= w.end + 0.04;
    const isSpoken = t > w.end + 0.04;
    el.classList.toggle('active', isCurrent);
    el.classList.toggle('spoken', isSpoken);
  }
}

window.PRO_MAX.seekTo = function (t) {
  t = M.clamp(t, 0, 136.0);
  const scene = getSceneAt(t);
  const frameIdx = Math.min(4079, Math.max(0, Math.floor(t * 30)));
  const voEnergy = TIMELINE && TIMELINE.vo_env ? (TIMELINE.vo_env[frameIdx] || 0) : 0.2;

  drawBackground(t, scene, voEnergy);
  updateHud(t, scene, voEnergy);
  applyCameraDynamics(t, scene);
  updateCaptions(t, scene);

  sCtx.clearRect(0, 0, 1920, 1080);
  sCtx.direction = 'ltr';
  domStage.innerHTML = '';

  const localT = t - scene.start;
  const renderer = window.PRO_MAX.renderScene[scene.id];
  if (renderer) {
    renderer(sCtx, domStage, t, localT, scene, voEnergy);
  }
};

window.PRO_MAX.init = async function (bundleData) {
  TIMELINE = bundleData;
  await document.fonts.ready;
  window.PRO_MAX.seekTo(0);
  window.__ENGINE_READY = true;
};
