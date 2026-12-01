window.LEVEL_DATA = {
  1: {
    bgKey: 'bg_level1',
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
      // Çapraz merdiven kuralı (v0.017): Popeye'nin ayak çizgisi, basamakların merdiven gövdesine (alt kiriş)
      // birleştiği çizgi ile trabzan tarafındaki basamak uçları çizgisinin TAM ORTASIndan geçer; alt kirişin
      // altına asla inmez, trabzanın altına da çıkmaz. Uçlar platform yüksekliğinde, arka plan görselinden ölçüldü.
      // (dx / dy hâlâ desteklenir: çizgiyi ortada kaydırır, uçlarda 0.)
      // v0.021: sol merdivenler 12 px sağa (88/185 alt kirişin üstündeydi, Popeye basamağın solunda kalıyordu)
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
    bgKey: 'bg_level2',
    waterY: 625,
    oliveY: 168,
    oliveBounds: [340, 760],
    playerSpawn: { x: 640, y: 495 },
    blutoSpawn: { x: 380, y: 390 },
    seesaw: { x: 130, y: 495, targetY: 282 },
    hasHag: true,
    hasVulture: false,
    heartSlots: [
      { x: 40, y: 98 }, { x: 72, y: 98 }, { x: 104, y: 98 }, { x: 136, y: 98 },
      { x: 168, y: 98 }, { x: 200, y: 98 }, { x: 40, y: 130 }, { x: 72, y: 130 },
      { x: 104, y: 130 }, { x: 136, y: 130 }, { x: 168, y: 130 }, { x: 200, y: 130 }
    ],
    // Ispanak: en sağdaki iki eğik borunun üstü (2. ve 1. kat)
    spinachSpots: [{ x: 1194, y: 348 }, { x: 1194, y: 456 }],
    platforms: [
      { id: 'f3', y: 282, x1: 280, x2: 1120 },
      // v0.018: görseldeki boşluklar (orta kat 743-825, güverte 397-492) oyuna eklendi
      { id: 'f2a', y: 390, x1: 200, x2: 743 },
      { id: 'f2b', y: 390, x1: 825, x2: 1200 },
      { id: 'f1a', y: 495, x1: 0, x2: 397 },
      { id: 'f1b', y: 495, x1: 492, x2: 1280 }
    ],
    ladders: [
      { xTop: 605, yTop: 168, xBot: 605, yBot: 495 },
      { xTop: 405, yTop: 282, xBot: 338, yBot: 390 },
      { xTop: 257, yTop: 390, xBot: 186, yBot: 495 },
      { xTop: 1029, yTop: 282, xBot: 1110, yBot: 390 },
      { xTop: 1045, yTop: 390, xBot: 1124, yBot: 495 }
    ]
  },
  3: {
    bgKey: 'bg_level3',
    waterY: 655,
    oliveY: 195,
    oliveBounds: [160, 950],
    playerSpawn: { x: 520, y: 635 },
    blutoSpawn: { x: 650, y: 430 },
    seesaw: { x: 115, y: 635, targetY: 430 },
    hasHag: true,
    hasVulture: true,
    heartSlots: [
      { x: 160, y: 168 }, { x: 227, y: 168 }, { x: 297, y: 168 }, { x: 367, y: 168 },
      { x: 437, y: 168 }, { x: 507, y: 168 }, { x: 577, y: 168 }, { x: 647, y: 168 },
      { x: 717, y: 168 }, { x: 787, y: 168 }, { x: 857, y: 168 }, { x: 927, y: 168 }
    ],
    // Ispanak: sol pencerenin pervazı (2. ve 1. kat)
    spinachSpots: [{ x: 252, y: 402 }, { x: 252, y: 504 }],
    platforms: [
      { id: 'f3', y: 320, x1: 0, x2: 585 },
      { id: 'f2', y: 430, x1: 0, x2: 1280 },
      { id: 'f1', y: 535, x1: 200, x2: 1280 },
      { id: 'f0', y: 635, x1: 0, x2: 1280 }
    ],
    ladders: [
      { xTop: 340, yTop: 320, xBot: 340, yBot: 430 },
      { xTop: 340, yTop: 535, xBot: 340, yBot: 635 },
      { xTop: 790, yTop: 535, xBot: 790, yBot: 635 },
      { xTop: 1210, yTop: 430, xBot: 1105, yBot: 535 },
      { xTop: 1205, yTop: 535, xBot: 1105, yBot: 635 }
    ]
  }
};
