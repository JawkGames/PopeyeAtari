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
      // Sol anahtarından (x~280..365) sonra 1 notalık boşluk bırakıp x=408'den başlar (aralık 52 px)
      { x: 408, y: 108 }, { x: 460, y: 100 }, { x: 512, y: 106 }, { x: 564, y: 96 },
      { x: 616, y: 104 }, { x: 668, y: 98 },  { x: 720, y: 108 }, { x: 772, y: 96 },
      { x: 824, y: 104 }, { x: 876, y: 100 }, { x: 928, y: 108 }, { x: 980, y: 98 }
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
      { xTop: 1210, yTop: 430, xBot: 1105, yBot: 535 },
      { xTop: 1205, yTop: 535, xBot: 1105, yBot: 635 }
    ]
  },
  3: {
    // Orijinal 3. bölüm: Gemi (v0.038 yeni görsel). H-E-L-P harfleri toplanır, Olive'e çıkan üst merdiven maskeyle açılır.
    bgKey: 'bg_level2',
    collectibleType: 'letter',
    collectionMode: 'ladder',
    hasKidnapIntro: true,
    rescueLadder: { xTop: 640, yTop: 183, xBot: 640, yBot: 305 },
    waterY: 648,
    oliveY: 183,
    oliveBounds: [540, 740],
    playerSpawn: { x: 640, y: 608 },
    blutoSpawn: { x: 420, y: 452 },
    hasHag: true,
    hasVulture: true,
    heartSlots: [],
    // Ispanak: üst güverte sol ve sağ varillerin üstü
    spinachSpots: [{ x: 78, y: 280 }, { x: 1212, y: 280 }],
    platforms: [
      { id: 'f4_top', y: 183, x1: 515, x2: 765 }, // Olive'in tepesi (merdiven tamamlanınca çıkılır)
      { id: 'f3', y: 305, x1: -50, x2: 1330 },
      { id: 'f2', y: 452, x1: -50, x2: 1330 },
      { id: 'f1', y: 608, x1: 125, x2: 1155 }     // En alt su üstü ahşap iskele
    ],
    ladders: [
      // Üst merdiven (y=183..305) başlangıçta yok; 12 H-E-L-P harfi toplanınca açılır!
      { xTop: 640, yTop: 305, xBot: 640, yBot: 608 },
      { xTop: 132, yTop: 305, xBot: 256, yBot: 452 },
      { xTop: 238, yTop: 452, xBot: 356, yBot: 608 },
      { xTop: 1148, yTop: 305, xBot: 1024, yBot: 452 },
      { xTop: 1042, yTop: 452, xBot: 924, yBot: 608 }
    ]
  }
};
