// PC testi: bölüme atlama tuşları. 1-9 rakam, 10. bölümden sonra klavyenin üst sırası (E R T Y U I O P).
// Bölüm sayısı LEVEL_DATA'dan gelir; yeni bölüm eklenince tuş kendiliğinden atanır. Android uygulamasında kapalı.
window.LEVEL_KEYS = ['ONE', 'TWO', 'THREE', 'FOUR', 'FIVE', 'SIX', 'SEVEN', 'EIGHT', 'NINE', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P', 'F', 'G', 'H'];
window.bindLevelKeys = (scene, dataFor) => {
  if (window.GAME_CONFIG.isAndroidBuild || !scene.input.keyboard) return;
  const count = Object.keys(window.LEVEL_DATA).length;
  window.LEVEL_KEYS.slice(0, count).forEach((k, i) => {
    scene.input.keyboard.on('keydown-' + k, () => scene.scene.start('GameScene', dataFor(i + 1)));
  });
  // M: bölüm tablosu (reklamla kilit açma + satın alma sayfası) — PC testi
  scene.input.keyboard.on('keydown-M', () => scene.scene.start('LevelSelectScene', {}));
};

window.BootScene = class BootScene extends Phaser.Scene {
  constructor() { super('BootScene'); }

  preload() {
    // Klasik yükleme ekranı index.html'deki #acilis: kapak siyah-beyazdan soldan sağa renklenir
    this.load.on('progress', (p) => window.Loading.set(p));
    window.SOUNDS.forEach((s) => this.load.audio(s.key, s.files));

    this.load.image('bg_start', 'assets/bg/start.jpg');
    // Bölüm tablosu küçük resimleri (bgKey -> thumb_bgKey, assets/thumbs)
    Object.values(window.LEVEL_DATA).forEach((d) => this.load.image('thumb_' + d.bgKey, `assets/thumbs/${d.bgKey.replace('bg_', '')}.jpg`));
    this.load.image('bg_lose', 'assets/bg/lose.jpg');
    this.load.image('bg_level1', 'assets/bg/level1.jpg');
    this.load.image('bg_level2', 'assets/bg/level2.jpg');
    this.load.image('bg_level3', 'assets/bg/level3.jpg');
    this.load.image('bg_level4', 'assets/bg/level4.jpg');
    this.load.image('bg_level5', 'assets/bg/level5.jpg');
    this.load.image('bg_level6', 'assets/bg/level6.jpg');
    this.load.image('bg_level7', 'assets/bg/level7.jpg');
    this.load.image('bg_level8', 'assets/bg/level8.jpg');
    this.load.image('bg_level9', 'assets/bg/level9.jpg');
    this.load.image('bg_level10', 'assets/bg/level10.jpg');
    this.load.image('bg_level11', 'assets/bg/level11.jpg');
    this.load.image('bg_level12', 'assets/bg/level12.jpg');
    this.load.image('bg_level13', 'assets/bg/level13.jpg');
    this.load.image('bg_level14', 'assets/bg/level14.jpg');
    this.load.image('bg_level15', 'assets/bg/level15.jpg');

    this.load.image('btn_up', 'assets/ui/btn_up.png');
    this.load.image('btn_down', 'assets/ui/btn_down.png');
    this.load.image('btn_left', 'assets/ui/btn_left.png');
    this.load.image('btn_right', 'assets/ui/btn_right.png');
    this.load.image('btn_punch', 'assets/ui/btn_punch.png');
    // v0.068 ahşap dokunmatik düğmeler: basılı hâli _p
    ['up', 'down', 'left', 'right', 'punch'].forEach((k) => this.load.image(`btn_${k}_p`, `assets/ui/btn_${k}_p.png`));
    // v0.020 denizci arayüz seti (yazılar kodla, 17 dil)
    ['ic_sound_on', 'ic_sound_off', 'ic_pause', 'ic_play', 'ic_home', 'ic_fullscreen', 'ic_globe', 'ic_restart',
      'badge_x2', 'badge_slow', 'badge_life', 'badge_ad', 'btn_green', 'btn_red', 'panel_board', 'medal_popeye', 'bubble',
      'w_lock', 'w_frame', 'w_banner', 'w_btn', 'w_tag', 'g_bar']
      .forEach((k) => this.load.image(k, `assets/ui/${k}.png`));
    Object.keys(window.AD_CARDS).forEach((k) => this.load.image(k, `assets/ui/${k}.png`));

    for (let i = 0; i < 6; i++) this.load.image(`popeye_walk_${i}`, `assets/sprites/popeye_walk_${i}.png`);
    for (let i = 0; i < 5; i++) this.load.image(`popeye_climb_${i}`, `assets/sprites/popeye_climb_${i}.png`);
    this.load.image('popeye_climb_01', 'assets/sprites/popeye_climb_01.png');
    for (let i = 0; i < 3; i++) this.load.image(`popeye_ladder_${i}`, `assets/sprites/popeye_ladder_${i}.png`);
    for (let i = 0; i < 4; i++) this.load.image(`popeye_fall_${i}`, `assets/sprites/popeye_fall_${i}.png`);
    this.load.image('popeye_idle_0', 'assets/sprites/popeye_idle_0.png');
    this.load.image('popeye_flex_0', 'assets/sprites/popeye_flex_0.png');
    this.load.image('popeye_punch_0', 'assets/sprites/popeye_punch_0.png');
    this.load.image('popeye_win_0', 'assets/sprites/popeye_win_0.png');
    window.POPEYE_POSES.forEach((k) => this.load.image(k, `assets/sprites/${k}.png`));

    for (let i = 0; i < 6; i++) this.load.image(`bluto_walk_${i}`, `assets/sprites/bluto_walk_${i}.png`);
    for (let i = 0; i < 5; i++) this.load.image(`bluto_fall_${i}`, `assets/sprites/bluto_fall_${i}.png`);
    this.load.image('bluto_throw_0', 'assets/sprites/bluto_throw_0.png');
    this.load.image('bluto_punchup_0', 'assets/sprites/bluto_punchup_0.png');
    this.load.image('bluto_punchup_1', 'assets/sprites/bluto_punchup_1.png');
    this.load.image('bluto_punchdown_0', 'assets/sprites/bluto_punchdown_0.png');
    this.load.image('bluto_love_0', 'assets/sprites/bluto_love_0.png');
    this.load.image('bluto_win_0', 'assets/sprites/bluto_win_0.png');

    for (let i = 0; i < 4; i++) this.load.image(`olive_walk_${i}`, `assets/sprites/olive_walk_${i}.png`);
    this.load.image('olive_kiss_0', 'assets/sprites/olive_kiss_0.png');
    this.load.image('olive_kiss_1', 'assets/sprites/olive_kiss_1.png');
    this.load.image('olive_panic_0', 'assets/sprites/olive_panic_0.png');
    this.load.image('olive_win_0', 'assets/sprites/olive_win_0.png');

    for (let i = 0; i < 3; i++) this.load.image(`hag_${i}`, `assets/sprites/hag_${i}.png`);
    this.load.spritesheet('vulture_carry', 'assets/sprites/vulture_carry.png', { frameWidth: 167, frameHeight: 179 });
    this.load.spritesheet('vulture_fly', 'assets/sprites/vulture_fly.png', { frameWidth: 170, frameHeight: 174 });
    this.load.image('skull_0', 'assets/sprites/skull_0.png');
    this.load.image('heart_0', 'assets/sprites/heart_0.png');
    this.load.image('heart_1', 'assets/sprites/heart_1.png');
    this.load.image('heart_2', 'assets/sprites/heart_2.png');
    this.load.image('heart_broken_L', 'assets/sprites/heart_broken_L.png');
    this.load.image('heart_broken_R', 'assets/sprites/heart_broken_R.png');
    this.load.image('spinach', 'assets/sprites/spinach.png');
    this.load.image('seesaw_L', 'assets/sprites/seesaw_L.png');
    this.load.image('seesaw_R', 'assets/sprites/seesaw_R.png');
    this.load.image('bucket', 'assets/sprites/bucket.png');
    this.load.image('bucket_head', 'assets/sprites/bucket_head.png');
    this.load.image('punchbag', 'assets/sprites/punchbag.png');
    this.load.image('punchbag_swing', 'assets/sprites/punchbag_swing.png');
    this.load.image('l1_handrails', 'assets/sprites/l1_handrails.png');
    this.load.image('l3_mover', 'assets/sprites/l3_mover.png');
    this.load.image('l3_handrails', 'assets/sprites/l3_handrails.png');
    this.load.image('l3_top_rail', 'assets/sprites/l3_top_rail.png');
    this.load.image('l5_ice_house', 'assets/sprites/l5_ice_house.png');
    ['l6_wall_l', 'l6_wall_r', 'l17_rail_top', 'l17_rail_mid'].forEach((k) => this.load.image(k, `assets/sprites/${k}.png`));
    this.load.image('l4_handrails', 'assets/sprites/l4_handrails.png');
    this.load.image('l4_top_rail', 'assets/sprites/l4_top_rail.png');

    // v0.029: orijinal Nintendo Popeye eksik sprite'ları (notalar, H-E-L-P, şişe, merdiven basamağı, porte, Wimpy, Swee'Pea, Bernard, ara sahne)
    ['note_0', 'note_1', 'note_2', 'letter_H', 'letter_E', 'letter_L', 'letter_P',
      'bottle_0', 'bottle_break_0', 'bottle_break_1', 'bottle_break_2',
      'ladder_rung', 'l3_ladder_piece', 'music_staff', 'splash_0', 'pipe_puff', 'bonus_heart', 'alert_badge',
      'wimpy_sit', 'wimpy_jump', 'sweepea_0', 'popeye_face_0', 'popeye_face_1',
      'star_0', 'star_1', 'star_2', 'bell_0', 'bell_ring', 'shockwave', 'bulb_off', 'bulb_on', 'beacon_glow',
      'ice_0', 'ice_1', 'ice_2', 'frost_lever_0', 'frost_lever_1', 'frost_wave', 'aurora_glow', 'ice_cube',
      'gem_0', 'gem_1', 'gem_2', 'cannon_0', 'cannon_fire', 'cannonball', 'chest_closed', 'chest_open',
      'flower_0', 'flower_1', 'flower_2', 'bongo_0', 'bongo_hit', 'lotus_glow',
      'pearl_0', 'pearl_1', 'pearl_2', 'geyser_0', 'geyser_burst', 'trident_glow',
      'gear_0', 'gear_1', 'gear_2', 'steam_valve_0',
      'egypt_0', 'egypt_1', 'egypt_2', 'obelisk_0', 'obelisk_lit', 'sun_emblem',
      'carnival_0', 'carnival_1', 'carnival_2', 'striker_0', 'striker_hit', 'carnival_star',
      'space_0', 'space_1', 'rocket_glow', 'tesla_0',
      'pump_part_0', 'pump_part_1', 'hand_pump_0', 'hand_pump_1',
      'bulb_drop_0', 'streetlamp_off', 'streetlamp_on', 'generator_0', 'generator_on',
      'ferris_wheel', 'ferris_cabin', 'ferris_lever_0', 'ferris_lever_1', 'ferris_bulb_0', 'ferris_bulb_1']
      .forEach((k) => this.load.image(k, `assets/sprites/${k}.png`));
  }

  create() {
    this.createAnims();
    window.SOUND_BAGS.forEach((b) => window.AudioManager.registerBag(b.key, b.keys));
    window.AudioManager.apply();
    this.scene.start('MenuScene');
  }

  createAnims() {
    const seq = (prefix, count) => Array.from({ length: count }, (_, i) => ({ key: `${prefix}_${i}` }));
    this.anims.create({ key: 'popeye_walk', frames: seq('popeye_walk', 6), frameRate: 11, repeat: -1 });
    this.anims.create({
      key: 'popeye_climb_vert',
      frames: [{ key: 'popeye_climb_1' }, { key: 'popeye_climb_2' }, { key: 'popeye_climb_3' }, { key: 'popeye_climb_4' }],
      frameRate: 9, repeat: -1
    });
    this.anims.create({
      key: 'popeye_climb_side',
      frames: [{ key: 'popeye_climb_0' }, { key: 'popeye_climb_01' }],
      frameRate: 7, repeat: -1
    });
    this.anims.create({
      key: 'popeye_ladder_side',
      frames: [{ key: 'popeye_ladder_0' }, { key: 'popeye_ladder_1' }, { key: 'popeye_ladder_2' }],
      frameRate: 8, repeat: -1
    });
    this.anims.create({ key: 'popeye_fall', frames: seq('popeye_fall', 4), frameRate: 8, repeat: -1 });
    const one = (key, img) => this.anims.create({ key, frames: [{ key: img }], frameRate: 1, repeat: -1 });
    one('popeye_drop', 'popeye_drop_0');
    one('popeye_land', 'popeye_land_0');
    one('popeye_hurt', 'popeye_hurt_0');
    one('popeye_power', 'popeye_power_0');
    this.anims.create({ key: 'popeye_jump', frames: [{ key: 'popeye_jump_0' }, { key: 'popeye_jump_1' }], frameRate: 8, repeat: 0 });
    one('popeye_victory', 'popeye_victory_0');
    this.anims.create({ key: 'popeye_idle', frames: [{ key: 'popeye_idle_0' }], frameRate: 1, repeat: -1 });
    this.anims.create({ key: 'popeye_flex', frames: [{ key: 'popeye_flex_0' }], frameRate: 1, repeat: -1 });
    this.anims.create({ key: 'popeye_punch', frames: [{ key: 'popeye_punch_0' }], frameRate: 1, repeat: 0 });
    this.anims.create({ key: 'popeye_win', frames: [{ key: 'popeye_win_0' }], frameRate: 1, repeat: -1 });

    this.anims.create({ key: 'bluto_walk', frames: seq('bluto_walk', 6), frameRate: 9, repeat: -1 });
    this.anims.create({ key: 'bluto_fall', frames: seq('bluto_fall', 5), frameRate: 8, repeat: -1 });
    // v0.078: hazırlık + atış = ~0.3 sn
    this.anims.create({ key: 'bluto_throw', frames: [{ key: 'bluto_punchup_1' }, { key: 'bluto_throw_0' }], frameRate: 6.5, repeat: 0 });
    this.anims.create({ key: 'bluto_punchup', frames: [{ key: 'bluto_punchup_0' }, { key: 'bluto_punchup_1' }], frameRate: 6, repeat: -1 });
    this.anims.create({ key: 'bluto_punchdown', frames: [{ key: 'bluto_punchdown_0' }], frameRate: 1, repeat: -1 });

    this.anims.create({ key: 'olive_walk', frames: seq('olive_walk', 4), frameRate: 7, repeat: -1 });
    this.anims.create({ key: 'olive_kiss', frames: [{ key: 'olive_kiss_0' }, { key: 'olive_kiss_1' }], frameRate: 4, repeat: 0 });

    this.anims.create({ key: 'hag_walk', frames: seq('hag', 3), frameRate: 6, repeat: -1 });
    this.anims.create({ key: 'vulture_carry', frames: this.anims.generateFrameNumbers('vulture_carry', { start: 0, end: 11 }), frameRate: 12, repeat: -1 });
    this.anims.create({ key: 'vulture_fly', frames: this.anims.generateFrameNumbers('vulture_fly', { start: 0, end: 11 }), frameRate: 12, repeat: -1 });
    this.anims.create({ key: 'heart_float', frames: [{ key: 'heart_0' }, { key: 'heart_1' }, { key: 'heart_2' }, { key: 'heart_1' }], frameRate: 5, repeat: -1 });
    this.anims.create({ key: 'bottle_break', frames: [{ key: 'bottle_break_0' }, { key: 'bottle_break_1' }, { key: 'bottle_break_2' }], frameRate: 10, repeat: 0 });
  }
};

window.MenuScene = class MenuScene extends Phaser.Scene {
  constructor() { super('MenuScene'); }

  // v0.078 zorluk seçimi: PLAY'e basınca cam panel; ← → ile NORMAL / ZOR, BAŞLA ile oyun (seçim saklanır)
  pickMode(onStart) {
    if (this.modeBox) return;
    const T = (k) => window.I18N.t(k);
    const c = this.add.container(640, 360).setDepth(300);
    const shade = this.add.rectangle(0, 0, 5000, 3000, 0x000000, 0.55).setInteractive();
    const box = this.add.image(0, 0, 'panel_board'); box.setScale(540 / box.width);
    const title = this.add.text(0, -118, T('modeTitle'), { fontSize: '40px', fontFamily: window.FONT_TITLE, color: '#ffd32a', stroke: '#07111e', strokeThickness: 7 }).setOrigin(0.5);
    const name = this.add.text(0, -28, '', { fontSize: '54px', fontFamily: window.FONT_TITLE, color: '#ffffff', stroke: '#07111e', strokeThickness: 8 }).setOrigin(0.5);
    const info = this.add.text(0, 30, '', { fontSize: '20px', fontFamily: window.FONT_TITLE, color: '#e8f4ff', stroke: '#07111e', strokeThickness: 4, align: 'center', wordWrap: { width: 330 } }).setOrigin(0.5);
    const show = () => {
      const hard = window.Mode.hard();
      name.setText(T(hard ? 'modeHard' : 'modeNormal')).setColor(hard ? '#ff6b6b' : '#7bed9f');
      info.setText(T(hard ? 'modeHardInfo' : 'modeNormalInfo'));
    };
    const arrow = (key, x) => {
      const a = this.add.image(x, -10, key).setInteractive({ useHandCursor: true });
      const s = 96 / a.width; a.setScale(s);
      a.on('pointerdown', () => {
        window.AudioManager.play(this, 'sfx_click');
        window.Mode.set(window.Mode.hard() ? 'normal' : 'hard'); show();
        this.tweens.add({ targets: a, scale: s * 0.9, duration: 70, yoyo: true });
      });
      return a;
    };
    const go = window.ImgButton(this, 'btn_green', T('startGame'), 240, () => {
      window.AudioManager.play(this, 'sfx_click'); onStart();
    }, { size: 30, depth: 301 }).setPosition(0, 118);
    shade.on('pointerdown', () => { c.destroy(); this.modeBox = null; });
    c.add([shade, box, title, arrow('btn_left', -200), arrow('btn_right', 200), name, info, go]);
    show();
    this.modeBox = c;
  }

  create() {
    this.modeBox = null;
    this.speedBoost = false;
    this.add.image(640, 360, 'bg_start').setDisplaySize(1280, 720);
    window.Loading.done();
    window.Ads.banner(true);
    window.AudioManager.playMusic(this, 'music_menu');
    window.Back.handler = null;      // ana menüde geri tuşu: 2 sn içinde ikinci basışta çıkış
    window.Back.onHide = null;

    const playZone = this.add.zone(640, 582, 330, 120).setInteractive({ useHandCursor: true });
    playZone.on('pointerdown', () => {
      window.AudioManager.play(this, 'sfx_click');
      this.pickMode(() => this.scene.start('GameScene', {
        level: 1, score: 0, lives: window.GAME_CONFIG.initialLives, speedBoost: this.speedBoost, freshStart: true
      }));
    });

    // İlk 3 bölüm bir kez bitince menüde BÖLÜMLER düğmesi (bölüm tablosu)
    if (window.Progress.selectSeen()) {
      window.ImgButton(this, 'btn_green', window.I18N.t('levelsTitle'), 220, () => {
        window.AudioManager.play(this, 'sfx_click');
        this.scene.start('LevelSelectScene', {});
      }, { size: 28 }).setPosition(1090, 600);
    }

    const speedCard = window.AdCard(this, 'card_speed', 380, () => this.takeSpeed()).setPosition(205, 92);
    const speedBadge = this.add.text(205, 92, '', {
      fontSize: '18px', fontFamily: window.FONT_TITLE, color: '#2ed573', stroke: '#07111e', strokeThickness: 4
    }).setOrigin(0.5);

    // Hız bonusu ödüllü reklamla (oyun başına bir kez)
    this.takeSpeed = () => {
      if (this.speedBoost) return;
      window.Ads.rewarded((ok) => {
        if (!ok) { window.toast(this, window.I18N.t('adNotReady')); return; }
        this.speedBoost = true;
        speedCard.setVisible(false);
        speedBadge.setText(window.I18N.t('speedActive'));
      });
    };

    const btns = [];
    if (!window.PLATFORM.app) window.UtilButton(this, 'ic_fullscreen', () => window.Fullscreen.toggle()).setPosition(36, 40);   // v0.070 sol üst
    const langBtn = window.UtilButton(this, 'ic_globe', () => {
      const l = window.I18N.toggle();
      langCode.setText(l.toUpperCase());
      speedCard.refresh();
      if (this.speedBoost) speedBadge.setText(window.I18N.t('speedActive'));
    });
    const langCode = window.Layout.fixed(this.add.text(0, 0, window.I18N.lang.toUpperCase(), {
      fontSize: '15px', fontFamily: window.FONT_TITLE, color: '#ffffff', stroke: '#07111e', strokeThickness: 4
    }).setOrigin(0.5).setDepth(97));
    btns.push(langBtn);
    const soundKey = () => (window.AudioManager.muted ? 'ic_sound_off' : 'ic_sound_on');
    const muteBtn = window.UtilButton(this, soundKey(), () => { window.AudioManager.toggleMute(); muteBtn.setIcon(soundKey()); });
    btns.push(muteBtn);
    const ver = window.Layout.fixed(this.add.text(0, 72, window.GAME_CONFIG.version, {
      fontSize: '14px', fontFamily: window.FONT_BODY, color: '#ffffff', stroke: '#07111e', strokeThickness: 3
    }).setOrigin(1, 0));
    const best = window.Best.get();
    if (best > 0) this.add.text(640, 690, `${window.I18N.t('best')}: ${best}`, {
      fontSize: '24px', fontFamily: window.FONT_TITLE, color: '#ffd32a', stroke: '#07111e', strokeThickness: 5
    }).setOrigin(0.5);
    window.Layout.setup(this, 'bg_start', (s) => {
      btns.forEach((b, i) => b.setPosition(s.W - 36 - i * 58, 40));
      langCode.setPosition(langBtn.x, 62);
      ver.setPosition(s.W - 12, 72);
    });

    // PC testi: bölüme atlama tuşları (ortak tablo LEVEL_KEYS, uygulamada kapalı)
    window.bindLevelKeys(this, (level) => ({ level, score: 0, lives: window.GAME_CONFIG.initialLives, speedBoost: this.speedBoost, freshStart: level === 1 }));
  }
};

window.GameScene = class GameScene extends Phaser.Scene {
  constructor() { super('GameScene'); }

  init(data) {
    this.levelNum = data.level || 1;
    this.score = data.score || 0;
    this.lives = data.lives !== undefined ? data.lives : window.GAME_CONFIG.initialLives;
    this.speedBoost = !!data.speedBoost;
    this.freshStart = !!data.freshStart;
    this.heartsCollected = 0;
    this.levelWon = false;
    this.introLock = false;
    this.introMusicOn = false;
    this.ladderReady = false;
    this.currentMusicMode = null;
    this.boosts = { double: 0, slow: 0 };
  }

  // v0.061: 16-20. bölümlerin görsel ve bölüm sonu müzikleri yalnızca o bölüme girince yüklenir
  preload() {
    const mapIdx = window.stageOf(this.levelNum).key;
    const imgs = window.STAGE_IMAGES_LAZY && window.STAGE_IMAGES_LAZY[mapIdx];
    if (imgs) {
      imgs.forEach(([key, url]) => {
        if (!this.textures.exists(key)) this.load.image(key, url);
      });
    }
    const rawDef = window.LEVEL_DATA[mapIdx];
    const clearKey = (rawDef && rawDef.clearMusicKey) || ('music_clear' + mapIdx);
    if (window.MUSIC_LAZY && window.MUSIC_LAZY[clearKey] && !this.cache.audio.exists(clearKey)) {
      this.load.audio(clearKey, window.MUSIC_LAZY[clearKey]);
    }
  }

  create() {
    this.time.delayedCall(0, () => this.snapProps());      // v0.062: yumruklanan nesneler zemine otursun
    const stage = window.stageOf(this.levelNum);
    this.totalStages = window.LEVEL_ORDER.length;
    this.stagePos = stage.pos;                                          // oyuncunun gördüğü bölüm sırası (1..20)
    const mapIdx = stage.key;                                           // LEVEL_DATA iç anahtarı
    this.mapIdx = mapIdx;
    this.loop = stage.loop;                                             // kaçıncı tur (0 = ilk tur)
    const speedScale = 1 + this.loop * 0.22;
    const rawDef = window.LEVEL_DATA[mapIdx];
    // Kopya al: 3. bölüm rescueLadder ve 20. bölüm çöken platformlar yalnızca bu koşuyu etkilesin
    this.levelDef = Object.assign({}, rawDef, {
      platforms: rawDef.platforms.map((p) => Object.assign({}, p)),
      ladders: rawDef.ladders.slice(),
      movers: []
    });
    // 3. bölüm: ip merdiven baştan vardır ama yalnızca açılan kısmı kadar tırmanılır (limitY = çıkılabilen en üst ayak hizası)
    if (rawDef.rescueLadder) {
      this.rescueLadder = Object.assign({}, rawDef.rescueLadder, { limitY: rawDef.rescueLadder.yBot });
      this.levelDef.rescueLadder = this.rescueLadder;
      this.levelDef.ladders.push(this.rescueLadder);
    }
    if (rawDef.mover) {
      const m = rawDef.mover;
      const sp = this.add.image(m.xLeft, m.top, 'l3_mover').setOrigin(0.5, 0).setDepth(7);
      sp.setDisplaySize(m.w, m.h);
      this.mover = { id: 'mover', mover: true, y: m.y, x1: m.xLeft - m.w / 2, x2: m.xLeft + m.w / 2, cx: m.xLeft, target: m.xLeft, armed: true, rideT: 0, sprite: sp, def: m };
      this.levelDef.movers.push(this.mover);
    }
    this.cDef = window.COLLECTIBLE_TYPES[this.levelDef.collectibleType] || window.COLLECTIBLE_TYPES.heart;

    this.add.image(640, 360, this.levelDef.bgKey).setDisplaySize(1280, 720).setDepth(0);
    this.handrailsOverlay = null;
    if (this.levelDef.handrailsKey) {
      this.handrailsOverlay = this.add.image(640, 360, this.levelDef.handrailsKey).setDisplaySize(1280, 720).setDepth(5);
    }
    if (this.levelDef.topRailKey) {
      // Tepe korkuluğu Safinaz'ın (depth:17) önünde durur ki arkada yürüyormuş gibi görünsün
      this.add.image(640, 360, this.levelDef.topRailKey).setDisplaySize(1280, 720).setDepth(18);
    }
    // v0.070 ortak ön katmanlar: Popeye ve Kabasakal'ın önünde (arkasından geçilir)
    (this.levelDef.frontLayers || []).forEach((l) => {
      this.add.image(l.x, l.y || 0, l.key).setOrigin(0, 0).setDisplaySize(l.w || 1280, l.h || 720).setDepth(l.depth || 30);
    });

    // 2. bölüm (Sokak): notaların dizileceği nota çizgisi (porte)
    if (this.levelDef.collectionMode === 'staff' && this.levelDef.staffPos) {
      const sp = this.levelDef.staffPos;
      const staff = this.add.image(sp.x, sp.y, 'music_staff').setDepth(12);
      staff.setScale(sp.width / staff.width);   // oranı korunur
    }
    // 3. bölüm (Gemi): orijinal 3D üst ip merdiven parçası; harf toplandıkça aşağıdan yukarıya crop ile açılır
    this.ladderReveal = null;
    if (this.levelDef.collectionMode === 'ladder' && this.levelDef.ladderPiecePos) {
      const lp = this.levelDef.ladderPiecePos;
      this.ladderReveal = this.add.image(lp.x, lp.y, 'l3_ladder_piece')
        .setOrigin(0, 0).setDisplaySize(lp.w, lp.h).setDepth(6).setVisible(false);
    }
    // 4. bölüm (Deniz Feneri): 12 enerji lambası + tepedeki fener ışığı + Altın Gemi Çanı
    this.beaconBulbs = [];
    this.beaconLight = null;
    if (this.levelDef.collectionMode === 'beacon' && this.levelDef.beacon) {
      const bc = this.levelDef.beacon;
      // v0.069: fener ışığı kodla (BeaconLight): toplandıkça büyür, dönen huzme, çevre aydınlanır
      this.beaconLight = new window.BeaconLight(this, bc.x, bc.y);
      (this.levelDef.heartSlots || []).forEach((pos) => {
        const b = this.add.image(pos.x, pos.y, 'bulb_off').setDepth(14);
        b.setScale(22 / b.height);
        this.beaconBulbs.push(b);
      });
    }
    this.bellSprite = null;
    this.bellCooldown = 0;
    if (this.levelDef.bell) {
      const bl = this.levelDef.bell;
      this.bellSprite = this.add.image(bl.x, bl.y, 'bell_0').setOrigin(0.5, 0.2).setDepth(16);
      this.bellSprite.setScale(56 / this.bellSprite.height);
    }

    // 5. bölüm (Buzul Liman): Aurora ışıkları + Buz Çapası + donma sayacı
    this.auroraSprite = null;
    this.frostHouse = this.levelDef.frostHouse ? new window.FrostHouse(this, this.levelDef.frostHouse) : null;
    if (this.levelDef.collectionMode === 'aurora' && this.levelDef.auroraPos) {
      const ap = this.levelDef.auroraPos;
      this.auroraSprite = this.add.image(ap.x, ap.y, 'aurora_glow').setDepth(4).setAlpha(0.08);
      this.auroraSprite.setDisplaySize(ap.w, 120);
    }
    this.frostSprite = null;
    this.frostCooldown = 0;
    this.freezeTimer = 0;
    this.iceCubeOverlay = null;
    if (this.levelDef.frostLever) {
      const fl = this.levelDef.frostLever;
      this.frostSprite = this.add.image(fl.x, fl.y, 'frost_lever_0').setOrigin(0.5, 0.5).setDepth(16);
      this.frostSprite.setScale(56 / this.frostSprite.height);
    }

    // 6. bölüm (Korsan Kalesi): Hazine Sandığı + Korsan Topu + gülleler
    this.chestSprite = null;
    if (this.levelDef.collectionMode === 'chest' && this.levelDef.chestPos) {
      const cp = this.levelDef.chestPos;
      this.chestSprite = this.add.image(cp.x, cp.y, 'chest_closed').setOrigin(0.5, 1).setDepth(14);
      this.chestSprite.setScale(66 / this.chestSprite.height);
    }
    this.cannonSprite = null;
    this.cannonCooldown = 0;
    this.cannonballs = [];
    if (this.levelDef.cannon) {
      const cn = this.levelDef.cannon;
      this.cannonSprite = this.add.image(cn.x, cn.y, 'cannon_0').setOrigin(0.5, 1).setDepth(16);
      this.cannonSprite.setScale(62 / this.cannonSprite.height);
    }

    // 7-8-9. bölümler ortak parlayan amblem (lotus / Poseidon mızrağı / dönen altın çark)
    this.emblemSprite = null;
    if (this.levelDef.collectionMode === 'emblem' && this.levelDef.emblem) {
      const em = this.levelDef.emblem;
      this.emblemSprite = this.add.image(em.x, em.y, em.key).setDepth(13).setAlpha(0.18).setScale(0.35);
      if (em.spin) this.tweens.add({ targets: this.emblemSprite, angle: 360, duration: 5000, repeat: -1 });
    }
    // 7. bölüm Tamtam Davulu, 8. bölüm Su Geyser Vanası, 9. bölüm Buhar Vanası
    this.bongoSprite = null; this.bongoCooldown = 0;
    if (this.levelDef.bongo) {
      this.bongoSprite = this.add.image(this.levelDef.bongo.x, this.levelDef.bongo.y, 'bongo_0').setOrigin(0.5, 1).setDepth(16);
      this.bongoSprite.setScale(58 / this.bongoSprite.height);
    }
    this.geyserSprite = null; this.geyserCooldown = 0;
    if (this.levelDef.geyser) {
      this.geyserSprite = this.add.image(this.levelDef.geyser.x, this.levelDef.geyser.y, 'geyser_0').setOrigin(0.5, 1).setDepth(16);
      this.geyserSprite.setScale(58 / this.geyserSprite.height);
    }
    this.steamSprite = null; this.steamCooldown = 0;
    if (this.levelDef.steamValve) {
      this.steamSprite = this.add.image(this.levelDef.steamValve.x, this.levelDef.steamValve.y, 'steam_valve_0').setOrigin(0.5, 0.5).setDepth(16);
      this.steamSprite.setScale(56 / this.steamSprite.height);
    }
    // 10. bölüm Güneş Obeliski, 11. bölüm Panayır Güç Çekici, 12. bölüm Tesla Jeneratörü
    this.obeliskSprite = null; this.obeliskCooldown = 0;
    if (this.levelDef.obelisk) {
      this.obeliskSprite = this.add.image(this.levelDef.obelisk.x, this.levelDef.obelisk.y, 'obelisk_0').setOrigin(0.5, 1).setDepth(16);
      this.obeliskSprite.setScale(62 / this.obeliskSprite.height);
    }
    this.strikerSprite = null; this.strikerCooldown = 0;
    if (this.levelDef.striker) {
      this.strikerSprite = this.add.image(this.levelDef.striker.x, this.levelDef.striker.y, 'striker_0').setOrigin(0.5, 1).setDepth(16);
      this.strikerSprite.setScale(68 / this.strikerSprite.height);
    }
    this.teslaSprite = null; this.teslaCooldown = 0;
    if (this.levelDef.tesla) {
      this.teslaSprite = this.add.image(this.levelDef.tesla.x, this.levelDef.tesla.y, 'tesla_0').setOrigin(0.5, 1).setDepth(16);
      this.teslaSprite.setScale(64 / this.teslaSprite.height);
    }

    this.player = new window.PopeyePlayer(this, this.levelDef.playerSpawn.x, this.levelDef.playerSpawn.y, this.levelDef);
    this.bluto = new window.BlutoEnemy(this, this.levelDef.blutoSpawn.x, this.levelDef.blutoSpawn.y, this.levelDef, speedScale);
    this.olive = new window.OliveManager(this, this.levelDef, (sx, sy) => this.handleItemSunk(sx, sy));
    this.spinachSpots = new window.SpinachSpots(this, this.levelDef.spinachSpots);
    this.projectiles = new window.ProjectilePool(this);

    // v0.058: 13. bölüm Su Baskını, 14. bölüm Elektrik Kesintisi, 15. bölüm Dönme Dolap
    this.initFlood();
    this.initBlackout();
    this.initFerris();
    // v0.061: 16. Konserve Fabrikası, 17. Fırtınalı Çatılar, 18. Ters Yer Çekimi, 19. Vahşi Batı Treni, 20. Boss
    this.initConveyor();
    this.initWind();
    this.initAntiGrav();
    this.initTrain();
    this.initBoss();

    this.extraEnemies = [];
    // Kuru kafa atan cadı: 5-6. bölümlerde 1. turda da aktif (hasHagAlways), diğer bölümlerde 2. turdan itibaren
    if (this.levelDef.hasHag && (this.levelDef.hasHagAlways || this.loop >= 1)) this.extraEnemies.push(new window.SeaHagEnemy(this, this.levelDef, speedScale));
    this.vulture = null;
    if (this.levelDef.hasVulture) {
      this.vulture = new window.VultureEnemy(this, 245);
      this.extraEnemies.push(this.vulture);
    }

    this.seesawSprite = null;
    this.seesawCooldown = 0;
    this.wimpy = null;
    if (this.levelDef.seesaw) {
      this.seesawSprite = this.add.sprite(this.levelDef.seesaw.x, this.levelDef.seesaw.y, 'seesaw_L')
        .setOrigin(0.5, 1).setDepth(15);
      this.seesawSprite.setScale(52 / this.seesawSprite.height);
      if (this.levelDef.seesaw.wimpy) {
        this.wimpy = new window.WimpySeesaw(this, this.levelDef.seesaw);
      }
    }

    this.sweepea = null;
    if (this.levelDef.sweepea) {
      this.sweepea = new window.SweePeaBonus(this, this.levelDef.sweepea);
    }

    this.punchBagCooldown = 0;
    this.punchBagSprite = null;
    this.bucketSprite = null;
    this.bucketState = 'none'; // hanging, falling, on_bluto, respawn
    this.bucketVy = 0;
    this.bucketTimer = 0;

    if (this.levelDef.punchBag) {
      this.punchBagSprite = this.add.sprite(this.levelDef.punchBag.x, this.levelDef.punchBag.y, 'punchbag')
        .setOrigin(0.5, 0).setDepth(15);
      this.punchBagSprite.setScale(95 / this.punchBagSprite.height);
    }
    if (this.levelDef.bucket) {
      this.bucketSprite = this.add.sprite(this.levelDef.bucket.x, this.levelDef.bucket.y, 'bucket')
        .setOrigin(0.5, 0).setDepth(22);
      this.bucketBaseScale = 46 / this.bucketSprite.width;
      this.bucketSprite.setScale(this.bucketBaseScale);
      this.bucketState = 'hanging';
    }

    this.ui = new window.GameUI(this, 0, this.lives, this.score, this.levelNum);
    this.ui.setCollectibleIcon(this.cDef.hudIcon);
    this.offers = new window.OfferManager(this);
    window.Layout.setup(this, this.levelDef.bgKey, (s) => {
      this.ui.layout(s);
      this.offers.layout(s);
      window.Ads.banner(this.ui.bannerFits(s.W));
    });

    window.Back.handler = () => { if (!this.levelWon) this.ui.setPaused(!this.ui.paused); return true; };
    window.Back.onHide = () => this.ui.setPaused(true);
    this.cursors = this.input.keyboard.createCursorKeys();
    this.wasd = this.input.keyboard.addKeys('W,A,S,D,SPACE');

    window.bindLevelKeys(this, (level) => ({ level, score: this.score, lives: this.lives, speedBoost: this.speedBoost }));
    this.bindSecretSkip();

    // Bölüm başı yazısı
    const intro = this.add.text(640, 300, `${window.I18N.t('level')} ${this.levelNum}`, {
      fontSize: '56px', fontFamily: window.FONT_TITLE, color: '#ffd32a', stroke: '#07111e', strokeThickness: 8
    }).setOrigin(0.5).setDepth(80).setScale(0.6);
    this.tweens.add({ targets: intro, scale: 1, duration: 300, ease: 'Back.easeOut' });
    this.tweens.add({ targets: intro, alpha: 0, delay: 1100, duration: 400, onComplete: () => intro.destroy() });

    // Bölüm açılış müziği / 3. bölüm kaçırma sahnesi
    if (this.levelDef.hasKidnapIntro) {
      this.playKidnapIntro();
    } else {
      // v0.075: eski oyundaki açılış (Kabasakal âşık, Popeye çiçekle gelir, Safinaz Popeye'ye döner).
      // Kilit hem sahne hem başlangıç müziği bitince açılır.
      // v0.080: sahne başlangıç müziği boyunca yayılır; sahne bitince oyun başlar (müzik sürse de),
      // bölüm müziği başlangıç müziği bitince gelir
      let musicOn = false, musicLen = 0;
      this.introLock = true;
      {   // v0.081: giriş müziği açılış sahnesi olan her bölümde çalar
        musicOn = true; this.introMusicOn = true;
        window.AudioManager.playMusicOnce(this, this.levelDef.music?.start || 'music_game_start', 0.50, () => {
          musicOn = false; this.introMusicOn = false;
          if (!this.introLock) this.syncMusic();
        });
        this.introSnd = window.AudioManager.music;
        const m = window.AudioManager.music;
        musicLen = (m && m.duration) || 0;
      }
      const release = () => { this.introLock = false; if (!musicOn) this.syncMusic(); };
      const len = Phaser.Math.Clamp(musicLen ? musicLen - 0.3 : 6.5, 6, 10);   // saniye
      // İlk kareler yükleme yüzünden uzun sürebilir (saat sıçrar); sahne 3. kareden sonra başlasın
      let fr = 0;
      const go = () => { if (++fr < 3) return; this.events.off('update', go); this.playLoveIntro(release, len); };
      this.events.on('update', go);
    }
  }

  // Açılış sahnesi (~4.5 sn): bluto_love + kalp → popeye_win (çiçekli) → balon + kırık kalp, Safinaz döner →
  // Kabasakal sinirlenip zıplar → herkes normale döner. Bluto yoksa sadece balon gösterilir.
  playLoveIntro(done, len = 4.5) {
    const B = this.bluto, P = this.player, O = this.olive;
    if (!B || !B.active || !B.sprite.visible || B.sprite.x < 0 || B.sprite.x > 1280) { this.showCatchBubble(); this.time.delayedCall(600, done); return; }
    const bs = B.sprite, ps = P.sprite, os = O.sprite;
    const toO = (x) => (os.x >= x ? 1 : -1);
    const setH = (sp, key, h, dir) => { sp.setTexture(key); const s = h / sp.height; sp.setScale(dir * s, s); };
    const bh = B.targetHeight;
    // v0.077: Kabasakal sola (kalbi sola açar), Popeye sağa (çiçeği sağa uzatır) bakar
    setH(bs, 'bluto_love_0', bh, 1);                              // görseller sola bakıyor: 1 = sola
    const hx = bs.x, hy = bs.y - bh - 26;
    const heart = this.add.image(hx, hy, 'heart_0').setDepth(41).setScale(0);
    const k = len / 4.5;                              // zaman çizelgesi 4.5 sn'ye göre yazıldı, uzunluğa yayılır
    const at = (ms, fn) => this.time.delayedCall(ms * k, fn);
    at(500, () => {
      this.tweens.add({ targets: heart, scale: 40 / heart.width, duration: 260, ease: 'Back.easeOut' });
      this.tweens.add({ targets: heart, y: hy - 6, duration: 420, yoyo: true, repeat: -1, ease: 'Sine.easeInOut', delay: 260 });
    });
    at(1500, () => setH(ps, 'popeye_win_0', P.targetHeight * 190 / 178, 1));   // çiçek uzatan Popeye
    at(2500, () => {
      this.showCatchBubble();
      os.setScale(Math.sign(ps.x - os.x || 1) * Math.abs(os.scaleX), os.scaleY);   // Safinaz Popeye'ye döner
      this.tweens.killTweensOf(heart);
      const y = heart.y; heart.destroy();
      ['heart_broken_L', 'heart_broken_R'].forEach((k, i) => {
        const h = this.add.image(hx + (i ? 9 : -9), y, k).setDepth(41);
        h.setScale(40 / h.height);
        this.tweens.add({ targets: h, x: h.x + (i ? 16 : -16), y: y + 28, angle: i ? 25 : -25, alpha: 0, delay: 300, duration: 600, onComplete: () => h.destroy() });
      });
    });
    at(3000, () => setH(bs, 'bluto_punchup_0', bh, 1));          // 1 = sola
    // Sinirlenip zıplar ve bir alt kata iner (alt kat yoksa yerine)
    at(3500, () => {
      const dn = B.findNearestPlatformBelow(bs.x, bs.y), y0 = bs.y, ty = dn ? dn.y : y0;
      this.tweens.add({ targets: bs, y: y0 - 70, duration: 300, ease: 'Quad.easeOut', onComplete: () => {
        this.tweens.add({ targets: bs, y: ty, duration: 220 + (ty - y0) * 1.4, ease: 'Quad.easeIn', onComplete: () => { B.targetY = ty; } });
      } });
    });
    at(4500, () => {
      bs.setTexture('bluto_walk_0'); B.setFacing(-1);
      ps.setTexture('popeye_idle_0'); P.setFacing(1);
      done();
    });
  }

  showCatchBubble() {
    // Balon Safinaz'ın önünde-üstünde durur, kuyruğu ağzına bakar ve o yürürken onu takip eder.
    // Görselin kuyruğu sol altta: sağa yer yoksa balon aynalanıp sola geçer.
    const bubble = this.add.container(0, 0).setDepth(40);
    const bIm = this.add.image(0, 0, 'bubble');
    bIm.setScale(170 / bIm.width);
    const bTx = this.add.text(0, -7, window.I18N.t(this.cDef.catchKey), {
      fontSize: '21px', fontFamily: window.FONT_TITLE, color: '#c0392b', align: 'center', lineSpacing: -2
    }).setOrigin(0.5);
    const fitT = Math.min(1, 132 / bTx.width, 78 / bTx.height);
    bTx.setScale(fitT);
    bubble.add([bIm, bTx]);
    const follow = () => {
      const o = this.olive.sprite;
      const left = o.x + 90 + 85 > 1270;
      bIm.setFlipX(left);
      bubble.setPosition(o.x + (left ? -90 : 90), Math.max(70, o.y - 100));
    };
    follow();
    this.events.on('update', follow);
    bubble.once('destroy', () => this.events.off('update', follow));
    this.tweens.add({ targets: bubble, alpha: 0, delay: 2200, duration: 500, onComplete: () => bubble.destroy() });
  }

  // 3. bölüm (Gemi) açılış kaçırma sahnesi: Akbaba Bernard Olive'i kapıp geminin tepesine bırakır
  playKidnapIntro() {
    this.introLock = true;
    this.olive.paused = true;
    this.olive.sprite.setVisible(false);
    if (this.vulture) this.vulture.sprite.setVisible(false);

    const dropX = this.olive.sprite.x;
    const dropY = this.levelDef.oliveY;
    // vulture_carry: akbaba + Safinaz 12 kare; origin = akbabanın boynu (vulture_fly ile aynı nokta, geçişte kafa oynamaz)
    const S = 0.85;
    const carryNeck = { x: 0.772, y: 0.397 };
    const oliveOff = { x: -39, y: 90 };   // boyundan Safinaz'ın ayaklarına (S ölçeğinde)
    const carry = this.add.sprite(-110, 230, 'vulture_carry', 0).setOrigin(carryNeck.x, carryNeck.y).setDepth(45);
    carry.setScale(S);
    carry.play('vulture_carry');

    // v0.082: sahne kaçırma müziğinin süresine yayılır; oyun ve bölüm müziği müzik bitince başlar
    // v0.083: sahne 5 sn; bitince oyun başlar, kaçırma müziği sonuna kadar çalar, bölüm müziği onun ardından gelir
    let musicOn = true; this.introMusicOn = true;
    window.AudioManager.playMusicOnce(this, this.levelDef.music?.kidnapped || 'music_kidnapped', 0.52, () => {
      musicOn = false; this.introMusicOn = false;
      if (!this.introLock) this.syncMusic();
    });
    this.introSnd = window.AudioManager.music;
    const finish = () => {
      this.introLock = false;
      this.olive.paused = false;
      if (this.vulture) this.vulture.sprite.setVisible(true);
      if (!musicOn) this.syncMusic();
    };
    const k = 5000 / 3500;   // 2000 + 1500 ms'lik sahne 5 sn'ye

    this.tweens.add({
      targets: carry,
      x: dropX - oliveOff.x,
      y: dropY - oliveOff.y,
      duration: 2000 * k,
      ease: 'Sine.easeInOut',
      onComplete: () => {
        // Olive geminin tepesine bırakılır, Bernard aynı kanat çırpışıyla (boyundan sabit) uzaklaşır
        this.olive.sprite.setPosition(dropX, dropY).setTexture('olive_panic_0').setVisible(true);
        carry.setOrigin(window.VULTURE_NECK.x, window.VULTURE_NECK.y);
        carry.play('vulture_fly');
        this.showCatchBubble();
        this.tweens.add({
          targets: carry,
          x: 1400,
          y: 70,
          duration: 1500 * k,
          ease: 'Sine.easeIn',
          onComplete: () => {
            carry.destroy();
            finish();
          }
        });
      }
    });
  }

  // Öncelikli dinamik müzik yönetimi: Ispanak > Suya Batma (Item Sinking) > Bölüm Müziği
  // v0.057: 1-3. bölümlerde musicKey=null (bölüm müziği çalmaz); 10-12'de music_level1..3 çalar
  // Gizli bölüm atlama (v0.086, telefonda da çalışır): boş ekrana tek parmakla 3 kez dokun, hemen ardından
  // 3 kez sağa kaydır (toplam 5 sn içinde). Düğmelere yapılan dokunuşlar sayılmaz.
  bindSecretSkip() {
    let seq = [], t0 = 0, down = null;
    const reset = () => { seq = []; };
    this.input.on('pointerdown', (p, over) => {
      if (over && over.length) { down = null; return; }
      down = { x: p.x, y: p.y, t: this.time.now };
    });
    this.input.on('pointerup', (p) => {
      if (!down) return;
      const dx = p.x - down.x, dy = p.y - down.y, dt = this.time.now - down.t;
      down = null;
      let g = null;
      if (Math.abs(dx) < 18 && Math.abs(dy) < 18 && dt < 300) g = 'tap';
      else if (dx > 90 && Math.abs(dy) < 70 && dt < 600) g = 'swipe';
      if (!g) { reset(); return; }
      if (!seq.length) t0 = this.time.now;
      if (this.time.now - t0 > 5000) { seq = []; t0 = this.time.now; }
      const want = ['tap', 'tap', 'tap', 'swipe', 'swipe', 'swipe'][seq.length];
      if (g !== want) { seq = g === 'tap' ? ['tap'] : []; t0 = this.time.now; return; }
      seq.push(g);
      if (seq.length === 6) {
        reset();
        if (this.levelWon) return;
        window.Progress.unlock(this.stagePos + 1);
        this.scene.start('GameScene', { level: this.levelNum + 1, score: this.score, lives: this.lives, speedBoost: this.speedBoost });
      }
    });
  }

  syncMusic() {
    if (this.introLock || this.levelWon || this.player.isDead) return;
    let mode = 'stage';
    let key = ('musicKey' in this.levelDef) ? this.levelDef.musicKey : ('music_level' + this.mapIdx);
    if (this.player.hasSpinach) {
      mode = 'spinach';
      key = this.levelDef.music?.spinach || 'music_spinach';
    } else if (this.bluto && this.bluto.state === 'bucketed') {
      // Orijinaldeki gibi: kova Kabasakal'ın kafasındayken "Bucket" müziği
      mode = 'bucket';
      key = this.levelDef.music?.bucket || 'music_orig_bucket';
    } else if (this.olive && this.olive.hasSinkingItem()) {
      mode = 'sinking';
      key = this.levelDef.music?.sinking || 'music_sinking';
    }
    // v0.084: giriş / kaçırma müziği çalarken bölüm müziği beklesin (ıspanak vb. yine araya girer)
    if (mode === 'stage' && this.introMusicOn) {
      const s = this.introSnd;
      if (s && s.isPlaying && window.AudioManager.music === s) return;
      this.introMusicOn = false;   // durdurulduysa (ölüm vb.) beklemeyi bırak
    }
    if (this.currentMusicMode !== mode) {
      this.currentMusicMode = mode;
      if (!key) window.AudioManager.stopMusic();
      else window.AudioManager.playMusic(this, key, mode === 'stage' ? 0.45 : 0.52, true);
    }
  }

  handleItemSunk(x, y) {
    if (this.levelWon || this.player.isDead) return;
    this.showPopup(x, y - 24, window.I18N.t('sinking'), '#ff5252');
    this.olive.clearSinkingItems();
    this.player.kill();
  }

  update(time, delta) {
    const dt = Math.min(delta / 1000, 0.05);
    if (this.beaconLight && !this.ui.paused) this.beaconLight.update(dt);
    if (this.frostHouse && !this.ui.paused) this.frostHouse.update(dt);
    if (this.levelWon || this.ui.paused || this.introLock) return;

    if (this.seesawCooldown > 0) this.seesawCooldown -= dt;
    if (this.punchBagCooldown > 0) this.punchBagCooldown -= dt;
    if (this.bellCooldown > 0) {
      this.bellCooldown -= dt;
      if (this.bellCooldown <= 0 && this.bellSprite) this.bellSprite.setAlpha(1);
    }
    if (this.frostCooldown > 0) {
      this.frostCooldown -= dt;
      if (this.frostCooldown <= 0 && this.frostSprite) this.frostSprite.setAlpha(1);
    }
    if (this.cannonCooldown > 0) {
      this.cannonCooldown -= dt;
      if (this.cannonCooldown <= 0 && this.cannonSprite) this.cannonSprite.setAlpha(1);
    }
    if (this.bongoCooldown > 0) {
      this.bongoCooldown -= dt;
      if (this.bongoCooldown <= 0 && this.bongoSprite) this.bongoSprite.setAlpha(1);
    }
    if (this.geyserCooldown > 0) {
      this.geyserCooldown -= dt;
      if (this.geyserCooldown <= 0 && this.geyserSprite) this.geyserSprite.setAlpha(1);
    }
    if (this.steamCooldown > 0) {
      this.steamCooldown -= dt;
      if (this.steamCooldown <= 0 && this.steamSprite) this.steamSprite.setAlpha(1);
    }
    if (this.obeliskCooldown > 0) {
      this.obeliskCooldown -= dt;
      if (this.obeliskCooldown <= 0 && this.obeliskSprite) this.obeliskSprite.setAlpha(1);
    }
    if (this.strikerCooldown > 0) {
      this.strikerCooldown -= dt;
      if (this.strikerCooldown <= 0 && this.strikerSprite) this.strikerSprite.setAlpha(1);
    }
    if (this.teslaCooldown > 0) {
      this.teslaCooldown -= dt;
      if (this.teslaCooldown <= 0 && this.teslaSprite) this.teslaSprite.setAlpha(1);
    }
    if (this.freezeTimer > 0) {
      this.freezeTimer -= dt;
      if (this.iceCubeOverlay && this.bluto.active) {
        this.iceCubeOverlay.setPosition(this.bluto.x, this.bluto.y - 42).setVisible(true);
      }
      if (this.freezeTimer <= 0) {
        this.bluto.sprite.clearTint();
        for (const ex of this.extraEnemies) ex.sprite.clearTint();
        if (this.iceCubeOverlay) { this.iceCubeOverlay.destroy(); this.iceCubeOverlay = null; }
      }
    }
    // 6. bölüm gülle hareketi: mermileri ezer, Kabasakal'ı suya uçurur
    for (let i = this.cannonballs.length - 1; i >= 0; i--) {
      const cb = this.cannonballs[i];
      cb.sprite.x += cb.vx * dt;
      cb.sprite.angle += 420 * dt;
      for (let j = this.projectiles.items.length - 1; j >= 0; j--) {
        const pr = this.projectiles.items[j];
        if (Math.hypot(pr.sprite.x - cb.sprite.x, pr.sprite.y - cb.sprite.y) < 44) {
          this.projectiles.destroyAt(j, true);
          this.addScore(100);
        }
      }
      if (this.bluto.active && Math.hypot(this.bluto.x - cb.sprite.x, (this.bluto.y - 38) - cb.sprite.y) < 54) {
        if (this.bluto.knockOut(cb.sprite.x)) {
          this.addScore(500);
          this.showPopup(this.bluto.x, this.bluto.y - 68, '+500', '#ffd32a');
        }
      }
      if (cb.sprite.x < -60 || cb.sprite.x > 1340) {
        cb.sprite.destroy();
        this.cannonballs.splice(i, 1);
      }
    }

    const left = this.cursors.left.isDown || this.wasd.A.isDown || this.ui.touchState.left;
    const right = this.cursors.right.isDown || this.wasd.D.isDown || this.ui.touchState.right;
    const up = this.cursors.up.isDown || this.wasd.W.isDown || this.ui.touchState.up;
    const down = this.cursors.down.isDown || this.wasd.S.isDown || this.ui.touchState.down;
    const punchPressed = Phaser.Input.Keyboard.JustDown(this.wasd.SPACE) || this.ui.consumePunch();

    const dirX = (right ? 1 : 0) - (left ? 1 : 0);
    if (punchPressed && this.player.triggerPunch()) {
      window.AudioManager.playBag(this, 'punch');
      this.handlePunch();
    }

    this.updateMover(dt);
    this.updateFerris(dt);
    const invG = !!this.gravInverted;
    if (this.levelDef.train) {
      this.player.ducking = !!(down && this.player.state === 'ground' && this.player.y <= this.levelDef.train.roofY + 8);
    } else {
      this.player.ducking = false;
    }
    this.player.update(dt, { dirX, up: invG ? down : up, down: invG ? up : down });
    this.updateFlood(dt);
    this.updateBlackout(dt);
    this.updateConveyor(dt);
    this.updateWind(dt);
    this.updateAntiGrav(dt);
    this.updateTrain(dt);
    this.updateBoss(dt);
    if (this.handrailsOverlay) {
      const sideClimb = this.player.state === 'climb' && this.player.activeLadder &&
        Math.abs(this.player.activeLadder.xTop - this.player.activeLadder.xBot) >= 15;
      this.handrailsOverlay.setDepth(sideClimb ? 25 : 5);
    }
    // Ödül süreleri; "yavaş zaman" açıkken düşmanlar ve mermiler yarı hızda, Buz Çapası dondurduysa düşmanlar durur
    for (const k in this.boosts) if (this.boosts[k] > 0) this.boosts[k] = Math.max(0, this.boosts[k] - dt);
    this.ui.updateBoosts(this.boosts);
    const edt = this.freezeTimer > 0 ? 0 : (this.boosts.slow > 0 ? dt * 0.5 : dt);
    this.bluto.update(edt, this.player, this.projectiles);
    this.olive.update(dt);
    this.spinachSpots.update(dt);
    if (this.sweepea) this.sweepea.update(dt);
    this.projectiles.update(edt);
    for (const ex of this.extraEnemies) ex.update(edt, this.player, this.projectiles);
    this.offers.update(dt);

    this.ui.updateSpinach(this.player.spinachTimer);
    this.updateBucket(dt);
    this.syncMusic();

    // 3. bölüm: merdiven tamamlanınca Popeye yukarı çıkıp Olive'e ulaşınca bölüm biter!
    if (this.ladderReady && this.player.y <= this.levelDef.oliveY + 14) {
      this.winLevel();
      return;
    }

    if (this.player.isDead) {
      if (this.player.deadTimer <= 0) {
        this.lives--;
        this.ui.updateLives(this.lives);
        if (this.lives > 0) {
          this.olive.clearSinkingItems();
          if (this.floodY && this.floodY < this.levelDef.playerSpawn.y + 45) {
            this.floodY = Math.min(this.levelDef.flood.maxY, this.levelDef.playerSpawn.y + 50);
            this.levelDef.waterY = this.floodY;
          }
          this.player.revive();
          this.currentMusicMode = null;
          this.syncMusic();
        } else {
          window.AudioManager.stopMusic();
          window.AudioManager.play(this, 'sfx_gameover');
          window.Best.submit(this.score);
          this.scene.start('LoseScene', { level: this.levelNum, score: this.score, speedBoost: this.speedBoost });
        }
      }
      return;
    }

    this.checkCollisions();
  }

  // Ispanak alma (yumrukla): direk ıspanağı + yere düşmüş ıspanak
  takeSpinach(x, y) {
    window.AudioManager.play(this, 'sfx_spinach');
    this.player.activateSpinach();
    this.syncMusic();
    this.addScore(300);
    this.showPopup(x, y, window.I18N.t('spinachPower'), '#2ed573');
  }

  handlePunch() {
    const px = this.player.x + this.player.facing * 32;
    const py = this.player.y - 35;
    const sx = this.spinachSpots.item?.x, sy = this.spinachSpots.item?.y;
    if (this.spinachSpots.tryPunch(this.player)) this.takeSpinach(sx, sy - 10);
    for (let i = this.olive.items.length - 1; i >= 0; i--) {
      const it = this.olive.items[i];
      if (it.type !== 'spinach') continue;
      const dx = it.sprite.x - this.player.x;
      if (Math.abs(dx) < 62 && (Math.abs(dx) < 14 || Math.sign(dx) === this.player.facing) && Math.abs(it.sprite.y - py) < 55) {
        this.takeSpinach(it.sprite.x, it.sprite.y);
        this.olive.removeItem(i);
      }
    }

    // Şişe ve kuru kafa yumruklama
    for (let i = this.projectiles.items.length - 1; i >= 0; i--) {
      const pr = this.projectiles.items[i];
      if (Math.hypot(pr.sprite.x - px, pr.sprite.y - py) < 58) {
        this.projectiles.destroyAt(i, true);
        this.addScore(100);
      }
    }

    // Akbaba Bernard'ı yumruklama (+500 puan, 10 sn uzaklaşır)
    if (this.vulture && this.vulture.active && Math.hypot(this.vulture.sprite.x - px, this.vulture.sprite.y - py) < 64) {
      if (this.vulture.knockOut()) {
        this.addScore(500);
        this.showPopup(this.vulture.sprite.x, this.vulture.sprite.y - 20, '+500', '#ffd32a');
      }
    }

    if (this.punchBagSprite && this.punchBagCooldown <= 0) {
      const distX = Math.abs(this.levelDef.punchBag.x - px);
      const distY = Math.abs((this.levelDef.punchBag.y + 70) - py);
      if (distX < 92 && distY < 75) {
        this.punchBagCooldown = 0.8;
        this.addScore(100);
        const startX = this.levelDef.punchBag.x;
        const hitX = (this.levelDef.bucket ? this.levelDef.bucket.x : 640) + 34;
        this.tweens.killTweensOf(this.punchBagSprite);
        this.punchBagSprite.x = startX;
        this.punchBagSprite.setTexture('punchbag_swing').setFlipX(hitX < startX);
        this.punchBagSprite.setScale(95 / this.punchBagSprite.height);
        const bagRest = () => { this.punchBagSprite.setTexture('punchbag').setFlipX(false); this.punchBagSprite.setScale(95 / this.punchBagSprite.height); };
        this.tweens.add({
          onComplete: bagRest,
          targets: this.punchBagSprite,
          x: hitX,
          duration: 280,
          ease: 'Quad.easeOut',
          yoyo: true,
          onYoyo: () => {
            if (this.bucketSprite && this.bucketState === 'hanging') {
              this.bucketState = 'falling';
              window.AudioManager.play(this, 'sfx_bucket_drop');
              this.bucketVy = 30;
              // halattan kopar: ters kova görseli, kovanın gövdesinin ortasından düşer
              const top = this.bucketSprite.y, h = this.bucketSprite.displayHeight;
              this.bucketSprite.setTexture('bucket_head').setOrigin(0.5, 0.5);
              this.bucketSprite.setScale(46 / this.bucketSprite.width);
              this.bucketSprite.y = top + h - this.bucketSprite.displayHeight * 0.5;
            }
          }
        });
      }
    }

    if (this.player.hasSpinach && Math.hypot(this.bluto.x - px, (this.bluto.y - 35) - py) < 75) {
      if (this.bluto.knockOut(this.player.x)) {
        this.addScore(500);
        this.showPopup(this.bluto.x, this.bluto.y - 60, '+500', '#2ed573');
      }
    }

    // 4. bölüm Altın Gemi Çanı: yumruk atınca şok dalgası tüm mermileri patlatır, Kabasakal'ı 5 sn sersemletir
    if (this.bellSprite && this.bellCooldown <= 0) {
      const bl = this.levelDef.bell;
      if (Math.hypot(bl.x - px, bl.y - py) < 86) {
        this.bellCooldown = bl.cooldown;
        this.bellSprite.setTexture('bell_ring').setAlpha(0.55);
        this.bellSprite.setScale(56 / this.bellSprite.height);
        window.AudioManager.play(this, 'sfx_bell_gong', 0.85);
        this.tweens.add({
          targets: this.bellSprite, angle: { from: -16, to: 16 }, duration: 90, yoyo: true, repeat: 3,
          onComplete: () => {
            if (this.bellSprite) {
              this.bellSprite.setAngle(0).setTexture('bell_0');
              this.bellSprite.setScale(56 / this.bellSprite.height);
            }
          }
        });
        const sw = this.add.image(bl.x, bl.y + 12, 'shockwave').setDepth(42).setScale(0.25).setAlpha(0.95);
        this.tweens.add({ targets: sw, scale: 7.5, alpha: 0, duration: 680, ease: 'Cubic.easeOut', onComplete: () => sw.destroy() });
        for (let i = this.projectiles.items.length - 1; i >= 0; i--) {
          this.projectiles.destroyAt(i, true);
          this.addScore(100);
        }
        if (this.bluto.active && this.bluto.state !== 'bucketed') {
          this.bluto.putBucketOnHead(bl.stunSec);
          this.addScore(300);
          this.showPopup(this.bluto.x, this.bluto.y - 68, '+300', '#ffd32a');
        }
      }
    }

    // 5. bölüm Buz Çapası: yumruk atınca buz dalgası yayılır, tüm düşmanlar 6 sn donar
    if (this.frostSprite && this.frostCooldown <= 0) {
      const fl = this.levelDef.frostLever;
      if (Math.hypot(fl.x - px, fl.y - py) < 86) {
        this.frostCooldown = fl.cooldown;
        this.freezeTimer = fl.freezeSec;
        this.frostSprite.setTexture('frost_lever_1').setAlpha(0.55);
        this.frostSprite.setScale(56 / this.frostSprite.height);
        window.AudioManager.play(this, 'sfx_frost_blast', 0.85);
        this.time.delayedCall(600, () => {
          if (this.frostSprite) {
            this.frostSprite.setTexture('frost_lever_0');
            this.frostSprite.setScale(56 / this.frostSprite.height);
          }
        });
        const fw = this.add.image(fl.x, fl.y, 'frost_wave').setDepth(42).setScale(0.25).setAlpha(0.95);
        this.tweens.add({ targets: fw, scale: 7.5, alpha: 0, duration: 700, ease: 'Cubic.easeOut', onComplete: () => fw.destroy() });
        this.bluto.sprite.setTint(0x70e1ff);
        for (const ex of this.extraEnemies) ex.sprite.setTint(0x70e1ff);
        if (this.iceCubeOverlay) this.iceCubeOverlay.destroy();
        if (this.bluto.active) {
          this.iceCubeOverlay = this.add.image(this.bluto.x, this.bluto.y - 42, 'ice_cube').setDepth(24).setAlpha(0.62);
          this.iceCubeOverlay.setScale(94 / this.iceCubeOverlay.height);
        }
        this.addScore(300);
        this.showPopup(fl.x, fl.y - 44, '+300', '#70e1ff');
      }
    }

    // 6. bölüm Korsan Topu: yumruk atınca gülle fırlatır, mermileri ezer ve Kabasakal'ı suya uçurur
    if (this.cannonSprite && this.cannonCooldown <= 0) {
      const cn = this.levelDef.cannon;
      if (Math.hypot(cn.x - px, (cn.y - 24) - py) < 88) {
        this.cannonCooldown = cn.cooldown;
        this.cannonSprite.setTexture('cannon_fire').setAlpha(0.65);
        this.cannonSprite.setScale(66 / this.cannonSprite.height);
        window.AudioManager.play(this, 'sfx_cannon_boom', 0.85);
        this.tweens.add({
          targets: this.cannonSprite, x: cn.x - cn.dir * 12, duration: 90, yoyo: true,
          onComplete: () => {
            if (this.cannonSprite) {
              this.cannonSprite.x = cn.x;
              this.cannonSprite.setTexture('cannon_0');
              this.cannonSprite.setScale(62 / this.cannonSprite.height);
            }
          }
        });
        const ball = this.add.image(cn.x + cn.dir * 34, cn.y - 34, 'cannonball').setDepth(23);
        ball.setScale(34 / ball.height);
        this.cannonballs.push({ sprite: ball, vx: cn.dir * 460 });
      }
    }

    // 7. bölüm Tamtam Davulu: yumrukla tüm mermileri patlatır + Popeye'ye 4 sn mini güç verir
    if (this.bongoSprite && this.bongoCooldown <= 0) {
      const bg = this.levelDef.bongo;
      if (Math.hypot(bg.x - px, (bg.y - 24) - py) < 88) {
        this.bongoCooldown = bg.cooldown;
        this.bongoSprite.setTexture('bongo_hit').setAlpha(0.6);
        this.bongoSprite.setScale(62 / this.bongoSprite.height);
        window.AudioManager.play(this, 'sfx_bongo_boom', 0.85);
        this.time.delayedCall(500, () => {
          if (this.bongoSprite) { this.bongoSprite.setTexture('bongo_0'); this.bongoSprite.setScale(58 / this.bongoSprite.height); }
        });
        const sw = this.add.image(bg.x, bg.y - 24, 'shockwave').setDepth(42).setScale(0.25).setAlpha(0.9);
        this.tweens.add({ targets: sw, scale: 6.5, alpha: 0, duration: 600, ease: 'Cubic.easeOut', onComplete: () => sw.destroy() });
        for (let i = this.projectiles.items.length - 1; i >= 0; i--) { this.projectiles.destroyAt(i, true); this.addScore(100); }
        this.player.activateSpinach(bg.powerSec);
        this.syncMusic();
        this.addScore(250);
        this.showPopup(bg.x, bg.y - 54, '+250', '#ff9ff3');
      }
    }

    // 8. bölüm Su Geyser Vanası: yumrukla dev su sütunu fışkırır, Kabasakal'ı nakavt eder ve mermileri temizler
    if (this.geyserSprite && this.geyserCooldown <= 0) {
      const gy = this.levelDef.geyser;
      if (Math.hypot(gy.x - px, (gy.y - 24) - py) < 88) {
        this.geyserCooldown = gy.cooldown;
        this.geyserSprite.setTexture('geyser_burst').setAlpha(0.65);
        this.geyserSprite.setScale(68 / this.geyserSprite.height);
        window.AudioManager.play(this, 'sfx_geyser_whoosh', 0.85);
        this.time.delayedCall(650, () => {
          if (this.geyserSprite) { this.geyserSprite.setTexture('geyser_0'); this.geyserSprite.setScale(58 / this.geyserSprite.height); }
        });
        const fw = this.add.image(gy.x, gy.y - 24, 'frost_wave').setDepth(42).setScale(0.25).setAlpha(0.9);
        this.tweens.add({ targets: fw, scale: 7.0, alpha: 0, duration: 640, ease: 'Cubic.easeOut', onComplete: () => fw.destroy() });
        for (let i = this.projectiles.items.length - 1; i >= 0; i--) { this.projectiles.destroyAt(i, true); this.addScore(100); }
        if (this.bluto.active && this.bluto.knockOut(gy.x)) {
          this.addScore(400);
          this.showPopup(this.bluto.x, this.bluto.y - 68, '+400', '#70e1ff');
        }
      }
    }

    // 9. bölüm Buhar Vanası: yumrukla tüm düşmanları 6 sn dondurur + mermileri yok eder
    if (this.steamSprite && this.steamCooldown <= 0) {
      const sv = this.levelDef.steamValve;
      if (Math.hypot(sv.x - px, sv.y - py) < 88) {
        this.steamCooldown = sv.cooldown;
        this.freezeTimer = sv.stunSec;
        this.steamSprite.setAlpha(0.55);
        window.AudioManager.play(this, 'sfx_steam_blast', 0.85);
        this.tweens.add({ targets: this.steamSprite, angle: 360, duration: 500 });
        const sw = this.add.image(sv.x, sv.y, 'shockwave').setDepth(42).setScale(0.25).setAlpha(0.95);
        this.tweens.add({ targets: sw, scale: 7.5, alpha: 0, duration: 680, ease: 'Cubic.easeOut', onComplete: () => sw.destroy() });
        for (let i = this.projectiles.items.length - 1; i >= 0; i--) { this.projectiles.destroyAt(i, true); this.addScore(100); }
        this.bluto.sprite.setTint(0xffd32a);
        for (const ex of this.extraEnemies) ex.sprite.setTint(0xffd32a);
        this.addScore(400);
        this.showPopup(sv.x, sv.y - 44, '+400', '#ffd32a');
      }
    }

    // 10. bölüm Güneş Obeliski: yumrukla mermileri patlatır + 4 sn mini güç verir
    if (this.obeliskSprite && this.obeliskCooldown <= 0) {
      const ob = this.levelDef.obelisk;
      if (Math.hypot(ob.x - px, (ob.y - 26) - py) < 88) {
        this.obeliskCooldown = ob.cooldown;
        this.obeliskSprite.setTexture('obelisk_lit').setAlpha(0.65);
        this.obeliskSprite.setScale(66 / this.obeliskSprite.height);
        window.AudioManager.play(this, 'sfx_bell_gong', 0.8);
        this.time.delayedCall(600, () => {
          if (this.obeliskSprite) { this.obeliskSprite.setTexture('obelisk_0'); this.obeliskSprite.setScale(62 / this.obeliskSprite.height); }
        });
        const sw = this.add.image(ob.x, ob.y - 30, 'shockwave').setDepth(42).setScale(0.25).setAlpha(0.95);
        this.tweens.add({ targets: sw, scale: 7.0, alpha: 0, duration: 640, ease: 'Cubic.easeOut', onComplete: () => sw.destroy() });
        for (let i = this.projectiles.items.length - 1; i >= 0; i--) { this.projectiles.destroyAt(i, true); this.addScore(100); }
        this.player.activateSpinach(ob.powerSec);
        this.syncMusic();
        this.addScore(300);
        this.showPopup(ob.x, ob.y - 62, '+300', '#ffd32a');
      }
    }

    // 11. bölüm Panayır Güç Çekici: yumrukla çan çalar, Kabasakal'ı nakavt eder ve mermileri temizler
    if (this.strikerSprite && this.strikerCooldown <= 0) {
      const st = this.levelDef.striker;
      if (Math.hypot(st.x - px, (st.y - 28) - py) < 88) {
        this.strikerCooldown = st.cooldown;
        this.strikerSprite.setTexture('striker_hit').setAlpha(0.65);
        this.strikerSprite.setScale(72 / this.strikerSprite.height);
        window.AudioManager.play(this, 'sfx_bell_gong', 0.85);
        this.time.delayedCall(650, () => {
          if (this.strikerSprite) { this.strikerSprite.setTexture('striker_0'); this.strikerSprite.setScale(68 / this.strikerSprite.height); }
        });
        const sw = this.add.image(st.x, st.y - 40, 'shockwave').setDepth(42).setScale(0.25).setAlpha(0.9);
        this.tweens.add({ targets: sw, scale: 7.0, alpha: 0, duration: 620, ease: 'Cubic.easeOut', onComplete: () => sw.destroy() });
        for (let i = this.projectiles.items.length - 1; i >= 0; i--) { this.projectiles.destroyAt(i, true); this.addScore(100); }
        if (this.bluto.active && this.bluto.knockOut(st.x)) {
          this.addScore(500);
          this.showPopup(this.bluto.x, this.bluto.y - 68, '+500', '#ff6b81');
        }
      }
    }

    // 12. bölüm Tesla Plazma Jeneratörü: yumrukla tüm düşmanları 6 sn dondurur + mermileri yok eder
    if (this.teslaSprite && this.teslaCooldown <= 0) {
      const ts = this.levelDef.tesla;
      if (Math.hypot(ts.x - px, (ts.y - 28) - py) < 88) {
        this.teslaCooldown = ts.cooldown;
        this.freezeTimer = ts.stunSec;
        this.teslaSprite.setAlpha(0.55);
        window.AudioManager.play(this, 'sfx_steam_blast', 0.85);
        const fw = this.add.image(ts.x, ts.y - 36, 'frost_wave').setDepth(42).setScale(0.25).setAlpha(0.95);
        this.tweens.add({ targets: fw, scale: 7.5, alpha: 0, duration: 680, ease: 'Cubic.easeOut', onComplete: () => fw.destroy() });
        for (let i = this.projectiles.items.length - 1; i >= 0; i--) { this.projectiles.destroyAt(i, true); this.addScore(100); }
        this.bluto.sprite.setTint(0x2ed573);
        for (const ex of this.extraEnemies) ex.sprite.setTint(0x2ed573);
        this.addScore(400);
        this.showPopup(ts.x, ts.y - 56, '+400', '#2ed573');
      }
    }

    // 13-15. bölümlerin özel mekanik yumrukları
    this.punchHandPump(px, py);
    this.punchGenerator(px, py);
    this.punchFerrisLever(px, py);
    // 16-20. bölümlerin özel mekanik yumrukları
    this.punchConveyorSwitch(px, py);
    this.punchWindVane(px, py);
    this.punchGravBtn(px, py);
    this.punchBoss(px, py);

    // 2. bölüm tahterevalli (Wimpy): atlamak için tahterevallinin yanında yumruk atmak gerekir
    if (this.levelDef.seesaw && this.seesawCooldown <= 0 && this.player.state === 'ground') {
      if (Math.hypot(this.levelDef.seesaw.x - this.player.x, this.levelDef.seesaw.y - this.player.y) < 62) {
        this.seesawCooldown = 1.2;
        this.seesawSprite.setTexture('seesaw_R');
        this.time.delayedCall(350, () => this.seesawSprite?.setTexture('seesaw_L'));
        if (this.wimpy) this.wimpy.bounce();
        this.player.launchTo(this.levelDef.seesaw.targetY, this.levelDef.seesaw.airSpeed);
      }
    }
  }

  checkCollisions() {
    const px = this.player.x;
    const py = this.player.y - 34;
    // v0.074 kalp alma eski oyundaki gibi: Popeye'nin bütün vücuduna (baştan ayağa kutu) değince alınır
    const pb = this.player.sprite.getBounds();
    const hitBody = (s, r) => s.x > pb.left - r && s.x < pb.right + r && s.y > pb.top - r && s.y < pb.bottom + r;

    // Toplanan nesneler (1: kalp, 2: nota, 3: H-E-L-P harfi) — ortak kod!
    for (let i = this.olive.items.length - 1; i >= 0; i--) {
      const it = this.olive.items[i];
      const catchRadius = (it.sinking || it.floating) ? 74 : 46;
      if (hitBody(it.sprite, Math.min(it.sprite.displayWidth, it.sprite.displayHeight) * 0.35) || Math.hypot(it.sprite.x - px, it.sprite.y - py) < catchRadius) {
        if (it.type === 'collectible') {
          window.AudioManager.playBag(this, 'heart', 0.7);
          const pts = it.sprite.y < 360 ? 300 : (it.sprite.y < 490 ? 200 : 100);
          if (this.heartsCollected < window.GAME_CONFIG.targetHearts) {
            this.heartsCollected++;
            this.ui.updateHearts(this.heartsCollected);
            this.placeCollectedItem(this.heartsCollected - 1, it.texKey);
          }
          this.addScore(pts);
          this.showPopup(it.sprite.x, it.sprite.y, `+${pts}`, this.cDef.color);
          if (this.levelDef.flood && this.floodY) {
            this.floodY = Math.min(this.levelDef.flood.maxY, this.floodY + this.levelDef.flood.catchDrop);
            this.levelDef.waterY = this.floodY;
          }
          this.olive.removeItem(i);
          if (this.heartsCollected >= window.GAME_CONFIG.targetHearts) {
            if (this.levelDef.collectionMode === 'ladder') {
              if (!this.ladderReady) this.enableRescueLadder();
            } else if (this.levelDef.collectionMode === 'ferris') {
              if (!this.ferrisReady) this.enableFerrisRescue();
            } else if (this.levelDef.collectionMode === 'train') {
              if (!this.trainStopped) this.enableTrainStop();
            } else {
              this.winLevel();
              return;
            }
          }
        }   // ıspanak dokunarak alınmaz, yumrukla alınır (handlePunch)
      }
    }

    // 2. bölüm: Swee'Pea bonusu (+500 puan)
    if (this.sweepea && this.sweepea.tryCollect(px, py)) {
      window.AudioManager.play(this, 'sfx_spinach', 0.7);
      this.addScore(500);
      this.showPopup(this.levelDef.sweepea.x, this.levelDef.sweepea.y - 36, '+500', '#ffd32a');
      const bh = this.add.image(this.levelDef.sweepea.x, this.levelDef.sweepea.y - 24, 'bonus_heart').setDepth(45);
      bh.setScale(34 / bh.height);
      this.tweens.add({ targets: bh, y: bh.y - 55, alpha: 0, duration: 750, onComplete: () => bh.destroy() });
    }

    // Tahterevalli artık yumrukla tetiklenir (handlePunch)

    for (let i = this.projectiles.items.length - 1; i >= 0; i--) {
      const pr = this.projectiles.items[i];
      if (Math.hypot(pr.sprite.x - px, pr.sprite.y - py) < 34) {
        if (this.player.hasSpinach) {
          this.projectiles.destroyAt(i, true);
          this.addScore(100);
        } else if (this.player.kill()) {
          this.projectiles.destroyAt(i, false);
          return;
        }
      }
    }

    if (this.bluto.active && this.bluto.state !== 'bucketed' && Math.hypot(this.bluto.x - px, (this.bluto.y - 36) - py) < 42) {
      if (this.player.hasSpinach) {
        if (this.bluto.knockOut(this.player.x)) {
          this.addScore(500);
          this.showPopup(this.bluto.x, this.bluto.y - 60, '+500', '#2ed573');
        }
      } else {
        this.player.kill();
      }
    }

    for (const ex of this.extraEnemies) {
      if (!ex.active) continue;
      const ey = ex.sprite.originY === 1 ? ex.sprite.y - 32 : ex.sprite.y;
      if (Math.hypot(ex.sprite.x - px, ey - py) < 38) {
        if (!this.player.hasSpinach) this.player.kill();
      }
    }
  }

  enableRescueLadder() {
    this.ladderReady = true;
    this.levelDef.rescueLadder.limitY = this.levelDef.rescueLadder.yTop;
    window.AudioManager.play(this, 'sfx_spinach', 0.8);
    const rl = this.levelDef.rescueLadder;
    const hint = this.add.text(rl.xTop, rl.yTop - 52, window.I18N.t('climbRescue'), {
      fontSize: '30px', fontFamily: window.FONT_TITLE, color: '#ffd32a', stroke: '#07111e', strokeThickness: 6
    }).setOrigin(0.5).setDepth(75);
    this.tweens.add({ targets: hint, y: hint.y - 10, duration: 420, yoyo: true, repeat: -1 });
  }

  // Kayan platform: oyuncu üstüne binince karşı uca gider ve onu taşır; inmeden tekrar hareket etmez
  updateMover(dt) {
    const m = this.mover;
    if (!m) return;
    const pl = this.player;
    const on = pl.state === 'ground' && Math.abs(pl.y - m.y) <= 8 && pl.x >= m.x1 && pl.x <= m.x2;
    if (!on) { m.armed = true; m.rideT = 0; }
    else if (m.armed && m.cx === m.target) {
      m.rideT += dt;
      if (m.rideT >= 0.3) {
        m.armed = false;
        m.target = Math.abs(m.cx - m.def.xLeft) < 1 ? m.def.xRight : m.def.xLeft;
        window.AudioManager.play(this, 'sfx_mover_slide', 0.72);
      }
    }
    if (m.cx !== m.target) {
      const step = Math.min(Math.abs(m.target - m.cx), m.def.speed * dt) * Math.sign(m.target - m.cx);
      m.cx += step;
      m.x1 += step; m.x2 += step;
      m.sprite.x = m.cx;
      if (on) pl.sprite.x += step;
    }
  }

  // ===== 13. BÖLÜM: FIRTINALI DENİZ / SU ALAN GEMİ =====
  initFlood() {
    this.floodY = null;
    this.floodRect = null;
    this.floodWaves = [];
    this.floodTime = 0;
    this.lightningTimer = 7;
    this.lightningFlash = null;
    this.handPumpSprite = null;
    this.handPumpCooldown = 0;
    const fl = this.levelDef.flood;
    if (!fl) return;
    this.floodY = fl.startY;
    this.levelDef.waterY = this.floodY;
    // v0.064: su görselsiz, kodla çizilir (dalga katmanları + köpük + parıltı + kabarcık)
    this.floodWater = new window.WaterSurface(this, 32);
    this.lightningFlash = this.add.rectangle(640, 360, 1280, 720, 0xe0f2fe, 0).setDepth(44);
    this.handPumpSprite = this.add.image(fl.pumpX, fl.pumpY, 'hand_pump_0').setOrigin(0.5, 1).setDepth(16);
    this.handPumpSprite.setScale(66 / this.handPumpSprite.height);
  }

  updateFlood(dt) {
    const fl = this.levelDef.flood;
    if (!fl || this.floodY === null) return;
    this.floodTime += dt;
    if (this.handPumpCooldown > 0) {
      this.handPumpCooldown -= dt;
      if (this.handPumpCooldown <= 0 && this.handPumpSprite) this.handPumpSprite.setAlpha(1);
    }
    this.floodY = Math.max(fl.minY, this.floodY - fl.riseRate * dt);
    this.levelDef.waterY = this.floodY;
    if (this.floodWater) this.floodWater.draw(this.floodY, this.floodTime, dt);
    // Şimşek parlaması
    this.lightningTimer -= dt;
    if (this.lightningTimer <= 0 && this.lightningFlash) {
      this.lightningTimer = Phaser.Math.FloatBetween(6.5, 11.5);
      this.lightningFlash.setAlpha(0.45);
      this.tweens.add({ targets: this.lightningFlash, alpha: 0, duration: 280 });
    }
    // Su basmış kata inen Popeye boğulup can kaybeder
    // v0.067: değme = beyaz yüzey çizgisi (ayaklar çizginin altına inince)
    const surf = this.floodWater ? this.floodWater.surfaceAt(this.player.x) : this.floodY;
    if (!this.player.isDead && this.player.y > surf + 2) {
      window.AudioManager.play(this, 'sfx_splash', 0.85);
      this.player.kill();
    }
  }

  punchHandPump(px, py) {
    const fl = this.levelDef.flood;
    if (!fl || !this.handPumpSprite || this.handPumpCooldown > 0) return;
    if (Math.hypot(fl.pumpX - px, (fl.pumpY - 30) - py) < 86) {
      this.handPumpCooldown = fl.pumpCooldown;
      this.handPumpSprite.setTexture('hand_pump_1').setAlpha(0.65);
      this.handPumpSprite.setScale(66 / this.handPumpSprite.height);
      window.AudioManager.play(this, 'sfx_geyser_whoosh', 0.85);
      this.time.delayedCall(450, () => {
        if (this.handPumpSprite) {
          this.handPumpSprite.setTexture('hand_pump_0');
          this.handPumpSprite.setScale(66 / this.handPumpSprite.height);
        }
      });
      this.floodY = Math.min(fl.maxY, this.floodY + fl.pumpDrop);
      this.levelDef.waterY = this.floodY;
      this.addScore(200);
      this.showPopup(fl.pumpX, fl.pumpY - 64, '+200', '#38bdf8');
    }
  }

  // ===== 14. BÖLÜM: ELEKTRİK KESİNTİSİ / KARANLIK ŞEHİR =====
  initBlackout() {
    this.blackoutLamps = [];
    this.blackoutGenSprite = null;
    this.blackoutGenCooldown = 0;
    this.blackoutFullTimer = 0;
    this.blackoutTex = null;
    this.blackoutOverlay = null;
    this.blackoutGlowGfx = null;
    const bo = this.levelDef.blackout;
    if (!bo) return;
    bo.lamps.forEach((pos) => {
      const sp = this.add.image(pos.x, pos.y, 'streetlamp_off').setOrigin(0.5, 1).setDepth(14);
      sp.setScale(86 / sp.height);
      this.blackoutLamps.push({ sprite: sp, x: pos.x, y: pos.y - 68, lit: false });
    });
    this.blackoutGenSprite = this.add.image(bo.genX, bo.genY, 'generator_0').setOrigin(0.5, 1).setDepth(16);
    this.blackoutGenSprite.setScale(60 / this.blackoutGenSprite.height);

    // Düşük çözünürlüklü (320x180) dinamik karanlık maskesi: mobilde 60 FPS
    if (this.textures.exists('blackout_mask')) this.textures.remove('blackout_mask');
    this.blackoutTex = this.textures.createCanvas('blackout_mask', 320, 180);
    this.blackoutOverlay = this.add.image(640, 360, 'blackout_mask').setDisplaySize(1280, 720).setDepth(46);
    this.blackoutGlowGfx = this.add.graphics().setDepth(47);
    this.events.once('shutdown', () => {
      if (this.textures.exists('blackout_mask')) this.textures.remove('blackout_mask');
    });
  }

  updateBlackout(dt) {
    const bo = this.levelDef.blackout;
    if (!bo || !this.blackoutTex || !this.blackoutOverlay) return;
    if (this.blackoutGenCooldown > 0) {
      this.blackoutGenCooldown -= dt;
      if (this.blackoutGenCooldown <= 0 && this.blackoutGenSprite) this.blackoutGenSprite.setAlpha(1);
    }
    if (this.blackoutFullTimer > 0) {
      this.blackoutFullTimer -= dt;
      this.blackoutOverlay.setAlpha(0.05);
      if (this.blackoutGlowGfx) this.blackoutGlowGfx.clear();
      if (this.blackoutFullTimer <= 0 && this.blackoutGenSprite) {
        this.blackoutGenSprite.setTexture('generator_0');
        this.blackoutGenSprite.setScale(60 / this.blackoutGenSprite.height);
      }
      return;
    }
    this.blackoutOverlay.setAlpha(1);
    const ctx = this.blackoutTex.context;
    const S = 0.25; // 1280x720 -> 320x180
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = 'rgba(2, 4, 14, 0.96)';
    ctx.fillRect(0, 0, 320, 180);

    ctx.globalCompositeOperation = 'destination-out';
    const punchLight = (wx, wy, rad) => {
      const gx = wx * S, gy = wy * S, gr = rad * S;
      const grad = ctx.createRadialGradient(gx, gy, gr * 0.22, gx, gy, gr);
      grad.addColorStop(0, 'rgba(0,0,0,1)');
      grad.addColorStop(0.65, 'rgba(0,0,0,0.82)');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(gx, gy, gr, 0, Math.PI * 2);
      ctx.fill();
    };
    // Popeye el feneri
    punchLight(this.player.x, this.player.y - 36, bo.playerRadius);
    // Safinaz'ın balkonunda küçük sıcak ışık
    punchLight(this.olive.sprite.x, this.olive.sprite.y - 32, 72);
    // Yanan sokak lambaları
    for (const lp of this.blackoutLamps) {
      if (lp.lit) punchLight(lp.x, lp.y, bo.lampRadius);
    }
    this.blackoutTex.refresh();

    // Karanlıkta gerilim: Kabasakal'ın parlayan kırmızı gözleri + mermi ve ampul parıltıları
    const g = this.blackoutGlowGfx;
    g.clear();
    if (this.bluto.active) {
      // v0.068: gözler sprite ölçüsünden (tam gözünde) ve sadece karanlıkta; ışığa girince söner
      const dh = this.bluto.sprite.displayHeight;
      const ex = this.bluto.x + this.bluto.facing * dh * 0.029;
      const ey = this.bluto.y - dh * 0.835;
      let lit = 0;
      const inL = (lx, ly, r) => { const d = Math.hypot(ex - lx, ey - ly) / r; lit = Math.max(lit, Phaser.Math.Clamp((1 - d) / 0.35, 0, 1)); };
      inL(this.player.x, this.player.y - 36, bo.playerRadius);
      inL(this.olive.sprite.x, this.olive.sprite.y - 32, 72);
      for (const lp of this.blackoutLamps) if (lp.lit) inL(lp.x, lp.y, bo.lampRadius);
      const a = 0.95 * (1 - lit);
      if (a > 0.02) {
        const r = Math.max(2, dh * 0.013), s = dh * 0.027;
        g.fillStyle(0xff2e2e, a);
        g.fillCircle(ex - s, ey, r);
        g.fillCircle(ex + s, ey, r);
      }
    }
    // v0.070: sarı nokta yok; mermiler ve Safinaz'ın attıkları karanlığın üstünde kendileri görünür
    for (const pr of this.projectiles.items) if (pr.sprite.depth < 48) pr.sprite.setDepth(48);
    for (const it of this.olive.items) if (it.sprite && it.sprite.depth < 48) it.sprite.setDepth(48);
  }

  punchGenerator(px, py) {
    const bo = this.levelDef.blackout;
    if (!bo || !this.blackoutGenSprite || this.blackoutGenCooldown > 0) return;
    if (Math.hypot(bo.genX - px, (bo.genY - 28) - py) < 88) {
      this.blackoutGenCooldown = bo.genCooldown;
      this.blackoutFullTimer = bo.genDuration;
      this.blackoutGenSprite.setTexture('generator_on').setAlpha(0.75);
      this.blackoutGenSprite.setScale(60 / this.blackoutGenSprite.height);
      window.AudioManager.play(this, 'sfx_steam_blast', 0.85);
      this.addScore(300);
      this.showPopup(bo.genX, bo.genY - 64, '+300', '#fde047');
    }
  }

  // ===== 15. BÖLÜM: LUNAPARK DÖNME DOLABI =====
  initFerris() {
    this.ferrisWheel = null;
    this.ferrisAngle = -Math.PI / 2; // Kabin 0 (Safinaz) tepeden başlar
    this.ferrisCabins = [];
    this.ferrisLights = [];
    this.ferrisLeverSprite = null;
    this.ferrisLeverCooldown = 0;
    this.ferrisStopTimer = 0;
    this.ferrisReady = false;
    const fr = this.levelDef.ferris;
    if (!fr) return;

    this.ferrisWheel = this.add.image(fr.cx, fr.cy, 'ferris_wheel').setDepth(6);
    this.ferrisWheel.setDisplaySize(fr.radius * 2, fr.radius * 2);

    // 12 dönme dolap ışığı (çember etrafında)
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const b = this.add.image(fr.cx + Math.cos(a) * (fr.radius - 10), fr.cy + Math.sin(a) * (fr.radius - 10), 'bulb_off').setDepth(9);
      b.setScale(22 / b.height);
      this.ferrisLights.push({ sprite: b, baseAngle: a, lit: false });
    }

    // 6 dik duran kabin: 0 = Safinaz'ın kabini, 1..5 = Popeye'nin binebileceği hareketli platformlar
    for (let i = 0; i < fr.cabinCount; i++) {
      const baseA = (i / fr.cabinCount) * Math.PI * 2;
      const cx = fr.cx + Math.cos(this.ferrisAngle + baseA) * fr.radius;
      const cy = fr.cy + Math.sin(this.ferrisAngle + baseA) * fr.radius;
      const sp = this.add.image(cx, cy, 'ferris_cabin').setOrigin(0.5, 0.18).setDepth(i === 0 ? 15 : 12);
      sp.setScale(fr.cabinW / sp.width);
      const floorY = cy + fr.cabinFloorOff;
      const cab = {
        index: i, baseAngle: baseA, sprite: sp,
        cx, cy, y: floorY, x1: cx - fr.cabinW * 0.48, x2: cx + fr.cabinW * 0.48,
        mover: i > 0, id: 'fc_' + i
      };
      this.ferrisCabins.push(cab);
      if (i > 0) this.levelDef.movers.push(cab);
    }

    // Safinaz Kabin 0'ın içinde döner
    this.olive.externalPos = true;
    const c0 = this.ferrisCabins[0];
    this.olive.sprite.setPosition(c0.cx, c0.y - 2).setDepth(16);

    // Kumanda kolu
    this.ferrisLeverSprite = this.add.image(fr.leverX, fr.leverY, 'ferris_lever_0').setOrigin(0.5, 1).setDepth(16);
    this.ferrisLeverSprite.setScale(56 / this.ferrisLeverSprite.height);
  }

  updateFerris(dt) {
    const fr = this.levelDef.ferris;
    if (!fr || !this.ferrisWheel) return;
    if (this.ferrisLeverCooldown > 0) {
      this.ferrisLeverCooldown -= dt;
      if (this.ferrisLeverCooldown <= 0 && this.ferrisLeverSprite) this.ferrisLeverSprite.setAlpha(1);
    }
    if (this.ferrisStopTimer > 0) {
      this.ferrisStopTimer -= dt;
      if (this.ferrisStopTimer <= 0 && this.ferrisLeverSprite) {
        this.ferrisLeverSprite.setTexture('ferris_lever_0');
        this.ferrisLeverSprite.setScale(56 / this.ferrisLeverSprite.height);
      }
    }

    // 12 ışık tamamlanınca Safinaz'ın kabinini alt biniş hizasına (PI/2) getirip durdur
    let dAngle = 0;
    if (this.ferrisReady) {
      const target = Math.PI / 2;
      let diff = ((target - this.ferrisAngle) % (Math.PI * 2) + Math.PI * 3) % (Math.PI * 2) - Math.PI;
      if (Math.abs(diff) > 0.03) {
        dAngle = Math.sign(diff) * Math.min(Math.abs(diff), fr.speed * 2.2 * dt);
      }
    } else if (this.ferrisStopTimer <= 0) {
      dAngle = fr.speed * dt;
    }

    this.ferrisAngle += dAngle;
    this.ferrisWheel.rotation = this.ferrisAngle;

    // 12 teker ışığını döndür
    for (const lt of this.ferrisLights) {
      const a = this.ferrisAngle + lt.baseAngle;
      lt.sprite.setPosition(fr.cx + Math.cos(a) * (fr.radius - 10), fr.cy + Math.sin(a) * (fr.radius - 10));
    }

    // Kabinleri güncelle + Popeye bir kabinin üstündeyse birlikte taşı
    const pl = this.player;
    let carried = false;
    for (const cab of this.ferrisCabins) {
      const oldX = cab.cx, oldY = cab.y;
      const a = this.ferrisAngle + cab.baseAngle;
      cab.cx = fr.cx + Math.cos(a) * fr.radius;
      cab.cy = fr.cy + Math.sin(a) * fr.radius;
      cab.y = cab.cy + fr.cabinFloorOff;
      cab.x1 = cab.cx - fr.cabinW * 0.48;
      cab.x2 = cab.cx + fr.cabinW * 0.48;
      cab.sprite.setPosition(cab.cx, cab.cy);

      if (cab.index === 0) {
        this.olive.sprite.setPosition(cab.cx, cab.y - 2);
      } else if (!carried && pl.state === 'ground' && Math.abs(pl.y - oldY) <= 10 && pl.x >= oldX - fr.cabinW * 0.5 && pl.x <= oldX + fr.cabinW * 0.5) {
        pl.sprite.x += (cab.cx - oldX);
        pl.sprite.y += (cab.y - oldY);
        carried = true;
      }
    }

    // Tüm ışıklar yandıysa Popeye Safinaz'ın kabinine ulaşınca bölümü kazanır
    if (this.ferrisReady && !this.player.isDead) {
      const c0 = this.ferrisCabins[0];
      if (Math.hypot(this.player.x - c0.cx, (this.player.y - 26) - (c0.y - 24)) < 76) {
        this.winLevel();
      }
    }
  }

  punchFerrisLever(px, py) {
    const fr = this.levelDef.ferris;
    if (!fr || !this.ferrisLeverSprite || this.ferrisLeverCooldown > 0 || this.ferrisReady) return;
    if (Math.hypot(fr.leverX - px, (fr.leverY - 26) - py) < 86) {
      this.ferrisLeverCooldown = fr.leverCooldown;
      this.ferrisStopTimer = fr.stopSec;
      this.ferrisLeverSprite.setTexture('ferris_lever_1').setAlpha(0.7);
      this.ferrisLeverSprite.setScale(56 / this.ferrisLeverSprite.height);
      window.AudioManager.play(this, 'sfx_bell_gong', 0.8);
      this.addScore(250);
      this.showPopup(fr.leverX, fr.leverY - 58, '+250', '#ffd32a');
    }
  }

  enableFerrisRescue() {
    this.ferrisReady = true;
    window.AudioManager.play(this, 'sfx_spinach', 0.8);
    const fr = this.levelDef.ferris;
    const hint = this.add.text(fr.cx, fr.cy - 20, window.I18N.t('reachOlive'), {
      fontSize: '34px', fontFamily: window.FONT_TITLE, color: '#ffd32a', stroke: '#07111e', strokeThickness: 6
    }).setOrigin(0.5).setDepth(75);
    this.tweens.add({ targets: hint, y: hint.y - 12, duration: 420, yoyo: true, repeat: -1 });
  }

  // ===== 16. BÖLÜM: ISPANAK KONSERVE FABRİKASI (YÜRÜYEN BANTLAR) =====
  initConveyor() {
    this.conveyorBelts = null;
    this.conveyorSign = 1;
    this.conveyorTiles = [];
    this.conveyorSwitchSprite = null;
    this.conveyorSwitchCd = 0;
    const cv = this.levelDef.conveyor;
    if (!cv) return;
    this.conveyorBelts = cv.belts;
    cv.belts.forEach((b) => {
      const w = b.x2 - b.x1;
      const ts = this.add.tileSprite((b.x1 + b.x2) * 0.5, b.y + 6, w, 26, 'conv_belt').setDepth(8);
      this.conveyorTiles.push({ tile: ts, belt: b });
      if (b.pressL) {
        const pL = this.add.image(b.pressL, b.y + 4, 'conv_press').setOrigin(0.5, 1).setDepth(15);
        pL.setScale(76 / pL.height);
      }
      if (b.pressR) {
        const pR = this.add.image(b.pressR, b.y + 4, 'conv_press').setOrigin(0.5, 1).setDepth(15);
        pR.setScale(76 / pR.height);
      }
    });
    this.conveyorSwitchSprite = this.add.image(cv.switchX, cv.switchY, 'conv_switch').setOrigin(0.5, 1).setDepth(16);
    this.conveyorSwitchSprite.setScale(58 / this.conveyorSwitchSprite.height);
  }

  updateConveyor(dt) {
    const cv = this.levelDef.conveyor;
    if (!cv || !this.conveyorBelts) return;
    if (this.conveyorSwitchCd > 0) this.conveyorSwitchCd -= dt;
    this.conveyorTiles.forEach(({ tile, belt }) => {
      const spd = cv.speed * this.conveyorSign * belt.dir;
      tile.tilePositionX -= spd * dt;
      // Popeye bant üstündeyse taşınır
      if (this.player.state === 'ground' && Math.abs(this.player.y - belt.y) <= 8 &&
          this.player.x >= belt.x1 && this.player.x <= belt.x2) {
        this.player.sprite.x = Phaser.Math.Clamp(this.player.sprite.x + spd * 0.65 * dt, 24, 1256);
      }
      // Kabasakal da banttan etkilenir
      if (this.bluto.active && this.bluto.state === 'patrol' && Math.abs(this.bluto.y - belt.y) <= 10 &&
          this.bluto.x >= belt.x1 && this.bluto.x <= belt.x2) {
        this.bluto.sprite.x = Phaser.Math.Clamp(this.bluto.sprite.x + spd * 0.55 * dt, 30, 1250);
      }
    });
  }

  punchConveyorSwitch(px, py) {
    const cv = this.levelDef.conveyor;
    if (!cv || !this.conveyorSwitchSprite || this.conveyorSwitchCd > 0) return;
    if (Math.hypot(cv.switchX - px, (cv.switchY - 26) - py) < 86) {
      this.conveyorSwitchCd = cv.switchCooldown;
      this.conveyorSign *= -1;
      this.conveyorSwitchSprite.setFlipX(this.conveyorSign < 0);
      window.AudioManager.play(this, 'sfx_bell_gong', 0.8);
      this.addScore(150);
      this.showPopup(cv.switchX, cv.switchY - 62, this.conveyorSign > 0 ? '>>>' : '<<<', '#ffd32a');
    }
  }

  // ===== 17. BÖLÜM: FIRTINALI ÇATILAR (RÜZGÂR) =====
  initWind() {
    this.windForceX = 0;
    this.windState = 'calm'; // calm -> warn -> gust
    this.windTimer = 4.0;
    this.windDir = 1;
    this.windFlags = [];
    this.windVaneSprite = null;
    this.windVaneCd = 0;
    this.windParticles = [];
    this.windWarnText = null;
    const wd = this.levelDef.wind;
    if (!wd) return;
    wd.flags.forEach((f) => {
      const sp = this.add.image(f.x, f.y, 'wind_flag').setOrigin(0.2, 1).setDepth(14);
      sp.setScale(68 / sp.height);
      this.windFlags.push(sp);
    });
    this.windVaneSprite = this.add.image(wd.vaneX, wd.vaneY, 'wind_vane').setOrigin(0.5, 1).setDepth(16);
    this.windVaneSprite.setScale(72 / this.windVaneSprite.height);
    this.windWarnText = this.add.text(640, 148, '', {
      fontSize: '30px', fontFamily: window.FONT_TITLE, color: '#38bdf8', stroke: '#07111e', strokeThickness: 6
    }).setOrigin(0.5).setDepth(60).setVisible(false);
  }

  updateWind(dt) {
    const wd = this.levelDef.wind;
    if (!wd) return;
    if (this.windVaneCd > 0) this.windVaneCd -= dt;
    this.windTimer -= dt;

    if (this.windState === 'calm') {
      this.windForceX = 0;
      if (this.windTimer <= 0) {
        this.windState = 'warn';
        this.windTimer = wd.warnSec;
        this.windDir = Math.random() < 0.5 ? 1 : -1;
        this.windFlags.forEach((f) => f.setFlipX(this.windDir < 0));
        if (this.windVaneSprite) this.windVaneSprite.setFlipX(this.windDir < 0);
        if (this.windWarnText) {
          this.windWarnText.setText(`${this.windDir > 0 ? '>>> ' : '<<< '}${window.I18N.t('windWarn')}${this.windDir > 0 ? ' >>>' : ' <<<'}`).setVisible(true);
        }
      }
    } else if (this.windState === 'warn') {
      this.windForceX = 0;
      this.windFlags.forEach((f) => { f.angle = Math.sin(this.time.now * 0.025) * 14 * this.windDir; });
      if (this.windTimer <= 0) {
        this.windState = 'gust';
        this.windTimer = wd.gustSec;
        window.AudioManager.play(this, 'sfx_geyser_whoosh', 0.65);
      }
    } else if (this.windState === 'gust') {
      this.windForceX = this.windDir * wd.dropForce;
      this.windFlags.forEach((f) => { f.angle = Math.sin(this.time.now * 0.04) * 22 * this.windDir; });
      // Popeye & Kabasakal savrulur
      if (!this.player.isDead && this.player.state !== 'climb') {
        this.player.sprite.x = Phaser.Math.Clamp(this.player.sprite.x + this.windDir * wd.charForce * dt, 30, 1250);
      }
      if (this.bluto.active && this.bluto.state === 'patrol') {
        this.bluto.sprite.x = Phaser.Math.Clamp(this.bluto.sprite.x + this.windDir * wd.charForce * 0.8 * dt, 30, 1250);
      }
      // Uçuşan yaprak / rüzgâr efektleri
      if (Math.random() < dt * 7) {
        const gx = this.windDir > 0 ? -40 : 1320;
        const gy = Phaser.Math.Between(120, 620);
        const p = this.add.image(gx, gy, 'wind_gust').setDepth(35).setAlpha(0.75).setFlipX(this.windDir < 0);
        p.setScale(Phaser.Math.FloatBetween(0.28, 0.52));
        this.windParticles.push({ sp: p, vx: this.windDir * Phaser.Math.Between(360, 560), vy: Phaser.Math.Between(-30, 30) });
      }
      if (this.windTimer <= 0) {
        this.windState = 'calm';
        this.windTimer = wd.calmSec;
        this.windForceX = 0;
        this.windFlags.forEach((f) => { f.angle = 0; });
        if (this.windWarnText) this.windWarnText.setVisible(false);
      }
    }
    for (let i = this.windParticles.length - 1; i >= 0; i--) {
      const wp = this.windParticles[i];
      wp.sp.x += wp.vx * dt;
      wp.sp.y += wp.vy * dt;
      wp.sp.angle += 160 * dt;
      if (wp.sp.x < -80 || wp.sp.x > 1360) { wp.sp.destroy(); this.windParticles.splice(i, 1); }
    }
  }

  punchWindVane(px, py) {
    const wd = this.levelDef.wind;
    if (!wd || !this.windVaneSprite || this.windVaneCd > 0) return;
    if (Math.hypot(wd.vaneX - px, (wd.vaneY - 30) - py) < 88) {
      this.windVaneCd = wd.vaneCooldown;
      this.windDir *= -1;
      this.windFlags.forEach((f) => f.setFlipX(this.windDir < 0));
      this.windVaneSprite.setFlipX(this.windDir < 0);
      if (this.windState === 'gust') this.windForceX = this.windDir * wd.dropForce;
      if (this.windWarnText && this.windWarnText.visible) {
        this.windWarnText.setText(`${this.windDir > 0 ? '>>> ' : '<<< '}${window.I18N.t('windWarn')}${this.windDir > 0 ? ' >>>' : ' <<<'}`);
      }
      window.AudioManager.play(this, 'sfx_bell_gong', 0.8);
      this.addScore(150);
      this.showPopup(wd.vaneX, wd.vaneY - 66, this.windDir > 0 ? '>>>' : '<<<', '#38bdf8');
    }
  }

  // ===== 18. BÖLÜM: ÇILGIN BİLİM LABORATUVARI (TERS YER ÇEKİMİ) =====
  initAntiGrav() {
    this.gravInverted = false;
    this.gravTimer = 0;
    this.gravCooldown = 0;
    this.gravBtnSprite = null;
    this.gravCountText = null;
    const ag = this.levelDef.antiGrav;
    if (!ag) return;
    this.gravBtnSprite = this.add.image(ag.btnX, ag.btnY, 'grav_btn').setOrigin(0.5, 1).setDepth(16);
    this.gravBtnSprite.setScale(62 / this.gravBtnSprite.height);
    this.gravCountText = this.add.text(640, 152, '', {
      fontSize: '36px', fontFamily: window.FONT_TITLE, color: '#a855f7', stroke: '#07111e', strokeThickness: 7
    }).setOrigin(0.5).setDepth(65).setVisible(false);
  }

  setAntiGravity(on) {
    const ag = this.levelDef.antiGrav;
    if (!ag) return;
    this.gravInverted = on;
    this.player.inverted = on;
    this.player.setFacing(this.player.facing);
    window.AudioManager.play(this, 'sfx_steam_blast', 0.85);
    if (on) {
      this.gravTimer = ag.duration;
      // Popeye ve Kabasakal tavana "düşer"
      if (!this.player.isDead) {
        this.player.state = 'ground';
        this.tweens.add({ targets: this.player.sprite, y: ag.ceilingY, duration: 360, ease: 'Quad.easeIn' });
      }
      if (this.bluto.active) {
        this.bluto.sprite.setFlipY(true);
        this.tweens.add({
          targets: this.bluto.sprite, y: ag.ceilingY + 62, duration: 380, ease: 'Quad.easeIn',
          onComplete: () => {
            if (this.bluto.active) {
              this.bluto.putBucketOnHead(3.8);
              this.addScore(300);
              this.showPopup(this.bluto.x, ag.ceilingY + 75, '+300', '#a855f7');
            }
          }
        });
      }
      if (this.gravCountText) this.gravCountText.setVisible(true);
    } else {
      if (!this.player.isDead) {
        this.player.state = 'ground';
        const landY = this.player.findNearestPlatformY(this.player.x, 635);
        this.tweens.add({ targets: this.player.sprite, y: landY, duration: 360, ease: 'Quad.easeIn' });
      }
      if (this.bluto.active) {
        this.bluto.sprite.setFlipY(false);
        this.tweens.add({
          targets: this.bluto.sprite, y: 635, duration: 380, ease: 'Quad.easeIn',
          onComplete: () => {
            if (this.bluto.active) this.bluto.putBucketOnHead(2.5);
          }
        });
      }
      if (this.gravCountText) this.gravCountText.setVisible(false);
    }
  }

  updateAntiGrav(dt) {
    const ag = this.levelDef.antiGrav;
    if (!ag) return;
    if (this.gravCooldown > 0) {
      this.gravCooldown -= dt;
      if (this.gravCooldown <= 0 && this.gravBtnSprite) this.gravBtnSprite.setAlpha(1);
    }
    if (this.gravInverted) {
      this.gravTimer -= dt;
      if (this.gravCountText) {
        this.gravCountText.setText(`${window.I18N.t('gravFlip')} ${Math.ceil(Math.max(0, this.gravTimer))}`);
      }
      if (this.gravTimer <= 0) this.setAntiGravity(false);
    }
  }

  punchGravBtn(px, py) {
    const ag = this.levelDef.antiGrav;
    if (!ag || !this.gravBtnSprite || this.gravCooldown > 0 || this.gravInverted) return;
    if (Math.hypot(ag.btnX - px, (ag.btnY - 28) - py) < 88) {
      this.gravCooldown = ag.cooldown;
      this.gravBtnSprite.setAlpha(0.55);
      this.setAntiGravity(true);
    }
  }

  // ===== 19. BÖLÜM: VAHŞİ BATI TRENİ (KAYAN BÖLÜM + TÜNELLER) =====
  initTrain() {
    this.trainBgTile = null;
    this.trainCacti = [];
    this.trainSpeed = 0;
    this.trainStopped = false;
    this.trainTunnelTimer = 6.0;
    this.trainTunnelSprite = null;
    this.trainTunnelWarn = null;
    const tr = this.levelDef.train;
    if (!tr) return;
    this.trainSpeed = tr.baseSpeed;
    // Paralaks kayan çöl arka planı
    this.trainBgTile = this.add.tileSprite(640, 360, 1280, 720, 'bg_level19').setDepth(1);
    // 3 ahşap vagon + 1 öndeki lokomotif
    [195, 505, 815].forEach((wx) => {
      const w = this.add.image(wx, 565, 'train_wagon').setOrigin(0.5, 1).setDepth(5);
      w.setDisplaySize(295, 195);
    });
    const loco = this.add.image(tr.locoX, 565, 'train_loco').setOrigin(0.5, 1).setDepth(6);
    loco.setDisplaySize(265, 220);
    // Ön plan kaktüsleri
    for (let i = 0; i < 4; i++) {
      const c = this.add.image(200 + i * 340, 690, 'desert_cactus').setOrigin(0.5, 1).setDepth(28);
      c.setScale(Phaser.Math.FloatBetween(0.65, 1.0));
      this.trainCacti.push(c);
    }
    this.trainTunnelWarn = this.add.text(640, 148, window.I18N.t('tunnelWarn'), {
      fontSize: '34px', fontFamily: window.FONT_TITLE, color: '#ff4757', stroke: '#07111e', strokeThickness: 7
    }).setOrigin(0.5).setDepth(62).setVisible(false);
  }

  updateTrain(dt) {
    const tr = this.levelDef.train;
    if (!tr || !this.trainBgTile) return;
    const frac = this.trainStopped ? 0 : Math.max(0.15, 1 - (this.heartsCollected / window.GAME_CONFIG.targetHearts) * 0.85);
    this.trainSpeed = this.trainStopped ? 0 : tr.baseSpeed * frac;
    if (this.trainSpeed > 0) {
      this.trainBgTile.tilePositionX += this.trainSpeed * 0.45 * dt;
      this.trainCacti.forEach((c) => {
        c.x -= this.trainSpeed * 1.45 * dt;
        if (c.x < -80) c.x = 1360 + Phaser.Math.Between(0, 160);
      });
      // Geride kalma basıncı: soldan düşerse can gider
      if (!this.player.isDead && this.player.state === 'ground') {
        this.player.sprite.x -= tr.scrollDrift * frac * dt;
        if (this.player.sprite.x < 24) this.player.kill();
      }
      // Tüneller gelir: çatıda eğilmezse ya da vagon içine inmezse çarpar!
      if (!this.trainTunnelSprite) {
        this.trainTunnelTimer -= dt;
        if (this.trainTunnelTimer <= 1.8 && this.trainTunnelWarn) this.trainTunnelWarn.setVisible(true);
        if (this.trainTunnelTimer <= 0) {
          this.trainTunnelTimer = tr.tunnelEvery;
          if (this.trainTunnelWarn) this.trainTunnelWarn.setVisible(false);
          this.trainTunnelSprite = this.add.image(1420, tr.roofY + 28, 'train_tunnel').setOrigin(0.5, 1).setDepth(26);
          this.trainTunnelSprite.setDisplaySize(230, 210);
        }
      } else {
        this.trainTunnelSprite.x -= this.trainSpeed * 1.85 * dt;
        if (!this.player.isDead && Math.abs(this.player.x - this.trainTunnelSprite.x) < 72 &&
            this.player.y <= tr.roofY + 18 && !this.player.ducking) {
          this.player.kill();
        }
        if (this.trainTunnelSprite.x < -160) {
          this.trainTunnelSprite.destroy();
          this.trainTunnelSprite = null;
        }
      }
    } else if (this.trainStopped && !this.player.isDead) {
      if (this.trainTunnelSprite) { this.trainTunnelSprite.destroy(); this.trainTunnelSprite = null; }
      if (this.trainTunnelWarn) this.trainTunnelWarn.setVisible(false);
      // Tren durdu: Popeye lokomotifteki Safinaz'a ulaşınca kazanır
      if (this.player.x >= tr.locoX - 105) this.winLevel();
    }
  }

  enableTrainStop() {
    this.trainStopped = true;
    window.AudioManager.play(this, 'sfx_pipe_toot', 0.85);
    const hint = this.add.text(this.levelDef.train.locoX - 40, 290, window.I18N.t('reachOlive'), {
      fontSize: '32px', fontFamily: window.FONT_TITLE, color: '#ffd32a', stroke: '#07111e', strokeThickness: 6
    }).setOrigin(0.5).setDepth(75);
    this.tweens.add({ targets: hint, y: hint.y - 10, duration: 420, yoyo: true, repeat: -1 });
  }

  // ===== 20. BÖLÜM: DENİZ CADISI BOSS SAVAŞI (3 AŞAMA) =====
  initBoss() {
    this.boss = null;
    const bs = this.levelDef.boss;
    if (!bs) return;
    // Boss bölümünde normal nesne toplama ve Kabasakal kapalı
    this.olive.paused = true;
    this.olive.sprite.setVisible(false);
    this.bluto.state = 'away';
    this.bluto.awayTimer = 99999;
    this.bluto.sprite.setVisible(false);

    const sp = this.add.image(bs.x, bs.y, 'hag_boss_atk').setOrigin(0.5, 1).setDepth(21);
    sp.setScale(152 / sp.height);
    // Üstte Boss can barı
    const barBg = this.add.rectangle(640, 44, 420, 22, 0x1e293b, 0.92).setStrokeStyle(3, 0xffd32a).setDepth(70);
    const barFill = this.add.rectangle(432, 44, 416, 16, 0xef4444, 1).setOrigin(0, 0.5).setDepth(71);
    const nameTxt = this.add.text(640, 20, `${window.I18N.t('bossName')}  —  ${window.I18N.t('bossHint')}`, {
      fontSize: '20px', fontFamily: window.FONT_TITLE, color: '#ffd32a', stroke: '#07111e', strokeThickness: 4
    }).setOrigin(0.5).setDepth(72);

    this.boss = {
      hp: bs.maxHp, maxHp: bs.maxHp, phase: 1,
      sprite: sp, barBg, barFill, nameTxt,
      vx: -95, atkTimer: 1.8, invuln: 0, crumbleTimer: 3.5, vultSpawned: false
    };
  }

  updateBoss(dt) {
    const b = this.boss;
    if (!b || b.hp <= 0) return;
    if (b.invuln > 0) {
      b.invuln -= dt;
      b.sprite.setAlpha(Math.floor(b.invuln * 16) % 2 === 0 ? 0.5 : 1);
      if (b.invuln <= 0) {
        b.sprite.setAlpha(1).setTexture('hag_boss_atk');
        b.sprite.setScale(152 / b.sprite.height);
      }
    }
    // Aşama belirleme: 1 (9-7), 2 (6-4), 3 (3-1)
    const phase = b.hp > 6 ? 1 : (b.hp > 3 ? 2 : 3);
    if (phase !== b.phase) {
      b.phase = phase;
      window.AudioManager.play(this, 'sfx_cannon_boom', 0.85);
      this.showPopup(b.sprite.x, b.sprite.y - 140, `PHASE ${phase}!`, '#ff4757');
      if (phase === 2 && !b.vultSpawned) {
        b.vultSpawned = true;
        this.vulture = new window.VultureEnemy(this, 240);
        this.extraEnemies.push(this.vulture);
      }
      if (phase === 3) b.sprite.setTint(0xff88cc);
    }

    // Cadı hareketi (3. aşamada hızlanır)
    const speedMult = phase === 3 ? 1.75 : (phase === 2 ? 1.25 : 1.0);
    b.sprite.x += b.vx * speedMult * dt;
    b.sprite.y = (phase === 1 ? 452 : (phase === 2 ? 390 : 480)) + Math.sin(this.time.now * 0.004 * speedMult) * 42;
    if (b.sprite.x < 160) { b.vx = Math.abs(b.vx); b.sprite.setFlipX(true); }
    if (b.sprite.x > 1120) { b.vx = -Math.abs(b.vx); b.sprite.setFlipX(false); }

    // Saldırılar
    b.atkTimer -= dt;
    if (b.atkTimer <= 0 && !this.player.isDead) {
      const dx = this.player.x - b.sprite.x;
      const dy = (this.player.y - 36) - (b.sprite.y - 75);
      const len = Math.max(1, Math.hypot(dx, dy));
      if (phase === 1) {
        b.atkTimer = 1.6;
        const kind = Math.random() < 0.5 ? 'bottle' : 'skull';
        window.AudioManager.play(this, 'sfx_bottle_throw', 0.7);
        this.projectiles.spawn(b.sprite.x, b.sprite.y - 70, (dx / len) * 190, (dy / len) * 190, kind);
      } else if (phase === 2) {
        b.atkTimer = 1.45;
        this.projectiles.spawn(b.sprite.x, b.sprite.y - 70, (dx / len) * 210, (dy / len) * 210, 'skull');
      } else {
        b.atkTimer = 1.1;
        window.AudioManager.play(this, 'sfx_steam_blast', 0.75);
        this.projectiles.spawn(b.sprite.x, b.sprite.y - 70, (dx / len) * 265, (dy / len) * 265, 'magic_wave');
      }
    }

    // 2. Aşama: platformlar sırayla geçici olarak çöker
    if (phase >= 2) {
      b.crumbleTimer -= dt;
      if (b.crumbleTimer <= 0) {
        b.crumbleTimer = 5.2;
        const ids = this.levelDef.boss.crumbleIds;
        const pickId = ids[Math.floor(Math.random() * ids.length)];
        const plat = this.levelDef.platforms.find((p) => p.id === pickId);
        if (plat && !plat.disabled) {
          const warn = this.add.rectangle((plat.x1 + plat.x2) * 0.5, plat.y + 8, plat.x2 - plat.x1, 18, 0xff4757, 0.55).setDepth(15);
          this.tweens.add({
            targets: warn, alpha: 0.1, duration: 150, yoyo: true, repeat: 4,
            onComplete: () => {
              plat.disabled = true;
              warn.setFillStyle(0x000000, 0.75).setAlpha(0.85);
              this.time.delayedCall(3800, () => {
                plat.disabled = false;
                warn.destroy();
              });
            }
          });
        }
      }
    }

    // Popeye ıspanaksızken Cadı'ya temas ederse can gider
    if (!this.player.isDead && !this.player.hasSpinach &&
        Math.hypot(this.player.x - b.sprite.x, (this.player.y - 36) - (b.sprite.y - 72)) < 58) {
      this.player.kill();
    }
  }

  punchBoss(px, py) {
    const b = this.boss;
    if (!b || b.hp <= 0 || b.invuln > 0) return;
    if (Math.hypot(b.sprite.x - px, (b.sprite.y - 70) - py) < 118) {
      if (!this.player.hasSpinach) {
        this.showPopup(b.sprite.x, b.sprite.y - 140, window.I18N.t('bossHint'), '#2ed573');
        return;
      }
      b.hp--;
      b.invuln = 1.2;
      b.sprite.setTexture('hag_boss_hurt');
      b.sprite.setScale(152 / b.sprite.height);
      b.barFill.displayWidth = Math.max(0, 416 * (b.hp / b.maxHp));
      window.AudioManager.play(this, 'sfx_bluto_ko', 0.9);
      this.addScore(500);
      this.showPopup(b.sprite.x, b.sprite.y - 135, '-1 HP!', '#ffd32a');
      if (b.hp <= 0) {
        b.sprite.setTexture('hag_boss_ko');
        b.sprite.setScale(152 / b.sprite.height);
        this.tweens.add({
          targets: b.sprite, y: -120, angle: 720, alpha: 0, duration: 1100, ease: 'Quad.easeIn',
          onComplete: () => this.winLevel()
        });
      }
    }
  }

  goMenu() {
    window.AudioManager.stopMusic();
    this.scene.start('MenuScene');
  }

  addScore(pts) {
    this.score += this.boosts.double > 0 ? pts * 2 : pts;
    this.ui.updateScore(this.score);
  }

  updateBucket(dt) {
    if (!this.bucketSprite || this.bucketState === 'none' || this.bucketState === 'hanging') return;

    if (this.bucketState === 'falling') {
      this.bucketVy += 520 * dt;
      this.bucketSprite.y += this.bucketVy * dt;

      if (this.bluto.active && this.bluto.state !== 'bucketed') {
        const bx = this.bluto.x;
        const by = this.bluto.y - 68;
        if (Math.abs(this.bucketSprite.x - bx) < 48 && Math.abs(this.bucketSprite.y - by) < 48) {
          this.bucketState = 'on_bluto';
          window.AudioManager.play(this, 'sfx_bucket_hit');
          this.bucketTimer = window.GAME_CONFIG.bucketStunSec;
          this.bluto.putBucketOnHead(window.GAME_CONFIG.bucketStunSec);
          this.addScore(500);
          this.showPopup(bx, by - 25, '+500', '#ffd32a');
          return;
        }
      }

      if (this.bucketSprite.y > this.levelDef.waterY) {
        this.bucketState = 'respawn';
        this.bucketTimer = 30.0;
        this.bucketSprite.setVisible(false);
      }
      return;
    }

    if (this.bucketState === 'on_bluto') {
      this.bucketTimer -= dt;
      this.bucketSprite.setPosition(this.bluto.x, this.bluto.y - 68);
      if (this.bucketTimer <= 0 || this.bluto.state !== 'bucketed') {
        this.bucketState = 'respawn';
        this.bucketTimer = 30.0;
        this.bucketSprite.setVisible(false);
      }
      return;
    }

    if (this.bucketState === 'respawn') {
      this.bucketTimer -= dt;
      if (this.bucketTimer <= 0) {
        this.bucketState = 'hanging';
        this.bucketVy = 0;
        this.bucketSprite.setTexture('bucket').setOrigin(0.5, 0).setAngle(0);
        this.bucketSprite.setScale(this.bucketBaseScale);
        this.bucketSprite.setPosition(this.levelDef.bucket.x, this.levelDef.bucket.y);
        this.bucketSprite.setVisible(true);
      }
    }
  }

  // Toplanınca ekranda dolan yer: 1=ev pencereleri, 2=nota portesi, 3=orijinal 3D merdiven, 4=fener lambaları + projektör
  placeCollectedItem(index, texKey) {
    if (this.levelDef.collectionMode === 'blackout') {
      const lp = this.blackoutLamps[index];
      if (lp) {
        lp.lit = true;
        lp.sprite.setTexture('streetlamp_on');
        lp.sprite.setScale(86 / lp.sprite.height);
        this.tweens.add({ targets: lp.sprite, scaleY: lp.sprite.scaleY * 1.15, duration: 160, yoyo: true });
      }
      return;
    }
    if (this.levelDef.collectionMode === 'ferris') {
      const lt = this.ferrisLights[index];
      if (lt) {
        lt.lit = true;
        lt.sprite.setTexture('bulb_on');
        lt.sprite.setScale(0.01);
        this.tweens.add({ targets: lt.sprite, scale: 26 / lt.sprite.height, duration: 240, ease: 'Back.easeOut' });
      }
      return;
    }
    if (this.levelDef.collectionMode === 'beacon') {
      const frac = Phaser.Math.Clamp((index + 1) / window.GAME_CONFIG.targetHearts, 0, 1);
      const bulb = this.beaconBulbs[index];
      if (bulb) {
        bulb.setTexture('bulb_on');
        bulb.setScale(0.01);
        this.tweens.add({ targets: bulb, scale: 24 / bulb.height, duration: 260, ease: 'Back.easeOut' });
      }
      if (this.beaconLight) this.beaconLight.setLevel(frac);
      return;
    }
    if (this.levelDef.collectionMode === 'ladder' && this.ladderReveal) {
      const frac = Phaser.Math.Clamp((index + 1) / window.GAME_CONFIG.targetHearts, 0, 1);
      const w = this.ladderReveal.width;
      const h = this.ladderReveal.height;
      const revealH = Math.max(1, Math.round(h * frac));
      this.ladderReveal.setVisible(true).setCrop(0, h - revealH, w, revealH);
      // Açılan kısma tırmanılabilir: ayak hizası, görünen merdivenin tepesinin 30 px altına kadar çıkar
      const lp = this.levelDef.ladderPiecePos, rl = this.levelDef.rescueLadder;
      const topY = lp.y + lp.h * (1 - frac);
      rl.limitY = frac >= 1 ? rl.yTop : Math.min(rl.yBot, topY + 30);
      return;
    }
    if (this.frostHouse) this.frostHouse.setLevel(Phaser.Math.Clamp((index + 1) / window.GAME_CONFIG.targetHearts, 0, 1));
    if (this.levelDef.collectionMode === 'aurora' && this.auroraSprite) {
      const frac = Phaser.Math.Clamp((index + 1) / window.GAME_CONFIG.targetHearts, 0, 1);
      this.tweens.add({ targets: this.auroraSprite, alpha: 0.12 + frac * 0.88, duration: 300 });
    }
    if (this.levelDef.collectionMode === 'chest' && this.chestSprite) {
      const done = (index + 1) >= window.GAME_CONFIG.targetHearts;
      if (done) {
        this.chestSprite.setTexture('chest_open');
        this.chestSprite.setScale(74 / this.chestSprite.height);
      }
      this.tweens.add({ targets: this.chestSprite, scaleY: this.chestSprite.scaleY * 1.18, duration: 140, yoyo: true });
    }
    if (this.levelDef.collectionMode === 'emblem' && this.emblemSprite) {
      const frac = Phaser.Math.Clamp((index + 1) / window.GAME_CONFIG.targetHearts, 0, 1);
      this.tweens.add({ targets: this.emblemSprite, alpha: 0.25 + frac * 0.75, scale: 0.4 + frac * 0.65, duration: 280 });
    }
    const slots = this.levelDef.heartSlots;
    if (!slots || index < 0 || index >= slots.length) return;
    const pos = slots[index];
    const icon = this.add.image(pos.x, pos.y, texKey || this.cDef.hudIcon).setDepth(15);
    const targetScale = this.cDef.slotSize / icon.height;
    icon.setScale(0.01);
    this.tweens.add({ targets: icon, scale: targetScale, duration: 260, ease: 'Back.easeOut' });
  }

  // Yumruklanan özel nesneleri (çan, kol, vana, pompa...) altlarındaki platforma oturtur: havada durmasınlar.
  // Liste veri odaklı: yeni özel nesne eklenince GROUND_PROPS'a anahtarı eklenir.
  snapProps() {
    const keys = window.GROUND_PROPS, plats = this.levelDef.platforms;
    this.children.list.forEach((o) => {
      if (!o.texture || !keys.some((k) => o.texture.key.startsWith(k))) return;
      // Görselin altındaki saydam boşluk hesaba katılır (görünen alt kenar zemine değsin)
      const bottom = o.y + (1 - o.originY) * o.displayHeight - window.alphaPadBottom(o.texture) * o.displayHeight;
      let best = null;
      plats.forEach((p) => {
        if (o.x >= p.x1 && o.x <= p.x2 && p.y >= bottom - 40 && p.y - bottom < 60 && (!best || p.y < best.y)) best = p;
      });
      if (best) o.y += (best.y + 3) - bottom;      // ayak hizasının 3 px içine (Popeye gibi zemine basar)
    });
  }

  showPopup(x, y, text, color) {
    const t = this.add.text(x, y, text, {
      fontSize: '20px', fontFamily: window.FONT_TITLE, color, stroke: '#07111e', strokeThickness: 4
    }).setOrigin(0.5).setDepth(50);
    this.tweens.add({ targets: t, y: y - 35, alpha: 0, duration: 750, onComplete: () => t.destroy() });
  }

  winLevel() {
    this.levelWon = true;
    if (this.levelDef.boss) {
      window.AudioManager.playMusicOnce(this, 'music_clear20', 0.6);
      this.offers.hide();
      window.Best.submit(this.score + 1500);
      this.scene.start('BossVictoryScene', {
        level: this.levelNum + 1, score: this.score + 1500, lives: this.lives, speedBoost: this.speedBoost
      });
      return;
    }
    this.player.state = 'win';
    this.player.sprite.play('popeye_victory', true);
    this.player.setFacing(this.player.facing);
    this.olive.sprite.setTexture('olive_win_0');
    this.bluto.sprite.setVisible(false);

    // Bölüm sonu özel müziği (veri odaklı clearMusicKey; 10-12'de music_clear1..3)
    const clearKey = this.levelDef.clearMusicKey || ('music_clear' + this.mapIdx);
    window.AudioManager.playMusicOnce(this, clearKey, 0.55);
    this.offers.hide();
    window.Best.submit(this.score + 500);
    const next = (bonus) => {
      const payload = {
        level: this.levelNum + 1, score: this.score + 500 + bonus, lives: this.lives, speedBoost: this.speedBoost
      };
      // Tüm bölümler bitince her tur sonunda klasik "Toot Toot" ara sahnesi!
      if (this.stagePos === this.totalStages) this.scene.start('IntermissionScene', payload);
      else if (toSelect) this.scene.start('LevelSelectScene', { next: payload });      // 3. bölümden sonra: bölüm tablosu
      else this.scene.start('GameScene', payload);
    };

    // v0.062: 3. bölümden itibaren bölüm sonunda bölüm tablosu açılır (sıradaki bölüm ödüllü reklamla açılır;
    // o yüzden oradan giderken geçiş reklamı gösterilmez)
    const toSelect = this.stagePos >= window.Progress.FREE && this.stagePos < this.totalStages;
    // v0.041: Otomatik geçme yok — oyuncu DEVAM veya +BONUS (ödüllü reklam) seçmeden geçmez
    const bonusPts = window.GAME_CONFIG.levelBonus * (this.loop + 1);
    let decided = false;
    const s = window.Layout.size(this);
    const panel = this.add.container(s.W / 2, s.H / 2).setDepth(200);
    const shade = this.add.rectangle(0, 0, 4000, 4000, 0x000000, 0.55).setInteractive();
    const box = this.add.image(0, 0, 'panel_board');
    box.setScale(500 / box.width);
    const title = this.add.text(0, -84, window.I18N.t('levelClear'), {
      fontSize: '44px', fontFamily: window.FONT_TITLE, color: '#ffd32a', stroke: '#07111e', strokeThickness: 7
    }).setOrigin(0.5);
    const bonusBtn = window.ImgButton(this, 'btn_green', `+${bonusPts}\n${window.I18N.t('bonus')}`, 190, () => {
      if (decided) return;
      decided = true;
      panel.destroy();
      window.Ads.rewarded((ok) => {
        if (!ok) { window.toast(this, window.I18N.t('adNotReady')); window.Ads.interstitial(() => next(0), 'level'); return; }
        window.AudioManager.play(this, 'sfx_spinach');
        next(bonusPts);
      });
    }, { ad: true, size: 30, depth: 205 }).setPosition(-104, 34);
    const contBtn = window.ImgButton(this, 'btn_red', window.I18N.t('resume'), 190, () => {
      if (decided) return;
      decided = true;
      panel.destroy();
      if (toSelect) next(0);
      else window.Ads.interstitial(() => next(0), 'level');      // bölüm sonu: geçiş reklamı (kurallar ads.js)
    }, { size: 30, depth: 205 }).setPosition(104, 34);
    panel.add([shade, box, title, bonusBtn, contBtn]);
    window.Layout.fixed(panel);
    this.tweens.add({ targets: bonusBtn, scale: 1.05, duration: 420, yoyo: true, repeat: -1 });
  }
};

