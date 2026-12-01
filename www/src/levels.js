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
  }
};

// Orijinal 1982 Nintendo Popeye bölüm sırası:
// 1 = Liman (kalpler), 2 = Sokak/Bina (müzik notaları + Wimpy tahterevalli + Swee'Pea),
// 3 = Gemi (H-E-L-P harfleri + merdiven inşası + Akbaba Bernard kaçırma sahnesi).
window.LEVEL_DATA = {
  1: {
    bgKey: 'bg_level1',
    collectibleType: 'heart',
    collectionMode: 'slots',
    waterY: 655,
    oliveY: 227,                 // v0.024: ipin üstünde yürür, iki binanın arasında kalır (ip 323..975)
    oliveBounds: [345, 952],
    playerSpawn: { x: 640, y: 621 },
    blutoSpawn: { x: 300, y: 525 },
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
      { xTop: 100, yTop: 324, xBot: 197, yBot: 421 },
      { xTop: 100, yTop: 421, xBot: 197, yBot: 525 },
      { xTop: 100, yTop: 525, xBot: 197, yBot: 621 },
      { xTop: 1171, yTop: 324, xBot: 1073, yBot: 421 },
      { xTop: 1171, yTop: 421, xBot: 1073, yBot: 525 },
      { xTop: 1171, yTop: 525, xBot: 1073, yBot: 621 },
      { xTop: 632, yTop: 421, xBot: 632, yBot: 525 },
      { xTop: 581, yTop: 525, xBot: 495, yBot: 621 },
      { xTop: 695, yTop: 525, xBot: 786, yBot: 621 }
    ]
  },
  2: {
    // Orijinal 2. bölüm: Sokak / Bina (eski level3.jpg). Müzik notaları toplanır, porte (nota çizgisi) dolar.
    bgKey: 'bg_level3',
    collectibleType: 'note',
    collectionMode: 'staff',
    staffPos: { x: 640, y: 104, width: 760 },
    waterY: 655,
    oliveY: 195,
    oliveBounds: [160, 950],
    playerSpawn: { x: 520, y: 635 },
    blutoSpawn: { x: 650, y: 430 },
    seesaw: { x: 115, y: 635, targetY: 320, wimpy: true },
    sweepea: { x: 115, y: 318 },   // tahterevalliden fırlayınca ulaşılan üst balkonda Swee'Pea bonusu
    hasHag: true,
    hasVulture: false,
    heartSlots: [
      { x: 318, y: 108 }, { x: 374, y: 100 }, { x: 430, y: 106 }, { x: 486, y: 96 },
      { x: 542, y: 104 }, { x: 598, y: 98 },  { x: 654, y: 108 }, { x: 710, y: 96 },
      { x: 766, y: 104 }, { x: 822, y: 100 }, { x: 878, y: 108 }, { x: 934, y: 98 }
    ],
    // Ispanak: sol pencerenin pervazı (2. ve 1. kat)
    spinachSpots: [{ x: 252, y: 402 }, { x: 252, y: 504 }],
    platforms: [
      { id: 'f3', y: 320, x1: 20, x2: 585 },
      { id: 'f2', y: 430, x1: -50, x2: 1330 },   // THRU katı (sol/sağ geçiş)
      { id: 'f1', y: 535, x1: 200, x2: 1260 },
      { id: 'f0', y: 635, x1: -50, x2: 1330 }    // Alt rıhtım (sol/sağ geçiş)
    ],
    ladders: [
      { xTop: 340, yTop: 320, xBot: 340, yBot: 430 },
      { xTop: 340, yTop: 535, xBot: 340, yBot: 635 },
      { xTop: 790, yTop: 535, xBot: 790, yBot: 635 },
      { xTop: 1210, yTop: 430, xBot: 1105, yBot: 535 },
      { xTop: 1205, yTop: 535, xBot: 1105, yBot: 635 }
    ]
  },
  3: {
    // Orijinal 3. bölüm: Gemi (eski level2.jpg). H-E-L-P harfleri toplanır, Olive'e çıkan üst merdiven basamak basamak oluşur.
    bgKey: 'bg_level2',
    collectibleType: 'letter',
    collectionMode: 'ladder',
    hasKidnapIntro: true,
    rescueLadder: { xTop: 605, yTop: 168, xBot: 605, yBot: 282 },
    waterY: 625,
    oliveY: 168,
    oliveBounds: [340, 760],
    playerSpawn: { x: 640, y: 495 },
    blutoSpawn: { x: 380, y: 390 },
    hasHag: true,
    hasVulture: true,
    heartSlots: [], // Merdiven basamakları rescueLadder boyunca otomatik hesaplanır
    // Ispanak: en sağdaki iki eğik borunun üstü (2. ve 1. kat)
    spinachSpots: [{ x: 1194, y: 348 }, { x: 1194, y: 456 }],
    platforms: [
      { id: 'f4_top', y: 168, x1: 300, x2: 960 }, // Olive'in tepesi (merdiven tamamlanınca çıkılır)
      { id: 'f3', y: 282, x1: 280, x2: 1120 },
      { id: 'f2a', y: 390, x1: 200, x2: 743 },
      { id: 'f2b', y: 390, x1: 825, x2: 1200 },
      { id: 'f1a', y: 495, x1: -50, x2: 397 },
      { id: 'f1b', y: 495, x1: 492, x2: 1330 }
    ],
    ladders: [
      // Üst merdiven (y=168..282) başlangıçta yok; 12 H-E-L-P harfi toplanınca açılır!
      { xTop: 605, yTop: 282, xBot: 605, yBot: 495 },
      { xTop: 405, yTop: 282, xBot: 338, yBot: 390 },
      { xTop: 257, yTop: 390, xBot: 186, yBot: 495 },
      { xTop: 1029, yTop: 282, xBot: 1110, yBot: 390 },
      { xTop: 1045, yTop: 390, xBot: 1124, yBot: 495 }
    ]
  }
};
