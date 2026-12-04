// İlerleme + satın alma (v0.062)
// - Bölüm kilidi: oyuncunun gördüğü sıra numarası (LEVEL_ORDER, 1..20). 1-3 her zaman açık; sonraki her bölüm
//   ödüllü reklamla sırayla açılır. Açılan en yüksek sıra cihazda saklanır.
// - Premium (tek seferlik Google Play ürünü): bütün reklamlar kalkar + bütün bölümler açılır. Ödüllü düğmeler
//   (ıspanak, can vb.) reklamsız ödül verir.
window.Progress = (() => {
  const KEY = { unlocked: 'popeye_unlocked', premium: 'popeye_premium', select: 'popeye_select_seen' };
  const FREE = 3;      // reklamsız açık ilk bölüm sayısı
  const get = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const set = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const total = () => window.LEVEL_ORDER.length;
  return {
    FREE,
    premium() { return get(KEY.premium) === '1'; },
    setPremium() {
      set(KEY.premium, '1');
      set(KEY.unlocked, String(total()));
      if (window.Ads) window.Ads.banner(false);
    },
    unlocked() { return this.premium() ? total() : Math.min(total(), Math.max(FREE, parseInt(get(KEY.unlocked) || '0', 10) || 0)); },
    isOpen(pos) { return pos <= this.unlocked(); },
    unlock(pos) { if (pos > this.unlocked()) set(KEY.unlocked, String(Math.min(total(), pos))); },
    // Bölüm tablosu ilk 3 bölüm bitince görünür olur (menüdeki BÖLÜMLER düğmesi de o zaman çıkar)
    selectSeen() { return get(KEY.select) === '1' || this.premium(); },
    markSelectSeen() { set(KEY.select, '1'); }
  };
})();

// Zorluk (v0.078): 'normal' (varsayılan, Kabasakal bakınır, görünce gelir) / 'hard' (eski: durmadan kovalar)
window.Mode = {
  get() { try { return localStorage.getItem('popeye_mode') === 'hard' ? 'hard' : 'normal'; } catch (e) { return 'normal'; } },
  set(m) { try { localStorage.setItem('popeye_mode', m === 'hard' ? 'hard' : 'normal'); } catch (e) {} },
  hard() { return this.get() === 'hard'; }
};

// Google Play Billing (@capgo/native-purchases). Tarayıcıda yok: düğme "sadece Play Store sürümünde" der.
// Ürün kimliği Play Console'da AYNI adla "uygulama içi ürün (tek seferlik)" olarak açılmalı.
window.Store = (() => {
  const PRODUCT = window.GAME_CONFIG.premiumProductId;
  const P = window.PLATFORM.plugin('NativePurchases');
  const st = { price: '', busy: false };
  const valid = (p) => p && p.productIdentifier === PRODUCT && (p.purchaseState === undefined || String(p.purchaseState) === '1');

  async function restore(silent, cb) {
    if (!P) { if (cb) cb(false); return; }
    try {
      try { await P.restorePurchases(); } catch (e) {}
      const r = await P.getPurchases({ productType: 'inapp' });
      const ok = !!(r && r.purchases && r.purchases.some(valid));
      if (ok) window.Progress.setPremium();
      if (cb) cb(ok);
    } catch (e) { if (cb) cb(false); }
  }

  async function start() {
    if (!P) return;
    try {
      const r = await P.getProducts({ productIdentifiers: [PRODUCT], productType: 'inapp' });
      const u = r && r.products && r.products[0];
      if (u && u.priceString) st.price = u.priceString;
    } catch (e) {}
    restore(true);      // daha önce alınmışsa (yeniden kurulum / yeni telefon) sessizce geri gelir
  }

  // cb(sonuç): 'ok' | 'fail' | 'web'
  async function buy(cb) {
    if (!P) { cb('web'); return; }
    if (st.busy) return;
    st.busy = true;
    window.AudioManager.setAdPause(true);
    try {
      const tx = await P.purchaseProduct({ productIdentifier: PRODUCT, productType: 'inapp', isConsumable: false });
      if (tx && (tx.purchaseState === undefined || String(tx.purchaseState) === '1')) { window.Progress.setPremium(); cb('ok'); }
      else cb('fail');
    } catch (e) { cb('fail'); }
    window.AudioManager.setAdPause(false);
    st.busy = false;
  }

  return { start, buy, restore, get price() { return st.price; }, get available() { return !!P; } };
})();