// Bir dokunun altındaki saydam boşluğun boy oranı (0-1), doku başına bir kez ölçülür
window.alphaPadBottom = (() => {
  const cache = {};
  return (tex) => {
    const k = tex.key;
    if (k in cache) return cache[k];
    let frac = 0;
    try {
      const img = tex.getSourceImage(), w = img.width, h = img.height;
      const c = document.createElement('canvas'); c.width = w; c.height = h;
      const g = c.getContext('2d'); g.drawImage(img, 0, 0);
      const d = g.getImageData(0, 0, w, h).data;
      let last = h - 1;
      outer: for (; last >= 0; last--) for (let x = 0; x < w; x++) if (d[(last * w + x) * 4 + 3] > 20) break outer;
      frac = (h - 1 - last) / h;
    } catch (e) {}
    return (cache[k] = frac);
  };
})();

// Kodla çizilen yükselen su (v0.064, 13. bölüm): arka dalga, katmanlı derinlik, ön dalga, köpük çizgisi,
// tepelerde köpük, yüzey parıltıları ve yükselen kabarcıklar. Görsel dosyası yok; her karede tek Graphics'e çizilir.
window.WaterSurface = class WaterSurface {
  constructor(scene, depth) {
    this.g = scene.add.graphics().setDepth(depth);
    this.fx = scene.add.graphics().setDepth(depth + 1);
    this.X0 = -420; this.X1 = 1700; this.STEP = 14;
    this.bubbles = Array.from({ length: 18 }, () => this.newBubble(true));
  }
  newBubble(anyY) {
    return { x: Phaser.Math.Between(this.X0 + 300, this.X1 - 300), y: anyY ? Phaser.Math.Between(400, 760) : 760,
      r: Phaser.Math.FloatBetween(1.5, 4.2), v: Phaser.Math.FloatBetween(28, 70), ph: Math.random() * 6 };
  }
  // y: su seviyesi, t: zaman (sn)
  wave(x, y, t, a1, a2, s) {
    return y + Math.sin(x * 0.018 + t * 2.1 * s) * a1 + Math.sin(x * 0.041 - t * 1.4 * s) * a2;
  }
  // Beyaz yüzey çizgisinin x'teki yüksekliği: değme (boğulma) ve yüzen nesneler bunu kullanır
  surfaceAt(x) { return this.level === undefined ? 9999 : this.wave(x, this.level, this.t, 6, 3, 1); }
  draw(level, t, dt) {
    const g = this.g, fx = this.fx, B = 760;
    g.clear(); fx.clear();
    this.level = level; this.t = t;      // surfaceAt için (v0.067: arkadaki koyu dalga kaldırıldı, yüzey = beyaz çizgi)
    // Ön su kütlesi: yukarıdan aşağı koyulaşan bantlar (derinlik)
    const bands = [[0x2bb3e6, 0.50, 0], [0x1d8fca, 0.55, 22], [0x166fa8, 0.62, 60], [0x0f4f83, 0.70, 120], [0x0a3561, 0.78, 200]];
    bands.forEach(([c, a, off]) => {
      g.fillStyle(c, a).beginPath().moveTo(this.X0, B);
      for (let x = this.X0; x <= this.X1; x += this.STEP) g.lineTo(x, Math.max(this.wave(x, level, t, 6, 3, 1), level - 8) + off);
      g.lineTo(this.X1, B).closePath().fillPath();
    });
    // Köpük çizgisi (yüzey) + tepelerde köpük
    fx.lineStyle(3, 0xe6f7ff, 0.9).beginPath();
    for (let x = this.X0; x <= this.X1; x += this.STEP) {
      const y = this.wave(x, level, t, 6, 3, 1);
      if (x === this.X0) fx.moveTo(x, y); else fx.lineTo(x, y);
    }
    fx.strokePath();
    for (let x = this.X0; x <= this.X1; x += this.STEP * 2) {
      const y = this.wave(x, level, t, 6, 3, 1), yN = this.wave(x + this.STEP, level, t, 6, 3, 1);
      if (y < level - 4 && yN >= y) fx.fillStyle(0xffffff, 0.8).fillCircle(x, y + 1, 2.6 + Math.sin(t * 6 + x) * 0.8);
    }
    // Yüzey parıltıları (kayan kısa çizgiler)
    fx.lineStyle(2, 0xffffff, 0.45);
    for (let i = 0; i < 16; i++) {
      const x = ((i * 137 + t * 38) % (this.X1 - this.X0)) + this.X0;
      const y = this.wave(x, level, t, 6, 3, 1) + 12 + (i % 4) * 14;
      const len = 10 + (i % 3) * 8, a = 0.25 + 0.25 * Math.sin(t * 3 + i);
      fx.lineStyle(2, 0xffffff, a).lineBetween(x, y, x + len, y);
    }
    // Kabarcıklar: dipten yüzeye çıkar, yüzeyde yeniden doğar
    this.bubbles.forEach((b, i) => {
      b.y -= b.v * dt; b.x += Math.sin(t * 3 + b.ph) * 12 * dt;
      if (b.y < level + 6) this.bubbles[i] = this.newBubble(false);
      else fx.lineStyle(1.5, 0xd9f4ff, 0.75).strokeCircle(b.x, b.y, b.r);
    });
  }
};

