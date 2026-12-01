window.OliveManager = class OliveManager {
  constructor(scene, levelDef) {
    this.scene = scene;
    this.levelDef = levelDef;
    const midX = (levelDef.oliveBounds[0] + levelDef.oliveBounds[1]) * 0.5;
    this.sprite = scene.add.sprite(midX, levelDef.oliveY, 'olive_walk_0').setOrigin(0.5, 1).setDepth(17);
    this.baseScale = 68 / this.sprite.height;
    this.sprite.setScale(this.baseScale);

    this.targetX = midX;
    this.state = 'walk';
    this.timer = 0.5;
    this.dropCount = 0;
    this.items = [];
  }

  pickNewTarget() {
    const [minX, maxX] = this.levelDef.oliveBounds;
    this.targetX = Phaser.Math.FloatBetween(minX, maxX);
    const dir = this.targetX >= this.sprite.x ? 1 : -1;
    this.sprite.setScale(dir * this.baseScale, this.baseScale);
  }

  spawnDrop() {
    this.dropCount++;
    const hasActiveSpinach = this.items.some(it => it.type === 'spinach');
    const isSpinach = !hasActiveSpinach && (this.dropCount % 6 === 0 || Math.random() < 0.14);
    if (isSpinach) {
      const sp = this.scene.add.sprite(this.sprite.x, this.sprite.y - 30, 'spinach').setDepth(16);
      sp.setScale(44 / sp.height);
      this.items.push({ type: 'spinach', sprite: sp, baseX: sp.x, t: 0, vy: 34, landed: false });
    } else {
      const sp = this.scene.add.sprite(this.sprite.x, this.sprite.y - 30, 'heart_0').setDepth(16);
      sp.setScale(17 / sp.height);       // düşen kalp (v0.016: %50 küçültüldü)
      sp.play('heart_float');
      this.items.push({ type: 'heart', sprite: sp, baseX: sp.x, t: Math.random() * 6, vy: 26 });
    }
  }

  spawnBrokenHeart(x, y) {
    const l = this.scene.add.sprite(x - 10, y, 'heart_broken_L').setDepth(25);
    const r = this.scene.add.sprite(x + 10, y, 'heart_broken_R').setDepth(25);
    l.setScale(32 / l.height);
    r.setScale(32 / r.height);
    this.scene.tweens.add({ targets: l, x: x - 34, y: y + 24, angle: -30, alpha: 0, duration: 600, onComplete: () => l.destroy() });
    this.scene.tweens.add({ targets: r, x: x + 34, y: y + 24, angle: 30, alpha: 0, duration: 600, onComplete: () => r.destroy() });
  }

  update(dt) {
    if (this.state === 'walk') {
      this.sprite.play('olive_walk', true);
      const dx = this.targetX - this.sprite.x;
      if (Math.abs(dx) < 8) {
        this.state = 'kiss';
        this.timer = 0.65;
        this.sprite.play('olive_kiss', true);
        this.spawnDrop();
      } else {
        this.sprite.x += Math.sign(dx) * 75 * dt;
      }
    } else if (this.state === 'kiss') {
      this.timer -= dt;
      if (this.timer <= 0) {
        this.state = 'wait';
        this.timer = Phaser.Math.FloatBetween(1.4, 2.4);
      }
    } else if (this.state === 'wait') {
      this.timer -= dt;
      if (this.timer <= 0) {
        this.pickNewTarget();
        this.state = 'walk';
      }
    }

    for (let i = this.items.length - 1; i >= 0; i--) {
      const it = this.items[i];
      it.t += dt;
      if (it.type === 'heart') {
        it.sprite.y += it.vy * dt;
        it.sprite.x = it.baseX + Math.sin(it.t * 2.6) * 26;
        if (it.sprite.y >= this.levelDef.waterY - 6) {
          this.spawnBrokenHeart(it.sprite.x, this.levelDef.waterY - 10);
          it.sprite.destroy();
          this.items.splice(i, 1);
        }
      } else if (it.type === 'spinach') {
        if (!it.landed) {
          it.sprite.y += it.vy * dt;
          for (const p of this.levelDef.platforms) {
            if (it.sprite.x >= p.x1 && it.sprite.x <= p.x2 && Math.abs((it.sprite.y + 18) - p.y) <= 8) {
              it.sprite.y = p.y - 20;
              it.landed = true;
              break;
            }
          }
          if (it.sprite.y >= this.levelDef.waterY - 6) {
            it.sprite.destroy();
            this.items.splice(i, 1);
          }
        } else {
          it.sprite.angle = Math.sin(it.t * 4) * 8;
        }
      }
    }
  }

  removeItem(idx) {
    const it = this.items[idx];
    if (it) { it.sprite.destroy(); this.items.splice(idx, 1); }
  }
};
