# Popeye Atari (Phaser 4) — Proje Notları

- **Sürüm:** `v0.089`
- **Değişiklik Notu (v0.089 — 4-20. Bölümler için Özgün NES 2A03 8-Bit Tematik Müzik Revizesi):**
  - İlk 3 bölümün orijinal NES Popeye müziklerine (`music_orig_stage1..3`, `music_orig_clear1..3`) ve tüm efektlere (`ORIG_SOUNDS`) dokunulmadı.
  - 4-20. bölümlerin tamamı (toplam 17 bölüm + 17 bölüm sonu fanfarı: `music_level4..20.mp3`, `music_clear4..20.mp3`) NES 2A03 4 kanallı mimariyle (PolyBLEP Pulse melodi + hafif armoni/kontrpuan + 32 basamaklı sıcak 4-bit Triangle bas + LFSR gürültü vurmalı) ilk 3 bölümle aynı ses düzeyi (`-20 dB` RMS, `44.1 kHz` mono, sıcak 5.2 kHz NES filtresi, ~30-55 sn kesintisiz A-A'-B-C döngü) ve her bölümün kendi atmosferine özel temayla sıfırdan bestelendi:
    - `key 4` Deniz Feneri (6/8 denizci hornpipe), `key 5` Buzul Liman (kış müzik kutusu), `key 6` Korsan Kalesi (korsan marşı), `key 7` Tropikal Orman (calypso/marimba), `key 8` Batık Atlantis (3/4 su altı valsi), `key 9` Gökyüzü Zeplini (gökyüzü marşı), `key 10` Antik Mısır (Hicaz/Phrygian Dominant kervan), `key 11` Gece Panayırı (ragtime panayır), `key 12` Ay Üssü (retro uzay), `key 13` Su Alan Gemi (fırtınalı minör denizci), `key 14` Karanlık Şehir (dedektif noir), `key 15` Dönme Dolap (3/4 lunapark valsi), `key 16` Konserve Fabrikası (saatli fabrika marşı), `key 17` Fırtınalı Çatılar (rüzgârlı çatı kovalamacası), `key 18` Çılgın Laboratuvar (tuhaf ters yer çekimi), `key 19` Vahşi Batı Treni (buharlı tren ritmi), `key 20` Deniz Cadısı Boss (final boss + büyük zafer fanfarı).
  - `key 10-12` artık eski `music_level1..3` yerine kendi tematik `music_level10..12` / `music_clear10..12` dosyalarını (`MUSIC_LAZY` üzerinden tembel yüklemeyle) çalar.
- **Değişiklik Notu (v0.066):** "+1 hız" ve "beni kurtar" kartları ahşap (kullanıcı görseli; `card_speed`, `card_saveme`). Oynat düğmeleri görselin içinde olduğu için `playAd` / `adReward` yazıları kaldırıldı; `AD_CARDS` yeni yerleşim.
- **Değişiklik Notu (v0.065):** Ahşap arayüz seti (kullanıcının görselleri): aynı dosya adlarına yazıldı, kod değişmeden her yerde geçerli: `panel_board`, `btn_green`, `btn_red`, `badge_ad` (TV rozeti), `ic_pause/play/home/restart/sound_on/sound_off/globe`, `medal_popeye` (can simgesi). Yeni: `w_frame` (bölüm kartı çerçevesi), `w_lock` (kilit), `w_banner` (iple asılı başlık tabelası), `w_btn`, `w_tag`. `ImgButton` yazısı en ve boya göre sığar. `ic_fullscreen` eski hâlinde (uygulamada görünmez).
- **Değişiklik Notu (v0.064):** 13. bölümün (oyunda 4.) yükselen suyu görselsiz, kodla çiziliyor: `scenes.js` `WaterSurface` (arka dalga, derinlik bantları, köpük çizgisi, tepe köpükleri, parıltı, kabarcık). `wave_tile.png` silindi.
- **Değişiklik Notu (v0.063):** PC testi: M tuşu bölüm tablosunu (reklamla aç + satın alma) açar (`bindLevelKeys`, uygulamada kapalı).
- **Değişiklik Notu (v0.062):**
  - **Oynanış sırası** `levels.js` `LEVEL_ORDER` = [1,2,3,13,4,14,5,15,6,16,7,17,8,18,9,19,10,11,12,20]: 1-3 orijinal, sonra Claude'un bölümleri (13-19) ile Gemini'ninkiler (4-12) dönüşümlü, boss (20) en sonda. LEVEL_DATA anahtarları değişmedi; `stageOf(levelNum)` -> {pos, key, loop}. Oyuncunun gördüğü numara = sıra (pos). GameScene: `stagePos` (sıra), `mapIdx` (iç anahtar). PC tuşları sırayı izler.
  - **Bölüm tablosu** `LevelSelectScene`: 3. bölüm bitince açılır, sonraki her bölüm sonunda da gelir (tablodan giderken geçiş reklamı yok). 4-20 küçük resimli kartlar (`assets/thumbs/levelN.jpg`, `thumb_<bgKey>`), açık bölüm oynanır, sıradaki kilitli bölüm ödüllü reklamla açılır, diğerleri sırayla. Menüde ilk kez görüldükten sonra "BÖLÜMLER" düğmesi.
  - **Premium (ücretli)** `progress.js`: `Progress` (açılan en yüksek sıra `popeye_unlocked`, `popeye_premium`) + `Store` (@capgo/native-purchases, Google Play Billing). Tek seferlik ürün kimliği `config.premiumProductId` = `premium_all_levels`: bütün reklamları kaldırır (ads.js `premium()` banner/geçiş/açılış yok, ödüllüler reklamsız ödül) + bütün bölümleri açar. Açılışta sessiz geri yükleme; tabloda "Satın almayı geri yükle". Play Console'da açıldı (2026-12-04): tek seferlik ürün `premium_all_levels`, satın alma seçeneği `buy`, 2,99 USD (diğer ülkeler Play'in kuruna göre), durum Etkin. Billing'li AAB v5.0.62 (kod 5000002) dahili teste yüklendi.
  - Yumruklanan özel nesneler zemine oturur: `GameScene.snapProps` + `levels.js` `GROUND_PROPS` (görselin alt saydam boşluğu `alphaPadBottom` ile hesaba katılır).
  - Bot testi: 20 bölüm rastgele tuşlarla oynatıldı, kazan / tablo / reklamla aç / premium / boss / kaybet akışları denendi, JS hatası yok. Saydam olmayan görsel kalmadı.
- **Değişiklik Notu (v0.061 — 5 Özgün Mekanikli Yeni Bölüm: 16-20 + Tembel Yükleme + Boss Bitiş Sahnesi):**
  - **Tembel yükleme (Lazy Loading):** 16-20. bölümlerin tüm görselleri (`STAGE_IMAGES_LAZY`) ve müzikleri (`MUSIC_LAZY`: `music_level16..20`, `music_clear16..20`) açılışta değil, yalnızca o bölüme girince (`GameScene.preload`) yüklenir. Mevcut seslere (`ORIG_SOUNDS`) hiç dokunulmadı.
  - **Klavye kısayolları (PC test):** `O`=16, `P`=17, `F`=18, `G`=19, `H`=20 (`LEVEL_KEYS` 20 bölüme uzatıldı).
  - **16. Bölüm — Ispanak Konserve Fabrikası (`LEVEL_DATA[16]`, PC `O`):** Kayan `TileSprite` yürüyen bantlar Popeye, Kabasakal ve düşen konserveleri (`spinach_can`) taşır; bant sonundaki pres makinesine giren konserve ezilir (can gider). **Bant Şalteri** (`conv_switch`) yumruklanınca tüm bantların yönü ters döner.
  - **17. Bölüm — Fırtınalı Çatılar (`LEVEL_DATA[17]`, PC `P`):** Önce bayraklar (`wind_flag`) ve rüzgâr gülü (`wind_vane`) ile yön uyarısı gelir, ardından 3.6 sn boyunca sert rüzgâr Popeye'yi, Kabasakal'ı ve düşen nesneleri eğri yörüngeyle savurur. **Dev Rüzgâr Gülü** yumruklanınca rüzgâr yönü ters döner.
  - **18. Bölüm — Çılgın Bilim Laboratuvarı (`LEVEL_DATA[18]`, PC `F`):** **Yer Çekimi Düğmesi** (`grav_btn`) yumruklanınca 8 sn boyunca ters yer çekimi başlar (geri sayım); Popeye tavanda baş aşağı yürür, merdivenler ters çalışır, deney tüpleri (`lab_tube`) yukarı düşer, Kabasakal tavana/zemine çarpıp sersemler (`+300`).
  - **19. Bölüm — Vahşi Batı Treni (`LEVEL_DATA[19]`, PC `G`):** Kayan çöl paralaksı (`bg_level19` + `desert_cactus`), 3 vagon ve lokomotif; geride kalıp soldan düşen can kaybeder. Gelen **tünellerde** (`train_tunnel`) çatıda aşağı tuşuyla eğilmek veya vagon içine inmek gerekir. Toplanan her yıldız treni yavaşlatır; 12'de tren durur ve Popeye lokomotifteki Safinaz'a ulaşır.
  - **20. Bölüm — Deniz Cadısı'nın Kalesi (`LEVEL_DATA[20]`, PC `H`):** 3 aşamalı gerçek **Boss Savaşı** (`9 HP`, üstte can barı). 1. aşama şişe/kafatası yağmuru; 2. aşama Akbaba Bernard + tek tek çöken platformlar; 3. aşama öfkelenip hızlanma + büyü dalgaları (`magic_wave`). Yalnızca ıspanaklı yumrukla hasar alır. Yenilince özel **`BossVictoryScene`** (güneşli liman `victory_cove.jpg`, Popeye & Safinaz iskelede, Kabasakal suda, Popeye pipo öttürür).
  - **17 dil:** `catchCans`, `catchWind`, `catchTubes`, `catchTrain`, `windWarn`, `gravFlip`, `tunnelWarn`, `bossName`, `bossHint`, `grandVictory` eklendi.
  - **Görsel notu:** 6 arka plan tek 3x2 sayfada (`level16to20_bgs_raw_1796331699063.jpg`), 18 sprite iki 3x3 `#FF00FF` sayfada (`level161718_items_raw_1796331706039.jpg`, `level1920_items_raw_1796331717198.jpg`) topluca üretilip chroma-key + defringe ile kesildi.