// DENİZ FENERİ IŞIĞI (v0.069): kodla çizilen yoğun sarı ışık. setLevel(0..1) toplanan oran; ışık yumuşakça
// büyür: çekirdek + saçılan hale + dönen çift huzme (fener gibi sağa-sola süpürür) + çevreyi aydınlatan sıcak ton.
window.BeaconLight = class BeaconLight {
  // v0.070: sert halka / çizgi yok; hepsi yumuşak (blur) gradyan dokularla: hale, iç ışık, huzme, toz
  static textures(scene) {
    const T = scene.textures;
    if (!T.exists('bl_glow')) {
      const c = T.createCanvas('bl_glow', 256, 256), x = c.context;
      const g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
      [[0, 1], [0.18, 0.78], [0.4, 0.42], [0.65, 0.16], [0.85, 0.04], [1, 0]].forEach(([o, a]) => g.addColorStop(o, `rgba(255,255,255,${a})`));
      x.fillStyle = g; x.fillRect(0, 0, 256, 256); c.refresh();
    }
    if (!T.exists('bl_beam')) {
      const W = 512, H = 256, c = T.createCanvas('bl_beam', W, H), x = c.context, im = x.createImageData(W, H), d = im.data;
      for (let i = 0; i < W; i++) {
        const u = i / W, half = 6 + u * 116, fade = Math.pow(1 - u, 1.4) * Math.min(1, u * 14);
        for (let j = 0; j < H; j++) {
          const v = (j - H / 2) / half, a = Math.exp(-v * v * 2.2) * fade;
          const k = (j * W + i) * 4; d[k] = d[k + 1] = d[k + 2] = 255; d[k + 3] = Math.round(a * 255);
        }
      }
      x.putImageData(im, 0, 0); c.refresh();
    }
  }
  constructor(scene, x, y) {
    window.BeaconLight.textures(scene);
    this.s = scene; this.x = x; this.y = y;
    this.target = 0; this.cur = 0; this.t = 0;
    const ADD = Phaser.BlendModes.ADD;
    const img = (k, tint, d) => scene.add.image(x, y, k).setTint(tint).setBlendMode(ADD).setDepth(d).setAlpha(0);
    this.amb = scene.add.rectangle(640, 360, 1280, 720, 0xffd25a, 0).setDepth(12).setBlendMode(ADD);
    this.halo = img('bl_glow', 0xffb43c, 13);
    this.inner = img('bl_glow', 0xffe9a0, 13);
    this.beamF = img('bl_beam', 0xffd650, 13).setOrigin(0, 0.5);
    this.beamB = img('bl_beam', 0xffd650, 13).setOrigin(0, 0.5);
    this.motes = Array.from({ length: 12 }, () => ({ im: img('bl_glow', 0xfff4c0, 13), a: Math.random() * 6.283, d: Math.random(), sp: 0.15 + Math.random() * 0.3, ph: Math.random() * 6.283 }));
  }
  setLevel(f) { this.target = Phaser.Math.Clamp(f, 0, 1); }
  update(dt) {
    this.t += dt;
    this.cur += (this.target - this.cur) * Math.min(1, dt * 2.2);
    const k = this.cur, t = this.t, x = this.x, y = this.y;
    const pulse = 1 + Math.sin(t * 2.4) * 0.04;
    this.amb.setAlpha(k * 0.13 * pulse);
    const R = (90 + k * 380) * pulse;
    this.halo.setScale((R * 2) / 256).setAlpha(Math.min(1, k * 1.2) * 0.75);
    this.inner.setScale((R * 0.8) / 256).setAlpha(Math.min(1, k * 1.5) * 0.55);
    // Dönen huzme: sağa/sola süpürür, yana dönünce uzar
    const dir = Math.cos(t * 1.15), depth = Math.abs(dir), sg = dir >= 0 ? 1 : -1;
    const L = (260 + k * 1000) * (0.35 + 0.65 * depth), Wd = (60 + k * 150) * (0.6 + 0.4 * (1 - depth));
    this.beamF.setScale((sg * L) / 512, (Wd * 2) / 256).setAlpha(k * 0.6);
    this.beamB.setScale((-sg * L * 0.8) / 512, (Wd * 2) / 256).setAlpha(k * 0.22 * depth);
    for (const m of this.motes) {
      m.d += m.sp * dt * 0.25; if (m.d > 1) { m.d = 0; m.a = Math.random() * 6.283; }
      const r = R * (0.15 + m.d * 0.7), al = (1 - m.d) * k * (0.5 + 0.5 * Math.sin(t * 3 + m.ph));
      m.im.setPosition(x + Math.cos(m.a) * r, y + Math.sin(m.a) * r * 0.7).setScale((10 + k * 8) / 256).setAlpha(al * 0.7);
    }
  }
};

