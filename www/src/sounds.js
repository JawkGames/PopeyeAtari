// Ses listesi: oyun kodu sesleri bu anahtarlarla çalar; dosyası olmayan anahtar sessizce atlanır.
// Efektler açılışta yüklenir; bölüm müzikleri ilk o bölüme gelince yüklenir (açılış hızlı kalsın).
// Aynı olay için birden çok ses = torba (SOUND_BAGS): karışık sırayla, hepsi bir kez çalınmadan tekrar etmez.
// ORİJİNAL POPEYE SESLERİ (kullanıcı kararı, 2026-12-03): elimizde orijinali olan her olay tüm bölümlerde orijinal çalar.
// Anahtar = oyunun kullandığı ses adı, değer = assets/audio içindeki orijinal dosya. Orijinali olmayanlar Gemini'nin
// özgün 8-bit sesleriyle kalır (4+ bölüm müzikleri, bölüm sonları, ıspanak dışı özel nesne sesleri...).
// Adsız arcade efektleri (WAV 17-28) ses şekline göre eşlendi: yanlış olan varsa sadece bu tablo değişir.
window.ORIG_SOUNDS = {
  music_menu: 'music_orig_title', music_game_start: 'music_orig_start', music_kidnapped: 'music_orig_kidnapped',
  music_spinach: 'music_orig_spinach', music_sinking: 'music_orig_sinking',
  die: 'orig_die', heart: 'orig_heart', heart2: 'orig_heart', punch1: 'orig_punch', punch_hit: 'orig_punch_hit',
  step1: 'orig_step1', step2: 'orig_step2', step3: 'orig_step3', climb: 'orig_step2', land: 'orig_land',
  seesaw: 'orig_seesaw', bottle_throw: 'orig_bottle', splash: 'orig_splash'
};

window.SOUNDS = [
  'click', 'heart', 'heart2', 'spinach', 'win', 'die', 'gameover', 'punch1', 'punch_hit',
  'step1', 'step2', 'step3', 'climb', 'land', 'throw', 'bottle_throw', 'pipe_toot',
  'bluto_ko', 'barrel_break', 'seesaw', 'mover_slide', 'bell_gong', 'frost_blast', 'cannon_boom',
  'bongo_boom', 'geyser_whoosh', 'steam_blast', 'bucket_hit', 'bucket_drop', 'splash',
  'music_menu', 'music_game_start', 'music_kidnapped', 'music_sinking', 'music_spinach',
  'music_clear1', 'music_clear2', 'music_clear3', 'music_clear4', 'music_clear5', 'music_clear6',
  'music_clear7', 'music_clear8', 'music_clear9',
  'music_clear13', 'music_clear14', 'music_clear15',
  'music_orig_clear1', 'music_orig_clear2', 'music_orig_clear3', 'music_orig_bucket', 'music_bottle'
].map((k) => ({ key: k.startsWith('music') ? k : 'sfx_' + k, files: [`assets/audio/${window.ORIG_SOUNDS[k] || k}.mp3`] }));

