// Ekran yerleşimi (Phaser Scale.EXPAND): oyun alanı 1280x720 hep ortada ve tam görünür,
// telefonun fazla eni/boyu boş kalmaz: sahne arka planının aynası koyulaştırılarak kenarlara uzatılır.
// HUD ve dokunmatik düğmeler ekrana sabittir (scrollFactor 0) ve ekran kenarlarına göre yerleşir,
// böylece geniş telefonlarda düğmeler kenardaki fazla alana kayar ve oyun alanını kapatmaz.
window.Layout = {
  BW: 1280,
  BH: 720,
  size(scene) {
    const W = scene.scale.width, H = scene.scale.height;
    return { W, H, ox: (W - this.BW) / 2, oy: (H - this.BH) / 2 };
  },

  // Sahneyi kur: kamera ortalanır, kenar dolguları eklenir, ekran değişince onResize(size) çağrılır.
  setup(scene, bgKey, onResize) {
    const fills = [];
    if (bgKey) {
      const mk = (fx, fy) => {
        const im = scene.add.image(0, 0, bgKey).setDisplaySize(this.BW, this.BH)
          .setFlip(fx, fy).setTint(0x6b6b6b).setDepth(-1);
        fills.push(im);
        return im;
      };
      mk(true, false); mk(true, false); mk(false, true); mk(false, true);
    }
    const place = () => {
      const s = this.size(scene);
      scene.cameras.main.setScroll(-s.ox, -s.oy);
      if (fills.length) {
        const [l, r, t, b] = fills;
        l.setPosition(-this.BW / 2, this.BH / 2); r.setPosition(this.BW * 1.5, this.BH / 2);
        t.setPosition(this.BW / 2, -this.BH / 2); b.setPosition(this.BW / 2, this.BH * 1.5);
        l.setVisible(s.ox > 0); r.setVisible(s.ox > 0); t.setVisible(s.oy > 0); b.setVisible(s.oy > 0);
      }
      if (onResize) onResize(s);
    };
    place();
    scene.scale.on('resize', place);
    scene.events.once('shutdown', () => scene.scale.off('resize', place));
    return place;
  },

  // Ekrana sabit nesne (HUD / düğme)
  // Konteynerde çocuklara da uygulanır: Phaser dokunma isabetini her nesnenin kendi scrollFactor'üyle hesaplar,
  // çocuk 1'de kalırsa geniş ekranda düğme görünür ama basılmaz (v0.021 duraklatma paneli hatası).
  fixed(obj) {
    obj.setScrollFactor(0);
    if (obj.list) obj.list.forEach((c) => this.fixed(c));
    return obj;
  }
};