// BUZLANAN EV (v0.070, 7. bölüm): l5_ice_house (kristal buz dokusu, evin şekliyle saydam) aşağıdan yukarı,
// tırtıklı bir buz cephesiyle yavaş yavaş evi sarar; 12/12'de tamamen kaplar. Tuval sadece büyürken yeniden çizilir.
window.FrostHouse = class FrostHouse {
  constructor(scene, d) {
    this.s = scene; this.d = d; this.target = 0; this.cur = 0; this.t = 0; this.dirty = true;
    window.BeaconLight.textures(scene);
    const src = scene.textures.get('l5_ice_house').getSourceImage();
    this.src = src; this.W = src.width; this.H = src.height;
    if (scene.textures.exists('l5_frost')) scene.textures.remove('l5_frost');
    this.tex = scene.textures.createCanvas('l5_frost', this.W, this.H);
    this.img = scene.add.image(d.x, d.y, 'l5_frost').setOrigin(0, 0).setDisplaySize(d.w, d.h).setDepth(4);
    this.seed = Array.from({ length: 64 }, () => Math.random());
    scene.events.once('shutdown', () => { if (scene.textures.exists('l5_frost')) scene.textures.remove('l5_frost'); });
    this.draw();
  }
  setLevel(f) { this.target = Phaser.Math.Clamp(f, 0, 1); }
  frontY(x) {
    const W = this.W, H = this.H, n = this.seed.length, u = (x / W) * (n - 1), i = Math.floor(u), f = u - i;
    const a = this.seed[i], b = this.seed[Math.min(n - 1, i + 1)];
    const jag = (a + (b - a) * f) * 2 - 1, spike = Math.abs(Math.sin(x * 0.11 + a * 6)) * 0.6;
    const amp = this.cur >= 0.999 ? 0 : 26;
    return H * (1 - this.cur) + jag * amp - spike * amp * 0.8;
  }
  draw() {
    const x = this.tex.context, W = this.W, H = this.H;
    x.clearRect(0, 0, W, H);
    if (this.cur > 0.002) {
      x.save();
      x.beginPath(); x.moveTo(0, H + 2);
      for (let px = 0; px <= W; px += 8) x.lineTo(px, this.frontY(px));
      x.lineTo(W, H + 2); x.closePath(); x.clip();
      x.drawImage(this.src, 0, 0);
      x.restore();
      if (this.cur < 0.999) {
        // Buz cephesi: sadece evin üstünde parlayan ince kırağı çizgisi
        x.save(); x.globalCompositeOperation = 'source-atop';
        x.lineJoin = 'round';
        x.strokeStyle = 'rgba(225,248,255,0.55)'; x.lineWidth = 9;
        x.beginPath(); for (let px = 0; px <= W; px += 8) (px ? x.lineTo : x.moveTo).call(x, px, this.frontY(px) + 3); x.stroke();
        x.strokeStyle = 'rgba(255,255,255,0.9)'; x.lineWidth = 2.5; x.stroke();
        x.restore();
      }
    }
    this.tex.refresh();
  }
  update(dt) {
    this.t += dt;
    if (Math.abs(this.target - this.cur) < 0.0005) { if (this.dirty) { this.cur = this.target; this.draw(); this.dirty = false; } return; }
    this.cur += (this.target - this.cur) * Math.min(1, dt * 0.9);   // yavaş yavaş, çıtır çıtır büyür
    this.dirty = true;
    this.draw();
    // Cephede buz parıltıları
    if (Math.random() < dt * 10) {
      const px = Math.random() * this.W, py = this.frontY(px), sx = this.d.w / this.W, sy = this.d.h / this.H;
      const sp = this.s.add.image(this.d.x + px * sx, this.d.y + py * sy, 'bl_glow').setTint(0xe8f8ff)
        .setBlendMode(Phaser.BlendModes.ADD).setDepth(5).setScale(0.07).setAlpha(0.9);
      this.s.tweens.add({ targets: sp, scale: 0.02, alpha: 0, y: sp.y - 8, duration: 650, onComplete: () => sp.destroy() });
    }
  }
};

