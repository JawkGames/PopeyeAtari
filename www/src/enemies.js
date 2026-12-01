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
    this.spawnPos = { x, y };
  }

  get x() { return this.sprite.x; }
  get y() { return this.sprite.y; }

  setFacing(dir) {
    this.facing = dir >= 0 ? 1 : -1;
    this.sprite.setScale(-this.facing * this.baseScale, this.baseScale);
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

  knockOut(fromX) {
    if (this.state === 'knocked' || this.state === 'away') return false;
    this.state = 'knocked';
    this.vy = -380;
    this.dir = this.sprite.x >= fromX ? 1 : -1;
    this.knockTimer = 3.2;
    this.sprite.play('bluto_fall', true);
    window.AudioManager.play(this.scene, 'sfx_bluto_ko');
    return true;
  }

  findNearestPlatformAbove(x, y) {
    let best = null;
    for (const p of this.levelDef.platforms) {
      if (p.y < y - 35 && x >= p.x1 - 20 && x <= p.x2 + 20) {
        if (!best || p.y > best.y) best = p;
      }
    }
    return best;
  }

  findNearestPlatformBelow(x, y) {
    let best = null;
    for (const p of this.levelDef.platforms) {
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

  update(dt, player, projectiles) {
    if (this.state === 'bucketed') {
      this.bucketTimer -= dt;
      this.sprite.x += Math.sin(this.bucketTimer * 28) * 1.1;
      if (this.bucketTimer <= 0) {
        this.state = 'patrol';
      }
      return;
    }

    if (this.state === 'knocked') {
      this.sprite.x += this.dir * 140 * dt;
      this.vy += window.GAME_CONFIG.gravity * dt;
      this.sprite.y += this.vy * dt;
      this.knockTimer -= dt;
      if (this.knockTimer <= 0) {          // uçup gitti: bir süre ekranda yok
        this.state = 'away';
        this.awayTimer = window.GAME_CONFIG.blutoAwaySec;
        this.sprite.setVisible(false);
        this.vy = 0;
      }
      return;
    }

    if (this.state === 'away') {
      this.awayTimer -= dt;
      if (this.awayTimer <= 0) {           // başlangıç yerinde belirerek geri gelir
        this.state = 'patrol';
        this.sprite.setPosition(this.spawnPos.x, this.spawnPos.y).setVisible(true).setAlpha(0);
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

    if (this.edgeT > 0) this.edgeT -= dt;
    if (sameFloor && !player.isDead && !(this.edgeT > 0)) {
      this.dir = player.x >= this.sprite.x ? 1 : -1;
      if (player.hasSpinach) this.dir *= -1;
    }

    this.setFacing(this.dir);
    this.sprite.x += this.dir * speed * dt;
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

    this.actionTimer -= dt;
    if (this.actionTimer <= 0 && !player.isDead) {
      this.actionTimer = Phaser.Math.FloatBetween(2.4, 4.0);
      const dy = player.y - this.sprite.y;
      if (dy < -45) {
        const upPlat = this.findNearestPlatformAbove(this.sprite.x, this.sprite.y);
        if (upPlat) {
          this.targetY = upPlat.y;
          this.vy = -440;
          this.state = 'jump';
          this.sprite.play('bluto_punchup', true);
          return;
        }
      } else if (dy > 45) {
        const dnPlat = this.findNearestPlatformBelow(this.sprite.x, this.sprite.y);
        if (dnPlat) {
          this.targetY = dnPlat.y;
          this.vy = 75;
          this.state = 'fall';
          this.sprite.play('bluto_punchdown', true);
          return;
        }
      }
    }

    this.throwTimer -= dt;
    if (this.throwTimer <= 0 && sameFloor && !player.isDead) {
      this.throwTimer = Phaser.Math.FloatBetween(3.4, 5.4) / this.speedScale;
      const throwDir = player.x >= this.sprite.x ? 1 : -1;
      this.setFacing(throwDir);
      this.sprite.play('bluto_throw', true);
      window.AudioManager.play(this.scene, 'sfx_throw', 0.6);
      projectiles.spawn(this.sprite.x + throwDir * 28, this.sprite.y - 38, throwDir * 125, 0, 'barrel_0');
    }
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

  pickEdgeAndAppear() {
    const plats = this.levelDef.platforms.filter(p => (p.x2 - p.x1) >= 200);
    const p = plats[Math.floor(Math.random() * plats.length)];
    const fromLeft = Math.random() < 0.5;
    this.dir = fromLeft ? 1 : -1;
    const x = fromLeft ? Math.max(36, p.x1 + 28) : Math.min(1244, p.x2 - 28);
    this.sprite.setPosition(x, p.y);
    this.sprite.setScale(this.dir * this.baseScale, this.baseScale);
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
          projectiles.spawn(this.sprite.x + this.dir * 26, this.sprite.y - 40, this.dir * 125 * this.speedScale, 0, 'skull_0');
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

window.VultureEnemy = class VultureEnemy {
  constructor(scene, yBase) {
    this.scene = scene;
    this.yBase = yBase;
    this.sprite = scene.add.sprite(1150, yBase, 'vulture_0').setOrigin(0.5, 0.5).setDepth(18);
    this.baseScale = 58 / this.sprite.height;
    this.sprite.setScale(-this.baseScale, this.baseScale);
    this.dir = -1;
    this.t = 0;
  }

  update(dt) {
    this.t += dt;
    this.sprite.x += this.dir * 85 * dt;
    this.sprite.y = this.yBase + Math.sin(this.t * 3) * 20;
    if (this.sprite.x < 60) { this.dir = 1; this.sprite.setScale(this.baseScale, this.baseScale); }
    if (this.sprite.x > 1220) { this.dir = -1; this.sprite.setScale(-this.baseScale, this.baseScale); }
    this.sprite.play('vulture_fly', true);
  }
};

window.ProjectilePool = class ProjectilePool {
  constructor(scene) {
    this.scene = scene;
    this.items = [];
  }

  spawn(x, y, vx, vy, key) {
    const sp = this.scene.add.sprite(x, y, key).setDepth(21);
    sp.setScale(34 / sp.height);
    this.items.push({ sprite: sp, vx, vy, alive: true, kind: key === 'barrel_0' ? 'barrel' : 'skull' });
  }

  update(dt) {
    for (let i = this.items.length - 1; i >= 0; i--) {
      const p = this.items[i];
      p.sprite.x += p.vx * dt;
      p.sprite.y += p.vy * dt;
      p.sprite.angle += (p.vx >= 0 ? 1 : -1) * 280 * dt;
      if (p.sprite.x < -40 || p.sprite.x > 1320 || p.sprite.y > 760) {
        p.sprite.destroy();
        this.items.splice(i, 1);
      }
    }
  }

  destroyAt(idx, broken = false) {
    const p = this.items[idx];
    if (!p) return;
    if (broken) window.AudioManager.play(this.scene, p.kind === 'barrel' ? 'sfx_barrel_break' : 'sfx_punch_hit');
    if (broken && p.kind === 'barrel') {
      const fx = this.scene.add.sprite(p.sprite.x, p.sprite.y, 'barrel_break_0').setDepth(24);
      fx.setScale(44 / fx.height);
      fx.play('barrel_break');
      this.scene.tweens.add({ targets: fx, alpha: 0, delay: 220, duration: 220, onComplete: () => fx.destroy() });
    }
    p.sprite.destroy();
    this.items.splice(idx, 1);
  }
};