window.MUSIC_LAZY = {
  music_level1: 'assets/audio/music_level1.mp3',
  music_level2: 'assets/audio/music_level2.mp3',
  music_level3: 'assets/audio/music_level3.mp3',
  music_level4: 'assets/audio/music_level4.mp3',
  music_level5: 'assets/audio/music_level5.mp3',
  music_level6: 'assets/audio/music_level6.mp3',
  music_level7: 'assets/audio/music_level7.mp3',
  music_level8: 'assets/audio/music_level8.mp3',
  music_level9: 'assets/audio/music_level9.mp3',
  music_level10: 'assets/audio/music_level10.mp3',
  music_level11: 'assets/audio/music_level11.mp3',
  music_level12: 'assets/audio/music_level12.mp3',
  music_level13: 'assets/audio/music_level13.mp3',
  music_level14: 'assets/audio/music_level14.mp3',
  music_level15: 'assets/audio/music_level15.mp3',
  music_level16: 'assets/audio/music_level16.mp3',
  music_level17: 'assets/audio/music_level17.mp3',
  music_level18: 'assets/audio/music_level18.mp3',
  music_level19: 'assets/audio/music_level19.mp3',
  music_level20: 'assets/audio/music_level20.mp3',
  music_clear10: 'assets/audio/music_clear10.mp3',
  music_clear11: 'assets/audio/music_clear11.mp3',
  music_clear12: 'assets/audio/music_clear12.mp3',
  music_clear16: 'assets/audio/music_clear16.mp3',
  music_clear17: 'assets/audio/music_clear17.mp3',
  music_clear18: 'assets/audio/music_clear18.mp3',
  music_clear19: 'assets/audio/music_clear19.mp3',
  music_clear20: 'assets/audio/music_clear20.mp3',
  // Orijinal Popeye (NES) bölüm müzikleri: 1-3. bölüm
  music_orig_stage1: 'assets/audio/music_orig_stage1.mp3',
  music_orig_stage2: 'assets/audio/music_orig_stage2.mp3',
  music_orig_stage3: 'assets/audio/music_orig_stage3.mp3'
};

// v0.061: 16-20. bölümlerin görselleri açılışta değil, yalnızca o bölüme girince yüklenir (hızlı açılış)
window.STAGE_IMAGES_LAZY = {
  16: [
    ['bg_level16', 'assets/bg/level16.jpg'],
    ['conv_belt', 'assets/sprites/conv_belt.png'],
    ['conv_press', 'assets/sprites/conv_press.png'],
    ['conv_switch', 'assets/sprites/conv_switch.png'],
    ['spinach_can', 'assets/sprites/spinach_can.png']
  ],
  17: [
    ['bg_level17', 'assets/bg/level17.jpg'],
    ['wind_flag', 'assets/sprites/wind_flag.png'],
    ['wind_vane', 'assets/sprites/wind_vane.png'],
    ['wind_gust', 'assets/sprites/wind_gust.png']
  ],
  18: [
    ['bg_level18', 'assets/bg/level18.jpg'],
    ['grav_btn', 'assets/sprites/grav_btn.png'],
    ['lab_tube', 'assets/sprites/lab_tube.png']
  ],
  19: [
    ['bg_level19', 'assets/bg/level19.jpg'],
    ['train_loco', 'assets/sprites/train_loco.png'],
    ['train_wagon', 'assets/sprites/train_wagon.png'],
    ['train_tunnel', 'assets/sprites/train_tunnel.png'],
    ['desert_cactus', 'assets/sprites/desert_cactus.png'],
    ['train_star', 'assets/sprites/train_star.png']
  ],
  20: [
    ['bg_level20', 'assets/bg/level20.jpg'],
    ['bg_victory_cove', 'assets/bg/victory_cove.jpg'],
    ['hag_boss_atk', 'assets/sprites/hag_boss_atk.png'],
    ['hag_boss_hurt', 'assets/sprites/hag_boss_hurt.png'],
    ['hag_boss_ko', 'assets/sprites/hag_boss_ko.png'],
    ['magic_wave', 'assets/sprites/magic_wave.png']
  ]
};

window.SOUND_BAGS = [
  { key: 'step', keys: ['sfx_step1', 'sfx_step2', 'sfx_step3'] },
  { key: 'heart', keys: ['sfx_heart', 'sfx_heart2'] },
  { key: 'punch', keys: ['sfx_punch1'] }
];

// Popeye'nin sonradan eklenen poz kareleri (ayakta duruş ölçeğinde kesildi; player.setFacing bunları sabit oranla basar)
window.POPEYE_POSES = ['popeye_jump_0', 'popeye_jump_1', 'popeye_drop_0', 'popeye_land_0', 'popeye_hurt_0', 'popeye_dizzy_0', 'popeye_victory_0', 'popeye_power_0'];
