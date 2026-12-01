// Platform: telefon uygulaması mı (Capacitor) yoksa tarayıcı testi mi? Elle değiştirilmez, kendisi algılar.
window.PLATFORM = (() => {
  let app = false;
  try { const C = window.Capacitor; app = !!(C && C.isNativePlatform && C.isNativePlatform()); } catch (e) {}
  const plugin = (name) => {
    try {
      const C = window.Capacitor;
      if (!app || !C) return null;
      return (C.Plugins && C.Plugins[name]) || (C.registerPlugin ? C.registerPlugin(name) : null);
    } catch (e) { return null; }
  };
  return { app, plugin };
})();
window.GAME_CONFIG.isAndroidBuild = window.PLATFORM.app;

// En yüksek skor (cihazda saklanır)
window.Best = {
  get() { return parseInt(localStorage.getItem('popeye_best') || '0', 10) || 0; },
  submit(score) { if (score > this.get()) { localStorage.setItem('popeye_best', String(score)); return true; } return false; }
};

// Tam ekran (sadece tarayıcı testinde düğmesi görünür): yatay oyun -> tam ekran + yatay kilit
window.Fullscreen = {
  async toggle() {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
        if (screen.orientation && screen.orientation.lock) screen.orientation.lock('landscape').catch(() => {});
      } else await document.exitFullscreen();
    } catch (e) {}
  }
};

// Android geri tuşu ve arka plana gitme: o anki sahne window.Back.handler ile ne yapacağını söyler.
// Handler false dönerse (ana menüde) 2 sn içinde ikinci basışta uygulama kapanır.
window.Back = (() => {
  const AppP = window.PLATFORM.plugin('App');
  let last = 0;
  const api = { handler: null, onHide: null };
  if (AppP) {
    AppP.addListener('backButton', () => {
      if (api.handler && api.handler()) return;
      if (Date.now() - last < 2000) AppP.exitApp(); else last = Date.now();
    });
  }
  document.addEventListener('visibilitychange', () => {
    window.AudioManager.setHidden(document.hidden);
    if (document.hidden && api.onHide) api.onHide();
  });
  return api;
})();
