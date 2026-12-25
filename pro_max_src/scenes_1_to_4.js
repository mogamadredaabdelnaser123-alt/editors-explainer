// Scenes 1 to 4: Hook & Tiers, Shotcut (3/10), KineMaster (4/10), InShot (Medium)
window.PRO_MAX = window.PRO_MAX || {};
window.PRO_MAX.renderScene = window.PRO_MAX.renderScene || {};

// SCENE 1: 0:00 - 0:14 (Hook & Tiers)
window.PRO_MAX.renderScene[1] = function (ctx, dom, t, lt, scene, vo) {
  const M = window.PRO_MAX.M;

  if (lt < 1.65) {
    // 0.0 - 1.65: "بص يا معلم!" explosive hook + magnetic scrubber
    const p = M.easeOutBack(M.clamp(lt / 0.32));
    ctx.save();
    ctx.translate(960, 390);
    ctx.scale(p, p);

    // Expanding sonar rings
    for (let r = 0; r < 3; r++) {
      const rp = M.clamp((lt - r * 0.18) / 1.1);
      if (rp > 0) {
        ctx.beginPath();
        ctx.arc(0, 0, 90 + rp * 420, 0, Math.PI * 2);
        ctx.strokeStyle = scene.accent;
        ctx.globalAlpha = (1 - rp) * 0.45;
        ctx.lineWidth = 5 * (1 - rp);
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;

    M.drawBadge(ctx, 'VIDEO EDITING TIER LIST 2026', 0, -135, scene.accent, '#060913');
    M.drawArabicTitle(ctx, 'بص يا معلم!', 0, -15, 118, '#FFFFFF');
    ctx.restore();

    // Scrubber rail snapping to playhead
    const scrubX = M.lerp(360, 1560, M.easeOutExpo(M.clamp(lt / 1.1)));
    M.drawCard(ctx, 320, 560, 1280, 96, 20, scene.accent + '66');
    for (let i = 0; i < 24; i++) {
      const tx = 360 + i * 52;
      ctx.fillStyle = tx < scrubX ? scene.accent : 'rgba(255,255,255,0.22)';
      ctx.fillRect(tx, 588, 6, i % 3 === 0 ? 40 : 22);
    }
    // Red playhead needle
    ctx.fillStyle = '#FF3366';
    ctx.fillRect(scrubX - 3, 540, 6, 134);
    ctx.beginPath();
    ctx.arc(scrubX, 540, 12, 0, Math.PI * 2);
    ctx.fill();
  } else if (lt < 5.05) {
    // 1.65 - 5.05: App Carousel zooming past scanner playhead
    const sub = lt - 1.65;
    const apps = [
      { name: 'Shotcut', color: '#FF4D6D', tag: '3/10' },
      { name: 'KineMaster', color: '#FB5607', tag: '4/10' },
      { name: 'InShot', color: '#38BDF8', tag: 'MED' },
      { name: 'CapCut', color: '#00F5D4', tag: '8.5' },
      { name: 'Node Video', color: '#F59E0B', tag: '6/10' },
      { name: 'Premiere', color: '#A855F7', tag: '8/10' },
      { name: 'Alight Motion', color: '#FFD60A', tag: '#1' },
    ];

    M.drawArabicTitle(ctx, 'أشهر 7 برامج مونتاج — من الأسهل للأصعب', 960, 190, 48, '#E2E8F0');

    const scroll = M.remap(sub, 0, 3.2, -1.2, 6.2);
    apps.forEach((app, idx) => {
      const dist = idx - scroll;
      const x = 960 + dist * 330;
      if (x < 80 || x > 1840) return;
      const focus = Math.max(0, 1 - Math.abs(dist) * 0.85);
      const scale = 0.78 + focus * 0.36;
      const y = 465 - focus * 24;

      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scale, scale);
      M.drawCard(ctx, -135, -135, 270, 270, 32, app.color + (focus > 0.5 ? 'FF' : '55'));

      // App circle emblem
      ctx.beginPath();
      ctx.arc(0, -32, 48, 0, Math.PI * 2);
      ctx.fillStyle = app.color + '28';
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = app.color;
      ctx.stroke();

      ctx.fillStyle = app.color;
      ctx.font = '800 32px SpaceLocal, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(app.tag, 0, -30);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 26px SpaceLocal, sans-serif';
      ctx.fillText(app.name, 0, 62);
      ctx.restore();
    });

    // Center scanner laser
    ctx.save();
    ctx.strokeStyle = '#00F5D4';
    ctx.lineWidth = 4;
    ctx.setLineDash([10, 8]);
    ctx.beginPath();
    ctx.moveTo(960, 250);
    ctx.lineTo(960, 680);
    ctx.stroke();
    ctx.restore();
  } else if (lt < 7.85) {
    // 5.05 - 7.85: Blueprint 3-tier grid reveal
    const sub = lt - 5.05;
    M.drawArabicTitle(ctx, 'قسمناهم 3 مستويات عشان وقتك', 960, 195, 52, '#FFFFFF');
    const cols = [
      { x: 380, title: 'TIER 01', sub: 'EASY', color: '#10B981' },
      { x: 960, title: 'TIER 02', sub: 'MEDIUM', color: '#38BDF8' },
      { x: 1540, title: 'TIER 03', sub: 'HARD', color: '#F43F5E' },
    ];
    cols.forEach((c, i) => {
      const p = M.easeOutBack(M.clamp((sub - i * 0.25) / 0.45));
      ctx.save();
      ctx.translate(c.x, 470);
      ctx.scale(p, p);
      ctx.setLineDash([12, 10]);
      M.roundRect(ctx, -210, -180, 420, 360, 28);
      ctx.fillStyle = c.color + '14';
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = c.color;
      ctx.stroke();
      ctx.setLineDash([]);
      M.drawBadge(ctx, c.title, 0, -90, c.color, '#060913');
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 54px SpaceLocal, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(c.sub, 0, 20);
      ctx.restore();
    });
  } else {
    // 7.85 - 14.00: Easy / Medium / Hard 3D pillars slamming in sequentially
    M.drawArabicTitle(ctx, 'خريطة المستويات', 960, 165, 48, '#CBD5E1');
    const pillars = [
      { tAt: 7.85, x: 380, h: 320, name: 'EASY', ar: 'للمبتدئين', apps: 'Shotcut · KineMaster', color: '#10B981' },
      { tAt: 9.75, x: 960, h: 400, name: 'MEDIUM', ar: 'للشغل السريع', apps: 'InShot · CapCut', color: '#38BDF8' },
      { tAt: 11.75, x: 1540, h: 480, name: 'HARD', ar: 'للناس التقيلة', apps: 'Node · Premiere · Alight', color: '#F43F5E' },
    ];
    pillars.forEach((p) => {
      const dt = lt - p.tAt;
      if (dt < 0) return;
      const slam = M.easeOutBack(M.clamp(dt / 0.28), 1.3);
      const baseY = 740;
      const topY = baseY - p.h * slam;

      ctx.save();
      // Glow column
      const grad = ctx.createLinearGradient(p.x, topY, p.x, baseY);
      grad.addColorStop(0, p.color);
      grad.addColorStop(1, p.color + '22');
      M.drawCard(ctx, p.x - 205, topY, 410, p.h * slam, 28, p.color, grad);

      if (dt < 0.45) {
        ctx.beginPath();
        ctx.ellipse(p.x, baseY, 240 * (dt / 0.45), 26, 0, 0, Math.PI * 2);
        ctx.strokeStyle = p.color;
        ctx.globalAlpha = 1 - dt / 0.45;
        ctx.lineWidth = 5;
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      ctx.fillStyle = '#060913';
      ctx.font = '800 56px SpaceLocal, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(p.name, p.x, topY + 76);

      M.drawArabicTitle(ctx, p.ar, p.x, topY + 145, 38, '#FFFFFF');
      ctx.fillStyle = 'rgba(255,255,255,0.88)';
      ctx.font = '700 22px SpaceLocal, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(p.apps, p.x, topY + 215);
      ctx.restore();
    });
  }
};

// SCENE 2: 0:14 - 0:34 (Shotcut - 3/10)
window.PRO_MAX.renderScene[2] = function (ctx, dom, t, lt, scene, vo) {
  const M = window.PRO_MAX.M;

  // Persistent Scene Header Chip
  M.drawBadge(ctx, '01 // SHOTCUT — EASY TIER', 310, 145, '#FF4D6D', '#FFFFFF');

  if (lt < 2.45) {
    // 0 - 2.45: Minimalist Desktop UI wireframe
    const p = M.easeOutBack(M.clamp(lt / 0.4));
    ctx.save();
    ctx.translate(960, 465);
    ctx.scale(p, p);
    M.drawCard(ctx, -560, -250, 1120, 500, 26, '#FF4D6D88', 'rgba(15,18,32,0.95)');
    // Window chrome
    ctx.fillStyle = '#1E293B';
    M.roundRect(ctx, -560, -250, 1120, 54, [26, 26, 0, 0]);
    ctx.fill();
    ['#EF4444', '#F59E0B', '#10B981'].forEach((c, i) => {
      ctx.beginPath();
      ctx.arc(-515 + i * 28, -223, 8, 0, Math.PI * 2);
      ctx.fillStyle = c;
      ctx.fill();
    });
    // Wireframe preview + bins
    M.roundRect(ctx, -520, -170, 340, 220, 14);
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 2;
    ctx.stroke();
    M.roundRect(ctx, -145, -170, 665, 220, 14);
    ctx.fillStyle = '#090D1A';
    ctx.fill();
    ctx.stroke();
    M.drawArabicTitle(ctx, 'Shotcut — مجاني للكمبيوتر', 188, -60, 42, '#FFFFFF');
    // Mini timeline skeleton
    M.roundRect(ctx, -520, 80, 1040, 130, 14);
    ctx.fillStyle = '#0A0F1F';
    ctx.fill();
    ctx.fillStyle = '#FF4D6D66';
    M.roundRect(ctx, -490, 110, 340, 36, 8);
    ctx.fill();
    ctx.fillStyle = '#38BDF866';
    M.roundRect(ctx, -135, 110, 460, 36, 8);
    ctx.fill();
    ctx.restore();
  } else if (lt < 5.75) {
    // 2.45 - 5.75: Featherweight RAM gauge + low-spec PC badge
    const sub = lt - 2.45;
    M.drawCard(ctx, 260, 220, 660, 480, 28, '#10B98188');
    M.drawArabicTitle(ctx, 'استهلاك الرام خفيف جدا', 590, 290, 36, '#10B981');
    // Gauge arc
    const gaugeP = M.lerp(0, 0.22, M.easeOutCubic(M.clamp(sub / 0.8)));
    ctx.save();
    ctx.translate(590, 500);
    ctx.beginPath();
    ctx.arc(0, 0, 145, Math.PI, 0);
    ctx.lineWidth = 28;
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, 145, Math.PI, Math.PI + Math.PI * gaugeP);
    ctx.strokeStyle = '#10B981';
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 58px MonoLocal, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(Math.round(gaugeP * 100) + '% RAM', 0, -15);
    ctx.restore();

    M.drawCard(ctx, 990, 220, 660, 480, 28, '#38BDF888');
    M.drawArabicTitle(ctx, 'يشتغل على أي جهاز ضعيف', 1320, 290, 36, '#38BDF8');
    M.drawLaptop(ctx, 1320, 490, 420, 240, '#38BDF8');
    M.drawBadge(ctx, '100% FREE & OPEN', 1320, 460, '#10B981', '#060913');
  } else if (lt < 9.05) {
    // 5.75 - 9.05: Timeline scrubber cutting clip + live audio waveform
    const sub = lt - 5.75;
    M.drawCard(ctx, 210, 210, 1500, 510, 28, '#38BDF888');
    M.drawArabicTitle(ctx, 'قص وتظبيط صوت بسيط', 960, 275, 42, '#FFFFFF');

    const cutPos = 960;
    const gap = M.easeOutBack(M.clamp((sub - 0.8) / 0.4)) * 34;
    // Left & right video clips separating on cut
    M.roundRect(ctx, 280, 345, cutPos - 290 - gap, 100, 14);
    ctx.fillStyle = '#38BDF8';
    ctx.fill();
    M.roundRect(ctx, cutPos + gap, 345, 1640 - cutPos - gap, 100, 14);
    ctx.fillStyle = '#0EA5E9';
    ctx.fill();

    // Scrubber playhead
    const playX = M.lerp(420, 1480, M.clamp(sub / 3.0));
    ctx.fillStyle = '#FF4D6D';
    ctx.fillRect(playX - 3, 320, 6, 330);

    // Live audio waveform bars
    M.roundRect(ctx, 280, 490, 1360, 150, 16);
    ctx.fillStyle = '#090F20';
    ctx.fill();
    for (let i = 0; i < 48; i++) {
      const bx = 305 + i * 27.5;
      const bh = 18 + Math.abs(Math.sin(t * 7 + i * 0.6)) * (45 + vo * 60);
      ctx.fillStyle = bx < playX ? '#00F5D4' : 'rgba(255,255,255,0.22)';
      M.roundRect(ctx, bx, 565 - bh / 2, 14, bh, 6);
      ctx.fill();
    }
  } else if (lt < 12.35) {
    // 9.05 - 12.35: Layer stack stuttering on FX & animation
    const sub = lt - 9.05;
    M.drawArabicTitle(ctx, 'أول ما تطلب أنيميشن أو مؤثرات...', 960, 200, 44, '#FBBF24');
    const layers = [
      { label: 'V3 // MOTION BLUR FX', status: 'STUTTERING...', c: '#FF4D6D' },
      { label: 'V2 // SMOOTH KEYFRAMES', status: 'MISSING', c: '#F59E0B' },
      { label: 'V1 // BASE CLIP', status: 'OK', c: '#64748B' },
    ];
    layers.forEach((l, i) => {
      const jitter = i < 2 ? Math.sin(t * 48 + i * 3) * 8 : 0;
      const ly = 290 + i * 145;
      M.drawCard(ctx, 360 + jitter, ly, 1200, 112, 20, l.c);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 28px MonoLocal, monospace';
      ctx.textAlign = 'left';
      ctx.fillText(l.label, 410 + jitter, ly + 62);
      M.drawBadge(ctx, l.status, 1410 + jitter, ly + 56, l.c, '#060913');
    });
  } else if (lt < 15.75) {
    // 12.35 - 15.75: Rigid UI + Lock/Crack badge
    const sub = lt - 12.35;
    M.drawCard(ctx, 340, 215, 1240, 490, 28, '#FF4D6D');
    M.drawArabicTitle(ctx, 'واجهة ناشفة وإمكانيات محدودة', 960, 285, 44, '#FFFFFF');
    // Grayed out disabled tool boxes
    for (let i = 0; i < 6; i++) {
      const bx = 420 + (i % 3) * 380;
      const by = 365 + Math.floor(i / 3) * 140;
      M.roundRect(ctx, bx, by, 320, 105, 16);
      ctx.fillStyle = 'rgba(148,163,184,0.14)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(148,163,184,0.35)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = '#94A3B8';
      ctx.font = '700 22px MonoLocal, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(['NO SPEED GRAPH', 'RIGID PANELS', 'BASIC TEXT', 'DATED UI', 'SLOW FX', 'NO TRACKER'][i], bx + 160, by + 58);
    }
    M.drawLockBadge(ctx, 960, 495, 1.45, '#FF4D6D', true, t * 7);
  } else {
    // 15.75 - 20.00: Export bar + 3/10 RED STAMP slam at 18.00s
    const sub = lt - 15.75;
    M.drawCard(ctx, 320, 210, 1280, 490, 28, '#FF4D6D88');
    M.drawArabicTitle(ctx, 'مناسب للبدايات فقط', 960, 280, 44, '#E2E8F0');
    const prog = M.clamp(sub / 3.2);
    M.drawExportBar(ctx, 960, 450, 980, prog, 'EXPORT: YOUTUBE_1080P.MP4', '#FF4D6D');
    if (lt >= 18.00) {
      M.drawStamp(ctx, '3 / 10', 1320, 560, '#FF2E54', lt - 18.00, -0.15);
    }
  }
};

// SCENE 3: 0:34 - 0:54 (KineMaster - 4/10)
window.PRO_MAX.renderScene[3] = function (ctx, dom, t, lt, scene, vo) {
  const M = window.PRO_MAX.M;
  M.drawBadge(ctx, '02 // KINEMASTER — MOBILE', 310, 145, '#FB5607', '#FFFFFF');

  if (lt < 2.85) {
    // Landscape phone rig
    const p = M.easeOutBack(M.clamp(lt / 0.4));
    ctx.save();
    ctx.translate(960, 470);
    ctx.scale(p, p);
    M.drawPhone(ctx, 0, 0, 440, 880, '#FB5607', true);
    M.drawArabicTitle(ctx, 'KineMaster للموبايل', 0, -55, 50, '#FFFFFF');
    M.drawBadge(ctx, 'MOBILE CLASSIC EDITOR', 0, 45, '#FB5607', '#060913');
    ctx.restore();
  } else if (lt < 6.15) {
    // Filters & Transitions Burst!
    const sub = lt - 2.85;
    M.drawArabicTitle(ctx, 'مليان فلاتر وانتقالات جاهزة!', 960, 195, 48, '#FFFFFF');
    const cards = [
      { label: 'CINEMA LUT', c: '#F59E0B' },
      { label: 'GLITCH WIPE', c: '#EC4899' },
      { label: 'ZOOM SPIN', c: '#38BDF8' },
      { label: 'NEON GLOW', c: '#A855F7' },
      { label: 'FILM GRAIN', c: '#10B981' },
      { label: 'BLUR FLASH', c: '#FB5607' },
    ];
    cards.forEach((card, i) => {
      const angle = (i / cards.length) * Math.PI * 2 - Math.PI / 2 + sub * 0.25;
      const dist = M.easeOutBack(M.clamp((sub - i * 0.08) / 0.45)) * 255;
      const cx = 960 + Math.cos(angle) * dist * 1.55;
      const cy = 485 + Math.sin(angle) * dist * 0.72;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(Math.cos(angle) * 0.12);
      M.drawCard(ctx, -125, -52, 250, 104, 18, card.c);
      ctx.fillStyle = card.c;
      ctx.font = '800 24px SpaceLocal, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(card.label, 0, 2);
      ctx.restore();
    });
  } else if (lt < 9.35) {
    // Multi-Layer Stack + Chroma Key
    const sub = lt - 6.15;
    M.drawArabicTitle(ctx, 'طبقات فوق بعض + كروما سريعة', 960, 190, 46, '#FFFFFF');
    const stack = [
      { title: 'LAYER 3 // STICKERS & TEXT', c: '#FBBF24' },
      { title: 'LAYER 2 // CHROMA KEY (GREEN SCREEN)', c: '#10B981' },
      { title: 'LAYER 1 // MAIN 1080P VIDEO', c: '#FB5607' },
    ];
    stack.forEach((s, i) => {
      const pop = M.easeOutBack(M.clamp((sub - i * 0.22) / 0.4));
      const y = 300 + i * 145;
      ctx.save();
      ctx.translate(960, y);
      ctx.scale(pop, pop);
      M.drawCard(ctx, -540, -50, 1080, 110, 22, s.c);
      ctx.fillStyle = s.c;
      ctx.font = '800 28px MonoLocal, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(s.title, 0, 12);
      ctx.restore();
    });
  } else if (lt < 12.85) {
    // Watermark + Lock/Crack badge
    const sub = lt - 9.35;
    M.drawPhone(ctx, 960, 470, 440, 880, '#FF4D6D', true);
    M.drawArabicTitle(ctx, 'العلامة المائية والقيود!', 960, 460, 46, '#FFFFFF');
    // Watermark corner tag
    const blink = 0.7 + 0.3 * Math.sin(t * 14);
    ctx.save();
    ctx.globalAlpha = blink;
    M.drawCard(ctx, 1020, 290, 320, 74, 14, '#FF4D6D', '#FF4D6D33');
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 22px SpaceLocal, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('WATERMARK LOCKED', 1180, 334);
    ctx.restore();
    M.drawLockBadge(ctx, 960, 560, 1.15, '#FF4D6D', true, t * 8);
  } else if (lt < 16.35) {
    // Export Paywall + Heavy Layer Lag
    const sub = lt - 12.85;
    M.drawArabicTitle(ctx, 'تصدير عالي مقفول باشتراك', 960, 230, 46, '#FB5607');
    const prog = Math.min(0.68, sub * 0.45);
    M.drawExportBar(ctx, 960, 440, 1020, prog, 'EXPORT 4K 60FPS — PAYWALL', '#FF4D6D', true);
    M.drawBadge(ctx, 'SUBSCRIPTION REQUIRED FOR NO WATERMARK', 960, 585, '#FB5607', '#060913');
  } else {
    // Reels vertical preview + 4/10 STAMP at 18.10s (t=52.10s)
    M.drawPhone(ctx, 640, 465, 300, 520, '#FB5607', false);
    M.drawArabicTitle(ctx, 'حلو للريلز السريعة', 640, 465, 34, '#FFFFFF');
    M.drawCard(ctx, 940, 260, 680, 400, 28, '#FB560788');
    M.drawArabicTitle(ctx, 'التقييم النهائي', 1280, 340, 38, '#CBD5E1');
    if (lt >= 18.10) {
      M.drawStamp(ctx, '4 / 10', 1280, 500, '#FB5607', lt - 18.10, -0.11);
    }
  }
};

// SCENE 4: 0:54 - 1:14 (InShot - Medium)
window.PRO_MAX.renderScene[4] = function (ctx, dom, t, lt, scene, vo) {
  const M = window.PRO_MAX.M;
  M.drawBadge(ctx, '03 // INSHOT — MEDIUM TIER', 310, 145, '#38BDF8', '#060913');

  if (lt < 3.25) {
    // Medium tier mobile card
    const p = M.easeOutBack(M.clamp(lt / 0.38));
    ctx.save();
    ctx.translate(960, 465);
    ctx.scale(p, p);
    M.drawPhone(ctx, 0, 0, 350, 560, '#38BDF8', false);
    M.drawBadge(ctx, 'MEDIUM TIER', 0, -140, '#38BDF8', '#060913');
    M.drawArabicTitle(ctx, 'InShot', 0, -25, 62, '#FFFFFF');
    M.drawArabicTitle(ctx, 'سريع ومريح', 0, 55, 34, '#38BDF8');
    ctx.restore();
  } else if (lt < 6.75) {
    // Mobile timeline with smooth magnetic scrubbing
    const sub = lt - 3.25;
    M.drawPhone(ctx, 960, 470, 430, 920, '#38BDF8', true);
    M.drawArabicTitle(ctx, 'تايم لاين مريح وسلس', 960, 345, 38, '#FFFFFF');
    const scrub = M.lerp(590, 1330, (Math.sin(sub * 2.2 - 1.2) + 1) * 0.5);
    // Clips inside phone
    ['#38BDF8', '#0EA5E9', '#06B6D4', '#22D3EE'].forEach((c, i) => {
      M.roundRect(ctx, 575 + i * 192, 430, 182, 92, 12);
      ctx.fillStyle = c;
      ctx.fill();
    });
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(scrub - 3, 405, 6, 155);
  } else if (lt < 10.25) {
    // MOSTLY FREE Counter 0% -> 85%
    const sub = lt - 6.75;
    const pct = Math.round(M.lerp(0, 85, M.easeOutCubic(M.clamp(sub / 1.4))));
    M.drawCard(ctx, 250, 220, 620, 490, 28, '#10B981');
    ctx.save();
    ctx.translate(560, 465);
    ctx.beginPath();
    ctx.arc(0, 0, 145, 0, Math.PI * 2);
    ctx.lineWidth = 22;
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, 145, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (pct / 100));
    ctx.strokeStyle = '#10B981';
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 72px MonoLocal, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(pct + '%', 0, 12);
    ctx.fillStyle = '#10B981';
    ctx.font = '800 22px SpaceLocal, sans-serif';
    ctx.fillText('MOSTLY FREE', 0, 68);
    ctx.restore();

    const perks = ['قص وتقسيم مجاني', 'سرعة وسلو موشن', 'موسيقى ومؤثرات', 'نصوص وستيكرز'];
    perks.forEach((pk, i) => {
      const pop = M.easeOutBack(M.clamp((sub - i * 0.25) / 0.35));
      const py = 240 + i * 118;
      ctx.save();
      ctx.translate(1280, py + 45);
      ctx.scale(pop, pop);
      M.drawCard(ctx, -350, -45, 700, 90, 18, '#10B98188');
      M.drawArabicTitle(ctx, '✓  ' + pk, 0, 2, 34, '#FFFFFF');
      ctx.restore();
    });
  } else if (lt < 13.85) {
    // ~5-6 Premium Effects Callout Grid
    const sub = lt - 10.25;
    M.drawArabicTitle(ctx, 'حوالي 5–6 مؤثرات بريميوم فقط', 960, 195, 48, '#FBBF24');
    M.drawBadge(ctx, '~5–6 PRO EFFECTS', 960, 260, '#FBBF24', '#060913');
    const fxNames = ['GLITCH PRO', '3D ZOOM', 'AI BODY', 'FILM BURN', 'HALATION', 'VHS PRO'];
    fxNames.forEach((fx, i) => {
      const col = i % 3;
      const row = Math.floor(i / 3);
      const pop = M.easeOutBack(M.clamp((sub - i * 0.14) / 0.32));
      const x = 440 + col * 520;
      const y = 415 + row * 195;
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(pop, pop);
      M.drawCard(ctx, -210, -72, 420, 144, 22, '#FBBF24');
      ctx.fillStyle = '#FBBF24';
      ctx.font = '800 30px SpaceLocal, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('◆ ' + fx, 0, 8);
      ctx.restore();
    });
  } else if (lt < 17.25) {
    // Lock badge on 6 premium tiles vs open free tiles
    const sub = lt - 13.85;
    M.drawArabicTitle(ctx, 'القفل عالبريميوم — والباقي مفتوح', 960, 190, 46, '#FFFFFF');
    for (let i = 0; i < 8; i++) {
      const col = i % 4;
      const row = Math.floor(i / 4);
      const x = 360 + col * 400;
      const y = 375 + row * 230;
      const isPro = i < 3;
      M.drawCard(ctx, x - 165, y - 85, 330, 170, 22, isPro ? '#FF4D6D' : '#10B981');
      ctx.fillStyle = isPro ? '#FF4D6D' : '#10B981';
      ctx.font = '800 28px SpaceLocal, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(isPro ? 'PRO LOCKED' : 'FREE OPEN', x, y + 48);
      if (isPro) {
        M.drawLockBadge(ctx, x, y - 16, 0.72, '#FF4D6D', false, t * 6);
      } else {
        M.drawBadge(ctx, 'UNLOCKED', x, y - 22, '#10B981', '#060913');
      }
    }
  } else {
    // Fast export + MEDIUM Tier Verdict Stamp at 18.55s (t=72.55s)
    const sub = lt - 17.25;
    M.drawExportBar(ctx, 960, 355, 1100, M.clamp(sub / 1.4), 'INSHOT FAST EXPORT — 1080P', '#38BDF8');
    if (lt >= 18.55) {
      M.drawStamp(ctx, 'MEDIUM', 960, 565, '#38BDF8', lt - 18.55, -0.08);
    }
  }
};
