// Yazı stili (Popeye 1929 ile aynı): başlık ve sayılar Bangers, küçük yazılar Nunito 800; kontur #07111e
window.FONT_TITLE = "Bangers, 'Arial Black', Impact, sans-serif";
window.FONT_BODY = "Nunito, 'Segoe UI', Arial, sans-serif";
window.GAME_CONFIG = {
  version: 'v0.083',
  width: 1280,
  height: 720,
  targetHearts: 12,
  initialLives: 3,
  playerSpeed: 110,
  speedBoostBonus: 35,
  climbSpeed: 95,
  gravity: 650,
  spinachDuration: 12.0,   // v0.070: 2 kat (6 -> 12)
  itemFloatSec: 5.5,         // suya inen nesnenin önce su üstünde sakin bekleme süresi
  itemSinkSec: 11.0, // v0.070 2 kat;        // beklemeden sonra batma + uyarı müziği süresi; kurtarılmazsa can gider
  spinachSize: 44,          // ıspanak boyu (px)
  spinachSpawnSec: [30, 45], // direkte ıspanak çıkma süresi (rastgele aralık; alınınca yeniden sayar, ekrandayken saymaz)
  spinachMaxPerLevel: 3,     // bölüm başına en çok 3 kez çıkar, sonra bitti (ödüllü ıspanak teklifi değerli kalsın)
  spinachSwapSec: 30,       // alınmazsa bu kadar sürede bir alt/üst direk yer değiştirir
  invulnDuration: 2.5,
  levelBonus: 1000,
  blutoAwaySec: 30,                 // Kabasakal bayılınca (ıspanak vb.) ekrandan bu kadar sn yok olur
  bucketStunSec: 9,                 // kova kafasına geçince sersemleme süresi                 // bölüm sonu ödüllü bonus (tur sayısıyla çarpılır)
  offers: { firstDelay: 45, every: 70, visible: 12 },   // oyun içi ödüllü teklif düğmesi (sn)
  isAndroidBuild: false,          // platform.js kendisi doldurur (uygulama = true)
  // Tek seferlik Play ürünü: bütün reklamları kaldırır + bütün bölümleri açar (Play Console'da bu kimlikle açılmalı)
  premiumProductId: 'premium_all_levels',
  admob: {
    testMode: false,
    appId: 'ca-app-pub-7983529419004158~6629249968',
    banner: 'ca-app-pub-7983529419004158/2900371755',
    interstitial: 'ca-app-pub-7983529419004158/9256796197',
    rewarded: 'ca-app-pub-7983529419004158/4122700264',
    rewardedInter: 'ca-app-pub-7983529419004158/1575138138',   // ödüllü geçiş (oyun içi teklif düğmesi)
    appOpen: 'ca-app-pub-7983529419004158/1193060412',
    interstitialGapMs: 90000
  }
};
