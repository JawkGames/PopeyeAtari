window.LEVEL_DATA = {
  1: {
    bgKey: 'bg_level1',
    waterY: 655,
    oliveY: 220,
    oliveBounds: [120, 1150],
    playerSpawn: { x: 640, y: 621 },
    blutoSpawn: { x: 300, y: 525 },
    punchBag: { x: 935, y: 220 },
    bucket: { x: 640, y: 220 },
    hasHag: false,
    hasVulture: false,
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
      // dx / dy: Popeye'nin merdivende izlediği çizginin kaydırması (px). Uçlarda 0, ortada tam uygulanır.
      { xTop: 100, yTop: 324, xBot: 195, yBot: 421, dy: -8 },
      { xTop: 100, yTop: 421, xBot: 195, yBot: 525, dy: -8 },
      { xTop: 100, yTop: 525, xBot: 195, yBot: 621, dy: -8 },
      { xTop: 1170, yTop: 324, xBot: 1070, yBot: 421, dx: 8 },
      { xTop: 1170, yTop: 421, xBot: 1070, yBot: 525, dx: 8 },
      { xTop: 1170, yTop: 525, xBot: 1070, yBot: 621, dx: 8 },
      { xTop: 632, yTop: 421, xBot: 632, yBot: 525 },
      { xTop: 580, yTop: 525, xBot: 495, yBot: 621, dx: -8 },
      { xTop: 695, yTop: 525, xBot: 785, yBot: 621, dy: -8 }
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
    platforms: [
      { id: 'f3', y: 282, x1: 280, x2: 1020 },
      { id: 'f2', y: 390, x1: 200, x2: 1140 },
      { id: 'f1', y: 495, x1: 0, x2: 1280 }
    ],
    ladders: [
      { xTop: 605, yTop: 168, xBot: 605, yBot: 495 },
      { xTop: 395, yTop: 282, xBot: 335, yBot: 390 },
      { xTop: 235, yTop: 390, xBot: 170, yBot: 495 },
      { xTop: 840, yTop: 282, xBot: 910, yBot: 390 },
      { xTop: 870, yTop: 390, xBot: 940, yBot: 495 }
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
      { xTop: 1120, yTop: 430, xBot: 1015, yBot: 535 },
      { xTop: 1120, yTop: 535, xBot: 1015, yBot: 635 }
    ]
  }
};