// BÖLÜM TABLOSU (v0.062): ilk 3 bölüm bitince açılır ve sonraki her bölüm sonunda yeniden gelir.
// 4-20. bölümler görselleriyle yan yana; açık bölüme dokununca oynanır, sıradaki kilitli bölüm ödüllü reklamla açılır,
// en altta tek seferlik satın alma: bütün reklamları kaldır + bütün bölümleri aç (progress.js Progress / Store).
window.LevelSelectScene = class LevelSelectScene extends Phaser.Scene {
  constructor() { super('LevelSelectScene'); }

  // data.next: bölüm sonundan gelinirse sıradaki bölümün yükü (skor/can taşınır); menüden gelinirse yok
  init(data) { this.nextData = (data && data.next) || null; }

  create() {
    const P = window.Progress, total = window.LEVEL_ORDER.length, FREE = P.FREE;
    P.markSelectSeen();
    window.Loading.done();
    window.Ads.banner(true);
    window.AudioManager.playMusic(this, 'music_menu');
    window.Back.handler = () => { this.scene.start('MenuScene'); return true; };
    window.Back.onHide = null;
    this.busy = false;

    // v0.076: geniş ekranda sağ/sol siyah kalmasın (diğer sahneler gibi ortalı + yanlar arka planla dolu)
    this.add.image(640, 360, 'bg_start').setDisplaySize(1280, 720).setDepth(-2);
    window.Layout.setup(this, 'bg_start');
    this.add.rectangle(640, 360, 5000, 3000, 0x06101e).setAlpha(0.4).setDepth(-1);   // v0.068: karartma yarıya
    const ban = this.add.image(640, 52, 'w_banner'); ban.setScale(240 / ban.width);      // cam başlık plakası
    const ttl = this.add.text(640, 52, window.I18N.t('levelsTitle'), {
      fontSize: '40px', fontFamily: window.FONT_TITLE, color: '#ffe9a8', stroke: '#3a1d0a', strokeThickness: 7
    }).setOrigin(0.5);
    if (ttl.width > 190) ttl.setScale(190 / ttl.width);

    const loop = this.nextData ? window.stageOf(this.nextData.level).loop : 0;
    const nextPos = this.nextData ? window.stageOf(this.nextData.level).pos : 0;
    const startLevel = (pos) => {
      const base = this.nextData || { score: 0, lives: window.GAME_CONFIG.initialLives, speedBoost: false };
      this.scene.start('GameScene', { level: loop * total + pos, score: base.score, lives: base.lives, speedBoost: base.speedBoost });
    };

    // Kartlar: 6 sütun, ortalı satırlar
    const COLS = 6, CW = 168, CH = 122, GX = 196, GY = 138, Y0 = 190;
    const list = [];
    for (let pos = FREE + 1; pos <= total; pos++) list.push(pos);
    this.cards = [];
    list.forEach((pos, i) => {
      const row = Math.floor(i / COLS), inRow = Math.min(COLS, list.length - row * COLS), col = i % COLS;
      const x = 640 + (col - (inRow - 1) / 2) * GX, y = Y0 + row * GY;
      this.cards.push(this.makeCard(pos, x, y, CW, CH, nextPos, startLevel));
    });

    // Alt sıra: satın alma / geri yükleme / menü
    const toastAt = (msg) => window.toast(this, msg);
    if (P.premium()) {
      this.add.text(640, 648, window.I18N.t('premiumOn'), {
        fontSize: '30px', fontFamily: window.FONT_TITLE, color: '#2ed573', stroke: '#07111e', strokeThickness: 6
      }).setOrigin(0.5);
    } else {
      const price = window.Store.price ? `  (${window.Store.price})` : '';
      const buyBtn = window.ImgButton(this, 'btn_green', window.I18N.t('premiumBuy').replace(' + ', '\n+ ') + price, 300, () => {
        if (this.busy) return;
        this.busy = true;
        window.Store.buy((r) => {
          this.busy = false;
          if (r === 'ok') { toastAt(window.I18N.t('premiumThanks')); this.time.delayedCall(900, () => this.scene.restart({ next: this.nextData })); }
          else toastAt(window.I18N.t(r === 'web' ? 'storeOnly' : 'buyFail'));
        });
      }, { size: 24 }).setPosition(640, 628);
      this.tweens.add({ targets: buyBtn, scale: 1.04, duration: 520, yoyo: true, repeat: -1 });
      const restore = this.add.text(990, 664, window.I18N.t('restoreBuy'), {
        fontSize: '18px', fontFamily: window.FONT_BODY, color: '#cfe8ff', stroke: '#07111e', strokeThickness: 3
      }).setOrigin(0.5).setInteractive({ useHandCursor: true });
      restore.on('pointerdown', () => {
        if (!window.Store.available) { toastAt(window.I18N.t('storeOnly')); return; }
        window.Store.restore(false, (ok) => {
          if (ok) this.scene.restart({ next: this.nextData });
          else toastAt(window.I18N.t('restoreNone'));
        });
      });
    }
    window.ImgButton(this, 'btn_red', window.I18N.t('menu'), 170, () => this.scene.start('MenuScene'), { size: 26 }).setPosition(250, 648);
  }

  makeCard(pos, x, y, w, h, nextPos, startLevel) {
    const P = window.Progress, I = window.I18N;
    const key = window.LEVEL_ORDER[pos - 1];
    const def = window.LEVEL_DATA[key];
    const open = P.isOpen(pos), adNext = !open && pos === P.unlocked() + 1;
    const c = this.add.container(x, y);
    // Dokunma alanı + sıradaki bölüm için altın parıltı; görünen çerçeve ahşap resim çerçevesi (w_frame)
    const frame = this.add.rectangle(0, 0, w + 14, h + 10, 0xffd32a, pos === nextPos ? 0.4 : 0.001);
    const tk = 'thumb_' + def.bgKey;
    const th = this.add.image(0, -10, this.textures.exists(tk) ? tk : 'bg_start').setDisplaySize(w - 14, (w - 14) * 9 / 16);
    const wf = this.add.image(0, -10, 'w_frame').setDisplaySize(w + 6, (w - 14) * 9 / 16 + 24);
    // v0.068: kilitli bölümler de renkli; sadece kilit simgesi
    const label = this.add.text(0, h / 2 - 9, `${I.t('level')} ${pos}`, {
      fontSize: '20px', fontFamily: window.FONT_TITLE, color: '#ffffff', stroke: '#07111e', strokeThickness: 4
    }).setOrigin(0.5);
    c.add([frame, th, wf, label]);
    if (def.boss) {
      c.add(this.add.text(w / 2 - 6, -h / 2 + 4, 'BOSS', {
        fontSize: '16px', fontFamily: window.FONT_TITLE, color: '#ff5252', stroke: '#07111e', strokeThickness: 4
      }).setOrigin(1, 0));
    }
    if (adNext) {
      const b = this.add.image(0, -24, 'badge_ad'); b.setScale(46 / b.width);
      const tx = this.add.text(0, 14, I.t('unlockAd'), {
        fontSize: '17px', fontFamily: window.FONT_TITLE, color: '#ffd32a', stroke: '#07111e', strokeThickness: 4, align: 'center'
      }).setOrigin(0.5);
      if (tx.width > w - 10) tx.setScale((w - 10) / tx.width);
      c.add([b, tx]);
      this.tweens.add({ targets: b, scale: b.scale * 1.12, duration: 460, yoyo: true, repeat: -1 });
    } else if (!open) {
      const lk = this.add.image(0, -12, 'w_lock'); lk.setScale(40 / lk.height);   // v0.068: %25 küçük
      c.add(lk);
    }
    if (pos === nextPos && open) this.tweens.add({ targets: frame, alpha: 0.45, duration: 420, yoyo: true, repeat: -1 });

    frame.setInteractive({ useHandCursor: true });
    frame.on('pointerdown', () => {
      if (this.busy) return;
      window.AudioManager.play(this, 'sfx_click');
      this.tweens.add({ targets: c, scale: 0.95, duration: 70, yoyo: true });
      if (open) { startLevel(pos); return; }
      if (!adNext) { window.toast(this, I.t('unlockInOrder')); return; }
      this.busy = true;
      window.Ads.rewarded((ok) => {
        this.busy = false;
        if (!ok) { window.toast(this, I.t('adNotReady')); return; }
        P.unlock(pos);
        startLevel(pos);
      });
    });
    return c;
  }
};