- **Değişiklik Notu (v0.060):** Orijinal Popeye sesleri tüm oyunda (`sounds.js` `ORIG_SOUNDS` eşleme tablosu): menü (Title), oyun başı (Start), kaçırılma (Round 3 Intro), ıspanak, batma (Hurry!), ölme, kalp, yumruk, adım/tırmanma, iniş, tahterevalli, şişe, suya düşme. 1-3. bölüm müzikleri NES Round 1-3 (~45 sn döngü, eski 3 dk'lık dosyaların yerine) ve Round Clear'lar. Yeni: kova Kabasakal'ın kafasındayken "Bucket" müziği (`syncMusic` 'bucket' modu). 4+ bölüm müzikleri ve bölüm sonları Gemini'nin sesleri. Adsız arcade efektleri (WAV 17-28) ses şekline göre eşlendi; WAV 24 (kısa yükselen) ve "Bluto's Fury" kullanılmadı. Kaynak: kullanıcının D:\\Downloads\\NES - Popeye - Miscellaneous - Sound Effects klasörü.
- **Değişiklik Notu (v0.059):** 1-3. bölümde orijinal Nintendo Popeye sesleri (kullanıcı kararı, canlı sürüm de böyleydi): `music_orig_stage1-3` (bölüm), `music_orig_clear1-3` (bölüm sonu), `ORIG_MUSIC` (levels.js: ıspanak, batma, oyun başı, kaçırılma). Bölümde `music` alanı yoksa varsayılan (Gemini'nin özgün 8-bit) sesler çalar. Menü müziği değişmedi. Not: telifli; risk kullanıcıya söylendi.
- **Değişiklik Notu (v0.058 — 3 Özgün Mekanikli Yeni Bölüm: 13, 14 ve 15 + Klavye Kısayolları):**
  - **Klavye kısayolları (PC test):** 9'dan sonraki bölümler `E=10`, `R=11`, `T=12`, `Y=13`, `U=14`, `I=15` tuşlarına atandı (`0/-/+` da korunuyor).
  - **13. Bölüm — Fırtınalı Deniz / Su Alan Gemi (`LEVEL_DATA[13]`, `level13.jpg`, PC kısayol `Y`):**
    - Gemi su alıyor: yarı saydam dalgalı su seviyesi (`floodY`) zamanla yükseliyor (`riseRate: 7.2 px/sn`), şimşek çakıyor.
    - Safinaz kova ve pompa parçası (`pump_part_0..1`) atar; yakalanan her parça suyu `28 px` indirir.
    - Su bir katı geçerse o kat kullanılamaz (Popeye suya inerse can kaybeder); Kabasakal da su basmış kata inmez, üst kata sıçrayıp sıkışır (`enemies.js`).
    - Özel nesne: **El Pompası** (`hand_pump_0..1`, `x:350 y:398`) — yumruklayınca su hızla `105 px` iner (`cooldown: 7 sn`). Müzik: `music_level13`, `music_clear13`.
  - **14. Bölüm — Elektrik Kesintisi / Karanlık Şehir (`LEVEL_DATA[14]`, `level14.jpg`, PC kısayol `U`):**
    - Bölüm karanlık başlar (`320x180` dinamik `CanvasTexture` karanlık maskesi, mobilde 60 FPS); yalnızca Popeye'nin el feneri dairesi ve Safinaz'ın balkonunda hafif ışık görünür.
    - Safinaz ampul (`bulb_drop_0`) atar; yakalanan her ampul 12 sokak lambasından (`streetlamp_off` -> `streetlamp_on`) birini yakar ve kalıcı aydınlık alanı genişletir.
    - Karanlıkta Kabasakal'ın parlayan kırmızı gözleri ve mermilerin/ampullerin parıltıları maskenin üstünde görünür.
    - Özel nesne: **Jeneratör** (`generator_0` -> `generator_on`, `x:355 y:455`) — yumruklayınca `5 sn` boyunca bütün ekran aydınlanır (`cooldown: 18 sn`). Müzik: `music_level14`, `music_clear14`.
  - **15. Bölüm — Lunapark Dönme Dolabı (`LEVEL_DATA[15]`, `level15.jpg`, PC kısayol `I`):**
    - Merkezde (`640, 268`, yarıçap `242`) dönen dev dönme dolap (`ferris_wheel`) ve 6 dik duran kabin (`ferris_cabin`).
    - 0. kabinde Safinaz döner ve farklı yükseklik/yönlerden renkli lunapark ampulleri (`ferris_bulb_0..1`) atar (`olive.externalPos = true`).
    - 1..5. kabinler hareketli platformdur (`levelDef.movers`): Popeye alt iskeleden binip yukarı çıkabilir, zamanlamayı tutturamazsa düşer.
    - Her yakalanan ampul dönme dolabın 12 ışığından birini yakar; hepsi yanınca dolap Safinaz'ın kabinini alt biniş hizasına getirip durur ve Popeye Safinaz'ın kabinine ulaşınca bölüm biter.
    - Özel nesne: **Kumanda Kolu** (`ferris_lever_0..1`, `x:130 y:392`) — yumruklayınca dolap `4 sn` durur (`cooldown: 12 sn`). Müzik: `music_level15`, `music_clear15`.
  - **17 dil:** `catchPump`, `catchBulbs`, `catchFerris`, `reachOlive` eklendi. `IntermissionScene` artık 15 bölüm sonunda çalışır.
  - **Görsel notu:** 16 yeni sprite tek 4x4 düz `#FF00FF` (magenta) zeminli sayfada topluca üretilip chroma-key + defringe ile kesildi. Ham `#FF00FF` sayfa: `level131415_items_raw_1796318410704.jpg`.
- **Değişiklik Notu (v0.058):** PC test tuşları tek tablodan (`scenes.js` `LEVEL_KEYS` + `bindLevelKeys`): 1-9 rakam, 10. bölüm E, 11 R, 12 T, 13 Y, 14 U, 15 I, 16 O, 17 P; bölüm sayısı LEVEL_DATA'dan. 10-12. bölümün 16 sprite'ının beyaz arka planı silindi.
- **Değişiklik Notu (v0.057 — Ekstra 10, 11 ve 12. Bölümler + Müzik Düzenlemesi):**
  - **Müzik düzenlemesi:** İlk 3 bölümde (`LEVEL_DATA[1..3]`) bölüm müziği kaldırıldı (`musicKey: null`, yalnızca oyun efektleri/ıspanak/batma çalar). İlk 3 bölümün müzikleri (`music_level1..3`, `music_clear1..3`) son 3 bölüme (10, 11, 12) atandı.
  - **10. Bölüm — Antik Mısır Limanı (`LEVEL_DATA[10]`, `level10.jpg`, PC kısayol `0`):** Mısır hazineleri (`egypt_0..2`), üstte parlayan Güneş Diski (`sun_emblem`), özel mekanik **Güneş Obeliski** (`obelisk`, yumrukla mermileri patlatır + 4 sn mini güç verir). Müzik: `music_level1`.
  - **11. Bölüm — Gece Panayırı İskelesi (`LEVEL_DATA[11]`, `level11.jpg`, PC kısayol `-`):** Panayır ödülleri (`carnival_0..2`), dönen Panayır Yıldızı (`carnival_star`), özel mekanik **Güç Çekici** (`striker`, yumrukla Kabasakal'ı nakavt eder ve mermileri temizler). Müzik: `music_level2`.
  - **12. Bölüm — Ay Üssü / Uzay İstasyonu (`LEVEL_DATA[12]`, `level12.jpg`, PC kısayol `=`):** Uzay enerji çekirdekleri (`space_0..1`), parlayan Roket (`rocket_glow`), özel mekanik **Tesla Plazma Jeneratörü** (`tesla`, yumrukla tüm düşmanları 6 sn dondurur + mermileri yok eder). Müzik: `music_level3`.
  - **17 dil:** `catchEgypt`, `catchCarnival`, `catchSpace` eklendi. `IntermissionScene` artık 12 bölüm sonunda çalışır.
- **Değişiklik Notu (v0.056 — Ekstra 7, 8 ve 9. Bölümler):**
  - **7. Bölüm — Tropikal Orman / Ağaç Evi (`LEVEL_DATA[7]`, `level7.jpg`, PC kısayol `7`):** Çiçek/ananas (`flower_0..2`), üstte açan dev lotus (`lotus_glow`), özel mekanik **Tamtam Davulu** (`bongo`, yumrukla mermileri patlatır + 4 sn mini güç verir, `sfx_bongo_boom`).
  - **8. Bölüm — Batık Atlantis Tapınağı (`LEVEL_DATA[8]`, `level8.jpg`, PC kısayol `8`):** İnci (`pearl_0..2`), parlayan Poseidon mızrağı (`trident_glow`), özel mekanik **Su Geyser Vanası** (`geyser`, yumrukla Kabasakal'ı nakavt eder ve mermileri temizler, `sfx_geyser_whoosh`). Cadı 1. turda da aktif.
  - **9. Bölüm — Gökyüzü Zeplini (`LEVEL_DATA[9]`, `level9.jpg`, PC kısayol `9`):** Altın çark (`gear_0..2`), dönen zeplin çekirdek çarkı, özel mekanik **Buhar Vanası** (`steamValve`, yumrukla tüm düşmanları 6 sn dondurur + mermileri yok eder, `sfx_steam_blast`). Cadı + Kabasakal + Akbaba aktif.
  - **Yeni 8-bit chiptune sesler:** `music_level7..9`, `music_clear7..9`, `bongo_boom`, `geyser_whoosh`, `steam_blast`. 17 dilde `catchFlowers`, `catchPearls`, `catchGears` eklendi. `IntermissionScene` artık 9 bölüm sonunda çalışır.
- **Değişiklik Notu (v0.055):** 4. bölüm (Deniz Feneri) için kullanıcının şeffaf PNG trabzan seti piksel eşleştirme ile hizalanıp 2 katmana ayrıldı: `l4_handrails.png` (sol/sağ üst merdiven trabzanları — tırmanırken `depth: 25`, normalde `depth: 5`) ve `l4_top_rail.png` (Safinaz'ın balkon korkuluğu — önünde `depth: 18`). Safinaz balkon zeminine tam basacak şekilde yukarı (`oliveY: 186`, `oliveBounds: [576, 706]`) alındı.
- **Değişiklik Notu (v0.054 — 4. Bölüm Kenar Temizliği + Ekstra 5. ve 6. Bölümler):**
  - **4. Bölüm temizliği:** `star_0..2`, `bulb_off`, `bulb_on` kenarlarındaki beyaz hareler 5 geçişli agresif defringe ile sıfırlandı.
  - **Yeni 5. Bölüm — Buzul Liman / Kutup Işıkları (`LEVEL_DATA[5]`, `level5.jpg`, PC kısayol `5`):** Safinaz buz kristalleri (`ice_0..2`) atar; 12 yuva doldukça üstteki kutup ışıkları (`aurora_glow`) parlar. Özel mekanik: **Buz Çapası (`frostLever`, `x:468 y:318`)** — yumruk atınca `sfx_frost_blast` + `frost_wave` yayılır, tüm düşmanları `6` sn buz küpünde (`ice_cube`) dondurur (`+300`, bekleme `20` sn). Cadı kadın (`hasHagAlways: true`) 1. turdan itibaren kuru kafa atar.
  - **Yeni 6. Bölüm — Cadı'nın Korsan Kalesi (`LEVEL_DATA[6]`, `level6.jpg`, PC kısayol `6`):** Safinaz korsan mücevherleri (`gem_0..2`) atar; 12 yuva dolunca ortadaki hazine sandığı (`chest_closed` -> `chest_open`) açılır. Özel mekanik: **Korsan Topu (`cannon`, `x:375 y:470`)** — yumruk atınca `sfx_cannon_boom` + gülle (`cannonball`) fırlatır, mermileri ezer ve Kabasakal'ı suya uçurur (`+500`, bekleme `15` sn). Cadı + Kabasakal + Akbaba birlikte aktif.
  - **Yeni 8-bit chiptune sesler:** `music_level5.mp3`, `music_clear5.mp3`, `frost_blast.mp3`, `music_level6.mp3`, `music_clear6.mp3`, `cannon_boom.mp3`. 17 dilde `catchIce` ve `catchGems` eklendi. `IntermissionScene` artık 6 bölüm sonunda çalışır.
- **Değişiklik Notu (v0.053 — Ekstra 4. Bölüm: Deniz Feneri / Lighthouse Harbor):**
  - **Yeni 4. Bölüm (`levels.js` `LEVEL_DATA[4]`, `bg_level4` -> `assets/bg/level4.jpg`):** Gün batımı/alacakaranlık gökyüzünde 3D Pixar Deniz Feneri ve 3 katlı ahşap iskeleler (`f3:274`, `f2:428`, `f1:590`, `waterY:640`, 5 merdiven, `spinachSpots: 432/562 & 848/562`). PC test kısayolu: `4` tuşu (`keydown-FOUR`).
  - **Toplanan nesne (`COLLECTIBLE_TYPES.star`):** Safinaz üst fener balkonundan (`oliveY:196`) 3 çeşit parlak yıldız kristali (`star_0..2`) atar. Toplandıkça üst köprüdeki 12 enerji lambası (`bulb_off` -> `bulb_on`) yanar ve fener odasındaki (`x:640, y:126`) dev fener lambası (`beacon_glow` + iki projektör huzmesi) kademeli olarak parlar.
  - **Özel mekanik — Altın Gemi Çanı (`bell`, `x:865, y:215`):** Popeye çana yumruk atınca `sfx_bell_gong` çalar, ekrana altın şok dalgası (`shockwave`) yayılır, ekrandaki tüm mermileri anında patlatır (`+100`/mermi) ve Kabasakal'ı `5` sn sersemletir (`+300`, bekleme `18` sn).
  - **Yeni 8-bit chiptune sesler:** `music_level4.mp3`, `music_clear4.mp3`, `bell_gong.mp3`.
  - **17 dil:** `catchStars` anahtarı eklendi (`i18n.js`). `IntermissionScene` artık 4 bölüm tamamlanınca tur sonunda çalışır.
- **Değişiklik Notu (v0.052):** 2. bölüm nota portesi küçültüldü ve görsel oranında (en 500, `staff.setScale`; eskisi 760x96 basık). Nota yuvaları anahtardan sonra x 478..870, 35.6 px aralık.
- **Değişiklik Notu (v0.051):** 3. bölümdeki kayan platforma (`updateMover`) hareket süresiyle (`1.07` sn) birebir uyumlu özgün 8-bit mekanik kayma/makara sesi (`mover_slide.mp3` -> `sfx_mover_slide`) eklendi.
- **Değişiklik Notu (v0.050):** Kayan platform küçültüldü: yüksekliği yandaki kirişle aynı (17 px, üstü y=321), eni 62 px; gidiş aralığı `xLeft 629` – `xRight 799` (f3a ucu 598, f3b başı 830).
- **Değişiklik Notu (v0.049):**
  - 3. bölüm ip merdiveni (`rescueLadder`) artık baştan `ladders` içinde; `limitY` ile yalnızca açılan kısmı kadar tırmanılır (`placeCollectedItem` günceller, 12 harfte tepeye kadar).
  - Dik merdivenden yana basınca aynı hizada kat/kayan platform varsa (50 px içinde) düşmeden oraya geçilir; ara kattan dik merdivene de binilir (`tryStartClimb`).
  - Düşerken yukarı/aşağı basınca geçilen merdivene her noktasından tutunulur (`ladderAt` / `grabLadder`, tüm bölümler).
  - 3. bölüme kayan platform (`l3_mover.png`, `levelDef.mover`, `updateMover`): f3a–f3b boşluğunda; binince 0.3 sn sonra karşıya taşır, inip tekrar binince geri döner. Yalnızca oyuncu kullanır (`player.plats`), düşmanlar kullanmaz.
- **Değişiklik Notu (v0.048):**
  - 2. bölümde trabzan ön katmanı kaldırıldı (`l2_handrails.png` silindi): trabzan arka planda, karakter önde.
  - Safinaz'ın konuşma balonu artık önünde-üstünde, kuyruğu ona bakar ve yürürken takip eder; sağda yer yoksa aynalanıp sola geçer (`showCatchBubble`).
  - Duraklatma ve bölüm sonu panellerinde düğmeler alt alta yerine **yan yana** (`ui.js createPausePanel`, `scenes.js` bölüm sonu paneli).
  - Yazı tipi düzeltmesi: `main.js` artık Bangers/Nunito'nun latin-ext alt kümesini de önceden yüklüyor (Türkçe `İ` vb. yedek fonta düşüyordu).
  - Genel kontrol: 17 dilde 3 bölüm + kaybetme + ara sahne otomatik oynatıldı, konsol/ağ hatası yok.
- **Değişiklik Notu (v0.047):**
  - 2. bölümün iki merdiveni 12 px sağa (basamak ortasına) alındı; 3. bölümün üst dört çapraz merdiveni kirişten uzağa, basamak ortasına kaydırıldı. Güncel değerler `levels.js`'te.
- **Değişiklik Notu (v0.046):**
  - Merdiven hatları yeniden ölçüldü: ölçüt artık **ayağın basamağın üstünde olması** (yan kirişin/stringer'ın üstünde değil). Basamaklar her merdivende kirişin trabzan tarafındadır; hat basamak ortasından geçer. v0.045'teki merdiven koordinatları geçersiz, güncel değerler `levels.js`'te. 2. bölüm merdivenleri v0.045'teki gibi kaldı.
  - Kontrol yöntemi: karakter merdivende `ladderT=0.5` ve `0.15` konumuna konup ayak çevresi 6x büyütülerek basamakla hizası tek tek doğrulandı.
- **Değişiklik Notu (v0.045):**
  - 3. bölüm kaçırma sahnesi: kullanıcının 12 karelik akbaba+Safinaz GIF'i `vulture_carry.png` (12×167x179) sheet'ine çevrildi; origin akbabanın boynu. Safinaz bırakılınca aynı noktadan `vulture_fly` animasyonuna geçip kanat çırparak uzaklaşır (eski `bernard_carry.png` kaldırıldı).
  - Merdiven hatları 3 bölümde tek tek ölçülerek düzeltildi (ayak basamakta, gövde trabzanın iç tarafında): 1. bölüm sağ 3 merdiven (soldakilerin aynası, `1180→1082`), orta-sol (`585→499`); 2. bölüm iki merdiven (`1220→1115`, `1214→1114`); 3. bölüm (`436→348`, `286→198`, `1018→1114`, `1038→1132`, `1046→958`).
  - 2. bölüme trabzan ön katmanı eklendi (`l2_handrails.png`, arka plandan renk+bölge maskesiyle çıkarıldı; `handrailsKey`) — tırmanırken karakter trabzanın arkasında kalır.
  - Merdivene binerken ışınlanma kaldırıldı (`enterDX`): nereden binilirse binilsin karakter yumuşakça aynı sabit hatta oturur.
- **Değişiklik Notu (v0.044):**
  - Akbaba Bernard uçuşu, kullanıcının 12 karelik GIF'inden üretilen tek sprite sheet'e (`vulture_fly.png`, 12×170x174) geçirildi; tüm kareler **boyun noktasından** hizalı (`VULTURE_NECK` origin), boyut sabit (`VULTURE_SCALE`), 12 fps kanat çırpma. Eski `vulture_0/1.png` kaldırıldı.
  - Uçuş yumuşak süzülmeye çevrildi (yavaş çift dalga salınım + hafif eğim), dönüşte yatay ölçek yumuşakça çevrilir; derinlik 19 (tepe korkuluğun önünde, artık kesilmiyor).
- **Değişiklik Notu (v0.043):**
  - Akbaba uçuş animasyonunun 2. karesi (`vulture_1.png`) kullanıcının yeni şeffaf PNG'siyle güncellendi.
  - 3. bölüm (Gemi) arka planı (`level2.jpg`) sağ/sol THRU kenarlarına uzatılmış yeni görselle yenilendi.
  - 3. bölüm en alt kat (`f0`, `y=615`) yan merdivenlerine `autoEnter` eklendi: en alt katta sola veya sağa yürüyünce Popeye suya düşmez, otomatik olarak ilgili merdivenden yukarı çıkar.
- **Değişiklik Notu (v0.042):**
  - 2. bölümde tahterevalli (Wimpy) artık otomatik değil, yanında **yumruk atınca** fırlatır (`handlePunch`).
  - 3. bölüm (Gemi) yeni 5 katlı arka plan (`level2.jpg`) ve şeffaf PNG katmanından ayrılan 3 katmanla güncellendi: `l3_top_rail.png` (Safinaz'ın önünde `depth: 18`), `l3_handrails.png` (6 yan trabzan — 1. bölümdeki gibi tırmanırken `depth: 25`, normalde `depth: 5`), `l3_ladder_piece.png` (`x:590, y:188, 93x206` — harf toplandıkça `setCrop` ile 12 adımda açılan üst ip merdiven). Tüm platformlar (`f4_top:192`, `f3a/b:324`, `f2a/b:425`, `f1a/b:528`, `f0:615`, `waterY:648`), 7 merdiven + `rescueLadder` ve sağdaki 2 direk ıspanak yeri (`1173/392`, `1176/495`) yeni görselden ölçüldü.
- **Değişiklik Notu (v0.041):**
  - Bölüm geçince otomatik 3.2 sn geçiş kaldırıldı; `panel_board` üzerinde `+BONUS` (ödüllü reklam) ve `DEVAM` düğmeleriyle oyuncu seçimi beklenir.
  - 2. bölümde (`level3.jpg`) `y=430` katındaki boşluk (`512..602`) eklendi (`f2a` / `f2b`).
  - 2. bölümde porte notaları sol anahtarından uzaklaştırılarak `x=408..980` (`52 px` aralık) aralığına kaydırıldı.
  - Kaybetme ekranındaki "Beni Kurtar" ödüllü reklamı artık 1 can yerine tam **3 can** (`initialLives`) ile devam ettirir.
  - Tüm bölümlerde sol üst HUD kutusu (kalp/skor/bölüm yazısı) komple kaldırıldı.
- **Değişiklik Notu (v0.040):** Reklam kartı stilindeki yeni şeffaf PNG arayüz buton seti (`ic_pause`, `ic_sound_on`, `ic_sound_off`, `ic_fullscreen`, `ic_globe`, `ic_play`, `btn_green`, `btn_red`, `panel_board`) şeffaflığı korunarak kesilip oyuna bağlandı; duraklatma paneli ve buton yazı hizalaması yeni panele göre ortalandı.
- **Değişiklik Notu (v0.039):** 2. bölüm (Sokak) için kullanıcının getirdiği gece temalı lacivert-gümüş nota portesi (`music_staff.png`) ve yumuşak renkli 3D notalar (`note_0..2.png`) şeffaflığı korunarak kesilip oyuna bağlandı.
- **Değişiklik Notu (v0.038):** 3. bölüm (Gemi) kullanıcının yeni su-üstü iskeleli arka planıyla (`level2.jpg`, 1280x720) yenilendi; tüm platformlar (`f4_top:183`, `f3:305`, `f2:452`, `f1:608`, `waterY:648`), merdivenler, ıspanak yerleri ve `l3_ladder_piece.png` (`x:618..662, y:183..305`) maskesi yeni görselden ölçüldü. Akbaba Bernard eski orijinal 3D sprite'larına (`vulture_0..1`, `olive_panic_0`, `bernard_carry`) geri döndürüldü.
- **Değişiklik Notu (v0.037):** Kullanıcının yeni 3x3 Akbaba Bernard + Olive animasyon seti (`vulture_0..2`, `bernard_carry_0..2`, `vulture_grab`, `olive_panic_0`, `vulture_ko`) ve geniş 3D altın-ahşap nota portesi (`music_staff.png`) kesilip temizlenerek oyuna bağlandı; kaçırma sahnesi ve akbaba uçuşu/sersemlemesi tam animasyonlu oldu.
- **Değişiklik Notu (v0.036):** Kullanıcının getirdiği 3D Pixar sprite sayfaları kesilip temizlenerek oyuna bağlandı: tüm küçük nesneler (`note_0..2`, `letter_H/E/L/P`, `bottle_0`, `bottle_break_0..2`, `splash_0`, `pipe_puff`, `bonus_heart`, `alert_badge`, genişletilmiş 3D altın `music_staff`) + karakterler (`wimpy_sit`, `wimpy_jump`, `sweepea_0`, `popeye_face_0`, `popeye_face_1`). Batan nesne uyarısı `alert_badge`, Swee'Pea bonusu `bonus_heart` ile güncellendi.
- **Değişiklik Notu (v0.035):** 3. bölümde (Gemi) yapay merdiven basamakları kaldırıldı; orijinal `level2.jpg`'nin kendi 3D üst merdiven parçası (`l3_ladder_piece.png`, `x:573..647, y:174..275`) harf toplandıkça `setCrop` maskesiyle aşağıdan yukarıya doğru 12 adımda açılır.
- **Değişiklik Notu (v0.034):** Suya düşen nesne artık 2 aşamalı: önce `itemFloatSec` (5.5 sn) su yüzeyinde sakin bekler (gerilim müziği çalmaz), sonra `itemSinkSec` (5.5 sn) boyunca kırmızı uyarı + batma müziği başlar; toplam 11 sn kurtarma süresi.
- **Değişiklik Notu (v0.033):** Oyundaki tüm eski efekt sesleri (`click`, `step1..3`, `climb`, `land`, `punch1`, `punch_hit`, `heart`, `heart2`, `spinach`, `throw`, `barrel_break`, `bluto_ko`, `seesaw`, `bucket_drop`, `bucket_hit`, `splash`, `die`, `gameover`, `win`) özgün 8-bit chiptune mono MP3 seslerle baştan üretilip yenilendi.
- **Değişiklik Notu (v0.032):** 2. bölümde nota çizgisi (porte) yukarı gökyüzüne (`y: 104`, `x: 640`, `w: 760`) alındı. 2. ve 3. bölümdeki THRU/kenar platformları `-50..1330` aralığına uzatılarak sağ/sol kenardan geçerken boşluğa düşüp ölme hatası düzeltildi.
- **Değişiklik Notu (v0.031):** 3. bölümdeki (Gemi) hatalı tahterevalli kaldırıldı (orijinal oyundaki gibi sadece 2. bölüm Sokak'ta var). 2. bölümde tahterevalli fırlatması (`launch`) sırasında havada sağ/sol yön kontrolü eklendi.
- **Değişiklik Notu (v0.030):** Suya düşen batan nesne (`Item Sinking`) görünürlüğü ve kurtarma mesafesi düzeltildi: `waterY - 26` hizasında `1.45x` büyür, etrafında yanıp sönen kırmızı/sarı uyarı halkası ve `!` işareti çıkar, alt platformdan kurtarma yarıçapı `74 px` yapıldı.
- **Değişiklik Notu (v0.029 — Orijinal 1982 Nintendo Popeye Tamamlaması):**
  - **Yedek dal:** Değişiklik öncesi `yedek-v0.028` dalı oluşturuldu ve GitHub'a push edildi.
  - **Bölüm sırası düzeltildi (`levels.js`):** 1. Bölüm Liman (`level1.jpg`, kalp), 2. Bölüm Sokak/Bina (`level3.jpg`, müzik notası + Wimpy tahterevallisi + Swee'Pea bonusu), 3. Bölüm Gemi (`level2.jpg`, H-E-L-P harfleri + merdiven inşası + Akbaba Bernard kaçırma sahnesi).
  - **Veri odaklı tablolar:** `COLLECTIBLE_TYPES` (`levels.js`: `heart`, `note`, `letter`) ve `PROJECTILE_TYPES` (`enemies.js`: `bottle`, `skull`). Toplanma, suya batma, kurtarma ve sayaç kodu tüm bölümlerde ortak. HUD ikonu bölüme göre otomatik değişir (`ui.js` `setCollectibleIcon`).
  - **Toplanınca ekranda dolan yerler:** 1. bölümde Popeye'nin evi (12 pencere), 2. bölümde üstte nota çizgisi/porte (`music_staff`, `x:545 y:162 w:820`), 3. bölümde `level2.jpg` üzerindeki üst merdiven boşaltıldı (`y=168..282`, `x=605`) ve her H-E-L-P harfinde bir `ladder_rung` basamağı eklenir; 12 basamak tamamlanınca `rescueLadder` tırmanılabilir olur ve Popeye tepeye çıkıp Olive'e ulaşınca bölüm biter.
  - **3. bölüm kaçırma sahnesi:** Açılışta `bernard_carry` Olive'i geminin tepesine (`y=168`) bırakır (`music_kidnapped`), sonra oyun başlar.
  - **Suya düşen nesne (Item Sinking):** Nesne suya düşünce hemen kaybolmaz; `itemSinkSec` (`5.5` sn) boyunca dalgalanıp yanıp sönerek batar ve müzik `music_sinking`'e geçer. Süre içinde yakalanmazsa Popeye can kaybeder.
  - **Kabasakal şişesi + suya uçuş:** Fıçı yerine şişe (`bottle_0`, `sfx_bottle_throw`) fırlatır, yumrukla kırılır (`bottle_break_0..2`, `+100`). Ispanakla yumruklanınca yüksek kavisle uçup `waterY`'ye düşer (`splash_0` + `sfx_splash`), `blutoAwaySec` (30 sn) sonra döner.
  - **2. bölüm Wimpy & Swee'Pea:** Tahterevallinin ucunda Wimpy oturur (`WimpySeesaw`, `wimpy_sit`/`wimpy_jump`), Popeye öbür uca basınca zıplar ve Popeye üst balkona (`targetY: 320`) fırlar. Üst balkonda (`x:115, y:318`) periyodik çıkan Swee'Pea (`SweePeaBonus`, `sweepea_0`) dokunulunca `+500` puan verir.
  - **3 bölüm sonu ara sahnesi (`IntermissionScene`):** Her tur sonunda Popeye yakın plan portresi (`popeye_face_0`/`1`), pipo dumanı (`pipe_puff`), `sfx_pipe_toot` ve 17 dilde `"TOOT! TOOT!"` / `"ROUND N"` ile sonraki tura geçer.
  - **Ek orijinal detaylar:** Akbaba Bernard yumruklanabilir (`+500` puan, 10 sn uzaklaşır). Toplanan nesneler üst katlarda daha yüksek puan verir (`y<360: +300`, `y<490: +200`, alt kat: `+100`).
  - **Telifsiz 8-bit chiptune sesler (`www/assets/audio/`, mono MP3, `sounds.js`):** `music_menu` (menü), `music_game_start` (oyun başı), `music_kidnapped` (3. bölüm kaçırma), `music_level1..3` (bölüm müzikleri), `music_sinking` (suya batma), `music_spinach` (tam 6.0 sn döngü, `spinachDuration: 6.0` ile uyumlu), `music_clear1..3` (~2.8 sn, 3.2 sn bölüm sonu ekranıyla uyumlu), `bottle_throw`, `pipe_toot`. Öncelik: `spinach` > `sinking` > `stage`.
  - **17 dil yeni anahtarlar (`i18n.js`):** `catchNotes`, `catchHelp`, `climbRescue`, `tootToot`, `round`, `sinking`.
  - **⚠ Görsel Üretim Kotası Notu (2026-12-02):** `image-generator` AI görsel üretim kotası dolduğu için (`HTTP 429 RESOURCE_EXHAUSTED`, sıfırlanma saati: **2026-12-02 17:42 TSİ**) yeni sprite'lar (`note_0..2`, `letter_H/E/L/P`, `bottle_0`, `bottle_break_0..2`, `ladder_rung`, `music_staff`, `splash_0`, `pipe_puff`, `wimpy_sit/jump`, `sweepea_0`) geçici olarak Python/PIL 3D-gölgeli şeffaf PNG olarak; `bernard_carry` ve `popeye_face_0..1` ise mevcut 3D sprite'lardan kompozit/kırpım olarak üretildi. Kota açılınca istenirse AI Pixar 3D görselleriyle tek tek kod değiştirmeden aynı dosya adlarıyla değiştirilebilir.
- **Yazı stili (kalıcı kural):** Popeye 1929 ile aynı. Başlık/sayılar `Bangers` (`window.FONT_TITLE`), küçük yazılar `Nunito 800` (`window.FONT_BODY`), kontur `#07111e`. Fontlar `www/fonts/` (yerel), `main.js` fontlar yüklenmeden oyunu başlatmaz. Yeni yazı eklerken bu iki sabiti kullan. (`www/src/config.js`, her değişiklikte artır; Android versionName buradan alınır)
- **Paket:** `air.popeye` (Play'deki Popeye Atari Reboot; Unity sürümünün yerine güncelleme olarak çıkar). İmza: JawkGames ortak upload anahtarı (org secrets `UPLOAD_KEYSTORE_BASE64`, `UPLOAD_KEY_PASSWORD`, alias `upload`). AAB: Actions > Android AAB > Run workflow (sadece elle), Releases'e zipsiz `.aab`.
- **Değişiklik Notu (v0.018):**
  - Kabasakal bayılınca (ıspanak vb.) uçup gider ve `blutoAwaySec` (30) sn ekranda yok olur, sonra başlangıç yerinde belirerek döner (`state 'away'`, `bluto.active`). Kova sersemletmesi `bucketStunSec` (9 sn, önce 4.5).
  - Level 2 platform boşlukları görseldeki gibi: orta kat 743–825 (düşen alt güverteye iner), güverte 397–492 (düşen suya düşer).
- **Yapılacaklar:** (boş)
- **Bekleyen görseller (kullanıcıdan gelecek):** Play tanıtım görseli (1024x500) ve Play mağaza simgesi (512, zeminli; kullanıcı kendisi yükleyecek). `assets/` içindeki simgeler geçici, AAB'ye girmemeli.
- **Değişiklik Notu (v0.028):** Eski reklam kartları geri geldi, kullanıcının yazısız görselleriyle (`assets/ui/card_speed.png`, `card_saveme.png`): menüde "+1 hız", kaybedince "beni kurtar". Yazılar kodla 17 dilde (`ui.js` `AD_CARDS` tablosu + `AdCard`; anahtarlar `speedTitle`, `playAd`, `adBadge`, `saveMe`, `adReward`).
- **Değişiklik Notu (v0.026):** Direk ıspanağı bölüm başına en çok 3 kez çıkar (`spinachMaxPerLevel`), aralık rastgele 30-45 sn (`spinachSpawnSec`); 3 olunca biter (ödüllü ıspanak teklifi işe yarasın diye). Yandaki teklif düğmesi **ödüllü geçiş** reklamı kullanır (`ads.js` `rewardedInter`, popeye1929'daki gibi hızlı izleniyor); `config.admob.rewardedInter` boşken ödüllü video gösterilir. Ödüllü geçiş birimi: `/1575138138` (v0.027).
- **Uygulama simgesi (v0.025):** kullanıcının logosu (`kaynak/logo.png`, Popeye + POPEYE yazısı + çapa). Kullanıcı isteğiyle **saydam zeminli**: `assets/icon-foreground.png` logoyu Android'in kesmediği iç daireye sığdırır (1024'te ~550 px), `icon-background.png` saydam, `ayarla.py` uyarlanabilir simge XML'lerinin zeminini `@android:color/transparent` yapar. Bazı launcher'lar (eski / bazı Xiaomi) kendi beyaz zeminini ekleyebilir.
- **Play bilgileri (2026-12-02):** Play Console hesabı arturcemre → geliştirici "Jawk". Mağazadaki son sürüm kodu 67 / ad 4.2; bizim kod `5000000 + run` (`3000001` daha önce kullanıldığı için taban `5000000` yapıldı). Yükleme anahtarı ortak JawkGames anahtarıyla aynı (SHA-1 EB:0A:49…05:38). Android sürüm adı 5.0.N (`android-aab.yml`, oyundaki v0.0NN'den). AAB: kullanıcının simgesi gelince + "devam" deyince.
- **Değişiklik Notu (v0.024):** Olive 1. bölümde ipin üstünde, iki bina arasında yürür (`oliveY` 227, `oliveBounds` 345..952; ip 323..975). Kova (y 222) düğümü ipi kapatır, torbanın (y 226) zinciri ipin üstüne taşmaz. Kabasakal platform ucunda oyuncuya dönüp titreyerek takılmıyor: uçta döner ve 1.6 sn uzaklaşır (`edgeT`). Torbayla çarpışması zaten yok. `catch` / `saveMe` / `speedAd` 17 dile çevrildi.
- **Değişiklik Notu (v0.023):** Direk ıspanağı 2. bölüm (gemi: en sağdaki iki eğik borunun üstü, 1194/348 ve 1194/456) ve 3. bölümde (bina: sol pencerenin pervazı, 252/402 ve 252/504).
- **Plan:** 3. bölümden sonra platform oyununa geçiş şimdilik iptal (kullanıcı, 2026-12-02).
- **Değişiklik Notu (v0.021):**
  - Level 1 sol merdivenler 12 px sağa (100/197): çizgi alt kirişteydi, Popeye basamağın solunda çıkıyordu.
  - Ispanak: boyu `config.spinachSize` (v0.022: 44 px'e geri döndü), sallanmaz, sadece **yumrukla** alınır (dokunmak almaz). Level 1'de Olive ıspanak atmaz; sol kenardaki iki direğin üstünde çıkar (`levels.js` `spinachSpots`, `collectibles.js` `SpinachSpots`): tek sayaç (`spinachSpawnSec` 20 sn), %50 alt/üst, ekrandayken sayaç durur ve ikincisi çıkmaz, alınınca yeniden sayar; alınmazsa `spinachSwapSec` (30 sn) bir diğer direğe geçer.
  - Duraklatma paneli düğmeleri basılmıyordu: `Layout.fixed` artık konteynerin çocuklarına da scrollFactor 0 verir (geniş ekranda isabet kayıyordu). Kaybetme ekranında "beni kurtar" sağa alındı (TRY AGAIN ile iç içeydi).
- **Değişiklik Notu (v0.020):** Denizci arayüz seti bağlandı (`assets/ui`). Ortak düğmeler `ui.js`: `ImgButton(scene, görsel, yazı, en, fn, {ad})` (yeşil/kırmızı tahta düğme + kodla yazı, `ad` = köşede reklam rozeti) ve `UtilButton(scene, ikon, fn)` (yuvarlak ikon: ses aç/kapa, duraklat, tam ekran, dil + dil kodu). Duraklatma paneli `panel_board`, canlar `medal_popeye`, teklif düğmesinde `badge_life/x2/slow` + `badge_ad`. Menü hız kartı, bölüm sonu bonusu ve "beni kurtar" artık yazısız düğme + 17 dil yazı (eski İngilizce yazılı paneller silindi). Kova: halatlı asılı (`bucket`, en 46 px), koparken ters kova (`bucket_head`) düşer ve Kabasakal'ın kafasında öyle kalır. Torba vurulunca `punchbag_swing`. "Yakala" balonu `bubble` + kodla yazı (`catch`).
- **Değişiklik Notu (v0.017):**
  - **Çapraz merdiven kuralı:** Popeye'nin ayak çizgisi, basamakların alt kirişe birleştiği çizgi (kırmızı) ile trabzan tarafındaki basamak uçları çizgisinin (sarı) tam ortasından geçer; kırmızının altına asla inmez. Uçlar platform yüksekliğinde, arka plan görsellerinden ölçüldü (`levels.js`). Level 2 sağ merdivenler (~200 px yanlış yerdeydi) ve Level 3 tuğla merdivenler (~90 px) düzeltildi, Level 2 üst kat sağa (1120) uzatıldı.
  - Yeni Popeye pozları (kullanıcının verdiği 9'lu sayfa, `assets/sprites/popeye_{jump_0,jump_1,drop_0,land_0,hurt_0,dizzy_0,victory_0,power_0}.png`, ayakta duruş ölçeğinde kesildi; liste `sounds.js` `POPEYE_POSES`, `setFacing` sabit oranla basar): tahterevalli zıplaması, düşüş, sert inişte kısa çömelme, ölürken önce darbe karesi sonra dönüş, bölüm sonu zafer, ıspanaklı yumruk. `dizzy` henüz kullanılmıyor (ileride sersemleme için).
- **Değişiklik Notu (v0.016):**
  - Merdiven çizgi kaydırması: `levels.js` merdivenlerde `dx` / `dy` (px). Uçlarda 0, ilk/son %15'te yumuşakça tam değere çıkar (platforma iniş/çıkış noktası bozulmaz). Level 1: sol çaprazlar `dy:-8`, sağ çaprazlar `dx:+8`, orta sol `dx:-8`, orta sağ `dy:-8`.
  - Dikey merdivende sağ/sol basılırsa merdiven bırakılır, o yöne düşülür. Normal düşüş `popeye_drop` (şimdilik `popeye_walk_2` karesi; ölüm dönüşü `popeye_fall` sadece ölümde).
  - Düşen kalpler %50 küçük (17 px). Cadı (kuru kafa) sadece 2. turdan itibaren (`GameScene.loop >= 1`).
  - Ödüllü teklifler `src/offers.js` (`BOOSTS` tablosu): oyun sırasında sağ kenarda düğme (ilk 45 sn sonra, 70 sn'de bir, 12 sn görünür; `config.offers`): ıspanak 12 sn, +1 can (3'ten azsa), skor x2 60 sn, yavaş zaman 30 sn (düşman/mermi yarı hız). HUD altında kalan süreler.
  - Bölüm sonu bonusu: "▶ +N BONUS" düğmesi (ödüllü, `levelBonus` × tur). İzlenirse o bölüm sonunda geçiş reklamı yok.
  - Bölüm başı yazısı, en yüksek skor (`Best`, menü + kaybetme ekranı), yere sert inişte ses.
- **Değişiklik Notu (v0.015):**
  - Reklamlar `src/ads.js` (tek ortak modül, tablo ile): izin penceresi (UMP), banner üst ortada (menü + kaybetme ekranı; oyunda sadece ekran HUD ile çakışmayacak kadar genişse), geçiş reklamı bölüm sonu (oyuncunun 1. bölüm sonunda yok) + "tekrar dene" (en az 90 sn arayla), ödüllü: menüde hız kartı + kaybedince "beni kurtar" (artık reklamsız bedava değil), açılış reklamı uygulamaya 10 sn+ sonra dönünce. Yükleme hatasında 30→60→…5 dk bekleyerek tekrar dener; aynı reklam iki kez istenmez (eski Unity sürümündeki boşa yükleme sorunu yok). Kimlikler `config.js` `admob`.
  - `src/platform.js`: uygulama/tarayıcı kendisi algılanır (`PLATFORM.app`); tam ekran düğmesi sadece tarayıcıda. Android geri tuşu: oyunda duraklat/devam, kaybetme ekranında menü, menüde 2 sn içinde 2. basış çıkış. Arka plana gidince oyun duraklar, ses susar.
  - `src/layout.js` (Scale.EXPAND): 1280x720 oyun alanı hep ortada, telefonun fazla eni boş kalmaz (sahne arka planının koyu aynası). HUD ve dokunmatik düğmeler ekran kenarına sabit (`Layout.fixed`), geniş telefonda düğmeler kenardaki fazla alana kayar.
  - Duraklatma paneli (II düğmesi): DEVAM / MENÜ. Ses aç/kapa kalıcı (`popeye_mute`).
  - Sesler `src/sounds.js` + `www/assets/audio/` (kullanıcının `sesler` klasöründen, mono mp3): adım (torba), yumruk, kalp (torba), ıspanak, ölüm, oyun sonu, bölüm sonu, fıçı kırılma, Kabasakal fırlatma/bayılma, tahterevalli, kova. Müzik: menü + 3 bölüm (bölüm müziği ilk o bölüme gelince yüklenir).
  - Klasik yükleme ekranı: `index.html` `#acilis` (kapak siyah-beyaz başlar, soldan sağa renklenir, bitince menü).
  - 17 dil (`src/i18n.js`): cihaz dili, menüdeki dil düğmesi sırayla değiştirir.
- **Değişiklik Notu (v0.014):** Merdiven tırmanma/inme başlangıcında Popeye tam merdiven çizgisinin başlangıç noktasına kilitlenir; `popeye_ladder_0..2` (`67px`), `popeye_climb_0` (`72px`), `popeye_climb_01` (`75px`) karelerinin görsel boyutları eşitlendi.
- **Değişiklik Notu (v0.013):** `verdiklerim/görseller/merdiven.png` şeffaf trabzan katmanı (`l1_handrails.png`) Level 1'e bağlandı; Popeye yan merdivenlerden inip çıkarken trabzanlar Popeye'nin ön katmanına (`depth: 25`), normal yürüyüşte arka katmana (`depth: 5`) geçer.
- **Değişiklik Notu (v0.012):** Level 1 sağ merdivenlerin iniş/çıkış koordinatları `+25..+30px` sağa (`xTop: 1170`, `xBot: 1070`) kaydırıldı, alt sağ-orta merdiven `+10px` sağa hizalandı.
- **Değişiklik Notu (v0.011):** `popeye_climb_01.png` (`210x538`) diğer Popeye kareleriyle aynı yüksekliğe (`68x175`) ölçeklendi.
- **Değişiklik Notu (v0.010):**
  - Level 1 platformları ekran dışına (`-50..1330`) uzatıldı; Kat 3 orta ip merdiven üstü kesintisiz basılabilir yapıldı.
  - Popeye ve Kabasakal ekrandan tamamen çıkınca (`< -22` / `> 1302`) karşı tarafın az içerisinden (`1255` / `25`) yürüyerek çıkar; Kabasakal platform sonlarında takılmaz.
  - Dikey merdiven çıkışı (`popeye_climb_1..4`), yan merdiven çıkışı (`popeye_climb_0`, `popeye_climb_01`), yan merdiven inişi (`popeye_ladder_0..2`) ayrıldı, merdiven başlangıç payı `24px` daraltıldı ve yön açısı merdivene göre ayarlandı.
  - Popeye ve Kabasakal ayakları zemine tam basacak şekilde hizalandı (`originY: 0.96`).
- **Değişiklik Notu (v0.009):** Kova tam ortaya (`x=640`) alındı; boks torbasına yumruk atınca torba kova olmasa bile yatayda kayarak gidip gelir, kova varsa 180 derece dönüp dümdüz dikey aşağı düşer, 30 saniye sonra yenisi asılır.
- **Değişiklik Notu (v0.008):** Level 1 arka planından eski kova/torba temizlendi; çizilen yeni kova (`bucket.png`) ve boks torbası (`punchbag.png`) ipe asıldı. Popeye üst kattan boks torbasına yumruk atınca torba kovaya çarpar, kova aşağı düşer ve altta Kabasakal varsa kafasına geçip onu `4.5` saniye sersemletir (`+500` puan).
- **Değişiklik Notu (v0.007):** Oyun stiline uygun yeni ahşap/demir çemberli varil (`barrel_0.png`) ve yumrukla/ıspanakla vurulunca oynayan 3 karelik parçalanma animasyonu (`barrel_break_0..2.png`) eklendi.
- **Değişiklik Notu (v0.006):** Cadı (`SeaHagEnemy`) artık gezmiyor; rastgele bir katın sağ veya sol ucunda belirip iç tarafa doğru dümdüz kuru kafa atıp kayboluyor.
- **Değişiklik Notu (v0.005):**
  - Level 1'de toplanan kalpler POPEYE yazılı evin içindeki 12 pencereye, Level 3'te çatının altındaki 12 oyuğa, Level 2'de (gemi) sol üst tarafa sırayla yerleşir.
  - PC test kısayolu (`!isAndroidBuild`): `1`, `2`, `3` tuşlarıyla doğrudan ilgili bölüme geçilir (Android build'de devreden çıkar).
- **Değişiklik Notu (v0.004):** Popeye öldüğünde kaldığı yer yerine rastgele bir platform üzerinde (mümkünse Kabasakal'dan uzak) doğacak şekilde güncellendi.
- **Değişiklik Notu (v0.003):** Popeye `idle` duruş pozu değiştirildi, `climb` animasyonu 3 kareye çekildi, Kabasakal'ın yürüme yönü düzeltildi.
- **Değişiklik Notu (v0.002):** Oyun hızı %50 yavaşlatıldı; kenar platformları `0..1280` aralığına uzatılarak `THRU` sağdan/soldan geçiş düzeltildi.
- **Altyapı:** HTML5 + Phaser 4.2.1 + Capacitor/AdMob uyumlu yapı
- **Not:** Değişiklikler görsel kontrol yapılmadan yapılıyor, hataları kullanıcı bildiriyor. Kullanıcının verdiği görseller ortalanmış, sağa bakan, dik duran çizimlerdir.

## Oyun Kuralları ve Değerler
- **Ekran:** 1280x720 yatay (`Phaser.Scale.FIT`, `CENTER_BOTH`)
- **Dil:** Varsayılan `EN`, sağ üstten `TR/EN` değiştirilebilir.
- **Can:** 3 can (`initialLives: 3`), can bitince `LoseScene` ("TRY AGAIN" veya "Save Me" reklamı ile 1 canla kaldığı yerden devam).
- **Bölüm Hedefi:** Her bölümde Safinaz'ın attığı **12 kalbi** toplamak (`targetHearts: 12`).
- **Puanlama:**
  - Kalp toplama: `+100`
  - Ispanak toplama: `+300`
  - Fıçı/Kafatası yumruklama: `+100`
  - Level 1 kum torbası yumruklama: `+200`
  - Ispanaklıyken Kabasakal'ı fırlatma: `+500`
  - Bölüm geçme bonusu: `+500`
- **Ispanak Gücü:** `6.0` saniye sürer (`spinachDuration: 6.0`). Hızı `1.38x` artırır, düşman temasında hasar almaz ve Kabasakal'ı yumruklayarak/çarparak suya fırlatır.
- **Hız Bonusu (+1 Speed):** Menüdeki reklam kartından aktif edilir (`+65` hız ekler).
- **Bölümler:**
  - **Level 1:** İskele/Evler (`level1.jpg`), `THRU` kenar ışınlama, kum torbası, Kabasakal.
  - **Level 2:** Gemi (`level2.jpg`), tahterevalli (`seesaw`), Kabasakal + Cadı (kafatası atar).
  - **Level 3:** Bina/Rıhtım (`level3.jpg`), tahterevalli, Kabasakal + Cadı + Akbaba.
  - 3. bölümden sonra döngüyle zorluk (`speedScale`) artarak devam eder.

## Değişiklik Notu (v0.091)
- Geniş ekranda oyun alanının (1280x720) dışı düz siyah: Layout.setup ayna dolgu yerine derinlik 89 siyah bantlar koyar (oyun nesnelerini örter). Layout.fixed nesneleri en az derinlik 90 (bantların üstünde). Kenardan çıkan Popeye/Kabasakal görünmez, karşı taraftan çıkar; duvarlı uçlar (stopL/stopR) aynen.

## Değişiklik Notu (v0.090) — temizlik + AAB hazırlığı
- Silinen tren bölümü (key 19) tamamen kaldırıldı: LEVEL_DATA[19], COLLECTIBLE train, initTrain/updateTrain/enableTrainStop, eğilme (ducking), görsel/ses/arka plan/küçük resim.
- Kullanılmayan dosyalar silindi (botla 19 bölüm × 2 mod oynatılıp hiç istenmeyenler bulundu): ORIG_SOUNDS ile değişen eski sesler (heart, die, step*, punch*, splash, seesaw, land, climb, bottle_throw, music_menu/game_start/kidnapped/spinach/sinking), music_level1-3, music_clear1-3 ve 19, barrel*, bluto_crouch, note_balloon, beacon_glow, aurora_glow, ladder_rung, popeye_dizzy, ic_play/ic_home/ic_restart, w_btn, w_tag, nunito 700 fontları, android-ayar/__pycache__.
- Ölü kod: aurora ışığı, floodRect/floodWaves.
- PNG'ler (sprites + ui) kayıpsıza yakın 256 renk palete indirildi (libimagequant): 9.4 MB → 4.2 MB. www toplam 31 MB → 22 MB.
- Yeni görsel eklerken: aynı sıkıştırma istenirse imagequant ile (min_quality 75).

## Değişiklik Notu (v0.088)
- Toplama sesi (Safinaz'ın attığı her şey, tüm bölümler): kullanıcının verdiği ses → orig_heart.mp3 (sfx_heart / sfx_heart2).

## Değişiklik Notu (v0.087)
- SNES müzikleri geri alındı: bölüm müzikleri v0.084'teki hâline döndü (key10-12 yine music_level1/2/3).
- Kaybetme ekranı: BENİ KURTAR kartı küçük (440 → 290) ve TRY AGAIN'in altında (y 650).

## Değişiklik Notu (v0.086)
- SNES müzikleri bütün bölümlere en uygun yere: key4 Field, key5 (karlı, kulübe) House 1, key6 Castle, key7 Woods, key8 (su altı) Cave, key9 Map Screen, key10 Desert, key11 House 2, key13 (su yükselen) Water, key20 (boss) Boss Battle. key12 eski müziğine döndü (music_level3). SNES müziği olmayanlar: key12, 14, 15, 16, 17, 18 (+ ilk 3 orijinal).
- Gizli bölüm atlama (bindSecretSkip): boş ekrana 3 dokunuş + 3 sağa kaydırma (5 sn içinde), düğmeler sayılmaz; sonraki bölümün kilidi de açılır.

## Değişiklik Notu (v0.085)
- Gemini bölümlerine SNES "Popeye: Ijiwaru Majo Sea Hag no Maki" müzikleri (sonundaki sönme kesildi, mono 64k): key4 deniz feneri = Field, key5 karlı = Cave, key6 volkan kalesi = Castle, key7 orman = Woods, key8 su altı = Water, key9 zeplin = Map Screen, key10 çöl = Desert, key11 lunapark = House 2, key12 uzay = House 1. key10-12 musicKey artık music_level10/11/12 (MUSIC_LAZY'ye eklendi).
- Boss Battle henüz kullanılmadı (key20 boss bölümü için öneri).

## Değişiklik Notu (v0.084)
- syncMusic her karede çağrıldığı için sahne bitince giriş/kaçırma müziği kesiliyordu: introMusicOn + introSnd ile bölüm müziği giriş müziği bitene kadar bekler (ıspanak vb. araya girer; müzik durdurulursa bekleme biter).

## Değişiklik Notu (v0.083)
- 3. bölüm kaçırma sahnesi 5 sn (k = 5000/3500). Sahne bitince oyun başlar; kaçırma müziği sonuna kadar çalar, bölüm müziği o bitince başlar.

## Değişiklik Notu (v0.082)
- 3. bölüm kaçırma sahnesi kaçırma müziği süresine yayılır (akbaba 2000/1500 ms × k, k = müzik/3.5 sn, en çok 2.2); oyun ve bölüm müziği hem sahne hem müzik bitince başlar.

## Değişiklik Notu (v0.081)
- Giriş (başlangıç) müziği açılış sahnesi olan her bölümde çalar (sadece oyun başında değil); sahne müzik boyunca sürer.

## Değişiklik Notu (v0.080)
- Normal mod şişe: seri 3 şişe, şişeler arası 0.72 sn (zor 0.36), seriler arası 10-16 sn (zor 5-8).
- Açılış sahnesi başlangıç müziği boyunca yayılır (müzik süresi - 0.3 sn, 6-10 sn arası; müzik yoksa 6.5 sn). Sahne bitince oyun başlar; bölüm müziği başlangıç müziği bitince gelir.

## Değişiklik Notu (v0.079)
- v0.078'deki Kabasakal yön değişikliği geri alındı: görseller sola bakıyor, setFacing = setScale(-facing*base) (oyunda doğruydu). Açılış sahnesinde bluto_love_0 / bluto_punchup_0 ölçek +1 (sola bakar).

## Değişiklik Notu (v0.078)
- Kabasakal görselleri sağa bakıyor: BlutoEnemy.setFacing artık setScale(facing*base) (eskiden ters, geri geri yürüyordu).
- Açılış: Popeye solda (playerSpawn x 380), Kabasakal hep üst katlarda başlar (key 15: 1150,392; key 18: 1150,465); sahne sonunda zıplayıp bir alt kata iner.
- Zorluk: window.Mode ('normal' varsayılan / 'hard', localStorage popeye_mode). PLAY → cam panelde ← → ile seçim, BAŞLA. Zor = eski davranış. Normal: Kabasakal ara ara durup sağa sola bakar; oyuncuyu aynı katta görünce önce bakınır (1.1 sn) sonra gelir (hız %85, başka kattayken %55); 5 sn başka kattaysa bakınıp oyuncunun katına atlar. Ispanak iki modda aynı.
- Şişe: aynı katta ve oyuncuya dönükken 5'li seri (her biri ~0.3 sn atış animasyonu: punchup_1 + throw_0), seri bitince 5-8 sn bekler. Seri başlayınca oyun müziği durur, music_bottle (kullanıcının verdiği "Bottle Throw", 10.65 sn döngü) çalar; seri bitip havada şişe kalmayınca 0.9 sn sonra susar, oyun müziği devam eder.
- Kırılma görseli olmayan mermiler (kuru kafa, büyü dalgası) vurulunca 4 parçaya ayrılıp savrulur.

## Değişiklik Notu (v0.077)
- Açılış sahnesi: Kabasakal hep sola bakar (kalbi sola), Popeye sağa (çiçeği sağa). Kabasakal'ın solda başladığı bölümlerde (key 1,4,5,7,8) blutoSpawn sağa alındı (aynı kat). Bluto ekran dışındaysa (key 20) sahne yok, sadece balon.

## Değişiklik Notu (v0.076)
- Bölüm seçme: başlık yazısı cam plakanın ortasında (y 52); Layout.setup ile geniş ekranda yanlar dolu (siyah boşluk yok).

## Değişiklik Notu (v0.075)
- Eski Unity oyunundaki (badfatboy.cs badboyloveshow) açılış sahnesi: GameScene.playLoveIntro. Kaçırma sahnesi olan bölüm hariç her bölüm başında (~4.5 sn): bluto_love_0 + kalp → popeye_win_0 (çiçekli) → Safinaz balonu + kırık kalp, Safinaz Popeye'ye döner → bluto_punchup_0 + zıplama → normale döner. introLock hem sahne hem başlangıç müziği bitince açılır; sahne 3. kareden sonra başlar.

## Değişiklik Notu (v0.074)
- Bütün arayüz cam tarzı (aynı dosya adlarının üstüne yazıldı): ic_* simgeler, badge_*, medal_popeye (çapa+kalp can), w_lock (altın kilit), panel_board, btn_green/btn_red/w_btn (cam hap düğme, 3.2:1'e uzatıldı), w_frame (altın cam çerçeve), w_banner, w_tag, bubble, card_speed/card_saveme (sarı cam kart: solda simge yuvası, sağda oynat). Yeni: g_bar (ıspanak süresi cam tüpü).
- AD_CARDS: {img, x, y, h} ile kart yuvasına simge (hız: badge_x2, kurtar: badge_life).
- Kalp alma eski oyundaki gibi: Popeye'nin bütün vücut kutusu (getBounds) + nesne yarıçapı.
- Ispanak müziği eski oyunun ispanak.mp3'ü (music_orig_spinach.mp3).

## Değişiklik Notu (v0.073)
- Dokunmatik düğmeler saydam cam kubbe + füme kabartma simge (btn_*.png, basılı btn_*_p.png). Ahşap düğmeler kaldırıldı.

## Değişiklik Notu (v0.072)
- Dokunmatik düğmeler büyüdü: window.TOUCH_SIZE {dir:150, punch:165} (eski 88/96). Sol alt ← →, sağ altta ↑ ↓ sütunu + en sağda yumruk.

## Değişiklik Notu (v0.071)
- 16. sıradaki bölüm (key 19) LEVEL_ORDER'dan çıkarıldı: oyun 19 bölüm. Progress.unlocked toplamla sınırlı.

## Değişiklik Notu (v0.070)
- Tam ekran düğmesi sol üstte (oyun + menü); ıspanak çubuğu x 70'e kaydı.
- 5. bölüm fener ışığı: sert halka/çizgi yok, yumuşak gradyan dokular (bl_glow, bl_beam).
- 6. bölüm karanlık: sarı noktalar kalktı; mermi ve nesneler karanlığın üstünde kendileri görünür (depth 48).
- 7. bölüm (key 5): kutup ışığı görseli kaldırıldı; FrostHouse — tepedeki ev aşağıdan yukarı kristal buzla kaplanır (l5_ice_house.png, frostHouse tanımı).
- ACELE ET süresi (itemSinkSec) 5.5 → 11; ıspanak süresi 6 → 12.
- 8. bölüm lunapark: itemFloorY 598 (düşen nesne iskele hizasında yüzer).
- Cadı attığı yöne bakıyor.
- 9. bölüm (key 6): katlar -50..1330 (THRU, karşıdan çıkış); kenar duvarları önde (frontLayers l6_wall_l/r).
- 10. bölüm fabrika: konserve pres ile yok olmuyor; bant ucunda alt banda iner, onun ucunda üste çıkar (döngü). Bantta kalma süresi: itemFloatSec sakin + itemSinkSec uyarı, sonra kaybolur.
- 12. bölüm rüzgâr (key 17): itemXRange [140,1120]; sol altta Wimpy tahterevallisi (targetY 260, airSpeed 2.4); stopL/stopR kat uçları (alt kat iki uç, orta ve üst sağ uç); trabzanlar önde (l17_rail_top/mid). Ortak: frontLayers, stopL/stopR, itemXRange, itemFloorY.

## Değişiklik Notu (v0.069)
- 5. bölüm (key 4, Deniz Feneri): fener ışığı kodla (window.BeaconLight, scenes.js). Toplanan oranla yumuşakça büyür: çekirdek, saçılan sarı hale, sağa-sola süpüren dönen huzme, ışın çizgileri, toz parıltıları, ekranı ısıtan ADD sarı ton. Eski üçgen huzme + beacon_glow görseli kullanılmıyor.

## Değişiklik Notu (v0.068)
- ImgButton yazısına padding: DEVAM/MENÜ harf kenarları kesilmiyor.
- 6. bölüm (blackout): Kabasakal'ın kırmızı gözleri sprite ölçüsünden (displayHeight*0.835 yukarı), sadece karanlıkta; ışığa girince söner.
- Bölüm seçimi: karartma 0.8 → 0.4; kilitli bölümler renkli, sadece kilit (54 → 40 px).
- Dokunmatik düğmeler ahşap (btn_*.png), basılı hâli btn_*_p.png.

## Değişiklik Notu (v0.067)
- Su basan bölüm (key 13): su yükselme hızı 1/3 (riseRate 7.2 → 2.4).
- Arkadaki koyu dalga kaldırıldı; suyun üstü sadece beyaz yüzey çizgisi (WaterSurface.surfaceAt).
- Boğulma = oyuncu beyaz çizginin altına inince.
- Olive'in attığı nesneler bu bölümde batmaz; beyaz çizginin üstünde yüzer, suyla yükselir.

