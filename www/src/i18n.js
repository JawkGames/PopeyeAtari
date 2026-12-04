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
  Object.assign(strings.en, { best: 'BEST', bonus: 'BONUS', offerSpinach: 'SPINACH!', offerLife: '+1 LIFE', offerDouble: 'SCORE x2', offerSlow: 'SLOW TIME' });
  Object.assign(strings.tr, { best: 'REKOR', bonus: 'BONUS', offerSpinach: 'ISPANAK!', offerLife: '+1 CAN', offerDouble: 'SKOR x2', offerSlow: 'YAVAŞ ZAMAN' });
  // v0.024: yakala balonu, beni kurtar, hız düğmesi (17 dil)
  Object.assign(strings.en, { catch: 'POPEYE!!\nCATCH ♥', saveMe: 'SAVE ME!', speedAd: '+1 SPEED' });
  Object.assign(strings.tr, { catch: 'TEMEL REİS!!\nYAKALA ♥', saveMe: 'BENİ KURTAR!', speedAd: '+1 HIZ' });
  Object.assign(strings.es, { catch: '¡¡POPEYE!!\n¡ATRÁPALO ♥!', saveMe: '¡SÁLVAME!', speedAd: '+1 VELOCIDAD' });
  Object.assign(strings.pt, { catch: 'POPEYE!!\nPEGUE ♥', saveMe: 'ME SALVE!', speedAd: '+1 VELOCIDADE' });
  Object.assign(strings.de, { catch: 'POPEYE!!\nFANG ♥', saveMe: 'RETTE MICH!', speedAd: '+1 TEMPO' });
  Object.assign(strings.fr, { catch: 'POPEYE !!\nATTRAPE ♥', saveMe: 'SAUVE-MOI !', speedAd: '+1 VITESSE' });
  Object.assign(strings.it, { catch: 'POPEYE!!\nPRENDI ♥', saveMe: 'SALVAMI!', speedAd: '+1 VELOCITÀ' });
  Object.assign(strings.ru, { catch: 'ПОПАЙ!!\nЛОВИ ♥', saveMe: 'СПАСИ МЕНЯ!', speedAd: '+1 СКОРОСТЬ' });
  Object.assign(strings.el, { catch: 'ΠΟΠΑΪ!!\nΠΙΑΣΕ ♥', saveMe: 'ΣΩΣΕ ΜΕ!', speedAd: '+1 ΤΑΧΥΤΗΤΑ' });
  Object.assign(strings.id, { catch: 'POPEYE!!\nTANGKAP ♥', saveMe: 'SELAMATKAN AKU!', speedAd: '+1 KECEPATAN' });
  Object.assign(strings.ms, { catch: 'POPEYE!!\nTANGKAP ♥', saveMe: 'SELAMATKAN SAYA!', speedAd: '+1 KELAJUAN' });
  Object.assign(strings.fil, { catch: 'POPEYE!!\nSALUHIN ♥', saveMe: 'ILIGTAS MO AKO!', speedAd: '+1 BILIS' });
  Object.assign(strings.af, { catch: 'POPEYE!!\nVANG ♥', saveMe: 'RED MY!', speedAd: '+1 SPOED' });
  Object.assign(strings.ko, { catch: '뽀빠이!!\n잡아 ♥', saveMe: '살려줘!', speedAd: '+1 속도' });
  Object.assign(strings.hi, { catch: 'पोपाय!!\nपकड़ो ♥', saveMe: 'मुझे बचाओ!', speedAd: '+1 स्पीड' });
  Object.assign(strings.ar, { catch: 'باباي!!\nالتقط ♥', saveMe: 'أنقذني!', speedAd: '+1 سرعة' });
  Object.assign(strings.ur, { catch: 'پوپائے!!\nپکڑو ♥', saveMe: 'مجھے بچاؤ!', speedAd: '+1 رفتار' });
  // v0.028: reklam kartları (17 dil)
  Object.assign(strings.en, { speedTitle: 'WATCH AD FOR\n+1 POPEYE SPEED', playAd: 'PLAY AD', adBadge: 'AD', adReward: 'AD\nREWARD' });
  Object.assign(strings.tr, { speedTitle: 'REKLAM İZLE\n+1 TEMEL REİS HIZI', playAd: 'İZLE', adBadge: 'REKLAM', adReward: 'REKLAM\nÖDÜLÜ' });
  Object.assign(strings.es, { speedTitle: 'MIRA UN ANUNCIO\n+1 VELOCIDAD', playAd: 'VER ANUNCIO', adBadge: 'AD', adReward: 'PREMIO\nANUNCIO' });
  Object.assign(strings.pt, { speedTitle: 'ASSISTA AO ANÚNCIO\n+1 VELOCIDADE', playAd: 'VER ANÚNCIO', adBadge: 'AD', adReward: 'PRÊMIO\nANÚNCIO' });
  Object.assign(strings.de, { speedTitle: 'WERBUNG ANSEHEN\n+1 POPEYE-TEMPO', playAd: 'ANSEHEN', adBadge: 'AD', adReward: 'WERBE-\nBONUS' });
  Object.assign(strings.fr, { speedTitle: 'REGARDE UNE PUB\n+1 VITESSE POPEYE', playAd: 'VOIR LA PUB', adBadge: 'PUB', adReward: 'BONUS\nPUB' });
  Object.assign(strings.it, { speedTitle: 'GUARDA LA PUBBLICITÀ\n+1 VELOCITÀ', playAd: 'GUARDA', adBadge: 'AD', adReward: 'PREMIO\nPUBBLICITÀ' });
  Object.assign(strings.ru, { speedTitle: 'СМОТРИ РЕКЛАМУ\n+1 СКОРОСТЬ', playAd: 'СМОТРЕТЬ', adBadge: 'РЕКЛАМА', adReward: 'НАГРАДА\nЗА РЕКЛАМУ' });
  Object.assign(strings.el, { speedTitle: 'ΔΕΣ ΔΙΑΦΗΜΙΣΗ\n+1 ΤΑΧΥΤΗΤΑ', playAd: 'ΠΡΟΒΟΛΗ', adBadge: 'AD', adReward: 'ΔΩΡΟ\nΔΙΑΦΗΜΙΣΗΣ' });
  Object.assign(strings.id, { speedTitle: 'TONTON IKLAN\n+1 KECEPATAN', playAd: 'TONTON', adBadge: 'IKLAN', adReward: 'HADIAH\nIKLAN' });
  Object.assign(strings.ms, { speedTitle: 'TONTON IKLAN\n+1 KELAJUAN', playAd: 'TONTON', adBadge: 'IKLAN', adReward: 'GANJARAN\nIKLAN' });
  Object.assign(strings.fil, { speedTitle: 'MANOOD NG AD\n+1 BILIS NI POPEYE', playAd: 'PANOORIN', adBadge: 'AD', adReward: 'GANTIMPALA\nNG AD' });
  Object.assign(strings.af, { speedTitle: 'KYK ADVERTENSIE\n+1 POPEYE SPOED', playAd: 'KYK', adBadge: 'AD', adReward: 'ADVERTENSIE-\nBELONING' });
  Object.assign(strings.ko, { speedTitle: '광고 보고\n뽀빠이 속도 +1', playAd: '광고 보기', adBadge: '광고', adReward: '광고\n보상' });
  Object.assign(strings.hi, { speedTitle: 'विज्ञापन देखें\n+1 पोपाय स्पीड', playAd: 'देखें', adBadge: 'विज्ञापन', adReward: 'विज्ञापन\nइनाम' });
  Object.assign(strings.ar, { speedTitle: 'شاهد إعلاناً\n+1 سرعة باباي', playAd: 'شاهد', adBadge: 'إعلان', adReward: 'مكافأة\nإعلان' });
  Object.assign(strings.ur, { speedTitle: 'اشتہار دیکھیں\n+1 پوپائے رفتار', playAd: 'دیکھیں', adBadge: 'اشتہار', adReward: 'اشتہار\nانعام' });
  // v0.029: 2. bölüm notalar, 3. bölüm H-E-L-P & kurtarma, ara sahne (17 dil)
  const v29K = ['catchNotes', 'catchHelp', 'climbRescue', 'tootToot', 'round', 'sinking'];
  const addV29 = (l, ...v) => Object.assign(strings[l], Object.fromEntries(v29K.map((k, i) => [k, v[i]])));
  addV29('en', 'POPEYE!!\nCATCH ♪', 'POPEYE!!\nH-E-L-P!', 'CLIMB UP!', 'TOOT! TOOT!', 'ROUND', 'HURRY!');
  addV29('tr', 'TEMEL REİS!!\nYAKALA ♪', 'TEMEL REİS!!\nYARDIM ET!', 'YUKARI ÇIK!', 'DÜÜÜT! DÜÜÜT!', 'TUR', 'ACELE ET!');
  addV29('es', '¡¡POPEYE!!\n¡ATRAPA ♪!', '¡¡POPEYE!!\n¡AYUDA!', '¡SUBE!', '¡PIII! ¡PIII!', 'RONDA', '¡RÁPIDO!');
  addV29('pt', 'POPEYE!!\nPEGUE ♪', 'POPEYE!!\nSOCORRO!', 'SUBA!', 'FOM! FOM!', 'RODADA', 'RÁPIDO!');
  addV29('de', 'POPEYE!!\nFANG ♪', 'POPEYE!!\nHILFE!', 'KLETTERE!', 'TUUT! TUUT!', 'RUNDE', 'SCHNELL!');
  addV29('fr', 'POPEYE !!\nATTRAPE ♪', 'POPEYE !!\nÀ L\'AIDE !', 'MONTE !', 'TOUT ! TOUT !', 'MANCHE', 'VITE !');
  addV29('it', 'POPEYE!!\nPRENDI ♪', 'POPEYE!!\nAIUTO!', 'SALI!', 'TUUT! TUUT!', 'GIRO', 'PRESTO!');
  addV29('ru', 'ПОПАЙ!!\nЛОВИ ♪', 'ПОПАЙ!!\nПОМОГИ!', 'ЛЕЗЬ ВВЕРХ!', 'ТУ-ТУ!', 'РАУНД', 'БЫСТРЕЕ!');
  addV29('el', 'ΠΟΠΑΪ!!\nΠΙΑΣΕ ♪', 'ΠΟΠΑΪ!!\nΒΟΗΘΕΙΑ!', 'ΑΝΕΒΑ!', 'ΤΟΥΤ! ΤΟΥΤ!', 'ΓΥΡΟΣ', 'ΓΡΗΓΟΡΑ!');
  addV29('id', 'POPEYE!!\nTANGKAP ♪', 'POPEYE!!\nTOLONG!', 'NAIK!', 'TUT! TUT!', 'RONDE', 'CEPAT!');
  addV29('ms', 'POPEYE!!\nTANGKAP ♪', 'POPEYE!!\nTOLONG!', 'NAIK!', 'TUT! TUT!', 'PUSINGAN', 'CEPAT!');
  addV29('fil', 'POPEYE!!\nSALUHIN ♪', 'POPEYE!!\nTULONG!', 'UMAKYAT!', 'TOOT! TOOT!', 'ROUND', 'BILIS!');
  addV29('af', 'POPEYE!!\nVANG ♪', 'POPEYE!!\nHELP!', 'KLIM OP!', 'TOET! TOET!', 'RONDE', 'GOU!');
  addV29('ko', '뽀빠이!!\n잡아 ♪', '뽀빠이!!\n도와줘!', '올라가!', '뿌우! 뿌우!', '라운드', '서둘러!');
  addV29('hi', 'पोपाय!!\nपकड़ो ♪', 'पोपाय!!\nबचाओ!', 'ऊपर चढ़ो!', 'पों! पों!', 'राउंड', 'जल्दी!');
  addV29('ar', 'باباي!!\nالتقط ♪', 'باباي!!\nالنجدة!', 'اصعد!', 'توت! توت!', 'جولة', 'أسرع!');
  addV29('ur', 'پوپائے!!\nپکڑو ♪', 'پوپائے!!\nمدد!', 'اوپر چڑھو!', 'توت! توت!', 'راؤنڈ', 'جلدی!');
  // v0.052: 4. bölüm Deniz Feneri yıldızları (17 dil)
  const v52 = {
    en: 'POPEYE!!\nCATCH ★', tr: 'TEMEL REİS!!\nYAKALA ★', es: '¡¡POPEYE!!\n¡ATRAPA ★!',
    pt: 'POPEYE!!\nPEGUE ★', de: 'POPEYE!!\nFANG ★', fr: 'POPEYE !!\nATTRAPE ★',
    it: 'POPEYE!!\nPRENDI ★', ru: 'ПОПАЙ!!\nЛОВИ ★', el: 'ΠΟΠΑΪ!!\nΠΙΑΣΕ ★',
    id: 'POPEYE!!\nTANGKAP ★', ms: 'POPEYE!!\nTANGKAP ★', fil: 'POPEYE!!\nSALUHIN ★',
    af: 'POPEYE!!\nVANG ★', ko: '뽀빠이!!\n잡아 ★', hi: 'पोपाय!!\nपकड़ो ★',
    ar: 'باباي!!\nالتقط ★', ur: 'پوپائے!!\nپکڑو ★'
  };
  Object.entries(v52).forEach(([l, v]) => { if (strings[l]) strings[l].catchStars = v; });
  // v0.054: 5. bölüm Buzul kristalleri ve 6. bölüm Korsan mücevherleri (17 dil)
  const v54Ice = {
    en: 'POPEYE!!\nCATCH ❄', tr: 'TEMEL REİS!!\nYAKALA ❄', es: '¡¡POPEYE!!\n¡ATRAPA ❄!',
    pt: 'POPEYE!!\nPEGUE ❄', de: 'POPEYE!!\nFANG ❄', fr: 'POPEYE !!\nATTRAPE ❄',
    it: 'POPEYE!!\nPRENDI ❄', ru: 'ПОПАЙ!!\nЛОВИ ❄', el: 'ΠΟΠΑΪ!!\nΠΙΑΣΕ ❄',
    id: 'POPEYE!!\nTANGKAP ❄', ms: 'POPEYE!!\nTANGKAP ❄', fil: 'POPEYE!!\nSALUHIN ❄',
    af: 'POPEYE!!\nVANG ❄', ko: '뽀빠이!!\n잡아 ❄', hi: 'पोपाय!!\nपकड़ो ❄',
    ar: 'باباي!!\nالتقط ❄', ur: 'پوپائے!!\nپکڑو ❄'
  };
  const v54Gem = {
    en: 'POPEYE!!\nCATCH 💎', tr: 'TEMEL REİS!!\nYAKALA 💎', es: '¡¡POPEYE!!\n¡ATRAPA 💎!',
    pt: 'POPEYE!!\nPEGUE 💎', de: 'POPEYE!!\nFANG 💎', fr: 'POPEYE !!\nATTRAPE 💎',
    it: 'POPEYE!!\nPRENDI 💎', ru: 'ПОПАЙ!!\nЛОВИ 💎', el: 'ΠΟΠΑΪ!!\nΠΙΑΣΕ 💎',
    id: 'POPEYE!!\nTANGKAP 💎', ms: 'POPEYE!!\nTANGKAP 💎', fil: 'POPEYE!!\nSALUHIN 💎',
    af: 'POPEYE!!\nVANG 💎', ko: '뽀빠이!!\n잡아 💎', hi: 'पोपाय!!\nपकड़ो 💎',
    ar: 'باباي!!\nالتقط 💎', ur: 'پوپائے!!\nپکڑو 💎'
  };
  Object.entries(v54Ice).forEach(([l, v]) => { if (strings[l]) strings[l].catchIce = v; });
  Object.entries(v54Gem).forEach(([l, v]) => { if (strings[l]) strings[l].catchGems = v; });
  // v0.056: 7-8-9. bölümler (çiçek, inci, çark — 17 dil)
  Object.keys(strings).forEach((l) => {
    const base = (strings[l].catch || 'POPEYE!!\nCATCH ♥').replace('♥', '');
    strings[l].catchFlowers = base + '🌺';
    strings[l].catchPearls = base + '🫧';
    strings[l].catchGears = base + '⚙';
    strings[l].catchEgypt = base + '☀';
    strings[l].catchCarnival = base + '🍭';
    strings[l].catchSpace = base + '🚀';
    strings[l].catchPump = base + '🪣';
    strings[l].catchBulbs = base + '💡';
    strings[l].catchFerris = base + '🎡';
    strings[l].catchCans = base + '🥫';
    strings[l].catchWind = base + '🍃';
    strings[l].catchTubes = base + '🧪';
    strings[l].catchTrain = base + '⭐';
  });
  // v0.061: 16-20. bölüm uyarı ve boss yazıları (17 dil)
  const v61K = ['windWarn', 'gravFlip', 'tunnelWarn', 'bossName', 'bossHint', 'grandVictory'];
  const addV61 = (l, ...v) => Object.assign(strings[l], Object.fromEntries(v61K.map((k, i) => [k, v[i]])));
  addV61('en', 'WIND GUST!', 'ANTI-GRAVITY!', 'TUNNEL! DUCK!', 'SEA HAG', 'EAT SPINACH & PUNCH!', 'SEA HAG DEFEATED!');
  addV61('tr', 'SERT RÜZGÂR!', 'TERS YER ÇEKİMİ!', 'TÜNEL! EĞİL!', 'DENİZ CADISI', 'ISPANAK YE VE YUMRUKLA!', 'DENİZ CADISI YENİLDİ!');
  addV61('es', '¡VIENTO FUERTE!', '¡ANTIGRAVEDAD!', '¡TÚNEL! ¡AGÁCHATE!', 'BRUJA DEL MAR', '¡ESPINACA Y GOLPEA!', '¡BRUJA DERROTADA!');
  addV61('pt', 'VENTANIA!', 'ANTIGRAVIDADE!', 'TÚNEL! ABAIXE!', 'BRUXA DO MAR', 'ESPINAFRE E SOCO!', 'BRUXA DERROTADA!');
  addV61('de', 'STURMBÖE!', 'ANTIGRAVITATION!', 'TUNNEL! DUCKEN!', 'SEEHEXE', 'SPINAT & SCHLAGEN!', 'SEEHEXE BESIEGT!');
  addV61('fr', 'RAFALE !', 'ANTIGRAVITÉ !', 'TUNNEL ! BAISSE-TOI !', 'SORCIÈRE DES MERS', 'ÉPINARD ET FRAPPE !', 'SORCIÈRE VAINCUE !');
  addV61('it', 'RAFFICA!', 'ANTIGRAVITÀ!', 'TUNNEL! ABBASSATI!', 'STREGA DEL MARE', 'SPINACI E PUGNO!', 'STREGA SCONFITTA!');
  addV61('ru', 'ПОРЫВ ВЕТРА!', 'АНТИГРАВИТАЦИЯ!', 'ТУННЕЛЬ! ПРИГНИСЬ!', 'МОРСКАЯ ВЕДЬМА', 'ШПИНАТ И УДАР!', 'ВЕДЬМА ПОВЕРЖЕНА!');
  addV61('el', 'ΘΥΕΛΛΑ!', 'ΑΝΤΙΒΑΡΥΤΗΤΑ!', 'ΤΟΥΝΕΛ! ΣΚΥΨΕ!', 'ΜΑΓΙΣΣΑ ΤΗΣ ΘΑΛΑΣΣΑΣ', 'ΣΠΑΝΑΚΙ & ΧΤΥΠΑ!', 'Η ΜΑΓΙΣΣΑ ΝΙΚΗΘΗΚΕ!');
  addV61('id', 'ANGIN KENCANG!', 'ANTIGRAVITASI!', 'TEROWONGAN! TUNDUK!', 'PENYIHIR LAUT', 'BAYAM & PUKUL!', 'PENYIHIR KALAH!');
  addV61('ms', 'ANGIN KENCANG!', 'ANTIGRAVITI!', 'TEROWONG! TUNDUK!', 'AHLI SIHIR LAUT', 'BAYAM & TUMBUK!', 'AHLI SIHIR TEWAS!');
  addV61('fil', 'MALAKAS NA HANGIN!', 'ANTIGRAVITAD!', 'TUNNEL! YUKO!', 'MANGKUKULAM', 'SPINACH AT SUNTOK!', 'TALO ANG MANGKUKULAM!');
  addV61('af', 'WINDSTOOT!', 'ANTISWAARTEKRAG!', 'TONNEL! KOES!', 'SEEHEKS', 'SPINASIE & SLAAN!', 'SEEHEKS VERSLAAN!');
  addV61('ko', '강풍 주의!', '반중력!', '터널! 숙여!', '바다 마녀', '시금치 먹고 펀치!', '바다 마녀 격파!');
  addV61('hi', 'तेज़ हवा!', 'उल्टा गुरुत्व!', 'सुरंग! झुको!', 'समुद्री जादूगरनी', 'पालक खाओ और मारो!', 'जादूगरनी हारी!');
  addV61('ar', 'رياح قوية!', 'انعدام الجاذبية!', 'نفق! انحنِ!', 'ساحرة البحر', 'سبانخ ولكمة!', 'هُزمت الساحرة!');
  addV61('ur', 'تیز ہوا!', 'الٹی کشش ثقل!', 'سرنگ! جھکو!', 'سمندری جادوگرنی', 'پالک کھاؤ اور مارو!', 'جادوگرنی ہار گئی!');
  // v0.058: 15. bölüm dönme dolap durunca Safinaz'a ulaş uyarısı (17 dil)
  const v58Reach = {
    en: 'REACH OLIVE!', tr: 'SAFİNAZ\'A ULAŞ!', es: '¡LLEGA A OLIVA!',
    pt: 'ALCANCE OLÍVIA!', de: 'ZU OLIVIA!', fr: 'REJOINS OLIVE !',
    it: 'RAGGIUNGI OLIVA!', ru: 'К ОЛИВ!', el: 'ΦΤΑΣΕ ΤΗΝ ΟΛΙΒ!',
    id: 'TEMUI OLIVE!', ms: 'CAPAI OLIVE!', fil: 'PUNTAI SI OLIVE!',
    af: 'BEREIK OLIVE!', ko: '올리브에게 가!', hi: 'ओलिव तक पहुँचो!',
    ar: 'صل إلى زيتونة!', ur: 'اولیو تک پہنچو!'
  };
  Object.entries(v58Reach).forEach(([l, v]) => { if (strings[l]) strings[l].reachOlive = v; });
  // v0.062: bölüm tablosu + premium (17 dil)
  // v0.078 zorluk seçimi (en + tr; diğer diller İngilizceden düşer)
  Object.assign(strings.en, { modeTitle: 'DIFFICULTY', modeNormal: 'NORMAL', modeHard: 'HARD', modeNormalInfo: 'Bluto looks around, then comes for you', modeHardInfo: 'Bluto chases you nonstop', startGame: 'START' });
  Object.assign(strings.tr, { modeTitle: 'ZORLUK', modeNormal: 'NORMAL', modeHard: 'ZOR', modeNormalInfo: 'Kabasakal etrafa bakınır, seni görünce gelir', modeHardInfo: 'Kabasakal durmadan kovalar', startGame: 'BAŞLA' });
  Object.assign(strings.en, { levelsTitle: 'LEVELS', unlockAd: 'WATCH AD\nTO UNLOCK', premiumBuy: 'REMOVE ALL ADS + UNLOCK ALL LEVELS', premiumOn: 'PREMIUM: NO ADS, ALL LEVELS OPEN', premiumThanks: 'Thank you! Ads removed, all levels unlocked', storeOnly: 'Purchases work only in the Play Store version', buyFail: 'Purchase could not be completed', restoreBuy: 'Restore purchase', restoreNone: 'No purchase found', unlockInOrder: 'Unlock the previous level first' });
  Object.assign(strings.tr, { levelsTitle: 'BÖLÜMLER', unlockAd: 'REKLAM İZLE\nKİLİDİ AÇ', premiumBuy: 'TÜM REKLAMLARI KALDIR + TÜM BÖLÜMLERİ AÇ', premiumOn: 'PREMIUM: REKLAM YOK, TÜM BÖLÜMLER AÇIK', premiumThanks: 'Teşekkürler! Reklamlar kalktı, tüm bölümler açıldı', storeOnly: 'Satın alma sadece Play Store sürümünde çalışır', buyFail: 'Satın alma tamamlanamadı', restoreBuy: 'Satın almayı geri yükle', restoreNone: 'Satın alma bulunamadı', unlockInOrder: 'Önce önceki bölümü aç' });
  Object.assign(strings.es, { levelsTitle: 'NIVELES', unlockAd: 'MIRA UN ANUNCIO\nPARA DESBLOQUEAR', premiumBuy: 'QUITAR ANUNCIOS + DESBLOQUEAR TODO', premiumOn: 'PREMIUM: SIN ANUNCIOS, TODO ABIERTO', premiumThanks: '¡Gracias! Anuncios eliminados, todos los niveles abiertos', storeOnly: 'Las compras solo funcionan en la versión de Play Store', buyFail: 'No se pudo completar la compra', restoreBuy: 'Restaurar compra', restoreNone: 'No se encontró ninguna compra', unlockInOrder: 'Desbloquea primero el nivel anterior' });
  Object.assign(strings.pt, { levelsTitle: 'FASES', unlockAd: 'ASSISTA AO ANÚNCIO\nPARA DESBLOQUEAR', premiumBuy: 'REMOVER ANÚNCIOS + LIBERAR TUDO', premiumOn: 'PREMIUM: SEM ANÚNCIOS, TUDO LIBERADO', premiumThanks: 'Obrigado! Anúncios removidos, todas as fases liberadas', storeOnly: 'Compras só funcionam na versão da Play Store', buyFail: 'Não foi possível concluir a compra', restoreBuy: 'Restaurar compra', restoreNone: 'Nenhuma compra encontrada', unlockInOrder: 'Libere a fase anterior primeiro' });
  Object.assign(strings.de, { levelsTitle: 'LEVEL', unlockAd: 'WERBUNG ANSEHEN\nZUM FREISCHALTEN', premiumBuy: 'ALLE WERBUNG ENTFERNEN + ALLE LEVEL', premiumOn: 'PREMIUM: KEINE WERBUNG, ALLE LEVEL', premiumThanks: 'Danke! Werbung entfernt, alle Level freigeschaltet', storeOnly: 'Käufe funktionieren nur in der Play-Store-Version', buyFail: 'Kauf konnte nicht abgeschlossen werden', restoreBuy: 'Kauf wiederherstellen', restoreNone: 'Kein Kauf gefunden', unlockInOrder: 'Schalte zuerst das vorherige Level frei' });
  Object.assign(strings.fr, { levelsTitle: 'NIVEAUX', unlockAd: 'REGARDE UNE PUB\nPOUR DÉBLOQUER', premiumBuy: 'SUPPRIMER LES PUBS + TOUT DÉBLOQUER', premiumOn: 'PREMIUM : SANS PUB, TOUT DÉBLOQUÉ', premiumThanks: 'Merci ! Pubs supprimées, tous les niveaux débloqués', storeOnly: 'Les achats fonctionnent seulement dans la version Play Store', buyFail: 'Achat impossible', restoreBuy: 'Restaurer l\'achat', restoreNone: 'Aucun achat trouvé', unlockInOrder: 'Débloque d\'abord le niveau précédent' });
  Object.assign(strings.it, { levelsTitle: 'LIVELLI', unlockAd: 'GUARDA UN ANNUNCIO\nPER SBLOCCARE', premiumBuy: 'RIMUOVI PUBBLICITÀ + SBLOCCA TUTTO', premiumOn: 'PREMIUM: NIENTE PUBBLICITÀ, TUTTO SBLOCCATO', premiumThanks: 'Grazie! Pubblicità rimossa, tutti i livelli sbloccati', storeOnly: 'Gli acquisti funzionano solo nella versione Play Store', buyFail: 'Acquisto non completato', restoreBuy: 'Ripristina acquisto', restoreNone: 'Nessun acquisto trovato', unlockInOrder: 'Sblocca prima il livello precedente' });
  Object.assign(strings.ru, { levelsTitle: 'УРОВНИ', unlockAd: 'СМОТРИ РЕКЛАМУ\nЧТОБЫ ОТКРЫТЬ', premiumBuy: 'УБРАТЬ РЕКЛАМУ + ОТКРЫТЬ ВСЁ', premiumOn: 'ПРЕМИУМ: БЕЗ РЕКЛАМЫ, ВСЁ ОТКРЫТО', premiumThanks: 'Спасибо! Реклама убрана, все уровни открыты', storeOnly: 'Покупки работают только в версии из Play Store', buyFail: 'Не удалось завершить покупку', restoreBuy: 'Восстановить покупку', restoreNone: 'Покупка не найдена', unlockInOrder: 'Сначала открой предыдущий уровень' });
  Object.assign(strings.el, { levelsTitle: 'ΠΙΣΤΕΣ', unlockAd: 'ΔΕΣ ΔΙΑΦΗΜΙΣΗ\nΓΙΑ ΞΕΚΛΕΙΔΩΜΑ', premiumBuy: 'ΧΩΡΙΣ ΔΙΑΦΗΜΙΣΕΙΣ + ΟΛΕΣ ΟΙ ΠΙΣΤΕΣ', premiumOn: 'PREMIUM: ΧΩΡΙΣ ΔΙΑΦΗΜΙΣΕΙΣ, ΟΛΑ ΑΝΟΙΧΤΑ', premiumThanks: 'Ευχαριστούμε! Χωρίς διαφημίσεις, όλες οι πίστες ανοιχτές', storeOnly: 'Οι αγορές λειτουργούν μόνο στην έκδοση Play Store', buyFail: 'Η αγορά δεν ολοκληρώθηκε', restoreBuy: 'Επαναφορά αγοράς', restoreNone: 'Δεν βρέθηκε αγορά', unlockInOrder: 'Ξεκλείδωσε πρώτα την προηγούμενη πίστα' });
  Object.assign(strings.id, { levelsTitle: 'LEVEL', unlockAd: 'TONTON IKLAN\nUNTUK MEMBUKA', premiumBuy: 'HAPUS IKLAN + BUKA SEMUA LEVEL', premiumOn: 'PREMIUM: TANPA IKLAN, SEMUA TERBUKA', premiumThanks: 'Terima kasih! Iklan dihapus, semua level terbuka', storeOnly: 'Pembelian hanya di versi Play Store', buyFail: 'Pembelian gagal', restoreBuy: 'Pulihkan pembelian', restoreNone: 'Pembelian tidak ditemukan', unlockInOrder: 'Buka level sebelumnya dulu' });
  Object.assign(strings.ms, { levelsTitle: 'TAHAP', unlockAd: 'TONTON IKLAN\nUNTUK BUKA', premiumBuy: 'BUANG IKLAN + BUKA SEMUA TAHAP', premiumOn: 'PREMIUM: TIADA IKLAN, SEMUA DIBUKA', premiumThanks: 'Terima kasih! Iklan dibuang, semua tahap dibuka', storeOnly: 'Pembelian hanya dalam versi Play Store', buyFail: 'Pembelian gagal', restoreBuy: 'Pulihkan pembelian', restoreNone: 'Tiada pembelian ditemui', unlockInOrder: 'Buka tahap sebelumnya dahulu' });
  Object.assign(strings.fil, { levelsTitle: 'MGA LEVEL', unlockAd: 'MANOOD NG AD\nPARA MABUKSAN', premiumBuy: 'ALISIN ANG ADS + BUKSAN LAHAT', premiumOn: 'PREMIUM: WALANG ADS, BUKAS LAHAT', premiumThanks: 'Salamat! Wala nang ads, bukas na lahat ng level', storeOnly: 'Gumagana lang ang pagbili sa Play Store', buyFail: 'Hindi natapos ang pagbili', restoreBuy: 'Ibalik ang binili', restoreNone: 'Walang nahanap na binili', unlockInOrder: 'Buksan muna ang naunang level' });
  Object.assign(strings.af, { levelsTitle: 'VLAKKE', unlockAd: 'KYK ADVERTENSIE\nOM OOP TE SLUIT', premiumBuy: 'VERWYDER ADVERTENSIES + ALLES OOP', premiumOn: 'PREMIUM: GEEN ADVERTENSIES, ALLES OOP', premiumThanks: 'Dankie! Advertensies weg, alle vlakke oop', storeOnly: 'Aankope werk net in die Play Store-weergawe', buyFail: 'Aankoop kon nie voltooi word nie', restoreBuy: 'Herstel aankoop', restoreNone: 'Geen aankoop gevind nie', unlockInOrder: 'Sluit eers die vorige vlak oop' });
  Object.assign(strings.ko, { levelsTitle: '스테이지', unlockAd: '광고 보고\n잠금 해제', premiumBuy: '광고 제거 + 모든 스테이지 열기', premiumOn: '프리미엄: 광고 없음, 전부 열림', premiumThanks: '감사합니다! 광고 제거, 모든 스테이지 열림', storeOnly: '구매는 Play 스토어 버전에서만 가능합니다', buyFail: '구매를 완료하지 못했습니다', restoreBuy: '구매 복원', restoreNone: '구매 내역 없음', unlockInOrder: '이전 스테이지를 먼저 여세요' });
  Object.assign(strings.hi, { levelsTitle: 'लेवल', unlockAd: 'अनलॉक के लिए\nविज्ञापन देखें', premiumBuy: 'सारे विज्ञापन हटाएँ + सभी लेवल खोलें', premiumOn: 'प्रीमियम: कोई विज्ञापन नहीं, सब खुला', premiumThanks: 'धन्यवाद! विज्ञापन हटे, सभी लेवल खुले', storeOnly: 'खरीदारी सिर्फ़ Play Store वर्ज़न में होती है', buyFail: 'खरीदारी पूरी नहीं हुई', restoreBuy: 'खरीदारी वापस लाएँ', restoreNone: 'कोई खरीदारी नहीं मिली', unlockInOrder: 'पहले पिछला लेवल खोलें' });
  Object.assign(strings.ar, { levelsTitle: 'المراحل', unlockAd: 'شاهد إعلاناً\nلفتح المرحلة', premiumBuy: 'إزالة الإعلانات + فتح كل المراحل', premiumOn: 'بريميوم: بلا إعلانات، كل شيء مفتوح', premiumThanks: 'شكراً! أزيلت الإعلانات وفُتحت كل المراحل', storeOnly: 'الشراء يعمل فقط في نسخة متجر Play', buyFail: 'تعذر إتمام الشراء', restoreBuy: 'استعادة الشراء', restoreNone: 'لم يتم العثور على شراء', unlockInOrder: 'افتح المرحلة السابقة أولاً' });
  Object.assign(strings.ur, { levelsTitle: 'مراحل', unlockAd: 'کھولنے کے لیے\nاشتہار دیکھیں', premiumBuy: 'سارے اشتہار ہٹائیں + سب مراحل کھولیں', premiumOn: 'پریمیم: اشتہار نہیں، سب کھلا', premiumThanks: 'شکریہ! اشتہار ہٹ گئے، سب مراحل کھل گئے', storeOnly: 'خریداری صرف Play Store ورژن میں ہوتی ہے', buyFail: 'خریداری مکمل نہ ہو سکی', restoreBuy: 'خریداری بحال کریں', restoreNone: 'کوئی خریداری نہیں ملی', unlockInOrder: 'پہلے پچھلا مرحلہ کھولیں' });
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
