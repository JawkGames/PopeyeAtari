window.BootScene = class BootScene extends Phaser.Scene {
  constructor() { super('BootScene'); }

  preload() {
    // Klasik yükleme ekranı index.html'deki #acilis: kapak siyah-beyazdan soldan sağa renklenir
    this.load.on('progress', (p) => window.Loading.set(p));
    window.SOUNDS.forEach((s) => this.load.audio(s.key, s.files));

    this.load.image('bg_start', 'assets/bg/start.jpg');
    this.load.image('bg_lose', 'assets/bg/lose.jpg');
    this.load.image('bg_level1', 'assets/bg/level1.jpg');
    this.load.image('bg_level2', 'assets/bg/level2.jpg');
    this.load.image('bg_level3', 'assets/bg/level3.jpg');

    this.load.image('btn_up', 'assets/ui/btn_up.png');
    this.load.image('btn_down', 'assets/ui/btn_down.png');
    this.load.image('btn_left', 'assets/ui/btn_left.png');
    this.load.image('btn_right', 'assets/ui/btn_right.png');
    this.load.image('btn_punch', 'assets/ui/btn_punch.png');
    // v0.020 denizci arayüz seti (yazılar kodla, 17 dil)
    ['ic_sound_on', 'ic_sound_off', 'ic_pause', 'ic_play', 'ic_home', 'ic_fullscreen', 'ic_globe', 'ic_restart',
      'badge_x2', 'badge_slow', 'badge_life', 'badge_ad', 'btn_green', 'btn_red', 'panel_board', 'medal_popeye', 'bubble']
      .forEach((k) => this.load.image(k, `assets/ui/${k}.png`));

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
    this.load.image('olive_win_0', 'assets/sprites/olive_win_0.png');

    for (let i = 0; i < 3; i++) this.load.image(`hag_${i}`, `assets/sprites/hag_${i}.png`);
    this.load.image('vulture_0', 'assets/sprites/vulture_0.png');
    this.load.image('vulture_1', 'assets/sprites/vulture_1.png');
    this.load.image('barrel_0', 'assets/sprites/barrel_0.png');
    this.load.image('barrel_break_0', 'assets/sprites/barrel_break_0.png');
    this.load.image('barrel_break_1', 'assets/sprites/barrel_break_1.png');
    this.load.image('barrel_break_2', 'assets/sprites/barrel_break_2.png');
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
    this.anims.create({ key: 'bluto_throw', frames: [{ key: 'bluto_throw_0' }], frameRate: 1, repeat: 0 });
    this.anims.create({ key: 'bluto_punchup', frames: [{ key: 'bluto_punchup_0' }, { key: 'bluto_punchup_1' }], frameRate: 6, repeat: -1 });
    this.anims.create({ key: 'bluto_punchdown', frames: [{ key: 'bluto_punchdown_0' }], frameRate: 1, repeat: -1 });

    this.anims.create({ key: 'olive_walk', frames: seq('olive_walk', 4), frameRate: 7, repeat: -1 });
    this.anims.create({ key: 'olive_kiss', frames: [{ key: 'olive_kiss_0' }, { key: 'olive_kiss_1' }], frameRate: 4, repeat: 0 });

    this.anims.create({ key: 'hag_walk', frames: seq('hag', 3), frameRate: 6, repeat: -1 });
    this.anims.create({ key: 'vulture_fly', frames: [{ key: 'vulture_0' }, { key: 'vulture_1' }], frameRate: 6, repeat: -1 });
    this.anims.create({ key: 'heart_float', frames: [{ key: 'heart_0' }, { key: 'heart_1' }, { key: 'heart_2' }, { key: 'heart_1' }], frameRate: 5, repeat: -1 });
    this.anims.create({ key: 'barrel_break', frames: [{ key: 'barrel_break_0' }, { key: 'barrel_break_1' }, { key: 'barrel_break_2' }], frameRate: 10, repeat: 0 });
  }
};