// 3 bölüm bitince ara sahne: Popeye'nin yüzü, piposunu öttürür ("TOOT! TOOT!"), sonra 2. tur başlar
window.IntermissionScene = class IntermissionScene extends Phaser.Scene {
  constructor() { super('IntermissionScene'); }

  init(data) {
    this.nextData = data;
    const total = Object.keys(window.LEVEL_DATA).length || 4;
    this.roundNum = Math.floor(((data.level || total + 1) - 1) / total) + 1;
  }

  create() {
    window.AudioManager.stopMusic();
    window.Ads.banner(false);
    this.add.rectangle(640, 360, 1280, 720, 0x0b1d3a, 1);
    // Yıldızlı denizci arka plan çerçevesi
    for (let i = 0; i < 28; i++) {
      this.add.circle(Phaser.Math.Between(60, 1220), Phaser.Math.Between(50, 670), Phaser.Math.Between(2, 4), 0xffd32a, 0.7);
    }

    const face = this.add.image(640, 340, 'popeye_face_0').setOrigin(0.5);
    face.setScale(240 / face.height);

    const roundTxt = this.add.text(640, 130, `${window.I18N.t('round')} ${this.roundNum}`, {
      fontSize: '58px', fontFamily: window.FONT_TITLE, color: '#ffd32a', stroke: '#07111e', strokeThickness: 8
    }).setOrigin(0.5);

    const tootTxt = this.add.text(640, 545, '', {
      fontSize: '54px', fontFamily: window.FONT_TITLE, color: '#ffffff', stroke: '#07111e', strokeThickness: 8
    }).setOrigin(0.5);

    this.time.delayedCall(650, () => {
      face.setTexture('popeye_face_1');
      face.setScale(255 / face.height);
      tootTxt.setText(window.I18N.t('tootToot'));
      window.AudioManager.play(this, 'sfx_pipe_toot', 0.85);
      // İki pipo dumanı bulutu
      [0, 500].forEach((delay) => {
        this.time.delayedCall(delay, () => {
          const puff = this.add.image(765, 295, 'pipe_puff').setScale(0.35).setAlpha(0.95);
          this.tweens.add({ targets: puff, x: 890, y: 185, scale: 1.15, alpha: 0, duration: 900, onComplete: () => puff.destroy() });
          const note = this.add.image(775, 280, 'note_0').setScale(0.35);
          this.tweens.add({ targets: note, x: 930, y: 155, scale: 0.75, alpha: 0, duration: 950, onComplete: () => note.destroy() });
        });
      });
    });

    this.time.delayedCall(3400, () => {
      this.scene.start('GameScene', this.nextData);
    });
  }
};

