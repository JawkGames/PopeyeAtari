// Diller: cihaz dili destekleniyorsa o, yoksa İngilizce. Menüdeki dil düğmesi sırayla değiştirir.
// Yeni yazı = her dile anahtar; eksik anahtar İngilizceden düşer.
window.I18N = (() => {
  const K = ['level', 'score', 'hearts', 'speedActive', 'levelClear', 'spinachPower', 'paused', 'resume', 'menu', 'adNotReady'];
  const row = (...v) => Object.fromEntries(K.map((k, i) => [k, v[i]]));
  const strings = {
    en: row('LEVEL', 'SCORE', 'HEARTS', 'SPEED +1 ACTIVE!', 'LEVEL CLEAR!', 'SPINACH POWER!', 'PAUSED', 'RESUME', 'MENU', 'Ad not ready, try again soon'),
    tr: row('BÖLÜM', 'SKOR', 'KALP', 'HIZ +1 AKTİF!', 'BÖLÜM GEÇİLDİ!', 'ISPANAK GÜCÜ!', 'DURAKLATILDI', 'DEVAM', 'MENÜ', 'Reklam hazır değil, birazdan dene'),
    es: row('NIVEL', 'PUNTOS', 'CORAZONES', '¡VELOCIDAD +1!', '¡NIVEL SUPERADO!', '¡PODER ESPINACA!', 'PAUSA', 'SEGUIR', 'MENÚ', 'Anuncio no listo, inténtalo pronto'),
    pt: row('NÍVEL', 'PONTOS', 'CORAÇÕES', 'VELOCIDADE +1!', 'NÍVEL CONCLUÍDO!', 'PODER DO ESPINAFRE!', 'PAUSADO', 'CONTINUAR', 'MENU', 'Anúncio não pronto, tente logo'),
    de: row('LEVEL', 'PUNKTE', 'HERZEN', 'TEMPO +1 AKTIV!', 'LEVEL GESCHAFFT!', 'SPINATKRAFT!', 'PAUSE', 'WEITER', 'MENÜ', 'Werbung nicht bereit, gleich nochmal'),
    fr: row('NIVEAU', 'SCORE', 'CŒURS', 'VITESSE +1 !', 'NIVEAU RÉUSSI !', 'FORCE ÉPINARD !', 'PAUSE', 'REPRENDRE', 'MENU', 'Pub pas prête, réessaie bientôt'),
    it: row('LIVELLO', 'PUNTI', 'CUORI', 'VELOCITÀ +1!', 'LIVELLO SUPERATO!', 'FORZA SPINACI!', 'PAUSA', 'RIPRENDI', 'MENU', 'Annuncio non pronto, riprova tra poco'),
    ru: row('УРОВЕНЬ', 'ОЧКИ', 'СЕРДЦА', 'СКОРОСТЬ +1!', 'УРОВЕНЬ ПРОЙДЕН!', 'СИЛА ШПИНАТА!', 'ПАУЗА', 'ПРОДОЛЖИТЬ', 'МЕНЮ', 'Реклама не готова, попробуй позже'),
    el: row('ΠΙΣΤΑ', 'ΠΟΝΤΟΙ', 'ΚΑΡΔΙΕΣ', 'ΤΑΧΥΤΗΤΑ +1!', 'ΠΙΣΤΑ ΟΚ!', 'ΔΥΝΑΜΗ ΣΠΑΝΑΚΙ!', 'ΠΑΥΣΗ', 'ΣΥΝΕΧΕΙΑ', 'ΜΕΝΟΥ', 'Η διαφήμιση δεν είναι έτοιμη'),
    id: row('LEVEL', 'SKOR', 'HATI', 'KECEPATAN +1!', 'LEVEL SELESAI!', 'KEKUATAN BAYAM!', 'JEDA', 'LANJUT', 'MENU', 'Iklan belum siap, coba lagi'),
    ms: row('TAHAP', 'SKOR', 'HATI', 'KELAJUAN +1!', 'TAHAP LULUS!', 'KUASA BAYAM!', 'JEDA', 'SAMBUNG', 'MENU', 'Iklan belum sedia, cuba lagi'),
    fil: row('LEVEL', 'ISKOR', 'PUSO', 'BILIS +1!', 'TAPOS ANG LEVEL!', 'LAKAS NG SPINACH!', 'NAKAHINTO', 'ITULOY', 'MENU', 'Hindi pa handa ang ad, subukan ulit'),
    af: row('VLAK', 'TELLING', 'HARTE', 'SPOED +1!', 'VLAK VOLTOOI!', 'SPINASIEKRAG!', 'POUSE', 'GAAN VOORT', 'KIESLYS', 'Advertensie nie gereed nie'),
    ko: row('레벨', '점수', '하트', '속도 +1!', '레벨 클리어!', '시금치 파워!', '일시정지', '계속', '메뉴', '광고 준비 중, 잠시 후 다시'),
    hi: row('लेवल', 'स्कोर', 'दिल', 'स्पीड +1!', 'लेवल पूरा!', 'पालक शक्ति!', 'रुका', 'जारी रखें', 'मेनू', 'विज्ञापन तैयार नहीं, फिर कोशिश करें'),
    ar: row('المرحلة', 'النقاط', 'القلوب', 'سرعة +1!', 'اجتزت المرحلة!', 'قوة السبانخ!', 'إيقاف مؤقت', 'متابعة', 'القائمة', 'الإعلان غير جاهز، حاول لاحقاً'),
    ur: row('لیول', 'اسکور', 'دل', 'رفتار +1!', 'لیول مکمل!', 'پالک کی طاقت!', 'رکا ہوا', 'جاری رکھیں', 'مینو', 'اشتہار تیار نہیں، دوبارہ کوشش کریں')
  };
  // Sonradan eklenen anahtarlar: en + tr yeterli, diğer diller İngilizceden düşer
  Object.assign(strings.en, { best: 'BEST', bonus: 'BONUS', offerSpinach: 'SPINACH!', offerLife: '+1 LIFE', offerDouble: 'SCORE x2', offerSlow: 'SLOW TIME', catch: 'POPEYE!!\nCATCH ♥', saveMe: 'SAVE ME!', speedAd: '+1 SPEED' });
  Object.assign(strings.tr, { best: 'REKOR', bonus: 'BONUS', offerSpinach: 'ISPANAK!', offerLife: '+1 CAN', offerDouble: 'SKOR x2', offerSlow: 'YAVAŞ ZAMAN', catch: 'TEMEL REİS!!\nYAKALA ♥', saveMe: 'BENİ KURTAR!', speedAd: '+1 HIZ' });
  const order = Object.keys(strings);
  const dev = (navigator.language || 'en').toLowerCase();
  const devLang = order.find((l) => dev === l || dev.startsWith(l + '-')) || (dev.startsWith('tl') ? 'fil' : 'en');
  let lang = localStorage.getItem('popeye_lang');
  if (!strings[lang]) lang = devLang;
  return {
    get lang() { return lang; },
    strings,
    t(key) { return (strings[lang] && strings[lang][key]) || strings.en[key] || key; },
    toggle() {
      lang = order[(order.indexOf(lang) + 1) % order.length];
      localStorage.setItem('popeye_lang', lang);
      return lang;
    }
  };
})();
