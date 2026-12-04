window.OliveManager = class OliveManager {
  constructor(scene, levelDef, onItemSunk) {
    this.scene = scene;
    this.levelDef = levelDef;
    this.onItemSunk = onItemSunk;
    this.cType = levelDef.collectibleType || 'heart';
    this.cDef = window.COLLECTIBLE_TYPES[this.cType] || window.COLLECTIBLE_TYPES.heart;

    const midX = (levelDef.oliveBounds[0] + levelDef.oliveBounds[1]) * 0.5;
    this.sprite = scene.add.sprite(midX, levelDef.oliveY, 'olive_walk_0').setOrigin(0.5, 1).setDepth(17);
    this.baseScale = 68 / this.sprite.height;
    this.sprite.setScale(this.baseScale);

    this.targetX = midX;
    this.state = 'walk';
    this.timer = 0.5;
    this.dropCount = 0;
    this.seqIdx = 0;
    this.items = [];
    this.paused = false;
    this.externalPos = false;
    this.extDropTimer = 1.6;
  }

  pickNewTarget() {
    const [minX, maxX] = this.levelDef.oliveBounds;
    this.targetX = Phaser.Math.FloatBetween(minX, maxX);
    const dir = this.targetX >= this.sprite.x ? 1 : -1;
    this.sprite.setScale(dir * this.baseScale, this.baseScale);
  }

  nextCollectibleTexture() {
    const texs = this.cDef.textures;
    if (this.cDef.sequential) {
      const k = texs[this.seqIdx % texs.length];
      this.seqIdx++;
      return k;
    }
    return texs[Math.floor(Math.random() * texs.length)];
  }

  spawnDrop() {
    this.dropCount++;
    const hasActiveSpinach = this.items.some(it => it.type === 'spinach');
    const isSpinach = !this.levelDef.spinachSpots && !hasActiveSpinach && (this.dropCount % 6 === 0 || Math.random() < 0.14);
    if (isSpinach) {
      const sp = this.scene.add.sprite(this.sprite.x, this.sprite.y - 30, 'spinach').setDepth(16);
      sp.setScale(window.GAME_CONFIG.spinachSize / sp.height);
      this.items.push({ type: 'spinach', sprite: sp, baseX: sp.x, t: 0, vy: 34, landed: false });
    } else {
      const texKey = this.nextCollectibleTexture();
      const sp = this.scene.add.sprite(this.sprite.x, this.sprite.y - 30, texKey).setDepth(16);
      sp.setScale(this.cDef.dropSize / sp.height);
      if (this.cDef.anim) sp.play(this.cDef.anim);
      this.items.push({
        type: 'collectible',
        texKey,
        sprite: sp,
        baseX: sp.x,
        driftVx: this.externalPos ? Phaser.Math.FloatBetween(-28, 28) : 0,
        t: Math.random() * 6,
        vy: 26,
        floating: false,
        floatTimer: 0,
        sinking: false,
        sinkTimer: 0
      });
    }
  }

  spawnSinkEffect(x, y) {
    window.AudioManager.play(this.scene, 'sfx_splash', 0.7);
    if (this.cDef.breakEffect === 'heart') {
      const l = this.scene.add.sprite(x - 10, y, 'heart_broken_L').setDepth(25);
      const r = this.scene.add.sprite(x + 10, y, 'heart_broken_R').setDepth(25);
      l.setScale(32 / l.height);
      r.setScale(32 / r.height);
      this.scene.tweens.add({ targets: l, x: x - 34, y: y + 24, angle: -30, alpha: 0, duration: 600, onComplete: () => l.destroy() });
      this.scene.tweens.add({ targets: r, x: x + 34, y: y + 24, angle: 30, alpha: 0, duration: 600, onComplete: () => r.destroy() });
    } else if (this.scene.textures.exists('splash_0')) {
      const sp = this.scene.add.image(x, y, 'splash_0').setOrigin(0.5, 0.9).setDepth(25);
      sp.setScale(0.6);
      this.scene.tweens.add({ targets: sp, alpha: 0, y: y - 16, duration: 550, onComplete: () => sp.destroy() });
    }
  }

  // Nesnelerin konduğu su/yer çizgisi: bölümde itemFloorY varsa o (v0.070 lunapark: aşağıda kalmasın)
  itemY() { return this.levelDef.itemFloorY || this.levelDef.waterY; }

  hasSinkingItem() {
    return this.items.some(it => it.type === 'collectible' && (it.sinking || it.beltWarn));
  }

  clearSinkingItems() {
    for (let i = this.items.length - 1; i >= 0; i--) {
      if (this.items[i].sinking || this.items[i].floating) {
        this.destroyItemVisuals(this.items[i]);
        this.items.splice(i, 1);
      }
    }
  }

  destroyItemVisuals(it) {
    if (!it) return;
    if (it.sprite) it.sprite.destroy();
    if (it.warnRing) it.warnRing.destroy();
    if (it.warnText) it.warnText.destroy();
  }

  update(dt) {
    if (this.paused) return;

    if (this.externalPos) {
      this.extDropTimer -= dt;
      if (this.extDropTimer <= 0) {
        this.extDropTimer = Phaser.Math.FloatBetween(1.9, 2.8);
        this.sprite.play('olive_kiss', true);
        this.spawnDrop();
      }
    } else if (this.state === 'walk') {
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
      if (it.type === 'collectible') {
        if (!it.floating && !it.sinking) {
          // 16. bölüm yürüyen bant (v0.070): konserve bantla akar; bant ucunda alttaki banda iner, onun ucunda
          // yine üste çıkar (şalter yönüne göre döngü). Prese çarpıp yok olmaz. Bantta kalma süresi sayılır:
          // itemFloatSec sakin, sonra itemSinkSec uyarı (ACELE ET); süre biterse kaybolur.
          if (it.onBelt) {
            const C = window.GAME_CONFIG, belts = this.levelDef.conveyor.belts;
            it.beltT = (it.beltT || 0) + dt;
            if (it.hop) {
              const h = it.hop; h.t = Math.min(1, h.t + dt / 0.5);
              it.sprite.x = Phaser.Math.Linear(h.x0, h.x1, h.t);
              it.sprite.y = Phaser.Math.Linear(h.y0, h.y1, h.t) - Math.sin(h.t * Math.PI) * 46;
              if (h.t >= 1) { it.onBelt = h.to; it.hop = null; }
            } else {
              const b = it.onBelt;
              const spd = (this.levelDef.conveyor.speed || 75) * (this.scene.conveyorSign || 1) * b.dir;
              it.sprite.x += spd * dt;
              it.sprite.y = b.y - 18;
              if ((spd > 0 && it.sprite.x >= b.x2 - 14) || (spd < 0 && it.sprite.x <= b.x1 + 14)) {
                const o = belts.find((q) => q !== b);
                if (o) {
                  const x1 = spd > 0 ? Math.min(it.sprite.x, o.x2 - 18) : Math.max(it.sprite.x, o.x1 + 18);
                  it.hop = { x0: it.sprite.x, y0: it.sprite.y, x1: Phaser.Math.Clamp(x1, o.x1 + 18, o.x2 - 18), y1: o.y - 18, to: o, t: 0 };
                } else it.sprite.x = Phaser.Math.Clamp(it.sprite.x, b.x1 + 14, b.x2 - 14);
              }
            }
            if (!it.beltWarn && it.beltT > C.itemFloatSec) {
              it.beltWarn = true;
              it.warnText = this.scene.add.image(it.sprite.x, it.sprite.y - 34, 'alert_badge').setDepth(27);
              it.warnText.setScale(28 / it.warnText.height);
            }
            if (it.warnText) it.warnText.setPosition(it.sprite.x, it.sprite.y - 34);
            if (it.beltT >= C.itemFloatSec + C.itemSinkSec) {
              const sx = it.sprite.x, sy = it.sprite.y;
              this.destroyItemVisuals(it);
              this.items.splice(i, 1);
              if (this.onItemSunk) this.onItemSunk(sx, sy);
            }
            continue;
          }
          // 18. bölüm ters yer çekimi: nesneler yukarı doğru düşer
          const inv = !!this.scene.gravInverted;
          it.sprite.y += (inv ? -it.vy * 1.2 : it.vy) * dt;
          if (inv && it.sprite.y < 126) it.sprite.y = 126;
          const xr = this.levelDef.itemXRange || [55, 1225];   // v0.070: bölüm izin verirse nesne bu aralıkta kalır
          if (this.scene.windForceX) {
            it.baseX = Phaser.Math.Clamp(it.baseX + this.scene.windForceX * dt, xr[0], xr[1]);
          } else if (it.driftVx) {
            it.baseX = Phaser.Math.Clamp(it.baseX + it.driftVx * dt, Math.max(70, xr[0]), Math.min(1210, xr[1]));
          }
          it.sprite.x = it.baseX + Math.sin(it.t * 2.6) * 26;
          // 16. bölüm: banda değdiyse banda bin
          if (!inv && this.scene.conveyorBelts) {
            for (const b of this.scene.conveyorBelts) {
              if (b.pressL && Math.abs(it.sprite.y - (b.y - 18)) < 14 && it.sprite.x >= b.x1 && it.sprite.x <= b.x2) {
                it.onBelt = b;
                break;
              }
            }
          }
          if (it.sprite.y >= this.itemY() - 26) {
            // 1. aşama: önce su yüzeyinde sakin bekler (itemFloatSec), henüz alarm/batma başlamaz
            it.floating = true;
            it.floatTimer = window.GAME_CONFIG.itemFloatSec;
            it.sinkBaseY = this.itemY() - 26;
            it.sprite.setDepth(26);
            it.sprite.setScale((this.cDef.dropSize * 1.35) / it.sprite.height);
          }
        } else if (it.floating) {
          // Yükselen su (13. bölüm): nesne batmaz, beyaz yüzey çizgisinin üstünde yüzer ve suyla birlikte yükselir
          const fw = this.scene.floodWater;
          if (this.levelDef.flood && fw) {
            it.sprite.y = fw.surfaceAt(it.sprite.x) - it.sprite.displayHeight * 0.38;
            continue;
          }
          it.floatTimer -= dt;
          it.sprite.y = it.sinkBaseY + Math.sin(it.t * 4) * 2.5;
          if (it.floatTimer <= 0) {
            // 2. aşama: bekleme bitti, şimdi batma + kırmızı uyarı + gerilim müziği başlar
            it.floating = false;
            it.sinking = true;
            it.sinkTimer = window.GAME_CONFIG.itemSinkSec;
            it.sprite.setScale((this.cDef.dropSize * 1.45) / it.sprite.height);
            it.warnRing = this.scene.add.circle(it.sprite.x, it.sinkBaseY, 24, 0xff2e2e, 0.30)
              .setStrokeStyle(3, 0xff4757, 1).setDepth(25);
            it.warnText = this.scene.add.image(it.sprite.x, it.sinkBaseY - 34, 'alert_badge').setDepth(27);
            it.warnText.setScale(28 / it.warnText.height);
          }
        } else {
          it.sinkTimer -= dt;
          const progress = 1 - Math.max(0, it.sinkTimer / window.GAME_CONFIG.itemSinkSec);
          it.sprite.y = it.sinkBaseY + progress * 16 + Math.sin(it.t * 10) * 2.5;
          const flash = Math.floor(it.t * 10) % 2 === 0;
          if (it.warnRing) {
            it.warnRing.setPosition(it.sprite.x, it.sprite.y);
            it.warnRing.setScale(flash ? 1.18 : 0.92);
            it.warnRing.setFillStyle(flash ? 0xff2e2e : 0xffd32a, 0.35);
          }
          if (it.warnText) {
            it.warnText.setPosition(it.sprite.x, it.sprite.y - 32);
            it.warnText.setVisible(flash);
          }
          if (flash) it.sprite.setTint(0xff6b6b);
          else it.sprite.clearTint();
          if (it.sinkTimer <= 0) {
            const sx = it.sprite.x;
            this.spawnSinkEffect(sx, this.itemY() - 6);
            this.destroyItemVisuals(it);
            this.items.splice(i, 1);
            if (this.onItemSunk) this.onItemSunk(sx, this.itemY() - 10);
          }
        }
      } else if (it.type === 'spinach') {
        if (!it.landed) {
          it.sprite.y += it.vy * dt;
          for (const p of this.levelDef.platforms) {
            if (it.sprite.x >= p.x1 && it.sprite.x <= p.x2 && Math.abs((it.sprite.y + it.sprite.displayHeight / 2) - p.y) <= 8) {
              it.sprite.y = p.y - it.sprite.displayHeight / 2;
              it.landed = true;
              break;
            }
          }
          if (it.sprite.y >= this.itemY() - 6) {
            it.sprite.destroy();
            this.items.splice(i, 1);
          }
        }
      }
    }
  }

  removeItem(idx) {
    const it = this.items[idx];
    if (it) { this.destroyItemVisuals(it); this.items.splice(idx, 1); }
  }
};