// v0.061: 20. Bölüm Boss zaferi özel bitiş sahnesi (Popeye & Safinaz iskelede, Kabasakal suda, pipo düdüğü!)
window.BossVictoryScene = class BossVictoryScene extends Phaser.Scene {
  constructor() { super('BossVictoryScene'); }
  init(data) { this.nextData = data || { level: 1, score: 0, lives: 3, speedBoost: false }; }
  create() {
    window.Ads.banner(false);
    const bgKey = this.textures.exists('bg_victory_cove') ? 'bg_victory_cove' : 'bg_start';
    this.add.image(640, 360, bgKey).setDisplaySize(1280, 720);

    // Başlık
    this.add.text(640, 92, window.I18N.t('grandVictory'), {
      fontSize: '56px', fontFamily: window.FONT_TITLE, color: '#ffd32a', stroke: '#07111e', strokeThickness: 8
    }).setOrigin(0.5);

    // İskelede Popeye ve Safinaz
    const pop = this.add.image(560, 470, 'popeye_victory_0').setOrigin(0.5, 1);
    pop.setScale(135 / pop.height);
    const oli = this.add.image(690, 470, 'olive_win_0').setOrigin(0.5, 1);
    oli.setScale(125 / oli.height);
    this.tweens.add({ targets: [pop, oli], y: 456, duration: 480, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });

    // Suda yenilmiş Kabasakal
    const blu = this.add.image(960, 615, 'bluto_fall_0').setOrigin(0.5, 0.6).setAngle(-18);
    blu.setScale(105 / blu.height);
    this.tweens.add({ targets: blu, y: 628, angle: 12, duration: 750, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });

    // Popeye pipo öttürür
    const tootTxt = this.add.text(560, 280, '', {
      fontSize: '42px', fontFamily: window.FONT_TITLE, color: '#ffffff', stroke: '#07111e', strokeThickness: 7
    }).setOrigin(0.5);
    this.time.delayedCall(600, () => {
      tootTxt.setText(window.I18N.t('tootToot'));
      window.AudioManager.play(this, 'sfx_pipe_toot', 0.9);
      [0, 550, 1100].forEach((delay) => {
        this.time.delayedCall(delay, () => {
          const puff = this.add.image(600, 355, 'pipe_puff').setScale(0.35).setAlpha(0.95);
          this.tweens.add({ targets: puff, x: 710, y: 230, scale: 1.15, alpha: 0, duration: 900, onComplete: () => puff.destroy() });
        });
      });
    });

    const contBtn = window.ImgButton(this, 'btn_green', window.I18N.t('resume'), 220, () => {
      window.AudioManager.play(this, 'sfx_click');
      this.scene.start('GameScene', this.nextData);
    }, { size: 32, depth: 50 }).setPosition(640, 635);
    this.tweens.add({ targets: contBtn, scale: 1.06, duration: 480, yoyo: true, repeat: -1 });
  }
};

