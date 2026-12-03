// AdMob reklamları (@capacitor-community/admob). Sadece telefon uygulamasında çalışır.
// Tarayıcıda (githack testi) reklam çıkmaz; ödüllü reklamlar test için hemen ödül verir.
// Yerleşim: banner üst ortada (menü, kaybetme ekranı; oyunda sadece ekran yeterince genişse) ·
// geçiş: bölüm sonu ve "tekrar dene" (en az 90 sn arayla, ilk bölüm sonunda yok) ·
// ödüllü: menüde hız, kaybedince "beni kurtar" · açılış: uygulamaya 10 sn+ sonra geri dönünce.
window.Ads = (() => {
  const C = window.GAME_CONFIG.admob;
  const TEST = {
    banner: 'ca-app-pub-3940256099942544/6300978111',
    interstitial: 'ca-app-pub-3940256099942544/1033173712',
    rewarded: 'ca-app-pub-3940256099942544/5224354917',
    rewardedInter: 'ca-app-pub-3940256099942544/5354046379',
    appOpen: 'ca-app-pub-3940256099942544/9257395921'
  };
  const id = (k) => (C.testMode ? TEST[k] : C[k]);
  const A = window.PLATFORM.plugin('AdMob');

  // Her tam ekran reklam türü aynı tablo ile yönetilir (yükle / göster / kapanınca yeniden yükle)
  const TYPES = {
    interstitial: { load: 'prepareInterstitial', show: 'showInterstitial',
      done: ['interstitialAdDismissed'], fail: ['interstitialAdFailedToShow'] },
    rewarded: { load: 'prepareRewardVideoAd', show: 'showRewardVideoAd',
      done: ['onRewardedVideoAdDismissed'], fail: ['onRewardedVideoAdFailedToShow'], reward: 'onRewardedVideoAdReward' },
    // Ödüllü geçiş: oyun içi teklif düğmesi (popeye1929'da hızlı izleniyor). Kimlik yoksa ödüllü video kullanılır.
    rewardedInter: { load: 'prepareRewardInterstitialAd', show: 'showRewardInterstitialAd',
      done: ['onRewardedInterstitialAdDismissed'], fail: ['onRewardedInterstitialAdFailedToShow'], reward: 'onRewardedInterstitialAdReward' },
    appOpen: { load: 'loadAppOpen', show: 'showAppOpen',
      done: ['appOpenAdClosed'], fail: ['appOpenAdFailedToShow'] }
  };

  const st = { ready: false, busy: false, lastInterstitial: 0, lastShown: 0, hiddenAt: 0, levelsCleared: 0,
    loaded: {}, loading: {}, retry: {}, onEnd: null, rewarded: false,
    banner: { want: false, made: false, on: false, h: 0 } };

  function load(type) {
    if (!A || !st.ready || st.loaded[type] || st.loading[type] || !id(type) || premium()) return;
    st.loading[type] = true;
    A[TYPES[type].load]({ adId: id(type), isTesting: !!C.testMode })
      .then(() => { st.loaded[type] = true; st.retry[type] = 0; })
      .catch(() => {
        st.loaded[type] = false;
        const wait = Math.min(300000, 30000 * Math.pow(2, st.retry[type] || 0));   // 30 sn, 60, 120 … en çok 5 dk
        st.retry[type] = (st.retry[type] || 0) + 1;
        setTimeout(() => load(type), wait);
      })
      .finally(() => { st.loading[type] = false; });
  }

  function finish(type, ok) {
    st.busy = false; st.lastShown = Date.now();
    window.AudioManager.setAdPause(false);
    syncBanner();
    const cb = st.onEnd; st.onEnd = null;
    load(type);
    if (cb) cb(ok);
  }

  // cb(ödülAlındıMı). Reklam hazır değilse hemen cb(false) döner, oyun asla beklemez.
  // Premium satın alındıysa hiçbir reklam gösterilmez (progress.js)
  const premium = () => !!(window.Progress && window.Progress.premium());

  function show(type, cb) {
    if (!A) { if (cb) cb(true); return true; }        // tarayıcı testi: reklamsız ödül
    if (premium()) { if (cb) cb(type !== 'appOpen'); return true; }      // premium: reklam yok, ödül hemen
    if (st.busy || !st.loaded[type]) { load(type); if (cb) cb(false); return false; }
    st.busy = true; st.rewarded = false; st.loaded[type] = false;
    st.onEnd = (ok) => cb && cb(TYPES[type].reward ? st.rewarded : ok);
    window.AudioManager.setAdPause(true);
    if (st.banner.on) A.hideBanner().catch(() => {});
    A[TYPES[type].show]().catch(() => finish(type, false));
    return true;
  }

  // ---- banner: üst ortada; oyun içinde sadece HUD ile çakışmıyorsa ----
  function syncBanner() {
    const b = st.banner;
    if (!A || !st.ready || st.busy) return;
    if (premium()) { if (b.on) { b.on = false; A.hideBanner().catch(() => {}); } return; }
    if (b.want && !b.made) {
      b.made = true; b.on = true;
      A.showBanner({ adId: id('banner'), adSize: 'BANNER', position: 'TOP_CENTER', margin: 0 })
        .catch(() => { b.made = false; b.on = false; });
    } else if (b.want && b.made && !b.on) {
      b.on = true; A.resumeBanner().catch(() => { b.on = false; });
    } else if (!b.want && b.on) {
      b.on = false; A.hideBanner().catch(() => {});
    }
  }

  async function start() {
    if (!A) return;
    const listen = (ev, fn) => { try { A.addListener(ev, fn); } catch (e) {} };
    for (const [type, T] of Object.entries(TYPES)) {
      T.done.forEach((ev) => listen(ev, () => finish(type, true)));
      T.fail.forEach((ev) => listen(ev, () => finish(type, false)));
      if (T.reward) listen(T.reward, () => { st.rewarded = true; });
    }
    listen('bannerAdSizeChanged', (s) => { st.banner.h = (s && s.height) || 0; });
    try { await A.initialize({ initializeForTesting: !!C.testMode }); } catch (e) { return; }
    try {      // AB / ABD izin penceresi (gerekirse)
      const info = await A.requestConsentInfo();
      if (info && info.isConsentFormAvailable && info.status === 'REQUIRED') await A.showConsentForm();
    } catch (e) {}
    st.ready = true;
    Object.keys(TYPES).forEach(load);
    syncBanner();
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { if (!st.busy) st.hiddenAt = Date.now(); return; }
    const away = st.hiddenAt ? Date.now() - st.hiddenAt : 0;
    st.hiddenAt = 0;
    if (away > 10000 && Date.now() - st.lastShown > 5000) show('appOpen');
  });

  // Banner'ın oyun alanında kaplayacağı genişlik (oyun pikseli): 320 dp × (720 / ekran yüksekliği dp)
  const bannerGameWidth = () => 320 * (window.GAME_CONFIG.height / Math.max(1, window.innerHeight));

  return {
    start,
    get available() { return !!A; },
    bannerGameWidth,
    banner(want) { st.banner.want = !!want; syncBanner(); },
    rewarded(cb) { return show('rewarded', cb); },
    rewardedReady() { return !A || !!st.loaded.rewarded; },
    // Oyun içi teklifler: ödüllü geçiş hazırsa o, değilse ödüllü video
    rewardedInter(cb) { return show(st.loaded.rewardedInter ? 'rewardedInter' : 'rewarded', cb); },
    // Bölüm sonu / yeniden başlama. Oyuncunun ilk bölüm sonunda reklam yok; iki geçiş arası en az 90 sn.
    interstitial(cb, reason) {
      if (reason === 'level') st.levelsCleared++;
      if (premium()) { if (cb) cb(false); return; }
      const tooSoon = Date.now() - st.lastInterstitial < C.interstitialGapMs;
      if (!A || tooSoon || (reason === 'level' && st.levelsCleared < 2) || !st.loaded.interstitial) {
        load('interstitial'); if (cb) cb(false); return;
      }
      st.lastInterstitial = Date.now();
      show('interstitial', cb);
    }
  };
})();