window.MenuScene = class MenuScene extends Phaser.Scene {
  constructor() { super('MenuScene'); }

  create() {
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
      this.scene.start('GameScene', {
        level: 1, score: 0, lives: window.GAME_CONFIG.initialLives, speedBoost: this.speedBoost
      });
    });

    const speedCard = window.ImgButton(this, 'btn_green', window.I18N.t('speedAd'), 230, () => this.takeSpeed(), { ad: true, size: 30 }).setPosition(150, 70);
    const speedBadge = this.add.text(150, 130, '', {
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
    if (!window.PLATFORM.app) btns.push(window.UtilButton(this, 'ic_fullscreen', () => window.Fullscreen.toggle()));
    const langBtn = window.UtilButton(this, 'ic_globe', () => {
      const l = window.I18N.toggle();
      langCode.setText(l.toUpperCase());
      speedCard.setLabel(window.I18N.t('speedAd'));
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

    if (!window.GAME_CONFIG.isAndroidBuild) {
      this.input.keyboard.on('keydown-ONE', () => this.scene.start('GameScene', { level: 1, score: 0, lives: window.GAME_CONFIG.initialLives, speedBoost: this.speedBoost }));
      this.input.keyboard.on('keydown-TWO', () => this.scene.start('GameScene', { level: 2, score: 0, lives: window.GAME_CONFIG.initialLives, speedBoost: this.speedBoost }));
      this.input.keyboard.on('keydown-THREE', () => this.scene.start('GameScene', { level: 3, score: 0, lives: window.GAME_CONFIG.initialLives, speedBoost: this.speedBoost }));
    }
  }

};

window.GameScene = class GameScene extends Phaser.Scene {
  constructor() { super('GameScene'); }

  init(data) {
    this.levelNum = data.level || 1;
    this.score = data.score || 0;
    this.lives = data.lives !== undefined ? data.lives : window.GAME_CONFIG.initialLives;
    this.speedBoost = !!data.speedBoost;
    this.heartsCollected = 0;
    this.levelWon = false;
    this.boosts = { double: 0, slow: 0 };
  }

  create() {
    const mapIdx = ((this.levelNum - 1) % 3) + 1;
    this.loop = Math.floor((this.levelNum - 1) / 3);          // kaçıncı tur (0 = ilk tur)
    const speedScale = 1 + this.loop * 0.22;
    this.levelDef = window.LEVEL_DATA[mapIdx];

    this.add.image(640, 360, this.levelDef.bgKey).setDisplaySize(1280, 720).setDepth(0);
    this.handrailsOverlay = null;
    if (mapIdx === 1) {
      this.handrailsOverlay = this.add.image(640, 360, 'l1_handrails').setDisplaySize(1280, 720).setDepth(5);
    }

    this.player = new window.PopeyePlayer(this, this.levelDef.playerSpawn.x, this.levelDef.playerSpawn.y, this.levelDef);
    this.bluto = new window.BlutoEnemy(this, this.levelDef.blutoSpawn.x, this.levelDef.blutoSpawn.y, this.levelDef, speedScale);
    this.olive = new window.OliveManager(this, this.levelDef);
    this.spinachSpots = new window.SpinachSpots(this, this.levelDef.spinachSpots);
    this.projectiles = new window.ProjectilePool(this);

    this.extraEnemies = [];
    // Kuru kafa atan cadı sadece ikinci turdan itibaren (bütün bölümler bir kez bitince)
    if (this.levelDef.hasHag && this.loop >= 1) this.extraEnemies.push(new window.SeaHagEnemy(this, this.levelDef, speedScale));
    if (this.levelDef.hasVulture) this.extraEnemies.push(new window.VultureEnemy(this, 245));

    this.seesawSprite = null;
    this.seesawCooldown = 0;
    if (this.levelDef.seesaw) {
      this.seesawSprite = this.add.sprite(this.levelDef.seesaw.x, this.levelDef.seesaw.y, 'seesaw_L')
        .setOrigin(0.5, 1).setDepth(15);
      this.seesawSprite.setScale(52 / this.seesawSprite.height);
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
    this.offers = new window.OfferManager(this);
    window.Layout.setup(this, this.levelDef.bgKey, (s) => {
      this.ui.layout(s);
      this.offers.layout(s);
      window.Ads.banner(this.ui.bannerFits(s.W));
    });
    window.AudioManager.playMusic(this, 'music_level' + mapIdx);
    window.Back.handler = () => { if (!this.levelWon) this.ui.setPaused(!this.ui.paused); return true; };
    window.Back.onHide = () => this.ui.setPaused(true);
    this.cursors = this.input.keyboard.createCursorKeys();
    this.wasd = this.input.keyboard.addKeys('W,A,S,D,SPACE');

    if (!window.GAME_CONFIG.isAndroidBuild) {
      this.input.keyboard.on('keydown-ONE', () => this.scene.start('GameScene', { level: 1, score: this.score, lives: this.lives, speedBoost: this.speedBoost }));
      this.input.keyboard.on('keydown-TWO', () => this.scene.start('GameScene', { level: 2, score: this.score, lives: this.lives, speedBoost: this.speedBoost }));
      this.input.keyboard.on('keydown-THREE', () => this.scene.start('GameScene', { level: 3, score: this.score, lives: this.lives, speedBoost: this.speedBoost }));
    }

    // Bölüm başı yazısı
    const intro = this.add.text(640, 300, `${window.I18N.t('level')} ${this.levelNum}`, {
      fontSize: '56px', fontFamily: window.FONT_TITLE, color: '#ffd32a', stroke: '#07111e', strokeThickness: 8
    }).setOrigin(0.5).setDepth(80).setScale(0.6);
    this.tweens.add({ targets: intro, scale: 1, duration: 300, ease: 'Back.easeOut' });
    this.tweens.add({ targets: intro, alpha: 0, delay: 1100, duration: 400, onComplete: () => intro.destroy() });

    const bubble = this.add.container(this.olive.sprite.x - 120, this.olive.sprite.y - 60).setDepth(40);
    const bIm = this.add.image(0, 0, 'bubble');
    bIm.setScale(190 / bIm.width);
    const bTx = this.add.text(0, -8, window.I18N.t('catch'), {
      fontSize: '22px', fontFamily: window.FONT_TITLE, color: '#c0392b', align: 'center', lineSpacing: -2
    }).setOrigin(0.5);
    if (bTx.width > 150) bTx.setScale(150 / bTx.width);
    bubble.add([bIm, bTx]);
    this.tweens.add({ targets: bubble, alpha: 0, delay: 1800, duration: 500, onComplete: () => bubble.destroy() });
  }

  update(time, delta) {
    const dt = Math.min(delta / 1000, 0.05);
    if (this.levelWon || this.ui.paused) return;

    if (this.seesawCooldown > 0) this.seesawCooldown -= dt;
    if (this.punchBagCooldown > 0) this.punchBagCooldown -= dt;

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

    this.player.update(dt, { dirX, up, down });
    if (this.handrailsOverlay) {
      const sideClimb = this.player.state === 'climb' && this.player.activeLadder &&
        Math.abs(this.player.activeLadder.xTop - this.player.activeLadder.xBot) >= 15;
      this.handrailsOverlay.setDepth(sideClimb ? 25 : 5);
    }
    // Ödül süreleri; "yavaş zaman" açıkken düşmanlar ve mermiler yarı hızda
    for (const k in this.boosts) if (this.boosts[k] > 0) this.boosts[k] = Math.max(0, this.boosts[k] - dt);
    this.ui.updateBoosts(this.boosts);
    const edt = this.boosts.slow > 0 ? dt * 0.5 : dt;
    this.bluto.update(edt, this.player, this.projectiles);
    this.olive.update(dt);
    this.spinachSpots.update(dt);
    this.projectiles.update(edt);
    for (const ex of this.extraEnemies) ex.update(edt, this.player, this.projectiles);
    this.offers.update(dt);

    this.ui.updateSpinach(this.player.spinachTimer);
    this.updateBucket(dt);

    if (this.player.isDead) {
      if (this.player.deadTimer <= 0) {
        this.lives--;
        this.ui.updateLives(this.lives);
        if (this.lives > 0) {
          this.player.revive();
        } else {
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

    for (let i = this.projectiles.items.length - 1; i >= 0; i--) {
      const pr = this.projectiles.items[i];
      if (Math.hypot(pr.sprite.x - px, pr.sprite.y - py) < 58) {
        this.projectiles.destroyAt(i, true);
        this.addScore(100);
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
  }

  checkCollisions() {
    const px = this.player.x;
    const py = this.player.y - 34;

    for (let i = this.olive.items.length - 1; i >= 0; i--) {
      const it = this.olive.items[i];
      if (Math.hypot(it.sprite.x - px, it.sprite.y - py) < 42) {
        if (it.type === 'heart') {
          window.AudioManager.playBag(this, 'heart', 0.7);
          this.heartsCollected++;
          this.ui.updateHearts(this.heartsCollected);
          this.placeCollectedHeartSlot(this.heartsCollected - 1);
          this.addScore(100);
          this.showPopup(it.sprite.x, it.sprite.y, '+100', '#ff6b81');
          this.olive.removeItem(i);
          if (this.heartsCollected >= window.GAME_CONFIG.targetHearts) {
            this.winLevel();
            return;
          }
        }   // ıspanak dokunarak alınmaz, yumrukla alınır (handlePunch)
      }
    }

    if (this.levelDef.seesaw && this.seesawCooldown <= 0 && this.player.state === 'ground') {
      if (Math.hypot(this.levelDef.seesaw.x - px, this.levelDef.seesaw.y - this.player.y) < 38) {
        this.seesawCooldown = 1.2;
        this.seesawSprite.setTexture('seesaw_R');
        this.time.delayedCall(350, () => this.seesawSprite?.setTexture('seesaw_L'));
        this.player.launchTo(this.levelDef.seesaw.targetY);
      }
    }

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
      if (!ex.sprite.visible) continue;
      const ey = ex.sprite.originY === 1 ? ex.sprite.y - 32 : ex.sprite.y;
      if (Math.hypot(ex.sprite.x - px, ey - py) < 38) {
        if (!this.player.hasSpinach) this.player.kill();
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

  placeCollectedHeartSlot(index) {
    const slots = this.levelDef.heartSlots;
    if (!slots || index < 0 || index >= slots.length) return;
    const pos = slots[index];
    const icon = this.add.image(pos.x, pos.y, 'heart_0').setDepth(15);
    const targetScale = 24 / icon.height;
    icon.setScale(0.01);
    this.tweens.add({ targets: icon, scale: targetScale, duration: 260, ease: 'Back.easeOut' });
  }

  showPopup(x, y, text, color) {
    const t = this.add.text(x, y, text, {
      fontSize: '20px', fontFamily: window.FONT_TITLE, color, stroke: '#07111e', strokeThickness: 4
    }).setOrigin(0.5).setDepth(50);
    this.tweens.add({ targets: t, y: y - 35, alpha: 0, duration: 750, onComplete: () => t.destroy() });
  }

  winLevel() {
    this.levelWon = true;
    this.player.state = 'win';
    this.player.sprite.play('popeye_victory', true);
    this.player.setFacing(this.player.facing);
    this.olive.sprite.setTexture('olive_win_0');
    this.bluto.sprite.setVisible(false);

    const banner = this.add.text(640, 320, window.I18N.t('levelClear'), {
      fontSize: '52px', fontFamily: window.FONT_TITLE, color: '#ffd32a', stroke: '#07111e', strokeThickness: 8
    }).setOrigin(0.5).setDepth(80);

    window.AudioManager.play(this, 'sfx_win');
    this.offers.hide();
    window.Best.submit(this.score + 500);
    const next = (bonus) => this.scene.start('GameScene', {
      level: this.levelNum + 1, score: this.score + 500 + bonus, lives: this.lives, speedBoost: this.speedBoost
    });
    // Bölüm sonu bonusu: ödüllü reklam izlenirse +bonus ve bu sefer geçiş reklamı yok
    const bonusPts = window.GAME_CONFIG.levelBonus * (this.loop + 1);
    let decided = false;
    const s = window.Layout.size(this);
    const bonusBtn = window.Layout.fixed(window.ImgButton(this, 'btn_green', `+${bonusPts} ${window.I18N.t('bonus')}`, 270, () => {
      if (decided) return;
      decided = true;
      bonusBtn.destroy();
      window.Ads.rewarded((ok) => {
        if (!ok) { window.toast(this, window.I18N.t('adNotReady')); window.Ads.interstitial(() => next(0), 'level'); return; }
        window.AudioManager.play(this, 'sfx_spinach');
        next(bonusPts);
      });
    }, { ad: true, size: 30, depth: 85 }));
    bonusBtn.setPosition(s.W / 2, s.H / 2 + 80);
    this.tweens.add({ targets: bonusBtn, scale: 1.06, duration: 420, yoyo: true, repeat: -1 });
    this.time.delayedCall(3200, () => {
      if (decided) return;
      decided = true;
      banner.destroy();
      bonusBtn.destroy();
      window.Ads.interstitial(() => next(0), 'level');      // bölüm sonu: geçiş reklamı (kurallar ads.js)
    });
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
        level: 1, score: 0, lives: window.GAME_CONFIG.initialLives, speedBoost: this.speedBoost
      }), 'retry');
    });

    // Beni kurtar: ödüllü reklam izlenirse kaldığı bölümden 1 canla devam (oyun başına bir kez değil, her seferinde)
    const saveCard = window.ImgButton(this, 'btn_green', window.I18N.t('saveMe'), 300, () => {
      window.Ads.rewarded((ok) => {
        if (!ok) { window.toast(this, window.I18N.t('adNotReady')); return; }
        this.scene.start('GameScene', {
          level: this.lastLevel, score: this.lastScore, lives: 1, speedBoost: this.speedBoost
        });
      });
    }, { ad: true, size: 34 }).setPosition(1020, 600);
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
