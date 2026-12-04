// Toplanan nesne türleri tablosu (veri odaklı): yeni tür = buraya yeni satır.
window.COLLECTIBLE_TYPES = {
  heart: {
    textures: ['heart_0'],
    anim: 'heart_float',
    hudIcon: 'heart_0',
    dropSize: 17,
    slotSize: 24,
    color: '#ff6b81',
    catchKey: 'catch',
    breakEffect: 'heart'
  },
  note: {
    textures: ['note_0', 'note_1', 'note_2'],
    anim: null,
    hudIcon: 'note_0',
    dropSize: 24,
    slotSize: 26,
    color: '#70a1ff',
    catchKey: 'catchNotes',
    breakEffect: 'splash'
  },
  letter: {
    textures: ['letter_H', 'letter_E', 'letter_L', 'letter_P'],
    sequential: true,
    anim: null,
    hudIcon: 'letter_H',
    dropSize: 26,
    slotSize: 26,
    color: '#ffd32a',
    catchKey: 'catchHelp',
    breakEffect: 'splash'
  },
  star: {
    textures: ['star_0', 'star_1', 'star_2'],
    anim: null,
    hudIcon: 'star_0',
    dropSize: 26,
    slotSize: 22,
    color: '#ffd32a',
    catchKey: 'catchStars',
    breakEffect: 'splash'
  },
  ice: {
    textures: ['ice_0', 'ice_1', 'ice_2'],
    anim: null,
    hudIcon: 'ice_0',
    dropSize: 26,
    slotSize: 26,
    color: '#70e1ff',
    catchKey: 'catchIce',
    breakEffect: 'splash'
  },
  gem: {
    textures: ['gem_0', 'gem_1', 'gem_2'],
    anim: null,
    hudIcon: 'gem_0',
    dropSize: 26,
    slotSize: 26,
    color: '#ff6b81',
    catchKey: 'catchGems',
    breakEffect: 'splash'
  },
  flower: {
    textures: ['flower_0', 'flower_1', 'flower_2'],
    anim: null,
    hudIcon: 'flower_0',
    dropSize: 26,
    slotSize: 26,
    color: '#ff9ff3',
    catchKey: 'catchFlowers',
    breakEffect: 'splash'
  },
  pearl: {
    textures: ['pearl_0', 'pearl_1', 'pearl_2'],
    anim: null,
    hudIcon: 'pearl_0',
    dropSize: 25,
    slotSize: 25,
    color: '#70e1ff',
    catchKey: 'catchPearls',
    breakEffect: 'splash'
  },
  gear: {
    textures: ['gear_0', 'gear_1', 'gear_2'],
    anim: null,
    hudIcon: 'gear_0',
    dropSize: 26,
    slotSize: 26,
    color: '#ffd32a',
    catchKey: 'catchGears',
    breakEffect: 'splash'
  },
  egypt: {
    textures: ['egypt_0', 'egypt_1', 'egypt_2'],
    anim: null,
    hudIcon: 'egypt_0',
    dropSize: 26,
    slotSize: 26,
    color: '#ffd32a',
    catchKey: 'catchEgypt',
    breakEffect: 'splash'
  },
  carnival: {
    textures: ['carnival_0', 'carnival_1', 'carnival_2'],
    anim: null,
    hudIcon: 'carnival_0',
    dropSize: 26,
    slotSize: 26,
    color: '#ff6b81',
    catchKey: 'catchCarnival',
    breakEffect: 'splash'
  },
  space: {
    textures: ['space_0', 'space_1'],
    anim: null,
    hudIcon: 'space_0',
    dropSize: 26,
    slotSize: 26,
    color: '#2ed573',
    catchKey: 'catchSpace',
    breakEffect: 'splash'
  },
  pump: {
    textures: ['pump_part_0', 'pump_part_1'],
    anim: null,
    hudIcon: 'pump_part_0',
    dropSize: 28,
    slotSize: 26,
    color: '#38bdf8',
    catchKey: 'catchPump',
    breakEffect: 'splash'
  },
  bulb: {
    textures: ['bulb_drop_0'],
    anim: null,
    hudIcon: 'bulb_drop_0',
    dropSize: 28,
    slotSize: 26,
    color: '#fde047',
    catchKey: 'catchBulbs',
    breakEffect: 'splash'
  },
  ferris: {
    textures: ['ferris_bulb_0', 'ferris_bulb_1'],
    anim: null,
    hudIcon: 'ferris_bulb_0',
    dropSize: 28,
    slotSize: 26,
    color: '#ff6b81',
    catchKey: 'catchFerris',
    breakEffect: 'splash'
  },
  can: {
    textures: ['spinach_can'],
    anim: null,
    hudIcon: 'spinach_can',
    dropSize: 28,
    slotSize: 26,
    color: '#2ed573',
    catchKey: 'catchCans',
    breakEffect: 'splash'
  },
  wind: {
    textures: ['wind_gust'],
    anim: null,
    hudIcon: 'wind_gust',
    dropSize: 28,
    slotSize: 26,
    color: '#38bdf8',
    catchKey: 'catchWind',
    breakEffect: 'splash'
  },
  tube: {
    textures: ['lab_tube'],
    anim: null,
    hudIcon: 'lab_tube',
    dropSize: 30,
    slotSize: 26,
    color: '#4ade80',
    catchKey: 'catchTubes',
    breakEffect: 'splash'
  },
  train: {
    textures: ['train_star'],
    anim: null,
    hudIcon: 'train_star',
    dropSize: 28,
    slotSize: 26,
    color: '#ffd32a',
    catchKey: 'catchTrain',
    breakEffect: 'splash'
  }
};