// Direk ıspanağı (bölümde spinachSpots varsa): tek sayaç; süre dolunca iki yerden birinde (%50) ıspanak çıkar,
// ekrandayken sayaç durur, ikincisi çıkmaz. Alınmazsa spinachSwapSec'te bir diğer direğe geçer.
// Sallanmaz; yumrukla alınır (yanından geçmek almaz).
window.SpinachSpots = class SpinachSpots {
  constructor(scene, spots) {
    this.scene = scene;
    this.spots = spots || [];
    this.count = 0;
    this.timer = (scene.levelDef && scene.levelDef.boss) ? 2.2 : this.nextWait();
    this.item = null;
    this.idx = 0;
    this.swapT = 0;
  }
  nextWait() {
    if (this.scene.levelDef && this.scene.levelDef.boss) return 8 + Math.random() * 4;
    const [a, b] = window.GAME_CONFIG.spinachSpawnSec;
    return a + Math.random() * (b - a);
  }
  place(i) {
    this.idx = i;
    const p = this.spots[i];
    if (!this.item) {
      this.item = this.scene.add.image(0, 0, 'spinach').setOrigin(0.5, 1).setDepth(16);
      this.item.setScale(window.GAME_CONFIG.spinachSize / this.item.height);
    }
    this.item.setPosition(p.x, p.y).setAlpha(0);
    this.scene.tweens.add({ targets: this.item, alpha: 1, duration: 250 });
    this.swapT = window.GAME_CONFIG.spinachSwapSec;
  }
  update(dt) {
    if (!this.spots.length) return;
    if (this.item) {
      this.swapT -= dt;
      if (this.swapT <= 0 && this.spots.length > 1) this.place((this.idx + 1) % this.spots.length);
      return;
    }
    const maxSp = (this.scene.levelDef && this.scene.levelDef.boss) ? 999 : window.GAME_CONFIG.spinachMaxPerLevel;
    if (this.count >= maxSp) return;
    this.timer -= dt;
    if (this.timer <= 0 && ++this.count) this.place(Math.random() < 0.5 ? 0 : Math.floor(Math.random() * this.spots.length));
  }
  // Yumruk: Popeye'nin önünde ve boyu hizasındaysa alınır
  tryPunch(player) {
    const it = this.item;
    if (!it) return false;
    const dx = it.x - player.x;
    const dy = player.y - it.y;
    const front = Math.abs(dx) < 14 || Math.sign(dx) === player.facing;
    if (!front || Math.abs(dx) > 62 || dy < -12 || dy > 90) return false;
    it.destroy();
    this.item = null;
    this.timer = this.nextWait();
    return true;
  }
};

