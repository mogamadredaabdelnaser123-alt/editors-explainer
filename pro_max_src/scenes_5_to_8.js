// Scenes 5 to 8: CapCut (8.5/10), Node Video (6/10), Adobe Premiere (8/10), Alight Motion (9/10 + Climax)
window.PRO_MAX = window.PRO_MAX || {};
window.PRO_MAX.renderScene = window.PRO_MAX.renderScene || {};

// SCENE 5: 1:14 - 1:34 (CapCut - 8.5/10)
window.PRO_MAX.renderScene[5] = function (ctx, dom, t, lt, scene, vo) {
  const M = window.PRO_MAX.M;
  M.drawBadge(ctx, '04 // CAPCUT — VIRAL MONSTER', 320, 145, '#00F5D4', '#060913');

  if (lt < 3.15) {
    // Neon prism hero reveal
    const p = M.easeOutBack(M.clamp(lt / 0.36));
    ctx.save();
    ctx.translate(960, 465);
    ctx.scale(p, p);
    M.drawCard(ctx, -460, -210, 920, 420, 32, '#00F5D4');
    // CapCut twin chevron icon
    ctx.strokeStyle = '#00F5D4';
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(-75, -110);
    ctx.lineTo(75, -60);
    ctx.lineTo(-75, -10);
    ctx.moveTo(75, -110);
    ctx.lineTo(-75, -60);
    ctx.lineTo(75, -10);
    ctx.stroke();

    M.drawArabicTitle(ctx, 'CapCut — الوحش اللي قلب الدنيا', 0, 75, 48, '#FFFFFF');
    M.drawBadge(ctx, 'AI + TEMPLATES + CROSS-PLATFORM', 0, 150, '#00F5D4', '#060913');
    ctx.restore();
  } else if (lt < 7.05) {
    // AI Magic Trio: Auto Cutout + Auto Captions + AI Spark
    const sub = lt - 3.15;
    M.drawArabicTitle(ctx, 'ذكاء اصطناعي وتفريغ خلفية وكابشن تلقائي', 960, 195, 44, '#00F5D4');
    const items = [
      { title: 'AUTO CUTOUT', ar: 'تفريغ بضغطة', c: '#00F5D4' },
      { title: 'AUTO CAPTIONS', ar: 'كابشن أوتوماتيك', c: '#38BDF8' },
      { title: 'AI EFFECTS', ar: 'مؤثرات ذكية', c: '#A855F7' },
    ];
    items.forEach((it, i) => {
      const pop = M.easeOutBack(M.clamp((sub - i * 0.25) / 0.38));
      const cx = 420 + i * 540;
      ctx.save();
      ctx.translate(cx, 480);
      ctx.scale(pop, pop);
      M.drawCard(ctx, -225, -195, 450, 390, 28, it.c);
      if (i === 0) {
        // Silhouette + scanning laser beam
        ctx.fillStyle = it.c + '44';
        ctx.beginPath();
        ctx.arc(0, -55, 42, 0, Math.PI * 2);
        ctx.fill();
        M.roundRect(ctx, -56, -6, 112, 95, 28);
        ctx.fill();
        const beamY = -110 + ((sub * 140) % 210);
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(-120, beamY);
        ctx.lineTo(120, beamY);
        ctx.stroke();
      } else if (i === 1) {
        // Speech caption bars popping
        ['كابشن', 'تلقائي', '100%'].forEach((w, wi) => {
          M.drawBadge(ctx, w, 0, -90 + wi * 62, wi === Math.floor(sub * 2) % 3 ? it.c : '#1E293B', wi === Math.floor(sub * 2) % 3 ? '#060913' : '#FFFFFF');
        });
      } else {
        // Neural sparkles
        for (let s = 0; s < 5; s++) {
          const ang = sub * 2 + s * 1.25;
          ctx.beginPath();
          ctx.arc(Math.cos(ang) * 70, -40 + Math.sin(ang) * 50, 12, 0, Math.PI * 2);
          ctx.fillStyle = it.c;
          ctx.fill();
        }
      }
      M.drawArabicTitle(ctx, it.ar, 0, 125, 34, '#FFFFFF');
      ctx.restore();
    });
  } else if (lt < 10.85) {
    // Templates montage + Mobile <-> PC cloud bridge
    const sub = lt - 7.05;
    M.drawArabicTitle(ctx, 'قوالب تريند على الموبايل والبي سي', 960, 190, 46, '#FFFFFF');
    M.drawPhone(ctx, 480, 485, 260, 440, '#00F5D4', false);
    M.drawArabicTitle(ctx, 'موبايل', 480, 485, 32, '#00F5D4');
    M.drawLaptop(ctx, 1400, 485, 450, 260, '#00F5D4');
    M.drawArabicTitle(ctx, 'PC / لاب توب', 1400, 455, 30, '#00F5D4');

    // Cloud sync beam between them
    ctx.save();
    ctx.setLineDash([14, 10]);
    ctx.lineDashOffset = -sub * 140;
    ctx.strokeStyle = '#00F5D4';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(640, 475);
    ctx.lineTo(1140, 475);
    ctx.stroke();
    ctx.setLineDash([]);
    M.drawBadge(ctx, 'TREND TEMPLATES', 890, 475, '#00F5D4', '#060913');
    ctx.restore();
  } else if (lt < 14.35) {
    // Viral "تم في الكومنتات" badge + floating comments
    const sub = lt - 10.85;
    const pop = M.easeOutBack(M.clamp(sub / 0.35));
    ctx.save();
    ctx.translate(960, 420);
    ctx.scale(pop, pop);
    M.drawCard(ctx, -440, -145, 880, 290, 34, '#00F5D4', 'rgba(8,26,34,0.94)');
    M.drawArabicTitle(ctx, 'تم في الكومنتات! 💬', 0, -22, 72, '#00F5D4');
    ctx.fillStyle = '#E2E8F0';
    ctx.font = '700 24px SpaceLocal, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('LINK IN BIO · COMMENT "CAPCUT"', 0, 72);
    ctx.restore();

    // Floating viral comment pills rising in outer lanes (never crossing center card)
    const commentSpecs = [
      { txt: 'تم 🔥', x: 250, phase: 0 },
      { txt: 'تم يا وحش', x: 330, phase: 1.7 },
      { txt: 'عايز القالب ❤️', x: 1620, phase: 0.9 },
      { txt: 'تم في الكومنتات!', x: 1580, phase: 2.4 },
      { txt: 'أحلى مونتاج', x: 960, phase: 3.1, bottomOnly: true },
    ];
    commentSpecs.forEach((cm, i) => {
      const y = cm.bottomOnly
        ? 730 - Math.sin(sub * 2.2) * 35
        : 760 - ((sub * 145 + cm.phase * 110) % 520);
      const x = cm.x + Math.sin(sub * 3 + i) * 18;
      M.drawBadge(ctx, cm.txt, x, y, i % 2 === 0 ? '#1E293B' : '#0EA5E9', '#FFFFFF', '700 24px CairoLocal');
    });
  } else if (lt < 17.35) {
    // Keyframes diamond curve + FX rack
    const sub = lt - 14.35;
    M.drawArabicTitle(ctx, 'أفكتات ضخمة وكي فريمز ناعمة', 960, 190, 46, '#FFFFFF');
    M.drawCard(ctx, 260, 260, 1400, 440, 28, '#00F5D488');
    // Smooth bezier curve with diamond keyframes
    ctx.save();
    ctx.strokeStyle = '#00F5D4';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(360, 610);
    ctx.bezierCurveTo(640, 610, 780, 320, 960, 340);
    ctx.bezierCurveTo(1160, 360, 1300, 600, 1560, 330);
    ctx.stroke();

    [[360, 610], [960, 340], [1560, 330]].forEach(([kx, ky], i) => {
      ctx.save();
      ctx.translate(kx, ky);
      ctx.rotate(Math.PI / 4);
      ctx.fillStyle = '#FFD60A';
      ctx.fillRect(-16, -16, 32, 32);
      ctx.restore();
    });
    // Moving dot along progress
    const dotX = M.lerp(360, 1560, M.clamp(sub / 2.6));
    const dotY = 470 - Math.sin(sub * 2.5) * 120;
    ctx.beginPath();
    ctx.arc(dotX, dotY, 16, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.restore();
  } else {
    // Neon 8.5/10 stamp at 18.45s (t=92.45s)
    M.drawCard(ctx, 340, 230, 1240, 470, 32, '#00F5D4');
    M.drawArabicTitle(ctx, 'يستاهل وبجدارة...', 960, 320, 48, '#E2E8F0');
    if (lt >= 18.45) {
      M.drawStamp(ctx, '8.5 / 10', 960, 505, '#00F5D4', lt - 18.45, -0.09);
    }
  }
};

// SCENE 6: 1:34 - 1:54 (Node Video - 6/10)
window.PRO_MAX.renderScene[6] = function (ctx, dom, t, lt, scene, vo) {
  const M = window.PRO_MAX.M;
  M.drawBadge(ctx, '05 // NODE VIDEO — HARD TIER', 310, 145, '#F59E0B', '#060913');

  if (lt < 2.85) {
    // Dark pro node-editor title
    const p = M.easeOutBack(M.clamp(lt / 0.38));
    ctx.save();
    ctx.translate(960, 465);
    ctx.scale(p, p);
    M.drawCard(ctx, -450, -195, 900, 390, 30, '#F59E0B');
    M.drawBadge(ctx, 'NODE-BASED COMPOSITOR', 0, -95, '#F59E0B', '#060913');
    M.drawArabicTitle(ctx, 'Node Video — ندخل في التقيل!', 0, 20, 52, '#FFFFFF');
    ctx.restore();
  } else if (lt < 6.45) {
    // Animated Node Graph with glowing wires
    const sub = lt - 2.85;
    M.drawArabicTitle(ctx, 'نظام النودز: تحكم مرعب في الـ 3D والإضاءة', 960, 190, 44, '#F59E0B');
    const nodes = [
      { x: 310, y: 460, label: 'MEDIA IN', c: '#38BDF8' },
      { x: 640, y: 340, label: '3D CAMERA', c: '#A855F7' },
      { x: 960, y: 530, label: 'RAY GLOW', c: '#F59E0B' },
      { x: 1290, y: 360, label: 'COLOR GRADE', c: '#10B981' },
      { x: 1610, y: 470, label: 'FINAL OUT', c: '#F43F5E' },
    ];
    // Wires with traveling data pulses
    for (let i = 0; i < nodes.length - 1; i++) {
      const a = nodes[i], b = nodes[i + 1];
      ctx.save();
      ctx.strokeStyle = 'rgba(245,158,11,0.45)';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.bezierCurveTo(a.x + 140, a.y, b.x - 140, b.y, b.x, b.y);
      ctx.stroke();

      // Traveling spark
      const pt = ((sub * 1.1 + i * 0.22) % 1);
      const px = M.lerp(a.x, b.x, pt);
      const py = M.lerp(a.y, b.y, pt);
      ctx.beginPath();
      ctx.arc(px, py, 9, 0, Math.PI * 2);
      ctx.fillStyle = '#FFFBEB';
      ctx.fill();
      ctx.restore();
    }
    nodes.forEach((n, i) => {
      const pop = M.easeOutBack(M.clamp((sub - i * 0.14) / 0.35));
      ctx.save();
      ctx.translate(n.x, n.y);
      ctx.scale(pop, pop);
      M.drawCard(ctx, -115, -56, 230, 112, 18, n.c);
      ctx.fillStyle = n.c;
      ctx.font = '800 20px MonoLocal, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(n.label, 0, 6);
      ctx.restore();
    });
  } else if (lt < 9.75) {
    // 3D Cube + Cinematic lens flare inside mobile viewport
    const sub = lt - 6.45;
    M.drawArabicTitle(ctx, 'مؤثرات سينمائية تقيلة على الموبايل', 960, 190, 44, '#FFFFFF');
    M.drawPhone(ctx, 960, 485, 410, 820, '#F59E0B', true);
    // Rotating 3D wireframe cube
    ctx.save();
    ctx.translate(960, 485);
    const ang = sub * 1.7;
    const pts = [
      [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
      [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]
    ].map(([x, y, z]) => {
      const rx = x * Math.cos(ang) - z * Math.sin(ang);
      const rz = x * Math.sin(ang) + z * Math.cos(ang);
      const ry = y * Math.cos(ang * 0.6) - rz * Math.sin(ang * 0.6);
      const f = 180 / (3.4 + rz * 0.4);
      return [rx * f, ry * f];
    });
    const edges = [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 5;
    ctx.shadowColor = '#F59E0B';
    ctx.shadowBlur = 22;
    edges.forEach(([a, b]) => {
      ctx.beginPath();
      ctx.moveTo(pts[a][0], pts[a][1]);
      ctx.lineTo(pts[b][0], pts[b][1]);
      ctx.stroke();
    });
    ctx.restore();
  } else if (lt < 13.45) {
    // Heat & BOULDER DROP onto CPU! (Impact at lt=11.35s / t=105.35s)
    const sub = lt - 9.75;
    M.drawArabicTitle(ctx, 'تحذير: سخونة وصخرة على الأداء!', 960, 185, 46, '#FF4D6D');

    // Left: Overheat thermometer
    M.drawCard(ctx, 250, 255, 430, 450, 28, '#FF4D6D');
    const heat = M.clamp(sub / 1.5);
    ctx.fillStyle = '#1E293B';
    M.roundRect(ctx, 435, 310, 60, 260, 30);
    ctx.fill();
    ctx.fillStyle = '#FF2E54';
    M.roundRect(ctx, 445, 320 + (1 - heat) * 240, 40, heat * 240, 20);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(465, 585, 48, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FF4D6D';
    ctx.font = '800 32px MonoLocal, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(Math.round(45 + heat * 53) + '°C HOT', 465, 670);

    // Right: CPU target + BOULDER DROP!
    M.drawCard(ctx, 760, 255, 910, 450, 28, '#F59E0B');
    const hitT = lt - 11.35;
    const cpuSquash = hitT > 0 ? Math.max(0.55, 1 - Math.exp(-hitT * 6) * 0.45) : 1;
    ctx.save();
    ctx.translate(1215, 610);
    ctx.scale(1 + (1 - cpuSquash) * 0.35, cpuSquash);
    M.roundRect(ctx, -140, -55, 280, 110, 18);
    ctx.fillStyle = hitT > 0 ? '#991B1B' : '#1E293B';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = hitT > 0 ? '#FF4D6D' : '#38BDF8';
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 28px MonoLocal, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('MOBILE CPU', 0, 10);
    ctx.restore();

    // Boulder falling & slamming at lt=11.35s
    const dropP = M.clamp((lt - 10.65) / 0.70);
    const boulderY = hitT < 0 ? M.lerp(180, 505, dropP * dropP) : 505 - Math.abs(Math.sin(hitT * 18)) * Math.exp(-hitT * 7) * 35;
    ctx.save();
    ctx.translate(1215, boulderY);
    ctx.beginPath();
    ctx.moveTo(-125, 45);
    ctx.lineTo(-140, -35);
    ctx.lineTo(-65, -95);
    ctx.lineTo(40, -105);
    ctx.lineTo(130, -45);
    ctx.lineTo(115, 48);
    ctx.lineTo(15, 65);
    ctx.closePath();
    ctx.fillStyle = '#475569';
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#94A3B8';
    ctx.stroke();
    ctx.fillStyle = '#F8FAFC';
    ctx.font = '800 26px SpaceLocal, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('HEAVY LOAD', 0, -6);
    ctx.restore();

    // Debris sparks on impact
    if (hitT >= 0 && hitT < 1.2) {
      for (let d = 0; d < 14; d++) {
        const ang = (d / 14) * Math.PI + Math.PI;
        const dist = hitT * 320;
        ctx.beginPath();
        ctx.arc(1215 + Math.cos(ang) * dist, 565 + Math.sin(ang) * dist * 0.6, 8 * (1 - hitT / 1.2), 0, Math.PI * 2);
        ctx.fillStyle = d % 2 === 0 ? '#FF4D6D' : '#F59E0B';
        ctx.fill();
      }
    }
  } else if (lt < 16.75) {
    // Slow render meter crawling
    const sub = lt - 13.45;
    M.drawArabicTitle(ctx, 'الريندر بطيء ومحتاج جهاز وحش', 960, 215, 46, '#F59E0B');
    const slowProg = 0.08 + sub * 0.035;
    M.drawExportBar(ctx, 960, 440, 1080, slowProg, 'RENDERING 3D NODE GRAPH... (VERY SLOW)', '#F59E0B');
    M.drawBadge(ctx, 'ESTIMATED TIME: 42 MIN REMAINING', 960, 585, '#FF4D6D', '#FFFFFF');
  } else {
    // 6/10 Amber Stamp at 18.40s (t=112.40s)
    M.drawCard(ctx, 340, 230, 1240, 470, 30, '#F59E0B');
    M.drawArabicTitle(ctx, 'قوي بس متعب جدا...', 960, 320, 46, '#E2E8F0');
    if (lt >= 18.40) {
      M.drawStamp(ctx, '6 / 10', 960, 505, '#F59E0B', lt - 18.40, -0.10);
    }
  }
};

// SCENE 7: 1:54 - 2:06 (Adobe Premiere - 8/10)
window.PRO_MAX.renderScene[7] = function (ctx, dom, t, lt, scene, vo) {
  const M = window.PRO_MAX.M;
  M.drawBadge(ctx, '06 // ADOBE PREMIERE PRO — DESKTOP', 340, 145, '#A855F7', '#FFFFFF');

  if (lt < 3.25) {
    // Director Clapperboard snapping shut + Studio title
    M.drawArabicTitle(ctx, 'وقت الاحتراف الحقيقي: Adobe Premiere', 960, 200, 46, '#FFFFFF');
    const clapAngle = lt < 0.25 ? M.lerp(-0.48, 0, M.easeOutExpo(lt / 0.25)) : 0;

    ctx.save();
    ctx.translate(960, 495);
    // Clapperboard body
    M.drawCard(ctx, -250, -110, 500, 290, 18, '#A855F7', '#0B1022');
    ctx.fillStyle = '#A855F7';
    ctx.font = '800 54px SpaceLocal, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Pr', -130, 30);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 32px SpaceLocal, sans-serif';
    ctx.fillText('PREMIERE PRO', 70, 18);
    ctx.fillStyle = '#94A3B8';
    ctx.font = '700 20px MonoLocal, monospace';
    ctx.fillText('SCENE 07 // PRO STUDIO', 70, 65);

    // Top snapping arm
    ctx.save();
    ctx.translate(-250, -110);
    ctx.rotate(clapAngle);
    M.roundRect(ctx, 0, -54, 500, 54, [14, 14, 0, 0]);
    ctx.fillStyle = '#1E293B';
    ctx.fill();
    ctx.strokeStyle = '#A855F7';
    ctx.lineWidth = 3;
    ctx.stroke();
    for (let s = 0; s < 6; s++) {
      ctx.fillStyle = s % 2 === 0 ? '#FFFFFF' : '#A855F7';
      ctx.beginPath();
      ctx.moveTo(20 + s * 80, -50);
      ctx.lineTo(60 + s * 80, -50);
      ctx.lineTo(40 + s * 80, -4);
      ctx.lineTo(0 + s * 80, -4);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
    ctx.restore();
  } else if (lt < 6.35) {
    // PC / Laptop multi-track Pro Timeline
    const sub = lt - 3.25;
    M.drawArabicTitle(ctx, 'ملك مونتاج البي سي واللاب توب', 960, 185, 46, '#FFFFFF');
    M.drawLaptop(ctx, 960, 490, 860, 470, '#A855F7');
    // Multi-track V1/V2/V3 & A1/A2 inside laptop display
    const tracks = [
      { lbl: 'V3', c: '#EC4899', segs: [[660, 210], [920, 310]] },
      { lbl: 'V2', c: '#A855F7', segs: [[590, 330], [950, 270]] },
      { lbl: 'V1', c: '#38BDF8', segs: [[570, 740]] },
      { lbl: 'A1', c: '#10B981', segs: [[570, 740]] },
    ];
    tracks.forEach((tr, idx) => {
      const y = 325 + idx * 58;
      ctx.fillStyle = '#94A3B8';
      ctx.font = '700 18px MonoLocal, monospace';
      ctx.textAlign = 'left';
      ctx.fillText(tr.lbl, 535, y + 26);
      tr.segs.forEach(([sx, sw]) => {
        M.roundRect(ctx, sx, y, sw, 42, 8);
        ctx.fillStyle = tr.c;
        ctx.fill();
      });
    });
    const ph = M.lerp(600, 1290, M.clamp(sub / 2.8));
    ctx.fillStyle = '#FFD60A';
    ctx.fillRect(ph - 2, 310, 4, 245);
  } else if (lt < 9.45) {
    // Lumetri Color Wheels + Audio VU Meters + Pro Export
    const sub = lt - 6.35;
    M.drawArabicTitle(ctx, 'تراكات لا نهائية، ألوان ومكساج سينمائي', 960, 185, 44, '#FFFFFF');
    M.drawCard(ctx, 240, 250, 680, 450, 28, '#A855F7');
    M.drawBadge(ctx, 'LUMETRI COLOR WHEELS', 580, 305, '#A855F7', '#FFFFFF');
    [-160, 0, 160].forEach((ox, i) => {
      const wx = 580 + ox, wy = 475;
      const g = ctx.createConicGradient(sub * 1.5 + i, wx, wy);
      g.addColorStop(0, '#FF4D6D');
      g.addColorStop(0.33, '#FFD60A');
      g.addColorStop(0.66, '#00F5D4');
      g.addColorStop(1, '#FF4D6D');
      ctx.beginPath();
      ctx.arc(wx, wy, 68, 0, Math.PI * 2);
      ctx.lineWidth = 16;
      ctx.strokeStyle = g;
      ctx.stroke();
    });

    M.drawCard(ctx, 980, 250, 690, 450, 28, '#10B981');
    M.drawBadge(ctx, 'MASTER AUDIO MIXER', 1325, 305, '#10B981', '#060913');
    for (let ch = 0; ch < 8; ch++) {
      const bx = 1070 + ch * 68;
      const lvl = 0.35 + Math.abs(Math.sin(t * 9 + ch * 0.9)) * (0.4 + vo * 0.35);
      ctx.fillStyle = 'rgba(255,255,255,0.1)';
      M.roundRect(ctx, bx, 365, 36, 260, 8);
      ctx.fill();
      ctx.fillStyle = lvl > 0.8 ? '#FF4D6D' : '#10B981';
      M.roundRect(ctx, bx, 365 + (1 - lvl) * 260, 36, lvl * 260, 8);
      ctx.fill();
    }
  } else {
    // 8/10 Stamp at 10.50s (t=124.50s)
    M.drawCard(ctx, 340, 230, 1240, 470, 32, '#A855F7');
    M.drawArabicTitle(ctx, 'تقييمه المستحق للمحترفين', 960, 320, 46, '#E2E8F0');
    if (lt >= 10.50) {
      M.drawStamp(ctx, '8 / 10', 960, 505, '#A855F7', lt - 10.50, -0.09);
    }
  }
};

// SCENE 8: 2:06 - 2:16 (Alight Motion 9/10 + Climax + End Card)
window.PRO_MAX.renderScene[8] = function (ctx, dom, t, lt, scene, vo) {
  const M = window.PRO_MAX.M;
  M.drawBadge(ctx, '07 // ALIGHT MOTION — #1 KING', 330, 145, '#FFD60A', '#060913');

  if (lt < 2.45) {
    // #1 Alight Motion Emerald/Gold reveal
    const p = M.easeOutBack(M.clamp(lt / 0.36));
    ctx.save();
    ctx.translate(960, 465);
    ctx.scale(p, p);
    M.drawCard(ctx, -470, -210, 940, 420, 34, '#FFD60A');
    M.drawBadge(ctx, 'RANK #1 // MOTION GRAPHICS', 0, -110, '#FFD60A', '#060913');
    M.drawArabicTitle(ctx, 'Alight Motion', 0, -5, 76, '#10B981');
    M.drawArabicTitle(ctx, 'المركز الأول بلا منازع!', 0, 100, 44, '#FFFFFF');
    ctx.restore();
  } else if (lt < 4.85) {
    // Bezier Easing Curves + Motion Blur Streaks
    const sub = lt - 2.45;
    M.drawArabicTitle(ctx, 'منحنيات حركة ناعمة + Motion Blur خرافي', 960, 190, 44, '#FFD60A');
    M.drawCard(ctx, 250, 255, 680, 455, 28, '#10B981');
    // Steep speed-ramp bezier graph
    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.lineWidth = 2;
    ctx.strokeRect(330, 320, 520, 320);
    ctx.strokeStyle = '#10B981';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(330, 640);
    ctx.bezierCurveTo(640, 640, 520, 320, 850, 320);
    ctx.stroke();
    // Moving dot with easing
    const ep = M.easeInOutCubic((sub * 0.9) % 1);
    ctx.beginPath();
    ctx.arc(330 + ep * 520, 640 - ep * 320, 16, 0, Math.PI * 2);
    ctx.fillStyle = '#FFD60A';
    ctx.fill();
    ctx.restore();

    // Motion Blur Velocity Streaks panel
    M.drawCard(ctx, 990, 255, 680, 455, 28, '#FFD60A');
    M.drawBadge(ctx, 'MOTION BLUR ENGINE', 1330, 310, '#FFD60A', '#060913');
    for (let s = 0; s < 7; s++) {
      const sy = 385 + s * 42;
      const sx = 1050 + ((sub * 520 + s * 95) % 380);
      const grad = ctx.createLinearGradient(sx, sy, sx + 200, sy);
      grad.addColorStop(0, 'transparent');
      grad.addColorStop(1, s % 2 === 0 ? '#FFD60A' : '#10B981');
      ctx.fillStyle = grad;
      M.roundRect(ctx, sx, sy, 210, 16, 8);
      ctx.fill();
    }
  } else if (lt < 7.75) {
    // 9/10 Stamp + Phone vs PC/Laptop Crown Lock!
    M.drawArabicTitle(ctx, 'الـ KING — والقوة الحقيقية على البي سي واللاب توب!', 960, 200, 40, '#FFD60A');

    // Left: Phone (challenger)
    M.drawPhone(ctx, 355, 520, 210, 340, '#64748B', false);
    M.drawArabicTitle(ctx, 'PHONE', 355, 520, 26, '#94A3B8');

    // VS badge
    M.drawBadge(ctx, 'VS', 540, 520, '#1E293B', '#FFD60A');

    // Center: Glowing PC / Laptop with #1 KING Crown locking onto it!
    M.drawLaptop(ctx, 985, 535, 520, 300, '#FFD60A');
    M.drawArabicTitle(ctx, 'PC / LAPTOP', 985, 500, 34, '#FFD60A');

    // 9/10 Stamp cleanly positioned on right side card
    M.drawCard(ctx, 1365, 325, 410, 370, 28, '#FFD60A88');
    M.drawArabicTitle(ctx, 'التقييم النهائي', 1570, 395, 34, '#E2E8F0');
    if (lt >= 5.05) {
      M.drawStamp(ctx, '9 / 10', 1570, 535, '#FFD60A', lt - 5.05, -0.09);
    }

    // Crown dropping & locking at lt = 6.10s (t = 132.10s)
    const crownT = lt - 6.10;
    const crownY = crownT < 0 ? M.lerp(200, 335, M.clamp((lt - 5.3) / 0.8)) : 335;
    const crownScale = crownT >= 0 ? M.lerp(1.4, 1.0, M.easeOutBack(M.clamp(crownT / 0.25))) : 1.0;
    M.drawCrown(ctx, 985, crownY, crownScale, '#FFD60A');
    if (crownT >= 0) {
      M.drawBadge(ctx, '#1 KING LOCKED', 985, 685, '#FFD60A', '#060913');
    }
  } else {
    // 7.75 - 10.00 (133.75 - 136.00s): Clean Subscribe & Like End Card!
    const sub = lt - 7.75;
    const pop = M.easeOutBack(M.clamp(sub / 0.35));
    ctx.save();
    ctx.translate(960, 455);
    ctx.scale(pop, pop);
    M.drawCard(ctx, -560, -240, 1120, 480, 36, '#FFD60A', 'rgba(10,14,28,0.95)');
    M.drawCrown(ctx, 0, -155, 0.78, '#FFD60A');
    M.drawArabicTitle(ctx, 'لو الفيديو عجبك يا معلم', 0, -45, 52, '#FFFFFF');

    // Subscribe + Like Pill Buttons
    const pulse = 1 + Math.sin(sub * 10) * 0.035;
    ctx.save();
    ctx.scale(pulse, pulse);
    M.drawBadge(ctx, '👍  LIKE  |  لايك', -210, 75, '#00F5D4', '#060913', '800 30px SpaceLocal, CairoLocal');
    M.drawBadge(ctx, '🔔  SUBSCRIBE  |  اشترك', 210, 75, '#FF3366', '#FFFFFF', '800 30px SpaceLocal, CairoLocal');
    ctx.restore();

    ctx.fillStyle = '#94A3B8';
    ctx.font = '700 22px MonoLocal, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('THANKS FOR WATCHING · 02:16 PRO-MAX EDITION', 0, 175);
    ctx.restore();
  }
};
