// Ekran yerleşimi (Phaser Scale.EXPAND): oyun alanı 1280x720 hep ortada ve tam görünür,
// telefonun fazla eni/boyu düz siyah kalır (v0.091).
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
    // v0.091: geniş ekranda oyun alanının dışı düz siyah (ayna dolgu yok). Siyah bantlar oyun nesnelerinin
    // üstünde (derinlik 89), sabit HUD / düğmelerin altında: kenardan çıkan karakter görünmez, karşıdan çıkar.
    const fills = [];
    const mk = () => { const r = scene.add.rectangle(0, 0, 3000, 3000, 0x000000).setDepth(89); fills.push(r); return r; };
    mk(); mk(); mk(); mk();
    const place = () => {
      const s = this.size(scene);
      scene.cameras.main.setScroll(-s.ox, -s.oy);
      if (fills.length) {
        const [l, r, t, b] = fills;
        l.setPosition(-1500, this.BH / 2); r.setPosition(this.BW + 1500, this.BH / 2);
        t.setPosition(this.BW / 2, -1500); b.setPosition(this.BW / 2, this.BH + 1500);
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
    if (!obj.parentContainer && obj.depth < 90) obj.setDepth(90);   // siyah kenar bantlarının üstünde kalsın
    if (obj.list) obj.list.forEach((c) => this.fixed(c));
    return obj;
  }
};
