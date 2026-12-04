// Mermi türleri tablosu (veri odaklı): yeni mermi türü = buraya yeni satır.
window.PROJECTILE_TYPES = {
  bottle:     { key: 'bottle_0',   size: 34, breakSfx: 'sfx_barrel_break', breakAnim: 'bottle_break', breakKey: 'bottle_break_0' },
  skull:      { key: 'skull_0',    size: 32, breakSfx: 'sfx_punch_hit',    breakAnim: null,           breakKey: null },
  magic_wave: { key: 'magic_wave', size: 46, breakSfx: 'sfx_punch_hit',    breakAnim: null,           breakKey: null }
};

window.BlutoEnemy = class BlutoEnemy {
  constructor(scene, x, y, levelDef, speedScale = 1) {
    this.scene = scene;
    this.levelDef = levelDef;
    this.speedScale = speedScale;
    this.sprite = scene.add.sprite(x, y, 'bluto_walk_0').setOrigin(0.5, 0.96).setDepth(19);
    this.targetHeight = 84;
    this.baseScale = this.targetHeight / this.sprite.height;
    this.sprite.setScale(this.baseScale);

    this.facing = 1;
    this.state = 'patrol';
    this.dir = Math.random() < 0.5 ? -1 : 1;
    this.vy = 0;
    this.targetY = y;
    this.actionTimer = 1.5;
    this.throwTimer = 2.6;
    this.knockTimer = 0;
    this.bucketTimer = 0;
    this.splashed = false;
    this.spawnPos = { x, y };
  }

  get x() { return this.sprite.x; }
  get y() { return this.sprite.y; }

  setFacing(dir) {
    this.facing = dir >= 0 ? 1 : -1;
    this.sprite.setScale(-this.facing * this.baseScale, this.baseScale);   // Kabasakal görselleri sola bakıyor
  }

  putBucketOnHead(duration = 4.5) {
    if (!this.active) return false;
    this.state = 'bucketed';
    this.bucketTimer = duration;
    this.vy = 0;
    this.sprite.anims.pause();
    return true;
  }

  // Ekranda ve dokunulabilir mi (bayılıp uçmuş / yokken değil)
  get active() { return this.state !== 'knocked' && this.state !== 'away'; }

  // Orijinaldeki gibi: ıspanaklı yumrukla yüksek kavisle uçarak suya düşer, su sıçrar
  knockOut(fromX) {
    if (this.state === 'knocked' || this.state === 'away') return false;
    this.state = 'knocked';
    this.vy = -440;
    this.dir = this.sprite.x >= fromX ? 1 : -1;
    this.knockTimer = 3.2;
    this.splashed = false;
    this.sprite.play('bluto_fall', true);
    window.AudioManager.play(this.scene, 'sfx_bluto_ko');
    return true;
  }

  findNearestPlatformAbove(x, y) {
    let best = null;
    for (const p of this.levelDef.platforms) {
      if (p.id === 'f4_top') continue; // 3. bölüm Olive tepesine Kabasakal zıplamaz
      if (p.y < y - 35 && x >= p.x1 - 20 && x <= p.x2 + 20) {
        if (!best || p.y > best.y) best = p;
      }
    }
    return best;
  }

  findNearestPlatformBelow(x, y) {
    let best = null;
    for (const p of this.levelDef.platforms) {
      if (this.scene.floodY && p.y >= this.scene.floodY - 12) continue; // 13. bölüm: su basmış kata inmez
      if (p.y > y + 35 && x >= p.x1 - 20 && x <= p.x2 + 20) {
        if (!best || p.y < best.y) best = p;
      }
    }
    return best;
  }

  findCurrentPlatform(x, y) {
    for (const p of this.levelDef.platforms) {
      if (x >= p.x1 - 15 && x <= p.x2 + 15 && Math.abs(y - p.y) <= 12) return p;
    }
    return null;
  }

  spawnWaterSplash(x, y) {
    window.AudioManager.play(this.scene, 'sfx_splash', 0.85);
    if (!this.scene.textures.exists('splash_0')) return;
    const sp = this.scene.add.image(Phaser.Math.Clamp(x, 40, 1240), y, 'splash_0').setOrigin(0.5, 0.9).setDepth(26);
    sp.setScale(0.2);
    this.scene.tweens.add({
      targets: sp, scale: 1.05, y: y - 16, duration: 240, ease: 'Back.easeOut',
      onComplete: () => this.scene.tweens.add({ targets: sp, alpha: 0, y: y + 10, duration: 360, onComplete: () => sp.destroy() })
    });
  }

  update(dt, player, projectiles) {
    this.updateBottleMusic(dt, projectiles);
    if (this.state === 'bucketed') {
      this.bucketTimer -= dt;
      this.sprite.x += Math.sin(this.bucketTimer * 28) * 1.1;
      if (this.bucketTimer <= 0) {
        this.state = 'patrol';
      }
      return;
    }

    if (this.state === 'knocked') {
      this.sprite.x += this.dir * 155 * dt;
      this.vy += window.GAME_CONFIG.gravity * dt;
      this.sprite.y += this.vy * dt;
      this.sprite.angle += this.dir * 380 * dt;
      this.knockTimer -= dt;
      if (!this.splashed && this.sprite.y >= this.levelDef.waterY) {
        this.splashed = true;
        this.spawnWaterSplash(this.sprite.x, this.levelDef.waterY);
        this.knockTimer = Math.min(this.knockTimer, 0.15);
      }
      if (this.knockTimer <= 0) {          // suya düştü: bir süre ekranda yok
        this.state = 'away';
        this.awayTimer = window.GAME_CONFIG.blutoAwaySec;
        this.sprite.setVisible(false).setAngle(0);
        this.vy = 0;
      }
      return;
    }

    if (this.state === 'away') {
      this.awayTimer -= dt;
      if (this.awayTimer <= 0) {           // başlangıç yerinde belirerek geri gelir
        this.state = 'patrol';
        this.sprite.setPosition(this.spawnPos.x, this.spawnPos.y).setVisible(true).setAlpha(0).setAngle(0);
        this.scene.tweens.add({ targets: this.sprite, alpha: 1, duration: 600 });
        this.throwTimer = 2.5;
      }
      return;
    }

    if (this.state === 'jump') {
      this.vy += window.GAME_CONFIG.gravity * dt;
      this.sprite.y += this.vy * dt;
      if (this.vy > 0 && this.sprite.y >= this.targetY) {
        this.sprite.y = this.targetY;
        this.vy = 0;
        this.state = 'patrol';
      }
      return;
    }

    if (this.state === 'fall') {
      this.vy += window.GAME_CONFIG.gravity * 0.5 * dt;
      this.sprite.y += this.vy * dt;
      if (this.sprite.y >= this.targetY) {
        this.sprite.y = this.targetY;
        this.vy = 0;
        this.state = 'patrol';
      }
      return;
    }

    const speed = 68 * this.speedScale;
    const sameFloor = Math.abs(player.y - this.sprite.y) < 35;

    // 13. bölüm: su Kabasakal'ın bulunduğu katı basarsa üst kata sıçrayıp sıkışır
    if (this.scene.floodY && this.sprite.y >= this.scene.floodY - 10) {
      const upSafe = this.findNearestPlatformAbove(this.sprite.x, this.sprite.y) ||
        this.levelDef.platforms.find((p) => p.y < this.scene.floodY - 20 && this.sprite.x >= p.x1 && this.sprite.x <= p.x2);
      if (upSafe) {
        this.targetY = upSafe.y;
        this.vy = -440;
        this.state = 'jump';
        this.sprite.play('bluto_punchup', true);
        return;
      }
    }

    if (this.edgeT > 0) this.edgeT -= dt;
    const hard = window.Mode.hard();

    // Şişe yağmuru (v0.078): aynı katta oyuncuya dönüp ~0.3 sn'lik atış hareketiyle art arda 5 şişe atar
    if (this.burst) {
      const b = this.burst;
      if (player.isDead || !sameFloor) { this.burst = null; return; }
      this.setFacing(player.x >= this.sprite.x ? 1 : -1);
      b.t -= dt;
      if (b.t <= 0) {
        // normal modda seriler arası bekleme 2 kat
        if (b.left <= 0) { this.burst = null; this.throwTimer = Phaser.Math.FloatBetween(5, 8) * (hard ? 1 : 2) / this.speedScale; return; }
        b.left--; b.t = hard ? 0.36 : 0.72;   // normal modda şişeler arası 2 kat
        this.sprite.play('bluto_throw', true);
        const d = this.facing;
        this.scene.time.delayedCall(240, () => {
          if (this.state !== 'patrol' || player.isDead) return;
          projectiles.spawn(this.sprite.x + d * 28, this.sprite.y - 38, d * 135, 0, 'bottle');
        });
      }
      return;
    }

    // Normal mod (v0.078): Kabasakal etrafına bakınır, görünce gelir; uzun süre başka kattaysa bakınıp kat değiştirir
    if (!hard && this.lookT > 0) {
      this.lookT -= dt;
      this.lookFlip = (this.lookFlip || 0) - dt;
      if (this.lookFlip <= 0) { this.lookFlip = 0.45; this.setFacing(-this.facing); }
      this.sprite.anims.stop(); this.sprite.setTexture('bluto_walk_0');
      if (this.lookT <= 0 && this.afterLook) { const f = this.afterLook; this.afterLook = null; f(); }
      return;
    }
    const look = (sec, then) => { this.lookT = sec; this.lookFlip = 0.2; this.afterLook = then || null; };

    if (sameFloor && !player.isDead && !(this.edgeT > 0)) {
      if (!hard && !this.alerted) {                 // gördü: önce sağa sola bakar, sonra yürür
        this.alerted = true; this.offT = 0;
        look(1.1, () => { this.dir = player.x >= this.sprite.x ? 1 : -1; });
        return;
      }
      this.dir = player.x >= this.sprite.x ? 1 : -1;
      if (player.hasSpinach) this.dir *= -1;
    } else if (!hard) {
      this.alerted = false;
      this.offT = (this.offT || 0) + dt;
      this.idleT = (this.idleT || Phaser.Math.FloatBetween(2, 4)) - dt;
      if (this.idleT <= 0) { this.idleT = Phaser.Math.FloatBetween(2.5, 4.5); look(0.9); return; }
    }

    const sp = hard ? speed : speed * (sameFloor ? 0.85 : 0.55);
    this.setFacing(this.dir);
    this.sprite.x += this.dir * sp * dt;
    this.sprite.play('bluto_walk', true);

    const plat = this.findCurrentPlatform(this.sprite.x, this.sprite.y);
    if (!plat) {
      if (this.sprite.x < -22) {
        this.sprite.x = 1255;
      } else if (this.sprite.x > 1302) {
        this.sprite.x = 25;
      } else {
        // platform ucu: dön ve bir süre uzaklaş (oyuncuya doğru inatla uçta titreyip takılmasın)
        this.dir *= -1;
        this.sprite.x += this.dir * 8;
        this.edgeT = 1.6;
      }
    }

    // Kat değiştirme: zor modda 2.4-4 sn'de bir; normal modda 5 sn başka katta kalınca önce bakınıp sonra atlar
    const changeFloor = () => {
      const dy = player.y - this.sprite.y;
      if (dy < -45) {
        const upPlat = this.findNearestPlatformAbove(this.sprite.x, this.sprite.y);
        if (upPlat) { this.targetY = upPlat.y; this.vy = -440; this.state = 'jump'; this.sprite.play('bluto_punchup', true); return true; }
      } else if (dy > 45) {
        const dnPlat = this.findNearestPlatformBelow(this.sprite.x, this.sprite.y);
        if (dnPlat) { this.targetY = dnPlat.y; this.vy = 75; this.state = 'fall'; this.sprite.play('bluto_punchdown', true); return true; }
      }
      return false;
    };
    if (hard) {
      this.actionTimer -= dt;
      if (this.actionTimer <= 0 && !player.isDead) {
        this.actionTimer = Phaser.Math.FloatBetween(2.4, 4.0);
        if (changeFloor()) return;
      }
    } else if (this.offT > 5 && !player.isDead) {
      this.offT = 0;
      look(1.0, () => changeFloor());
      return;
    }

    // Şişe: aynı katta ve oyuncuya dönükken 5'li seri başlar (oyun müziği yerine "Bottle Throw" çalar)
    this.throwTimer -= dt;
    const facingPlayer = (player.x >= this.sprite.x ? 1 : -1) === this.facing;
    if (this.throwTimer <= 0 && sameFloor && facingPlayer && !player.isDead && !player.hasSpinach && (hard || this.alerted)) {
      this.burst = { left: hard ? 5 : 3, t: 0 };   // normal mod: 3 şişe
      this.startBottleMusic();
    }
  }

  // "Bottle Throw" müziği: seri başlayınca çalar (oyun müziği durur); seri bitip havada şişe kalmayınca az sonra susar
  startBottleMusic() {
    const s = this.scene, AM = window.AudioManager;
    this.bottleGrace = 0.9;
    if (this.bottleMusic) return;
    if (!s.cache.audio.exists('music_bottle')) return;
    if (AM.music && AM.music.isPlaying) { AM.music.pause(); this.pausedMusic = AM.music; }
    this.bottleMusic = s.sound.add('music_bottle', { loop: true, volume: 0.55 });
    this.bottleMusic.play();
    s.events.once('shutdown', () => { if (this.bottleMusic) { this.bottleMusic.destroy(); this.bottleMusic = null; } });
  }

  updateBottleMusic(dt, projectiles) {
    if (!this.bottleMusic) return;
    const AM = window.AudioManager;
    // oyun müziği başka bir şeye geçtiyse (ıspanak, ölüm, bölüm sonu) şişe müziği hemen susar
    if ((this.pausedMusic && AM.music !== this.pausedMusic) || (AM.music && AM.music.isPlaying)) { this.pausedMusic = null; this.stopBottleMusic(); return; }
    const flying = projectiles.items.some((p) => p.kind === 'bottle');
    if (this.burst || flying) { this.bottleGrace = 0.9; return; }
    this.bottleGrace -= dt;
    if (this.bottleGrace <= 0) this.stopBottleMusic();
  }

  stopBottleMusic() {
    if (this.bottleMusic) { this.bottleMusic.stop(); this.bottleMusic.destroy(); this.bottleMusic = null; }
    const m = this.pausedMusic; this.pausedMusic = null;
    if (m && window.AudioManager.music === m && !m.isDestroyed) m.resume();
  }
};

