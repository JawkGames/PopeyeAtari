// Ortak görsel düğme (v0.020 denizci seti): arka plan görseli + üstüne kodla yazı (17 dil) + istenirse sağ üstte reklam rozeti.
// Hepsi tek fonksiyondan: yeni düğme = window.ImgButton(...).
window.ImgButton = (scene, key, text, width, fn, opts = {}) => {
  const c = scene.add.container(0, 0).setDepth(opts.depth || 96);
  const bg = scene.add.image(0, 0, key);
  bg.setScale(width / bg.width).setInteractive({ useHandCursor: true });
  const label = scene.add.text(0, opts.textDy ?? 0, text, {
    fontSize: (opts.size || 26) + 'px', fontFamily: window.FONT_TITLE, color: opts.color || '#ffffff',
    stroke: '#07111e', strokeThickness: 5, align: 'center', lineSpacing: -6
  }).setOrigin(0.5).setPadding(10, 6, 10, 6);   // v0.068: eğik yazının harf kenarları kesilmesin
  // Yazı düğmeye sığsın: en ve boy (v0.065 ahşap düğmeler basık; iki satırlık yazı da sığar)
  const fit = () => { label.setScale(1); label.setScale(Math.min(1, (width * 0.74) / label.width, (bg.displayHeight * 0.74) / label.height)); };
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
  // v0.074 cam kartlar: solda cam yuva (simge), ortada yazı, sağda oynat üçgeni görselin içinde
  card_speed: [
    { img: 'badge_x2', x: 0.22, y: 0.51, h: 0.62 },
    { k: 'speedTitle', x: 0.525, y: 0.5, s: 0.075, w: 0.36, c: '#ffffff', st: '#07111e' }
  ],
  card_saveme: [
    { img: 'badge_life', x: 0.22, y: 0.51, h: 0.62 },
    { k: 'saveMe', x: 0.525, y: 0.5, s: 0.09, w: 0.36, c: '#ffffff', st: '#07111e' }
  ]
};
window.AdCard = (scene, key, width, fn) => {
  const c = scene.add.container(0, 0).setDepth(96);
  const bg = scene.add.image(0, 0, key);
  bg.setScale(width / bg.width).setInteractive({ useHandCursor: true });
  const W = bg.displayWidth, H = bg.displayHeight;
  const defs = window.AD_CARDS[key] || [];
  const icons = defs.filter((d) => d.img).map((d) => {
    const im = scene.add.image((d.x - 0.5) * W, (d.y - 0.5) * H, d.img);
    return im.setScale((d.h * H) / im.height);
  });
  const labels = defs.filter((d) => d.k).map((d) => {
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
  c.add([bg, ...icons, ...labels]);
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

    // ---- sol üst HUD kaldırıldı (v0.041); sadece ıspanak çubuğu ve aktif ödül süreleri ----
    // v0.074 ıspanak süresi: cam tüp (g_bar) içinde yeşil dolgu
    this.spinachBarFill = F(scene.add.rectangle(80, 28, 204, 12, 0x2ed573, 1).setOrigin(0, 0.5).setDepth(91).setVisible(false));
    this.spinachBarBg = F(scene.add.image(68, 28, 'g_bar').setOrigin(0, 0.5).setDepth(92).setDisplaySize(228, 40).setVisible(false));
    this.boostText = F(scene.add.text(70, 44, '', txt('17px', '#ffd32a')).setDepth(91));

    // ---- sağ üst: düğmeler (sağdan sola) + canlar ----
    this.utilBtns = [];
    // v0.070: tam ekran düğmesi sol üstte (sağ üst sadece oyun düğmeleri)
    if (!window.PLATFORM.app) this.createUtilityButton('ic_fullscreen', () => window.Fullscreen.toggle()).setPosition(36, 40);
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
    // v0.072: büyük dokunmatik düğmeler (eski oyundaki oran; telefonda rahat basılsın)
    const d = window.TOUCH_SIZE.dir, r = d / 2 + 6, pr = window.TOUCH_SIZE.punch / 2 + 6;
    P.left.setPosition(r, H - r); P.right.setPosition(r * 3 + 8, H - r);
    P.punch.setPosition(W - pr, H - pr - 70);
    P.up.setPosition(W - pr * 2 - r - 4, H - r * 3 - 8); P.down.setPosition(W - pr * 2 - r - 4, H - r);
    this.pausePanel.setPosition(W / 2, H / 2);
  }

  // Oyun içi banner sadece sağ üst canlarla çakışmıyorsa gösterilir (sol üst HUD kaldırıldı)
  bannerFits(W) {
    const half = window.Ads.bannerGameWidth() / 2 + 8;
    return this.livesLeft > W / 2 + half;
  }

  createUtilityButton(key, onClick) { return window.UtilButton(this.scene, key, onClick); }

  createTouchControls() {
    // Düğme çapları (oyun birimi, ekran yüksekliği 720)
    window.TOUCH_SIZE = window.TOUCH_SIZE || { dir: 150, punch: 165 };
    const alpha = 0.78;
    this.touch = {
      left: this.makeHoldButton('btn_left', 'left', alpha),
      right: this.makeHoldButton('btn_right', 'right', alpha),
      up: this.makeHoldButton('btn_up', 'up', alpha),
      down: this.makeHoldButton('btn_down', 'down', alpha)
    };
    const punchBtn = window.Layout.fixed(this.scene.add.image(0, 0, 'btn_punch')
      .setDepth(95).setAlpha(alpha).setInteractive({ useHandCursor: true }));
    const ps = window.TOUCH_SIZE.punch / punchBtn.height;
    punchBtn.setScale(ps);
    const pUp = () => { punchBtn.setTexture('btn_punch').setScale(ps); };
    punchBtn.on('pointerdown', () => { punchBtn.setTexture('btn_punch_p').setScale(ps * 0.94); this.touchState.punchJustPressed = true; });
    punchBtn.on('pointerup', pUp);
    punchBtn.on('pointerout', pUp);
    this.touch.punch = punchBtn;
  }

  makeHoldButton(texKey, stateKey, alpha) {
    const btn = window.Layout.fixed(this.scene.add.image(0, 0, texKey)
      .setDepth(95).setAlpha(alpha).setInteractive({ useHandCursor: true }));
    const baseScale = window.TOUCH_SIZE.dir / btn.height;
    btn.setScale(baseScale);

    const press = (pointer) => {
      this.activePointers.set(pointer.id, stateKey);
      this.touchState[stateKey] = true;
      btn.setTexture(texKey + '_p').setScale(baseScale * 0.94);
      btn.setAlpha(1);
    };
    const release = (pointer) => {
      if (this.activePointers.get(pointer.id) === stateKey) this.activePointers.delete(pointer.id);
      this.touchState[stateKey] = Array.from(this.activePointers.values()).includes(stateKey);
      btn.setTexture(texKey).setScale(baseScale);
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
    this.pauseTitle = s.add.text(0, -76, '', { fontSize: '44px', fontFamily: window.FONT_TITLE, color: '#ffd32a', stroke: '#07111e', strokeThickness: 7 }).setOrigin(0.5);
    this.resumeBtn = window.ImgButton(s, 'btn_green', '', 176, () => this.setPaused(false), { size: 30 }).setPosition(-96, 32);
    this.menuBtn = window.ImgButton(s, 'btn_red', '', 176, () => { this.setPaused(false); s.goMenu(); }, { size: 30 }).setPosition(96, 32);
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

  setCollectibleIcon() {}
  updateHearts(count) { this.lastHearts = count; }
  updateScore(score) { this.lastScore = score; }
  updateLevel(levelNum) { this.lastLevel = levelNum; }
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
