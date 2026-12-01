// Ödüllü reklam teklifleri (oyun içi). Hepsi tek tablodan yönetilir: yeni teklif = BOOSTS'a bir satır.
// Oyun sırasında sağ kenarda ara ara bir teklif düğmesi belirir; oyuncu dokunursa ödüllü reklam izler, ödülü alır.
// Ayrıca bölüm sonunda "bonus" düğmesi (ödüllü) çıkar; izlenirse o bölüm sonunda geçiş reklamı gösterilmez.
window.BOOSTS = {
  spinach: { icon: 'spinach', label: 'offerSpinach', can: (s) => !s.player.hasSpinach,
    apply: (s) => s.player.activateSpinach(12) },
  life: { icon: 'badge_life', label: 'offerLife', can: (s) => s.lives < window.GAME_CONFIG.initialLives,
    apply: (s) => { s.lives++; s.ui.updateLives(s.lives); } },
  double: { icon: 'badge_x2', label: 'offerDouble', can: (s) => !(s.boosts.double > 0),
    apply: (s) => { s.boosts.double = 60; } },
  slow: { icon: 'badge_slow', label: 'offerSlow', can: (s) => !(s.boosts.slow > 0),
    apply: (s) => { s.boosts.slow = 30; } }
};

window.OfferManager = class OfferManager {
  constructor(scene) {
    this.scene = scene;
    const C = window.GAME_CONFIG.offers;
    this.timer = C.firstDelay;
    this.visibleT = 0;
    this.current = null;
    this.busy = false;

    const F = (o) => window.Layout.fixed(o);
    this.btn = scene.add.container(0, 0).setScrollFactor(0).setDepth(150).setVisible(false);
    const glow = scene.add.circle(0, 0, 50, 0xffd32a, 0.35);
    const ring = scene.add.circle(0, 0, 42, 0x0c243b, 0.92).setStrokeStyle(4, 0xffd32a).setInteractive({ useHandCursor: true });
    this.icon = scene.add.image(0, -4, 'spinach');
    const play = scene.add.image(30, -30, 'badge_ad');
    play.setScale(30 / play.width);
    this.label = scene.add.text(0, 58, '', { fontSize: '17px', fontFamily: window.FONT_TITLE, color: '#ffd32a', stroke: '#07111e', strokeThickness: 4 }).setOrigin(0.5);
    this.btn.add([glow, ring, this.icon, play, this.label]);
    ring.on('pointerdown', (p) => { p.event?.stopPropagation?.(); this.take(); });
    scene.tweens.add({ targets: glow, scale: 1.25, alpha: 0.1, duration: 700, yoyo: true, repeat: -1 });
    F(this.btn);
  }

  layout(s) { this.btn.setPosition(s.W - 92, Math.round(s.H * 0.4)); }

  pick() {
    const list = Object.entries(window.BOOSTS).filter(([, b]) => b.can(this.scene));
    if (!list.length) return null;
    return list[Math.floor(Math.random() * list.length)];
  }

  show() {
    const p = this.pick();
    if (!p) return;
    const [id, b] = p;
    this.current = id;
    this.icon.setTexture(b.icon);
    this.icon.setScale((b.icon.startsWith('badge_') ? 76 : 52) / Math.max(this.icon.width, this.icon.height));
    this.label.setText(window.I18N.t(b.label));
    this.visibleT = window.GAME_CONFIG.offers.visible;
    this.btn.setVisible(true).setScale(0.2);
    this.scene.tweens.add({ targets: this.btn, scale: 1, duration: 260, ease: 'Back.easeOut' });
  }

  hide() { this.btn.setVisible(false); this.current = null; }

  take() {
    const s = this.scene;
    if (!this.current || this.busy) return;
    const b = window.BOOSTS[this.current];
    this.busy = true;
    this.hide();
    s.ui.freeze(true);
    window.Ads.rewardedInter((ok) => {
      this.busy = false;
      s.ui.freeze(false);
      if (!ok) { window.toast(s, window.I18N.t('adNotReady')); return; }
      b.apply(s);
      window.AudioManager.play(s, 'sfx_spinach');
      s.showPopup(s.player.x, s.player.y - 90, window.I18N.t(b.label), '#ffd32a');
    });
  }

  update(dt) {
    const s = this.scene;
    if (this.busy || s.levelWon || s.player.isDead) return;
    if (this.current) {
      this.visibleT -= dt;
      if (this.visibleT <= 0) { this.hide(); this.timer = window.GAME_CONFIG.offers.every; }
      return;
    }
    this.timer -= dt;
    if (this.timer <= 0) {
      this.timer = window.GAME_CONFIG.offers.every;
      if (window.Ads.rewardedReady()) this.show();
    }
  }
};