// Orijinal 1982 Nintendo Popeye bölüm sırası:
// 1 = Liman (kalpler), 2 = Sokak/Bina (müzik notaları + Wimpy tahterevalli + Swee'Pea),
// 3 = Gemi (H-E-L-P harfleri + merdiven inşası + Akbaba Bernard kaçırma sahnesi).
window.LEVEL_DATA = {
  1: {
    bgKey: 'bg_level1',
    // Orijinal Popeye (NES) bölüm ve bölüm sonu müziği; olay sesleri sounds.js ORIG_SOUNDS ile her bölümde orijinal
    musicKey: 'music_orig_stage1',
    clearMusicKey: 'music_orig_clear1',
    handrailsKey: 'l1_handrails',
    collectibleType: 'heart',
    collectionMode: 'slots',
    waterY: 655,
    oliveY: 227,                 // v0.024: ipin üstünde yürür, iki binanın arasında kalır (ip 323..975)
    oliveBounds: [345, 952],
    playerSpawn: { x: 380, y: 621 },
    blutoSpawn: { x: 980, y: 525 },   // v0.077: açılışta sağda (Popeye solda)
    punchBag: { x: 935, y: 226 },  // en üst zincir ipin üstüne taşmaz
    bucket: { x: 640, y: 222 },    // kova düğümü yeşil ipi tam kapatır
    hasHag: false,
    hasVulture: false,
    // Ispanak yerleri: sol kenardaki iki direğin üstü (arka plandan ölçüldü). Varsa Olive ıspanak atmaz.
    spinachSpots: [{ x: 60, y: 398 }, { x: 60, y: 502 }],
    heartSlots: [
      { x: 93, y: 150 }, { x: 155, y: 150 }, { x: 217, y: 150 }, { x: 278, y: 150 },
      { x: 93, y: 177 }, { x: 155, y: 177 }, { x: 217, y: 177 }, { x: 278, y: 177 },
      { x: 93, y: 202 }, { x: 155, y: 202 }, { x: 217, y: 202 }, { x: 278, y: 202 }
    ],
    platforms: [
      { id: 'f4_L', y: 324, x1: -50, x2: 325 },
      { id: 'f4_R', y: 324, x1: 995, x2: 1330 },
      { id: 'f3',   y: 421, x1: -50, x2: 1330 },
      { id: 'f2',   y: 525, x1: -50, x2: 1330 },
      { id: 'f1',   y: 621, x1: -50, x2: 1330 }
    ],
    ladders: [
      { xTop: 108, yTop: 324, xBot: 205, yBot: 421 },
      { xTop: 108, yTop: 421, xBot: 205, yBot: 525 },
      { xTop: 108, yTop: 525, xBot: 205, yBot: 621 },
      { xTop: 1172, yTop: 324, xBot: 1075, yBot: 421 },
      { xTop: 1172, yTop: 421, xBot: 1075, yBot: 525 },
      { xTop: 1172, yTop: 525, xBot: 1075, yBot: 621 },
      { xTop: 632, yTop: 421, xBot: 632, yBot: 525 },
      { xTop: 575, yTop: 525, xBot: 488, yBot: 621 },
      { xTop: 706, yTop: 525, xBot: 796, yBot: 621 }
    ]
  },
  2: {
    // Orijinal 2. bölüm: Sokak / Bina (eski level3.jpg). Müzik notaları toplanır, porte (nota çizgisi) dolar.
    bgKey: 'bg_level3',
    // Orijinal Popeye (NES) bölüm ve bölüm sonu müziği; olay sesleri sounds.js ORIG_SOUNDS ile her bölümde orijinal
    musicKey: 'music_orig_stage2',
    clearMusicKey: 'music_orig_clear2',
    collectibleType: 'note',
    collectionMode: 'staff',
    staffPos: { x: 640, y: 104, width: 500 },   // v0.052: görsel oranında (860x183), eskisi 760x96 basık ve çok genişti
    waterY: 655,
    oliveY: 195,
    oliveBounds: [160, 950],
    playerSpawn: { x: 380, y: 635 },
    blutoSpawn: { x: 650, y: 430 },
    seesaw: { x: 115, y: 635, targetY: 320, wimpy: true },
    sweepea: { x: 115, y: 318 },   // tahterevalliden fırlayınca ulaşılan üst balkonda Swee'Pea bonusu
    hasHag: true,
    hasVulture: false,
    heartSlots: [
      // Sol anahtarından (x~390..455) sonra başlar, 12 nota eşit aralık (35.6 px)
      { x: 478, y: 108 }, { x: 514, y: 100 }, { x: 549, y: 106 }, { x: 585, y: 96 },
      { x: 620, y: 104 }, { x: 656, y: 98 }, { x: 692, y: 108 }, { x: 727, y: 96 },
      { x: 763, y: 104 }, { x: 798, y: 100 }, { x: 834, y: 108 }, { x: 870, y: 98 }
    ],
    // Ispanak: sol pencerenin pervazı (2. ve 1. kat)
    spinachSpots: [{ x: 252, y: 402 }, { x: 252, y: 504 }],
    platforms: [
      { id: 'f3',  y: 320, x1: 20,  x2: 585 },
      // v0.041: ortadaki boşluk (512..602) eklendi
      { id: 'f2a', y: 430, x1: -50, x2: 512 },   // THRU sol kat
      { id: 'f2b', y: 430, x1: 602, x2: 1330 },  // THRU sağ kat
      { id: 'f1',  y: 535, x1: 200, x2: 1260 },
      { id: 'f0',  y: 635, x1: -50, x2: 1330 }   // Alt rıhtım (sol/sağ geçiş)
    ],
    ladders: [
      { xTop: 340, yTop: 320, xBot: 340, yBot: 430 },
      { xTop: 340, yTop: 535, xBot: 340, yBot: 635 },
      { xTop: 790, yTop: 535, xBot: 790, yBot: 635 },
      { xTop: 1232, yTop: 430, xBot: 1127, yBot: 535 },
      { xTop: 1226, yTop: 535, xBot: 1126, yBot: 635 }
    ]
  },
  3: {
    // Orijinal 3. bölüm: Gemi (v0.042 yeni görsel + 3 şeffaf katman: l3_top_rail, l3_handrails, l3_ladder_piece)
    bgKey: 'bg_level2',
    // Orijinal Popeye (NES) bölüm ve bölüm sonu müziği; olay sesleri sounds.js ORIG_SOUNDS ile her bölümde orijinal
    musicKey: 'music_orig_stage3',
    clearMusicKey: 'music_orig_clear3',
    handrailsKey: 'l3_handrails',
    topRailKey: 'l3_top_rail',
    ladderPiecePos: { x: 590, y: 188, w: 93, h: 206 },
    collectibleType: 'letter',
    collectionMode: 'ladder',
    hasKidnapIntro: true,
    rescueLadder: { xTop: 641, yTop: 192, xBot: 641, yBot: 425 },
    // Kayan platform: f3a ile f3b arasındaki boşlukta; binince karşı tarafa taşır (inip tekrar binince geri döner)
    mover: { y: 324, w: 62, h: 17, top: 321, xLeft: 629, xRight: 799, speed: 120 },   // h = yandaki kirişin kalınlığı (321..337)
    waterY: 648,
    oliveY: 192,
    oliveBounds: [475, 975],
    playerSpawn: { x: 641, y: 615 },
    blutoSpawn: { x: 450, y: 425 },
    hasHag: true,
    hasVulture: true,
    heartSlots: [],
    // Ispanak: sağdaki iki siyah direğin (bollard) üstü
    spinachSpots: [{ x: 1173, y: 392 }, { x: 1176, y: 495 }],
    platforms: [
      { id: 'f4_top', y: 192, x1: 452, x2: 1002 }, // Olive'in tepesi (tepe korkuluğu l3_top_rail önünde durur)
      { id: 'f3a',    y: 324, x1: 310, x2: 598 },
      { id: 'f3b',    y: 324, x1: 830, x2: 1114 },
      { id: 'f2a',    y: 425, x1: 270, x2: 750 },
      { id: 'f2b',    y: 425, x1: 830, x2: 1200 },
      { id: 'f1a',    y: 528, x1: -50, x2: 412 },  // THRU sol uç
      { id: 'f1b',    y: 528, x1: 510, x2: 1330 }, // Orta köprü + THRU sağ uç
      { id: 'f0',     y: 615, x1: 350, x2: 1015 }  // En alt su-üstü ahşap gemi tabanı
    ],
    ladders: [
      // Orta üst ip merdiven (y=192..425) başlangıçta yok; 12 H-E-L-P harfi toplanınca açılır!
      { xTop: 641, yTop: 425, xBot: 641, yBot: 528 },
      { xTop: 413, yTop: 324, xBot: 325, yBot: 425 },
      { xTop: 265, yTop: 425, xBot: 175, yBot: 528 },
      { xTop: 295, yTop: 528, xBot: 383, yBot: 615, autoEnter: -1 },
      { xTop: 1038, yTop: 324, xBot: 1131, yBot: 425 },
      { xTop: 1056, yTop: 425, xBot: 1149, yBot: 528 },
      { xTop: 1037, yTop: 528, xBot: 949, yBot: 615, autoEnter: 1 }
    ]
  },
  4: {
    // v0.052 Ekstra 4. Bölüm: Deniz Feneri (Lighthouse Harbor)
    // Safinaz yıldız kristalleri atar; toplandıkça 12 enerji lambası yanar ve fener projektörü parlar.
    // Özel mekanik: Altın Gemi Çanı (bell) — yumruk atınca şok dalgası tüm mermileri patlatır, Kabasakal'ı 5 sn sersemletir.
    bgKey: 'bg_level4',
    handrailsKey: 'l4_handrails',
    topRailKey: 'l4_top_rail',
    collectibleType: 'star',
    collectionMode: 'beacon',
    beacon: { x: 640, y: 126 },
    bell: { x: 865, y: 215, cooldown: 18, stunSec: 5 },
    waterY: 640,
    oliveY: 186,
    oliveBounds: [576, 706],
    playerSpawn: { x: 380, y: 590 },
    blutoSpawn: { x: 940, y: 428 },   // v0.077: açılışta sağda (Popeye solda)
    hasHag: true,
    hasVulture: true,
    spinachSpots: [{ x: 432, y: 562 }, { x: 848, y: 562 }],
    // Üst köprüde 6 sol + 6 sağ fener enerji lambası yuvası (başta bulb_off, toplandıkça bulb_on)
    heartSlots: [
      { x: 376, y: 248 }, { x: 412, y: 248 }, { x: 448, y: 248 },
      { x: 484, y: 248 }, { x: 520, y: 248 }, { x: 556, y: 248 },
      { x: 724, y: 248 }, { x: 760, y: 248 }, { x: 796, y: 248 },
      { x: 832, y: 248 }, { x: 868, y: 248 }, { x: 904, y: 248 }
    ],
    platforms: [
      { id: 'f3', y: 274, x1: 350, x2: 930 },
      { id: 'f2', y: 428, x1: -50, x2: 1330 },   // THRU orta iskele
      { id: 'f1', y: 590, x1: -50, x2: 1330 }    // THRU alt su-üstü iskele
    ],
    ladders: [
      { xTop: 354, yTop: 274, xBot: 192, yBot: 428 },
      { xTop: 926, yTop: 274, xBot: 1088, yBot: 428 },
      { xTop: 105, yTop: 428, xBot: 256, yBot: 590 },
      { xTop: 1175, yTop: 428, xBot: 1024, yBot: 590 },
      { xTop: 640, yTop: 428, xBot: 640, yBot: 590 }
    ]
  },
  5: {
    // v0.054 Ekstra 5. Bölüm: Buzul Liman / Kutup Işıkları (Arctic Frozen Harbor)
    // Safinaz buz kristalleri atar; toplandıkça 12 yuva dolup kutup ışıkları parlar.
    // Özel mekanik: Buz Çapası (frostLever) — yumruk atınca buz dalgası tüm düşmanları 6 sn dondurur.
    bgKey: 'bg_level5',
    collectibleType: 'ice',
    collectionMode: 'aurora',
    // v0.070: üstteki kutup ışığı görseli kaldırıldı; toplandıkça tepedeki ev aşağıdan yukarı kristal buzla kaplanır
    frostHouse: { x: 470, y: 0, w: 350, h: 215 },
    frostLever: { x: 468, y: 318, cooldown: 20, freezeSec: 6 },
    waterY: 648,
    oliveY: 222,
    oliveBounds: [410, 910],
    playerSpawn: { x: 380, y: 604 },
    blutoSpawn: { x: 930, y: 472 },   // v0.077: açılışta sağda (Popeye solda)
    hasHag: true,
    hasHagAlways: true,
    hasVulture: false,
    spinachSpots: [{ x: 560, y: 446 }, { x: 895, y: 325 }],
    heartSlots: [
      { x: 92, y: 122 }, { x: 146, y: 112 }, { x: 200, y: 122 }, { x: 254, y: 112 }, { x: 308, y: 122 }, { x: 362, y: 112 },
      { x: 918, y: 112 }, { x: 972, y: 122 }, { x: 1026, y: 112 }, { x: 1080, y: 122 }, { x: 1134, y: 112 }, { x: 1188, y: 122 }
    ],
    platforms: [
      { id: 'f4',  y: 222, x1: 392, x2: 932 },
      { id: 'f3a', y: 350, x1: 205, x2: 525 },
      { id: 'f3b', y: 350, x1: 742, x2: 1128 },
      { id: 'f2',  y: 472, x1: -50, x2: 1330 },
      { id: 'f1',  y: 604, x1: -50, x2: 1330 }
    ],
    ladders: [
      { xTop: 396, yTop: 222, xBot: 282, yBot: 350 },
      { xTop: 928, yTop: 222, xBot: 1044, yBot: 350 },
      { xTop: 208, yTop: 350, xBot: 94, yBot: 472 },
      { xTop: 72, yTop: 472, xBot: 194, yBot: 604 },
      { xTop: 1206, yTop: 472, xBot: 1084, yBot: 604 },
      { xTop: 640, yTop: 472, xBot: 640, yBot: 604 }
    ]
  },
  6: {
    // v0.054 Ekstra 6. Bölüm (Final): Cadı'nın Korsan Kalesi / Volkanik Ada
    // Safinaz korsan mücevherleri atar; 12 yuva dolunca ortadaki hazine sandığı açılır.
    // Özel mekanik: Korsan Topu (cannon) — yumruk atınca gülle fırlatır, mermileri ezer, Kabasakal'ı suya uçurur.
    bgKey: 'bg_level6',
    collectibleType: 'gem',
    collectionMode: 'chest',
    chestPos: { x: 640, y: 330 },
    cannon: { x: 375, y: 470, dir: 1, cooldown: 15 },
    waterY: 652,
    oliveY: 186,
    oliveBounds: [365, 915],
    playerSpawn: { x: 380, y: 616 },
    blutoSpawn: { x: 860, y: 472 },
    hasHag: true,
    hasHagAlways: true,
    hasVulture: true,
    spinachSpots: [{ x: 112, y: 444 }, { x: 1168, y: 444 }],
    heartSlots: [
      { x: 112, y: 266 }, { x: 158, y: 266 }, { x: 204, y: 266 }, { x: 250, y: 266 }, { x: 296, y: 266 }, { x: 342, y: 266 },
      { x: 938, y: 266 }, { x: 984, y: 266 }, { x: 1030, y: 266 }, { x: 1076, y: 266 }, { x: 1122, y: 266 }, { x: 1168, y: 266 }
    ],
    platforms: [
      // v0.070: kenardan düşme yok; duvarın arkasından geçip karşı taraftan çıkar (THRU)
      { id: 'f3', y: 332, x1: -50, x2: 1330 },
      { id: 'f2', y: 472, x1: -50, x2: 1330 },
      { id: 'f1', y: 616, x1: -50, x2: 1330 }
    ],
    // Oyuncunun önünde duran katmanlar (x, en; tam boy): kenar duvarlarının arkasından geçilir
    frontLayers: [{ key: 'l6_wall_l', x: 0, w: 60 }, { key: 'l6_wall_r', x: 1220, w: 60 }],
    ladders: [
      { xTop: 192, yTop: 332, xBot: 318, yBot: 472 },
      { xTop: 1088, yTop: 332, xBot: 962, yBot: 472 },
      { xTop: 162, yTop: 472, xBot: 288, yBot: 616 },
      { xTop: 1118, yTop: 472, xBot: 992, yBot: 616 },
      { xTop: 640, yTop: 332, xBot: 640, yBot: 616 }
    ]
  },
  7: {
    // v0.056 Ekstra 7. Bölüm: Tropikal Orman / Ağaç Evi Köprüleri
    // Safinaz çiçek/ananas atar; 12 yuva doldukça üstteki dev lotus çiçeği açar.
    // Özel mekanik: Tamtam Davulu (bongo) — yumrukla mermileri patlatır + 4 sn mini güç verir.
    bgKey: 'bg_level7',
    collectibleType: 'flower',
    collectionMode: 'emblem',
    emblem: { x: 640, y: 98, key: 'lotus_glow', spin: false },
    bongo: { x: 640, y: 354, cooldown: 18, powerSec: 4 },
    waterY: 656,
    oliveY: 224,
    oliveBounds: [460, 820],
    playerSpawn: { x: 380, y: 622 },
    blutoSpawn: { x: 930, y: 486 },   // v0.077: açılışta sağda (Popeye solda)
    hasHag: true,
    hasVulture: true,
    spinachSpots: [{ x: 420, y: 460 }, { x: 860, y: 460 }],
    heartSlots: [
      { x: 112, y: 120 }, { x: 162, y: 120 }, { x: 212, y: 120 }, { x: 262, y: 120 }, { x: 312, y: 120 }, { x: 362, y: 120 },
      { x: 918, y: 120 }, { x: 968, y: 120 }, { x: 1018, y: 120 }, { x: 1068, y: 120 }, { x: 1118, y: 120 }, { x: 1168, y: 120 }
    ],
    platforms: [
      { id: 'f4', y: 224, x1: 445, x2: 835 },
      { id: 'f3', y: 356, x1: 278, x2: 1002 },
      { id: 'f2', y: 486, x1: -50, x2: 1330 },
      { id: 'f1', y: 622, x1: -50, x2: 1330 }
    ],
    ladders: [
      { xTop: 452, yTop: 224, xBot: 328, yBot: 356 },
      { xTop: 828, yTop: 224, xBot: 952, yBot: 356 },
      { xTop: 282, yTop: 356, xBot: 162, yBot: 486 },
      { xTop: 998, yTop: 356, xBot: 1118, yBot: 486 },
      { xTop: 140, yTop: 486, xBot: 268, yBot: 622 },
      { xTop: 1140, yTop: 486, xBot: 1012, yBot: 622 },
      { xTop: 640, yTop: 486, xBot: 640, yBot: 622 }
    ]
  },
  8: {
    // v0.056 Ekstra 8. Bölüm: Batık Atlantis Tapınağı
    // Safinaz inciler atar; 12 yuva doldukça Poseidon üç dişli mızrağı parlar.
    // Özel mekanik: Su Geyser Vanası (geyser) — yumrukla Kabasakal'ı nakavt eder ve mermileri temizler.
    bgKey: 'bg_level8',
    collectibleType: 'pearl',
    collectionMode: 'emblem',
    emblem: { x: 640, y: 104, key: 'trident_glow', spin: false },
    geyser: { x: 640, y: 304, cooldown: 18 },
    waterY: 660,
    oliveY: 168,
    oliveBounds: [440, 840],
    playerSpawn: { x: 380, y: 626 },
    blutoSpawn: { x: 930, y: 464 },   // v0.077: açılışta sağda (Popeye solda)
    hasHag: true,
    hasHagAlways: true,
    hasVulture: false,
    spinachSpots: [{ x: 372, y: 438 }, { x: 908, y: 438 }],
    heartSlots: [
      { x: 245, y: 115 }, { x: 285, y: 115 }, { x: 325, y: 115 }, { x: 365, y: 115 }, { x: 405, y: 115 }, { x: 445, y: 115 },
      { x: 835, y: 115 }, { x: 875, y: 115 }, { x: 915, y: 115 }, { x: 955, y: 115 }, { x: 995, y: 115 }, { x: 1035, y: 115 }
    ],
    platforms: [
      { id: 'f4', y: 168, x1: 420, x2: 860 },
      { id: 'f3', y: 306, x1: -50, x2: 1330 },
      { id: 'f2', y: 464, x1: -50, x2: 1330 },
      { id: 'f1', y: 626, x1: -50, x2: 1330 }
    ],
    ladders: [
      { xTop: 424, yTop: 168, xBot: 300, yBot: 306 },
      { xTop: 856, yTop: 168, xBot: 980, yBot: 306 },
      { xTop: 112, yTop: 306, xBot: 266, yBot: 464 },
      { xTop: 1168, yTop: 306, xBot: 1014, yBot: 464 },
      { xTop: 78, yTop: 464, xBot: 224, yBot: 626 },
      { xTop: 1202, yTop: 464, xBot: 1056, yBot: 626 },
      { xTop: 640, yTop: 464, xBot: 640, yBot: 626 }
    ]
  },
  9: {
    // v0.056 Ekstra 9. Bölüm (Büyük Final): Gökyüzü Zeplini
    // Safinaz altın çarklar atar; 12 yuva doldukça zeplin çekirdek çarkı parlayarak döner.
    // Özel mekanik: Buhar Vanası (steamValve) — yumrukla tüm düşmanları 6 sn dondurur + mermileri yok eder.
    bgKey: 'bg_level9',
    collectibleType: 'gear',
    collectionMode: 'emblem',
    emblem: { x: 640, y: 175, key: 'gear_0', spin: true },
    steamValve: { x: 465, y: 454, cooldown: 16, stunSec: 6 },
    waterY: 654,
    oliveY: 282,
    oliveBounds: [365, 915],
    playerSpawn: { x: 380, y: 616 },
    blutoSpawn: { x: 840, y: 486 },
    hasHag: true,
    hasHagAlways: true,
    hasVulture: true,
    spinachSpots: [{ x: 140, y: 458 }, { x: 1140, y: 458 }],
    heartSlots: [
      { x: 92, y: 205 }, { x: 136, y: 205 }, { x: 180, y: 205 }, { x: 224, y: 205 }, { x: 268, y: 205 }, { x: 312, y: 205 },
      { x: 968, y: 205 }, { x: 1012, y: 205 }, { x: 1056, y: 205 }, { x: 1100, y: 205 }, { x: 1144, y: 205 }, { x: 1188, y: 205 }
    ],
    platforms: [
      { id: 'f3a', y: 356, x1: 0, x2: 332 },
      { id: 'f3b', y: 356, x1: 948, x2: 1280 },
      { id: 'f2',  y: 486, x1: -50, x2: 1330 },
      { id: 'f1',  y: 616, x1: -50, x2: 1330 }
    ],
    ladders: [
      { xTop: 118, yTop: 356, xBot: 238, yBot: 486 },
      { xTop: 1162, yTop: 356, xBot: 1042, yBot: 486 },
      { xTop: 94, yTop: 486, xBot: 204, yBot: 616 },
      { xTop: 1186, yTop: 486, xBot: 1076, yBot: 616 },
      { xTop: 640, yTop: 486, xBot: 640, yBot: 616 }
    ]
  },
  10: {
    // v0.057 Ekstra 10. Bölüm: Antik Mısır Limanı (1. bölümün eski müziği burada çalar!)
    bgKey: 'bg_level10',
    musicKey: 'music_level10',
    clearMusicKey: 'music_clear1',
    collectibleType: 'egypt',
    collectionMode: 'emblem',
    emblem: { x: 640, y: 112, key: 'sun_emblem', spin: false },
    obelisk: { x: 465, y: 438, cooldown: 18, powerSec: 4 },
    waterY: 662,
    oliveY: 224,
    oliveBounds: [360, 920],
    playerSpawn: { x: 380, y: 620 },
    blutoSpawn: { x: 840, y: 440 },
    hasHag: true,
    hasHagAlways: true,
    hasVulture: false,
    spinachSpots: [{ x: 375, y: 410 }, { x: 905, y: 410 }],
    heartSlots: [
      { x: 82, y: 96 }, { x: 130, y: 96 }, { x: 178, y: 96 }, { x: 226, y: 96 }, { x: 274, y: 96 }, { x: 322, y: 96 },
      { x: 958, y: 96 }, { x: 1006, y: 96 }, { x: 1054, y: 96 }, { x: 1102, y: 96 }, { x: 1150, y: 96 }, { x: 1198, y: 96 }
    ],
    platforms: [
      { id: 'f3a', y: 282, x1: -50, x2: 112 },
      { id: 'f3b', y: 282, x1: 1168, x2: 1330 },
      { id: 'f2',  y: 440, x1: -50, x2: 1330 },
      { id: 'f1',  y: 620, x1: -50, x2: 1330 }
    ],
    ladders: [
      { xTop: 102, yTop: 282, xBot: 262, yBot: 440 },
      { xTop: 1178, yTop: 282, xBot: 1018, yBot: 440 },
      { xTop: 55, yTop: 440, xBot: 215, yBot: 620 },
      { xTop: 1225, yTop: 440, xBot: 1065, yBot: 620 },
      { xTop: 640, yTop: 440, xBot: 640, yBot: 620 }
    ]
  },
  11: {
    // v0.057 Ekstra 11. Bölüm: Gece Panayırı İskelesi (2. bölümün eski müziği burada çalar!)
    bgKey: 'bg_level11',
    musicKey: 'music_level11',
    clearMusicKey: 'music_clear2',
    collectibleType: 'carnival',
    collectionMode: 'emblem',
    emblem: { x: 640, y: 120, key: 'carnival_star', spin: true },
    striker: { x: 465, y: 390, cooldown: 18 },
    waterY: 640,
    oliveY: 222,
    oliveBounds: [410, 860],
    playerSpawn: { x: 380, y: 576 },
    blutoSpawn: { x: 840, y: 392 },
    hasHag: true,
    hasHagAlways: true,
    hasVulture: true,
    spinachSpots: [{ x: 350, y: 364 }, { x: 930, y: 364 }],
    heartSlots: [
      { x: 92, y: 122 }, { x: 136, y: 122 }, { x: 180, y: 122 }, { x: 224, y: 122 }, { x: 268, y: 122 }, { x: 312, y: 122 },
      { x: 968, y: 122 }, { x: 1012, y: 122 }, { x: 1056, y: 122 }, { x: 1100, y: 122 }, { x: 1144, y: 122 }, { x: 1188, y: 122 }
    ],
    platforms: [
      { id: 'f3a', y: 256, x1: -50, x2: 88 },
      { id: 'f3b', y: 256, x1: 1192, x2: 1330 },
      { id: 'f2',  y: 392, x1: -50, x2: 1330 },
      { id: 'f1',  y: 576, x1: -50, x2: 1330 }
    ],
    ladders: [
      { xTop: 78, yTop: 256, xBot: 222, yBot: 392 },
      { xTop: 1202, yTop: 256, xBot: 1058, yBot: 392 },
      { xTop: 62, yTop: 392, xBot: 214, yBot: 576 },
      { xTop: 1218, yTop: 392, xBot: 1066, yBot: 576 },
      { xTop: 640, yTop: 392, xBot: 640, yBot: 576 }
    ]
  },
  12: {
    // v0.057 Ekstra 12. Bölüm (Galaktik Final): Ay Üssü / Uzay İstasyonu (3. bölümün eski müziği burada çalar!)
    bgKey: 'bg_level12',
    musicKey: 'music_level12',
    clearMusicKey: 'music_clear3',
    collectibleType: 'space',
    collectionMode: 'emblem',
    emblem: { x: 640, y: 120, key: 'rocket_glow', spin: false },
    tesla: { x: 450, y: 484, cooldown: 16, stunSec: 6 },
    waterY: 662,
    oliveY: 226,
    oliveBounds: [360, 920],
    playerSpawn: { x: 380, y: 632 },
    blutoSpawn: { x: 840, y: 486 },
    hasHag: true,
    hasHagAlways: true,
    hasVulture: true,
    spinachSpots: [{ x: 340, y: 458 }, { x: 940, y: 458 }],
    heartSlots: [
      { x: 92, y: 120 }, { x: 136, y: 120 }, { x: 180, y: 120 }, { x: 224, y: 120 }, { x: 268, y: 120 }, { x: 312, y: 120 },
      { x: 968, y: 120 }, { x: 1012, y: 120 }, { x: 1056, y: 120 }, { x: 1100, y: 120 }, { x: 1144, y: 120 }, { x: 1188, y: 120 }
    ],
    platforms: [
      { id: 'f4', y: 226, x1: -50, x2: 1330 },
      { id: 'f3', y: 358, x1: 188, x2: 1092 },
      { id: 'f2', y: 486, x1: -50, x2: 1330 },
      { id: 'f1', y: 632, x1: -50, x2: 1330 }
    ],
    ladders: [
      { xTop: 86, yTop: 226, xBot: 218, yBot: 358 },
      { xTop: 1194, yTop: 226, xBot: 1062, yBot: 358 },
      { xTop: 218, yTop: 358, xBot: 96, yBot: 486 },
      { xTop: 1062, yTop: 358, xBot: 1184, yBot: 486 },
      { xTop: 96, yTop: 486, xBot: 232, yBot: 632 },
      { xTop: 1184, yTop: 486, xBot: 1048, yBot: 632 },
      { xTop: 640, yTop: 358, xBot: 640, yBot: 632 }
    ]
  },
  13: {
    // v0.058 13. Bölüm: Fırtınalı Deniz / Su Alan Gemi (yükselen su + kova/pompa ile su tahliyesi + el pompası)
    bgKey: 'bg_level13',
    collectibleType: 'pump',
    collectionMode: 'slots',
    flood: {
      startY: 636, minY: 365, maxY: 642, riseRate: 2.4,   // v0.067: 1/3 hız (7.2 -> 2.4)
      catchDrop: 28, pumpDrop: 105, pumpX: 350, pumpY: 398, pumpCooldown: 7
    },
    waterY: 642,
    oliveY: 222,
    oliveBounds: [410, 860],
    playerSpawn: { x: 380, y: 398 },
    blutoSpawn: { x: 860, y: 398 },
    hasHag: true,
    hasHagAlways: false,
    hasVulture: true,
    spinachSpots: [{ x: 430, y: 370 }, { x: 850, y: 370 }],
    heartSlots: [
      { x: 92, y: 108 }, { x: 136, y: 108 }, { x: 180, y: 108 }, { x: 224, y: 108 }, { x: 268, y: 108 }, { x: 312, y: 108 },
      { x: 968, y: 108 }, { x: 1012, y: 108 }, { x: 1056, y: 108 }, { x: 1100, y: 108 }, { x: 1144, y: 108 }, { x: 1188, y: 108 }
    ],
    platforms: [
      { id: 'f3a', y: 220, x1: -50, x2: 105 },
      { id: 'f3b', y: 220, x1: 1175, x2: 1330 },
      { id: 'f2',  y: 398, x1: -50, x2: 1330 },
      { id: 'f1',  y: 568, x1: -50, x2: 1330 }
    ],
    ladders: [
      { xTop: 95, yTop: 220, xBot: 275, yBot: 398 },
      { xTop: 1185, yTop: 220, xBot: 1005, yBot: 398 },
      { xTop: 78, yTop: 398, xBot: 252, yBot: 568 },
      { xTop: 1202, yTop: 398, xBot: 1028, yBot: 568 },
      { xTop: 640, yTop: 398, xBot: 640, yBot: 568 }
    ]
  },
  14: {
    // v0.058 14. Bölüm: Elektrik Kesintisi / Karanlık Şehir (el feneri maskesi + 12 sokak lambası + jeneratör + parlayan gözler)
    bgKey: 'bg_level14',
    collectibleType: 'bulb',
    collectionMode: 'blackout',
    blackout: {
      playerRadius: 155,
      lampRadius: 148,
      genX: 355,
      genY: 455,
      genCooldown: 18,
      genDuration: 5,
      lamps: [
        { x: 250, y: 600 }, { x: 410, y: 600 }, { x: 560, y: 600 }, { x: 720, y: 600 }, { x: 870, y: 600 }, { x: 1030, y: 600 },
        { x: 260, y: 455 }, { x: 490, y: 455 }, { x: 790, y: 455 }, { x: 1020, y: 455 },
        { x: 62, y: 310 },  { x: 1218, y: 310 }
      ]
    },
    waterY: 660,
    oliveY: 326,
    oliveBounds: [540, 740],
    playerSpawn: { x: 380, y: 600 },
    blutoSpawn: { x: 880, y: 455 },
    hasHag: true,
    hasHagAlways: false,
    hasVulture: false,
    spinachSpots: [{ x: 295, y: 428 }, { x: 985, y: 428 }],
    platforms: [
      { id: 'f3a', y: 310, x1: -50, x2: 105 },
      { id: 'f3b', y: 310, x1: 1175, x2: 1330 },
      { id: 'f2',  y: 455, x1: -50, x2: 1330 },
      { id: 'f1',  y: 600, x1: -50, x2: 1330 }
    ],
    ladders: [
      { xTop: 90, yTop: 310, xBot: 210, yBot: 455 },
      { xTop: 1190, yTop: 310, xBot: 1070, yBot: 455 },
      { xTop: 55, yTop: 455, xBot: 185, yBot: 600 },
      { xTop: 1225, yTop: 455, xBot: 1095, yBot: 600 },
      { xTop: 640, yTop: 455, xBot: 640, yBot: 600 }
    ]
  },
  15: {
    // v0.058 15. Bölüm: Lunapark Dönme Dolabı (dönen dolap + hareketli kabin platformları + Safinaz kabinde + kumanda kolu)
    bgKey: 'bg_level15',
    collectibleType: 'ferris',
    collectionMode: 'ferris',
    ferris: {
      cx: 640, cy: 268, radius: 242, speed: 0.42,
      cabinCount: 6, cabinW: 86, cabinFloorOff: 54,
      leverX: 130, leverY: 392, leverCooldown: 12, stopSec: 4
    },
    waterY: 642,
    itemFloorY: 598,   // v0.070: düşen nesneler iskele hizasında yüzer (642'de yakalanamıyordu)
    oliveY: 268,
    oliveBounds: [600, 680],
    playerSpawn: { x: 280, y: 568 },
    blutoSpawn: { x: 1150, y: 392 },
    hasHag: true,
    hasHagAlways: false,
    hasVulture: true,
    spinachSpots: [{ x: 110, y: 364 }, { x: 1170, y: 364 }],
    platforms: [
      { id: 'f2a', y: 392, x1: -50, x2: 225 },
      { id: 'f2b', y: 392, x1: 1055, x2: 1330 },
      { id: 'f1',  y: 568, x1: -50, x2: 1330 }
    ],
    ladders: [
      { xTop: 210, yTop: 392, xBot: 385, yBot: 568 },
      { xTop: 1070, yTop: 392, xBot: 895, yBot: 568 }
    ]
  },
  16: {
    // v0.061 16. Bölüm: Ispanak Konserve Fabrikası (Yürüyen bantlar + pres makinesi + yön şalteri)
    bgKey: 'bg_level16',
    collectibleType: 'can',
    collectionMode: 'slots',
    conveyor: {
      speed: 78,
      switchX: 430, switchY: 635, switchCooldown: 1.4,
      belts: [
        { y: 450, x1: 110, x2: 1170, dir: 1, pressL: 85, pressR: 1195 },
        { y: 635, x1: 270, x2: 1010, dir: -1 }
      ]
    },
    waterY: 680,
    oliveY: 248,
    oliveBounds: [250, 1030],
    playerSpawn: { x: 380, y: 635 },
    blutoSpawn: { x: 920, y: 450 },
    hasHag: true,
    hasHagAlways: false,
    hasVulture: false,
    spinachSpots: [{ x: 320, y: 422 }, { x: 960, y: 422 }],
    heartSlots: [
      { x: 92, y: 92 }, { x: 136, y: 92 }, { x: 180, y: 92 }, { x: 224, y: 92 }, { x: 268, y: 92 }, { x: 312, y: 92 },
      { x: 968, y: 92 }, { x: 1012, y: 92 }, { x: 1056, y: 92 }, { x: 1100, y: 92 }, { x: 1144, y: 92 }, { x: 1188, y: 92 }
    ],
    platforms: [
      { id: 'f3', y: 250, x1: -50, x2: 1330 },
      { id: 'f2', y: 450, x1: -50, x2: 1330 },
      { id: 'f1', y: 635, x1: -50, x2: 1330 }
    ],
    ladders: [
      { xTop: 655, yTop: 250, xBot: 655, yBot: 450 },
      { xTop: 655, yTop: 450, xBot: 655, yBot: 635 },
      { xTop: 65, yTop: 450, xBot: 210, yBot: 635 },
      { xTop: 1215, yTop: 450, xBot: 1070, yBot: 635 }
    ]
  },
  17: {
    // v0.061 17. Bölüm: Fırtınalı Çatılar (Önceden bayrak uyarılı sert rüzgâr + eğri düşüş + dev rüzgâr gülü)
    bgKey: 'bg_level17',
    collectibleType: 'wind',
    collectionMode: 'slots',
    wind: {
      calmSec: 4.5, warnSec: 2.0, gustSec: 3.6,
      charForce: 82, dropForce: 115,
      vaneX: 410, vaneY: 625, vaneCooldown: 2.5,
      flags: [{ x: 525, y: 260 }, { x: 245, y: 625 }]
    },
    waterY: 685,
    oliveY: 258,
    oliveBounds: [540, 1080],
    playerSpawn: { x: 380, y: 625 },
    blutoSpawn: { x: 920, y: 445 },
    hasHag: true,
    hasHagAlways: false,
    hasVulture: true,
    spinachSpots: [{ x: 840, y: 418 }, { x: 340, y: 598 }],
    heartSlots: [
      { x: 92, y: 96 }, { x: 136, y: 96 }, { x: 180, y: 96 }, { x: 224, y: 96 }, { x: 268, y: 96 }, { x: 312, y: 96 },
      { x: 968, y: 96 }, { x: 1012, y: 96 }, { x: 1056, y: 96 }, { x: 1100, y: 96 }, { x: 1144, y: 96 }, { x: 1188, y: 96 }
    ],
    // v0.070: rüzgâr nesneleri sadece alt katın üstüne savurur (boşluğa atmaz)
    itemXRange: [140, 1120],
    // Sol altta Wimpy tahterevallisi: Popeye'yi çatıya (Safinaz'a yakın) fırlatır, havada hızlı sağa kaçılır
    seesaw: { x: 130, y: 625, targetY: 260, wimpy: true, airSpeed: 2.4 },
    platforms: [
      // stopL/stopR: o uçta duvar var gibi durur, düşmez (v0.070)
      { id: 'f3',  y: 260, x1: 500, x2: 1250, stopR: true },
      { id: 'f2',  y: 445, x1: 720, x2: 1170, stopR: true },
      { id: 'f2b', y: 540, x1: -50, x2: 240 },
      { id: 'f1',  y: 625, x1: 95,  x2: 1165, stopL: true, stopR: true }
    ],
    // Trabzanlar Popeye'nin önünde (arka plandan kesildi, saydam)
    frontLayers: [{ key: 'l17_rail_top', x: 500, y: 202, w: 680, h: 56 }, { key: 'l17_rail_mid', x: 708, y: 392, w: 468, h: 76 }],
    ladders: [
      { xTop: 648, yTop: 260, xBot: 648, yBot: 625 },
      { xTop: 1085, yTop: 260, xBot: 825, yBot: 445 },
      { xTop: 1075, yTop: 445, xBot: 845, yBot: 625 },
      { xTop: 200, yTop: 540, xBot: 200, yBot: 625 }
    ]
  },
  18: {
    // v0.061 18. Bölüm: Çılgın Bilim Laboratuvarı (8 sn ters yer çekimi + tavan yürüyüşü + yukarı düşen deney tüpleri)
    bgKey: 'bg_level18',
    collectibleType: 'tube',
    collectionMode: 'slots',
    antiGrav: {
      btnX: 640, btnY: 635, ceilingY: 115, duration: 8, cooldown: 11
    },
    waterY: 685,
    oliveY: 352,
    oliveBounds: [410, 870],
    playerSpawn: { x: 320, y: 635 },
    blutoSpawn: { x: 1150, y: 465 },
    hasHag: true,
    hasHagAlways: false,
    hasVulture: false,
    spinachSpots: [{ x: 150, y: 438 }, { x: 1130, y: 438 }],
    heartSlots: [
      { x: 92, y: 56 }, { x: 136, y: 56 }, { x: 180, y: 56 }, { x: 224, y: 56 }, { x: 268, y: 56 }, { x: 312, y: 56 },
      { x: 968, y: 56 }, { x: 1012, y: 56 }, { x: 1056, y: 56 }, { x: 1100, y: 56 }, { x: 1144, y: 56 }, { x: 1188, y: 56 }
    ],
    platforms: [
      { id: 'f_ceil', y: 115, x1: -50, x2: 1330 },
      { id: 'f2',     y: 355, x1: 365, x2: 915 },
      { id: 'f2a',    y: 465, x1: -50, x2: 225 },
      { id: 'f2b',    y: 465, x1: 1055, x2: 1330 },
      { id: 'f1',     y: 635, x1: -50, x2: 1330 }
    ],
    ladders: [
      { xTop: 655, yTop: 115, xBot: 655, yBot: 355 },
      { xTop: 455, yTop: 355, xBot: 455, yBot: 635 },
      { xTop: 840, yTop: 355, xBot: 840, yBot: 635 },
      { xTop: 375, yTop: 355, xBot: 210, yBot: 465 },
      { xTop: 905, yTop: 355, xBot: 1070, yBot: 465 },
      { xTop: 55,  yTop: 465, xBot: 195, yBot: 635 },
      { xTop: 1205, yTop: 465, xBot: 1205, yBot: 635 }
    ]
  },
  19: {
    // v0.061 19. Bölüm: Vahşi Batı Treni (Kayan çöl + vagon çatısı/içi + tüneller + treni yavaşlatıp Safinaz'a ulaş)
    bgKey: 'bg_level19',
    collectibleType: 'train',
    collectionMode: 'train',
    train: {
      baseSpeed: 210,
      scrollDrift: 34,
      tunnelEvery: 7.5,
      roofY: 396,
      insideY: 544,
      locoX: 1105
    },
    waterY: 660,
    oliveY: 368,
    oliveBounds: [1060, 1135],
    playerSpawn: { x: 460, y: 544 },
    blutoSpawn: { x: 150, y: 544 },
    hasHag: false,
    hasHagAlways: false,
    hasVulture: true,
    spinachSpots: [{ x: 350, y: 516 }, { x: 760, y: 516 }],
    heartSlots: [
      { x: 92, y: 92 }, { x: 136, y: 92 }, { x: 180, y: 92 }, { x: 224, y: 92 }, { x: 268, y: 92 }, { x: 312, y: 92 },
      { x: 968, y: 92 }, { x: 1012, y: 92 }, { x: 1056, y: 92 }, { x: 1100, y: 92 }, { x: 1144, y: 92 }, { x: 1188, y: 92 }
    ],
    platforms: [
      { id: 'roof1', y: 396, x1: 60,  x2: 330 },
      { id: 'roof2', y: 396, x1: 370, x2: 640 },
      { id: 'roof3', y: 396, x1: 680, x2: 950 },
      { id: 'loco',  y: 396, x1: 985, x2: 1220 },
      { id: 'in1',   y: 544, x1: 40,  x2: 1220 }
    ],
    ladders: [
      { xTop: 200, yTop: 396, xBot: 200, yBot: 544 },
      { xTop: 505, yTop: 396, xBot: 505, yBot: 544 },
      { xTop: 815, yTop: 396, xBot: 815, yBot: 544 },
      { xTop: 1030, yTop: 396, xBot: 1030, yBot: 544 }
    ]
  },
  20: {
    // v0.061 20. Bölüm: Deniz Cadısı'nın Kalesi (3 Aşamalı Gerçek Boss Savaşı + Özel Bitiş Sahnesi)
    bgKey: 'bg_level20',
    collectibleType: 'heart',
    collectionMode: 'boss',
    boss: {
      maxHp: 9,
      x: 980, y: 452,
      crumbleIds: ['f2a', 'f2b', 'f3']
    },
    waterY: 685,
    oliveY: 220,
    oliveBounds: [100, 180],
    playerSpawn: { x: 240, y: 635 },
    blutoSpawn: { x: -400, y: 635 },
    hasHag: false,
    hasHagAlways: false,
    hasVulture: false,
    spinachSpots: [{ x: 190, y: 424 }, { x: 1060, y: 424 }, { x: 640, y: 606 }],
    heartSlots: [],
    platforms: [
      { id: 'f3',  y: 282, x1: 765, x2: 1330 },
      { id: 'f2a', y: 452, x1: -50, x2: 525 },
      { id: 'f2b', y: 452, x1: 765, x2: 1330 },
      { id: 'f1',  y: 635, x1: -50, x2: 1330 }
    ],
    ladders: [
      { xTop: 295,  yTop: 452, xBot: 295,  yBot: 635 },
      { xTop: 1145, yTop: 282, xBot: 1145, yBot: 452 },
      { xTop: 1040, yTop: 452, xBot: 850,  yBot: 635 }
    ]
  }
};

