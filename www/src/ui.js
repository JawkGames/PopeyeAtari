// Ortak görsel düğme (v0.020 denizci seti): arka plan görseli + üstüne kodla yazı (17 dil) + istenirse sağ üstte reklam rozeti.
// Hepsi tek fonksiyondan: yeni düğme = window.ImgButton(...).
window.ImgButton = (scene, key, text, width, fn, opts = {}) => {
  const c = scene.add.container(0, 0).setDepth(opts.depth || 96);
  const bg = scene.add.image(0, 0, key);
  bg.setScale(width / bg.width).setInteractive({ useHandCursor: true });
  const label = scene.add.text(0, opts.textDy ?? bg.displayHeight * 0.07, text, {
    fontSize: (opts.size || 26) + 'px', fontFamily: window.FONT_TITLE, color: opts.color || '#ffffff',
    stroke: '#07111e', strokeThickness: 5, align: 'center'
  }).setOrigin(0.5);
  const fit = () => { const m = width * 0.78; label.setScale(label.width > m ? m / label.width : 1); };
  fit();
  c.add([bg, label]);
  if (opts.ad) {
    const b = scene.add.image(width * 0.44, -bg.displayHeight * 0.36, 'badge_ad');
    b.setScale(Math.min(46, width * 0.22) / b.width);
    c.add(b);
  }
  c.once('destroy', () => scene.tweens.killTweensOf(c));
  bg.on('pointerdown', (p) => { p.event?.stopPropagation?.(); fn(); if (c.active) scene.tweens.add({ targets: bg, scale: bg.scale * 0.92, duration: 70, yoyo: true }); });
  c.setLabel = (t) => { label.setText(t); fit(); };
  c.bg = bg;
  return c;
};

// Reklam kartı (v0.028): kullanıcının yazısız kart görseli + üstüne kodla yazılar (17 dil). Kartların hepsi
// AD_CARDS tablosundan: x / y kart içinde oran (0-1), s yazı boyu (kart eninin oranı), w en geniş yazı (oran).
window.AD_CARDS = {
  card_speed: [
    { k: 'speedTitle', x: 0.655, y: 0.40, s: 0.074, w: 0.58, c: '#ff5a3c', st: '#3d0a04' },
    { k: 'playAd', x: 0.43, y: 0.905, s: 0.040, w: 0.24, c: '#ffffff', st: '#0b2a55' },
    { k: 'adBadge', x: 0.936, y: 0.15, s: 0.040, w: 0.07, c: '#3a1d05', st: '#f6d27a' }
  ],
  card_saveme: [
    { k: 'saveMe', x: 0.50, y: 0.50, s: 0.10, w: 0.42, c: '#ff5a3c', st: '#3d0a04' },
    { k: 'adReward', x: 0.918, y: 0.49, s: 0.034, w: 0.12, c: '#ffffff', st: '#0b1622' }
  ]
};
window.AdCard = (scene, key, width, fn) => {
  const c = scene.add.container(0, 0).setDepth(96);
  const bg = scene.add.image(0, 0, key);
  bg.setScale(width / bg.width).setInteractive({ useHandCursor: true });
  const W = bg.displayWidth, H = bg.displayHeight;
  const labels = (window.AD_CARDS[key] || []).map((d) => {
    const t = scene.add.text((d.x - 0.5) * W, (d.y - 0.5) * H, '', {
      fontSize: Math.round(d.s * W) + 'px', fontFamily: window.FONT_TITLE, color: d.c, stroke: d.st,
      strokeThickness: Math.max(3, Math.round(d.s * W * 0.18)), align: 'center', lineSpacing: -4
    }).setOrigin(0.5);
    t.def = d;
    return t;
  });
  const refresh = () => labels.forEach((t) => {
    t.setScale(1).setText(window.I18N.t(t.def.k));
    const m = t.def.w * W;
    if (t.width > m) t.setScale(m / t.width);
  });
  refresh();
  c.add([bg, ...labels]);
  c.refresh = refresh;
  c.once('destroy', () => scene.tweens.killTweensOf(c));
  bg.on('pointerdown', (p) => { p.event?.stopPropagation?.(); fn(); if (c.active) scene.tweens.add({ targets: bg, scale: bg.scale * 0.96, duration: 70, yoyo: true }); });
  return c;
};

