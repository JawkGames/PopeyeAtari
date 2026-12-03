// Ses listesi: oyun kodu sesleri bu anahtarlarla çalar; dosyası olmayan anahtar sessizce atlanır.
// Efektler açılışta yüklenir; bölüm müzikleri ilk o bölüme gelince yüklenir (açılış hızlı kalsın).
// Aynı olay için birden çok ses = torba (SOUND_BAGS): karışık sırayla, hepsi bir kez çalınmadan tekrar etmez.
window.SOUNDS = [
  'click', 'heart', 'heart2', 'spinach', 'win', 'die', 'gameover', 'punch1', 'punch_hit',
  'step1', 'step2', 'step3', 'climb', 'land', 'throw', 'bottle_throw', 'pipe_toot',
  'bluto_ko', 'barrel_break', 'seesaw', 'mover_slide', 'bell_gong', 'frost_blast', 'cannon_boom',
  'bongo_boom', 'geyser_whoosh', 'steam_blast', 'bucket_hit', 'bucket_drop', 'splash',
  'music_menu', 'music_game_start', 'music_kidnapped', 'music_sinking', 'music_spinach',
  'music_clear1', 'music_clear2', 'music_clear3', 'music_clear4', 'music_clear5', 'music_clear6',
  'music_clear7', 'music_clear8', 'music_clear9',
  'music_clear13', 'music_clear14', 'music_clear15',
  // Orijinal Popeye sesleri (kullanıcı isteği, 1-3. bölüm): kısa olanlar açılışta
  'music_orig_clear1', 'music_orig_clear2', 'music_orig_clear3', 'music_orig_spinach', 'music_orig_kidnapped', 'music_orig_start'
].map((k) => ({ key: k.startsWith('music') ? k : 'sfx_' + k, files: [`assets/audio/${k}.mp3`] }));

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
  music_level13: 'assets/audio/music_level13.mp3',
  music_level14: 'assets/audio/music_level14.mp3',
  music_level15: 'assets/audio/music_level15.mp3',
  // Orijinal Popeye bölüm müzikleri + batma müziği (uzun, bölüme gelince yüklenir)
  music_orig_stage1: 'assets/audio/music_orig_stage1.mp3',
  music_orig_stage2: 'assets/audio/music_orig_stage2.mp3',
  music_orig_stage3: 'assets/audio/music_orig_stage3.mp3',
  music_orig_sinking: 'assets/audio/music_orig_sinking.mp3'
};

window.SOUND_BAGS = [
  { key: 'step', keys: ['sfx_step1', 'sfx_step2', 'sfx_step3'] },
  { key: 'heart', keys: ['sfx_heart', 'sfx_heart2'] },
  { key: 'punch', keys: ['sfx_punch1'] }
];

// Popeye'nin sonradan eklenen poz kareleri (ayakta duruş ölçeğinde kesildi; player.setFacing bunları sabit oranla basar)
window.POPEYE_POSES = ['popeye_jump_0', 'popeye_jump_1', 'popeye_drop_0', 'popeye_land_0', 'popeye_hurt_0', 'popeye_dizzy_0', 'popeye_victory_0', 'popeye_power_0'];