window.SeaHagEnemy = class SeaHagEnemy {
  constructor(scene, levelDef, speedScale = 1) {
    this.scene = scene;
    this.levelDef = levelDef;
    this.speedScale = speedScale;
    this.sprite = scene.add.sprite(-200, -200, 'hag_0').setOrigin(0.5, 1).setDepth(18).setVisible(false);
    this.baseScale = 70 / this.sprite.height;
    this.sprite.setScale(this.baseScale);
    this.state = 'hidden';
    this.timer = 1.8;
    this.dir = 1;
  }

  get active() { return this.sprite.visible; }

  pickEdgeAndAppear() {
    const plats = this.levelDef.platforms.filter(p => p.id !== 'f4_top' && (p.x2 - p.x1) >= 200);
    const p = plats[Math.floor(Math.random() * plats.length)];
    const fromLeft = Math.random() < 0.5;
    this.dir = fromLeft ? 1 : -1;
    const x = fromLeft ? Math.max(36, p.x1 + 28) : Math.min(1244, p.x2 - 28);
    this.sprite.setPosition(x, p.y);
    this.sprite.setScale(-this.dir * this.baseScale, this.baseScale);   // v0.070: attığı yöne baksın (görsel sola bakıyor)
    this.sprite.setTexture('hag_0');
    this.sprite.setAlpha(0);
    this.sprite.setVisible(true);
    this.state = 'appear';
    this.timer = 0.55;
  }

  update(dt, player, projectiles) {
    this.timer -= dt;
    if (this.state === 'hidden') {
      if (this.timer <= 0) this.pickEdgeAndAppear();
      return;
    }

    if (this.state === 'appear') {
      this.sprite.setAlpha(Math.min(1, 1 - this.timer / 0.55));
      if (this.timer <= 0) {
        this.sprite.setAlpha(1);
        this.sprite.setTexture('hag_1');
        if (!player.isDead) {
          projectiles.spawn(this.sprite.x + this.dir * 26, this.sprite.y - 40, this.dir * 125 * this.speedScale, 0, 'skull');
        }
        this.state = 'leave';
        this.timer = 0.75;
      }
      return;
    }

    if (this.state === 'leave') {
      if (this.timer < 0.35) this.sprite.setAlpha(Math.max(0, this.timer / 0.35));
      if (this.timer <= 0) {
        this.sprite.setVisible(false);
        this.state = 'hidden';
        this.timer = Phaser.Math.FloatBetween(2.4, 4.2) / this.speedScale;
      }
    }
  }
};