window.LoseScene = class LoseScene extends Phaser.Scene {
  constructor() { super('LoseScene'); }

  init(data) {
    this.lastLevel = data.level || 1;
    this.lastScore = data.score || 0;
    this.speedBoost = !!data.speedBoost;
  }

  create() {
    this.add.image(640, 360, 'bg_lose').setDisplaySize(1280, 720);
    window.Ads.banner(true);
    window.AudioManager.stopMusic();
    window.Back.handler = () => { this.scene.start('MenuScene'); return true; };
    window.Back.onHide = null;

    this.add.text(640, 415, `${window.I18N.t('score')}: ${this.lastScore}   ${window.I18N.t('best')}: ${window.Best.get()}`, {
      fontSize: '28px', fontFamily: window.FONT_TITLE, color: '#ffd32a', stroke: '#07111e', strokeThickness: 5
    }).setOrigin(0.5);

    const tryZone = this.add.zone(640, 515, 340, 88).setInteractive({ useHandCursor: true });
    tryZone.on('pointerdown', () => {
      window.Ads.interstitial(() => this.scene.start('GameScene', {
        level: 1, score: 0, lives: window.GAME_CONFIG.initialLives, speedBoost: this.speedBoost, freshStart: true
      }), 'retry');
    });

    // Beni kurtar: ödüllü reklam izlenirse kaldığı bölümden 3 canla devam
    const saveCard = window.AdCard(this, 'card_saveme', 290, () => {   // v0.087: küçük, TRY AGAIN'in altında
      window.Ads.rewarded((ok) => {
        if (!ok) { window.toast(this, window.I18N.t('adNotReady')); return; }
        this.scene.start('GameScene', {
          level: this.lastLevel, score: this.lastScore, lives: window.GAME_CONFIG.initialLives, speedBoost: this.speedBoost
        });
      });
    }).setPosition(640, 650);
    this.tweens.add({ targets: saveCard, scale: 1.05, duration: 500, yoyo: true, repeat: -1 });

    const ver = window.Layout.fixed(this.add.text(0, 20, window.GAME_CONFIG.version, {
      fontSize: '14px', fontFamily: window.FONT_BODY, color: '#ffffff', stroke: '#07111e', strokeThickness: 3
    }).setOrigin(1, 0));
    window.Layout.setup(this, 'bg_lose', (s) => ver.setPosition(s.W - 12, 20));
  }
};

// Kısa bilgi yazısı (ör. "reklam hazır değil"), ekranın ortasında
window.toast = (scene, msg) => {
  const s = window.Layout.size(scene);
  const t = window.Layout.fixed(scene.add.text(s.W / 2, s.H / 2, msg, {
    fontSize: '24px', fontFamily: window.FONT_TITLE, color: '#fff', backgroundColor: '#000000aa', padding: { x: 14, y: 8 }
  }).setOrigin(0.5).setDepth(300));
  scene.tweens.add({ targets: t, alpha: 0, delay: 1400, duration: 400, onComplete: () => t.destroy() });
};