// 2. bölüm tahterevallisinde oturan Wimpy: Popeye öbür uca atlayınca havalanır ve geri oturur
window.WimpySeesaw = class WimpySeesaw {
  constructor(scene, seesawDef) {
    this.scene = scene;
    this.baseX = seesawDef.x - 36;
    this.baseY = seesawDef.y - 12;
    this.sprite = scene.add.image(this.baseX, this.baseY, 'wimpy_sit').setOrigin(0.5, 1).setDepth(16);
    this.sprite.setScale(66 / this.sprite.height);
    this.bouncing = false;
  }
  bounce() {
    if (this.bouncing) return;
    this.bouncing = true;
    this.sprite.setTexture('wimpy_jump');
    this.sprite.setScale(66 / this.sprite.height);
    this.scene.tweens.add({
      targets: this.sprite,
      y: this.baseY - 78,
      duration: 280,
      ease: 'Quad.easeOut',
      yoyo: true,
      onComplete: () => {
        this.bouncing = false;
        this.sprite.setTexture('wimpy_sit');
        this.sprite.setScale(66 / this.sprite.height);
      }
    });
  }
};

// 2. bölümde üst balkonda periyodik beliren Swee'Pea bonusu (+500 puan)
window.SweePeaBonus = class SweePeaBonus {
  constructor(scene, pos) {
    this.scene = scene;
    this.pos = pos;
    this.sprite = scene.add.image(pos.x, pos.y, 'sweepea_0').setOrigin(0.5, 1).setDepth(16).setVisible(false);
    this.sprite.setScale(48 / this.sprite.height);
    this.active = false;
    this.timer = 6.0;
    this.visibleTimer = 0;
  }
  update(dt) {
    if (this.active) {
      this.visibleTimer -= dt;
      this.sprite.y = this.pos.y + Math.sin(this.visibleTimer * 5) * 3;
      if (this.visibleTimer <= 0) {
        this.active = false;
        this.sprite.setVisible(false);
        this.timer = Phaser.Math.FloatBetween(14, 22);
      }
      return;
    }
    this.timer -= dt;
    if (this.timer <= 0) {
      this.active = true;
      this.visibleTimer = 11.0;
      this.sprite.setPosition(this.pos.x, this.pos.y).setVisible(true).setAlpha(0);
      this.scene.tweens.add({ targets: this.sprite, alpha: 1, duration: 250 });
    }
  }
  tryCollect(px, py) {
    if (!this.active) return false;
    if (Math.hypot(this.sprite.x - px, (this.sprite.y - 24) - py) < 52) {
      this.active = false;
      this.sprite.setVisible(false);
      this.timer = Phaser.Math.FloatBetween(18, 28);
      return true;
    }
    return false;
  }
};