// Ortak yuvarlak ikon düğmesi (ekrana sabit): ses, duraklat, tam ekran, dil...
window.UtilButton = (scene, key, onClick, size = 54) => {
  const im = window.Layout.fixed(scene.add.image(0, 0, key).setDepth(96).setInteractive({ useHandCursor: true }));
  const base = size / im.width;
  im.setScale(base);
  im.on('pointerdown', (p) => { p.event?.stopPropagation?.(); im.setScale(base * 0.88); scene.time.delayedCall(90, () => im.setScale(base)); onClick(); });
  im.setIcon = (k) => { im.setTexture(k); im.setScale(size / im.width); };
  return im;
};

// Oyun içi arayüz: HUD, sağ üst düğmeler, dokunmatik kontroller, duraklatma paneli.
// Hepsi ekrana sabit (Layout.fixed) ve ekran kenarına göre yerleşir (layout()).
window.GameUI = class GameUI {
  constructor(scene, initialHearts, initialLives, initialScore, levelNum) {
    this.scene = scene;
    this.touchState = { left: false, right: false, up: false, down: false, punchJustPressed: false };
    this.activePointers = new Map();
    this.lastScore = initialScore;
    this.lastLevel = levelNum;
    this.lastHearts = initialHearts;
    const F = (o) => window.Layout.fixed(o);
    const txt = (size, color) => ({ fontSize: size, fontFamily: window.FONT_TITLE, color, stroke: '#07111e', strokeThickness: 4 });

    // ---- sol üst HUD ----
    this.hudBox = F(scene.add.rectangle(16, 12, GameUI.HUD_W, 56, 0x081a2b, 0.72)
      .setOrigin(0, 0).setDepth(90).setStrokeStyle(2, 0x3fa9f5, 0.7));
    this.heartIcon = F(scene.add.image(42, 40, 'heart_0').setDepth(91));
    this.heartIcon.setScale(28 / this.heartIcon.height);
    this.heartsText = F(scene.add.text(64, 28, '', txt('22px', '#ff6b81')).setDepth(91));
    this.scoreText = F(scene.add.text(160, 28, '', txt('20px', '#ffd32a')).setDepth(91));
    this.levelText = F(scene.add.text(330, 28, '', txt('20px', '#70a1ff')).setDepth(91));

    // Aktif ödül süreleri (x2 skor, yavaşlatma): HUD altında
    this.boostText = F(scene.add.text(240, 74, '', txt('17px', '#ffd32a')).setDepth(91));

    this.spinachBarBg = F(scene.add.rectangle(16, 82, 210, 16, 0x000000, 0.75).setOrigin(0, 0.5).setDepth(91).setVisible(false));
    this.spinachBarFill = F(scene.add.rectangle(19, 82, 204, 10, 0x2ed573, 1).setOrigin(0, 0.5).setDepth(92).setVisible(false));

    // ---- sağ üst: düğmeler (sağdan sola) + canlar ----
    this.utilBtns = [];
    if (!window.PLATFORM.app) this.utilBtns.push(this.createUtilityButton('ic_fullscreen', () => window.Fullscreen.toggle()));
    this.pauseBtn = this.createUtilityButton('ic_pause', () => this.setPaused(true));
    this.utilBtns.push(this.pauseBtn);
    const soundKey = () => (window.AudioManager.muted ? 'ic_sound_off' : 'ic_sound_on');
    this.muteBtn = this.createUtilityButton(soundKey(), () => {
      window.AudioManager.toggleMute();
      this.muteBtn.setIcon(soundKey());
    });
    this.utilBtns.push(this.muteBtn);

    this.lifeIcons = [];
    for (let i = 0; i < 3; i++) {
      const icon = F(scene.add.image(0, 40, 'medal_popeye').setDepth(91));
      icon.setScale(38 / icon.height);
      this.lifeIcons.push(icon);
    }
    this.versionText = F(scene.add.text(0, 72, window.GAME_CONFIG.version, { fontSize: '13px', fontFamily: window.FONT_BODY, color: '#9bb8d3' })
      .setOrigin(1, 0).setDepth(91));

    this.createTouchControls();
    this.createPausePanel();
    this.refreshLabels();
    this.updateLives(initialLives);
  }

  // Ekran kenarlarına göre yerleştir (ilk açılışta ve ekran boyu değişince)
  layout(s) {
    const W = s.W, H = s.H;
    this.utilBtns.forEach((b, i) => b.setPosition(W - 36 - i * 58, 40));
    const livesRight = W - 36 - this.utilBtns.length * 58 + 10;
    this.lifeIcons.forEach((ic, i) => ic.setPosition(livesRight - (2 - i) * 38, 40));
    this.livesLeft = livesRight - 2 * 38 - 20;
    this.versionText.setPosition(W - 12, 72);
    const P = this.touch;
    P.left.setPosition(92, H - 92); P.right.setPosition(218, H - 92);
    P.up.setPosition(W - 218, H - 185); P.down.setPosition(W - 218, H - 78);
    P.punch.setPosition(W - 92, H - 122);
    this.pausePanel.setPosition(W / 2, H / 2);
  }

  // Oyun içi banner sadece HUD ve canlarla çakışmıyorsa gösterilir
  bannerFits(W) {
    const half = window.Ads.bannerGameWidth() / 2 + 8;
    return 16 + GameUI.HUD_W < W / 2 - half && this.livesLeft > W / 2 + half;
  }

  createUtilityButton(key, onClick) { return window.UtilButton(this.scene, key, onClick); }

  createTouchControls() {
    const alpha = 0.78;
    this.touch = {
      left: this.makeHoldButton('btn_left', 'left', alpha),
      right: this.makeHoldButton('btn_right', 'right', alpha),
      up: this.makeHoldButton('btn_up', 'up', alpha),
      down: this.makeHoldButton('btn_down', 'down', alpha)
    };
    const punchBtn = window.Layout.fixed(this.scene.add.image(0, 0, 'btn_punch')
      .setDepth(95).setAlpha(alpha).setInteractive({ useHandCursor: true }));
    const ps = 96 / punchBtn.height;
    punchBtn.setScale(ps);
    punchBtn.on('pointerdown', () => { punchBtn.setScale(ps * 0.9); this.touchState.punchJustPressed = true; });
    punchBtn.on('pointerup', () => punchBtn.setScale(ps));
    punchBtn.on('pointerout', () => punchBtn.setScale(ps));
    this.touch.punch = punchBtn;
  }

  makeHoldButton(texKey, stateKey, alpha) {
    const btn = window.Layout.fixed(this.scene.add.image(0, 0, texKey)
      .setDepth(95).setAlpha(alpha).setInteractive({ useHandCursor: true }));
    const baseScale = 88 / btn.height;
    btn.setScale(baseScale);

    const press = (pointer) => {
      this.activePointers.set(pointer.id, stateKey);
      this.touchState[stateKey] = true;
      btn.setScale(baseScale * 0.9);
      btn.setAlpha(1);
    };
    const release = (pointer) => {
      if (this.activePointers.get(pointer.id) === stateKey) this.activePointers.delete(pointer.id);
      this.touchState[stateKey] = Array.from(this.activePointers.values()).includes(stateKey);
      btn.setScale(baseScale);
      btn.setAlpha(alpha);
    };
    btn.on('pointerdown', press);
    btn.on('pointerup', release);
    btn.on('pointerout', release);
    btn.on('pointercancel', release);
    return btn;
  }

  releaseAll() {
    this.activePointers.clear();
    Object.assign(this.touchState, { left: false, right: false, up: false, down: false, punchJustPressed: false });
  }

  // ---- duraklatma paneli (II düğmesi, Android geri tuşu, uygulama arka plana gidince) ----
  createPausePanel() {
    const s = this.scene;
    const c = s.add.container(0, 0).setDepth(200).setVisible(false);
    const shade = s.add.rectangle(0, 0, 4000, 4000, 0x000000, 0.6).setInteractive();
    const box = s.add.image(0, 0, 'panel_board');
    box.setScale(460 / box.width);
    this.pauseTitle = s.add.text(0, -96, '', { fontSize: '46px', fontFamily: window.FONT_TITLE, color: '#ffd32a', stroke: '#07111e', strokeThickness: 7 }).setOrigin(0.5);
    this.resumeBtn = window.ImgButton(s, 'btn_green', '', 230, () => this.setPaused(false)).setPosition(0, -6);
    this.menuBtn = window.ImgButton(s, 'btn_red', '', 230, () => { this.setPaused(false); s.goMenu(); }).setPosition(0, 104);
    c.add([shade, box, this.pauseTitle, this.resumeBtn, this.menuBtn]);
    window.Layout.fixed(c);
    this.pausePanel = c;
  }

  // Sahne durdurulmaz (girdi çalışsın diye); oyun döngüsü, zamanlayıcılar ve animasyonlar bekletilir.
  // freeze: duraklatma paneli ve reklam sırasında ortak dondurma
  get paused() { return this.pausePanel.visible || this.frozen; }
  freeze(p) {
    const s = this.scene;
    if (!!p === !!this.frozenAny) return;
    this.frozenAny = !!p;
    this.releaseAll();
    s.time.paused = !!p;
    if (p) { s.tweens.pauseAll(); s.anims.pauseAll(); } else { s.tweens.resumeAll(); s.anims.resumeAll(); }
  }
  get frozen() { return !!this.frozenAny && !this.pausePanel.visible; }
  setPaused(p) {
    const s = this.scene;
    if (s.levelWon || s.player.isDead || (s.offers && s.offers.busy)) p = false;
    if (p === this.pausePanel.visible) return;
    this.pausePanel.setVisible(p);
    this.freeze(p);
  }

  consumePunch() {
    const v = this.touchState.punchJustPressed;
    this.touchState.punchJustPressed = false;
    return v;
  }

  setCollectibleIcon(texKey) {
    if (!this.heartIcon || !this.scene.textures.exists(texKey)) return;
    this.heartIcon.setTexture(texKey);
    this.heartIcon.setScale(28 / this.heartIcon.height);
  }
  updateHearts(count) { this.lastHearts = count; this.heartsText.setText(`${count}/${window.GAME_CONFIG.targetHearts}`); }
  updateScore(score) { this.lastScore = score; this.scoreText.setText(`${window.I18N.t('score')}: ${score}`); }
  updateLevel(levelNum) { this.lastLevel = levelNum; this.levelText.setText(`${window.I18N.t('level')} ${levelNum}`); }
  refreshLabels() {
    this.updateHearts(this.lastHearts);
    this.updateScore(this.lastScore);
    this.updateLevel(this.lastLevel);
    this.pauseTitle.setText(window.I18N.t('paused'));
    this.resumeBtn.setLabel(window.I18N.t('resume'));
    this.menuBtn.setLabel(window.I18N.t('menu'));
  }
  updateLives(lives) {
    for (let i = 0; i < this.lifeIcons.length; i++) this.lifeIcons[i].setVisible(i < lives);
  }
  updateSpinach(timer) {
    const on = timer > 0;
    this.spinachBarBg.setVisible(on);
    this.spinachBarFill.setVisible(on);
    if (on) this.spinachBarFill.width = 204 * Phaser.Math.Clamp(timer / (this.scene.player.spinachMax || window.GAME_CONFIG.spinachDuration), 0, 1);
  }
  updateBoosts(b) {
    const parts = [];
    if (b.double > 0) parts.push(`x2 ${Math.ceil(b.double)}`);
    if (b.slow > 0) parts.push(`🐢 ${Math.ceil(b.slow)}`);
    const t = parts.join('  ');
    if (t !== this.boostText.text) this.boostText.setText(t);
  }
};
window.GameUI.HUD_W = 440;