// Akbaba Bernard (3. bölüm Gemi): uçar, yumrukla vurulup kovulabilir (+500 puan, 10 sn sonra döner)
// vulture_fly: 12 karelik sabit boyutlu sheet; tüm kareler boyun noktasından hizalı (origin = boyun).
window.VULTURE_NECK = { x: 0.744, y: 0.570 };
window.VULTURE_SCALE = 0.72;
window.VultureEnemy = class VultureEnemy {
  constructor(scene, yBase) {
    this.scene = scene;
    this.yBase = yBase;
    this.sprite = scene.add.sprite(1150, yBase, 'vulture_fly', 0)
      .setOrigin(window.VULTURE_NECK.x, window.VULTURE_NECK.y).setDepth(19);
    this.baseScale = window.VULTURE_SCALE;
    this.dir = -1;
    this.turn = this.dir; // yön dönüşünde yumuşak çevirme (-1..1)
    this.sprite.setScale(this.turn * this.baseScale, this.baseScale);
    this.t = 0;
    this.state = 'fly'; // fly, knocked, away
    this.awayTimer = 0;
    this.vy = 0;
    this.sprite.play('vulture_fly');
  }

  get active() { return this.state === 'fly' && this.sprite.visible; }

  knockOut() {
    if (this.state !== 'fly') return false;
    this.state = 'knocked';
    this.vy = -240;
    window.AudioManager.play(this.scene, 'sfx_punch_hit', 0.8);
    return true;
  }

  update(dt) {
    if (this.state === 'away') {
      this.awayTimer -= dt;
      if (this.awayTimer <= 0) {
        this.state = 'fly';
        this.t = 0;
        this.dir = Math.random() < 0.5 ? -1 : 1;
        this.turn = this.dir;
        this.sprite.setPosition(this.dir < 0 ? 1240 : 40, this.yBase).setAngle(0).setVisible(true);
        this.sprite.setScale(this.dir * this.baseScale, this.baseScale);
      }
      return;
    }
    if (this.state === 'knocked') {
      this.vy += 480 * dt;
      this.sprite.y += this.vy * dt;
      this.sprite.x -= this.dir * 120 * dt;
      this.sprite.angle += 320 * dt;
      if (this.sprite.y > 760) {
        this.state = 'away';
        this.awayTimer = 10.0;
        this.sprite.setVisible(false);
      }
      return;
    }
    this.t += dt;
    // Yumuşak süzülme: yavaş, iki dalgalı salınım + hafif eğim
    const prevY = this.sprite.y;
    this.sprite.x += this.dir * 92 * dt;
    this.sprite.y = this.yBase + Math.sin(this.t * 1.6) * 22 + Math.sin(this.t * 0.7) * 8;
    const vy = (this.sprite.y - prevY) / Math.max(dt, 0.001);
    const tilt = Phaser.Math.Clamp(vy * 0.12, -10, 10) * this.dir;
    this.sprite.angle += (tilt - this.sprite.angle) * Math.min(1, dt * 4);
    if (this.sprite.x < 60) this.dir = 1;
    if (this.sprite.x > 1220) this.dir = -1;
    // Dönüşte boyut zıplamasın: yatay ölçek yumuşakça çevrilir, dikey ölçek hiç değişmez
    this.turn += Phaser.Math.Clamp(this.dir - this.turn, -dt * 5, dt * 5);
    const sx = (Math.abs(this.turn) < 0.08 ? Math.sign(this.turn || this.dir) * 0.08 : this.turn) * this.baseScale;
    this.sprite.setScale(sx, this.baseScale);
    if (!this.sprite.anims.isPlaying) this.sprite.play('vulture_fly');
  }
};