// OYNANIŞ SIRASI (v0.062, kullanıcı isteği): 1-3 orijinal bölümler; sonra Claude'un tasarladığı bölümler (13-19)
// ile Gemini'nin bölümleri (4-12) dönüşümlü, Gemini'nin en iyi bölümü (4) erkenden; Deniz Cadısı boss (20) en sonda.
// LEVEL_DATA anahtarları (iç numara) değişmez; oyuncunun gördüğü bölüm numarası = bu listedeki sıra.
window.LEVEL_ORDER = [1, 2, 3, 13, 4, 14, 5, 15, 6, 16, 7, 17, 8, 18, 9, 10, 11, 12, 20];   // v0.071: 16. sıradaki (key 19) çıkarıldı, 19 bölüm
// Oynanan sıra numarasından (tur dahil) -> { pos: 1..N sıra, key: LEVEL_DATA anahtarı, loop: tur }
window.stageOf = (levelNum) => {
  const order = window.LEVEL_ORDER, n = order.length;
  const pos = ((levelNum - 1) % n) + 1;
  return { pos, key: order[pos - 1], loop: Math.floor((levelNum - 1) / n) };
};

// Zemine oturtulan yumruklanan nesneler (GameScene.snapProps): doku adının başı
window.GROUND_PROPS = ['frost_lever', 'cannon', 'bongo', 'geyser', 'steam_valve', 'obelisk', 'striker', 'tesla',
  'hand_pump', 'generator', 'ferris_lever', 'conv_switch', 'wind_vane', 'grav_btn'];