window.ProjectilePool = class ProjectilePool {
  constructor(scene) {
    this.scene = scene;
    this.items = [];
  }

  spawn(x, y, vx, vy, kind) {
    const def = window.PROJECTILE_TYPES[kind] || window.PROJECTILE_TYPES.bottle;
    const sp = this.scene.add.sprite(x, y, def.key).setDepth(21);
    sp.setScale(def.size / sp.height);
    this.items.push({ sprite: sp, vx, vy, alive: true, kind, def });
  }

  update(dt) {
    for (let i = this.items.length - 1; i >= 0; i--) {
      const p = this.items[i];
      p.sprite.x += p.vx * dt;
      p.sprite.y += p.vy * dt;
      p.sprite.angle += (p.vx >= 0 ? 1 : -1) * 320 * dt;
      if (p.sprite.x < -40 || p.sprite.x > 1320 || p.sprite.y > 760) {
        p.sprite.destroy();
        this.items.splice(i, 1);
      }
    }
  }

  destroyAt(idx, broken = false) {
    const p = this.items[idx];
    if (!p) return;
    if (broken) window.AudioManager.play(this.scene, p.def.breakSfx);
    if (broken && p.def.breakAnim) {
      const fx = this.scene.add.sprite(p.sprite.x, p.sprite.y, p.def.breakKey).setDepth(24);
      fx.setScale(46 / fx.height);
      fx.play(p.def.breakAnim);
      this.scene.tweens.add({ targets: fx, alpha: 0, delay: 220, duration: 220, onComplete: () => fx.destroy() });
    } else if (broken) {
      // v0.078: kırılma görseli olmayanlar (kuru kafa, büyü dalgası) 4 parçaya ayrılıp savrulur
      const s = p.sprite, fr = s.frame, hw = fr.width / 2, hh = fr.height / 2;
      [[0, 0, -1, -1], [hw, 0, 1, -1], [0, hh, -1, 1], [hw, hh, 1, 1]].forEach(([cx, cy, dx, dy]) => {
        const pc = this.scene.add.image(s.x, s.y, s.texture.key, fr.name).setDepth(24).setScale(s.scaleX, s.scaleY).setAngle(s.angle);
        pc.setCrop(cx, cy, hw, hh);
        this.scene.tweens.add({
          targets: pc, x: s.x + dx * Phaser.Math.Between(18, 34), y: s.y + dy * Phaser.Math.Between(10, 22) + 26,
          angle: pc.angle + dx * Phaser.Math.Between(90, 220), alpha: 0, duration: 520, ease: 'Quad.easeOut', onComplete: () => pc.destroy()
        });
      });
    }
    p.sprite.destroy();
    this.items.splice(idx, 1);
  }
};
