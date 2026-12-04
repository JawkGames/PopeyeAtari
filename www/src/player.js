window.PopeyePlayer = class PopeyePlayer {
  constructor(scene, x, y, levelDef) {
    this.scene = scene;
    this.levelDef = levelDef;
    this.sprite = scene.add.sprite(x, y, 'popeye_idle_0').setOrigin(0.5, 0.96).setDepth(20);
    this.targetHeight = 76;
    this.baseScale = this.targetHeight / this.sprite.height;
    this.sprite.setScale(this.baseScale);

    this.facing = 1;
    this.state = 'ground';
    this.vy = 0;
    this.activeLadder = null;
    this.ladderT = 0;

    this.punchTimer = 0;
    this.spinachTimer = 0;
    this.invulnTimer = 0;
    this.deadTimer = 0;
    this.launchTargetY = 0;
    this.resumePos = { x, y };
  }

  get x() { return this.sprite.x; }
  get y() { return this.sprite.y; }
  get isDead() { return this.state === 'dead'; }
  get hasSpinach() { return this.spinachTimer > 0; }

  setFacing(dir) {
    this.facing = dir >= 0 ? 1 : -1;
    const key = this.sprite.frame ? this.sprite.frame.texture.key : '';
    let th = this.targetHeight;
    if (key.startsWith('popeye_ladder_')) th = 67;
    else if (key === 'popeye_climb_0') th = 72;
    else if (key === 'popeye_climb_01') th = 75;
    // Yeni poz kareleri (v0.017) ayakta duruş ölçeğiyle kesildi: hepsi aynı oranla basılır (çömelme kısa görünür)
    const s = window.POPEYE_POSES.includes(key) ? this.targetHeight / 178 : th / (this.sprite.height || 178);
    const sy = this.inverted ? -s : (this.ducking ? s * 0.62 : s);
    this.sprite.setOrigin(0.5, this.inverted ? 0.04 : 0.96);
    this.sprite.setScale(this.facing * s, sy);
  }

  activateSpinach(duration = window.GAME_CONFIG.spinachDuration) {
    this.spinachTimer = duration;
    this.spinachMax = duration;
    this.sprite.setTint(0x88ff88);
  }

  triggerPunch() {
    if (this.state === 'dead' || this.state === 'win' || this.punchTimer > 0) return false;
    this.punchTimer = 0.30;
    this.sprite.play(this.hasSpinach ? 'popeye_power' : 'popeye_punch', true);
    this.setFacing(this.facing);
    return true;
  }

  launchTo(targetY, airSpeed) {
    if (this.state === 'dead') return;
    this.state = 'launch';
    this.launchAir = airSpeed || 0.75;   // havada yatay hız çarpanı (rüzgâr bölümü: hızlı kaçış)
    this.launchTargetY = targetY;
    const dy = Math.max(80, this.sprite.y - targetY);
    this.vy = -Math.sqrt(2 * window.GAME_CONFIG.gravity * (dy + 42));
    this.sprite.play('popeye_jump', true);
    this.setFacing(this.facing);
    window.AudioManager.play(this.scene, 'sfx_seesaw');
  }

  // Normal düşüş (ölüm değil): ayrı düşme görseli gelene kadar bacakları açık yürüme karesi
  startFall() {
    this.state = 'fall';
    this.vy = 0;
    this.sprite.play('popeye_drop', true);
    this.setFacing(this.facing);
  }

  kill() {
    if (this.state === 'dead' || this.invulnTimer > 0 || this.state === 'win') return false;
    this.resumePos = { x: this.sprite.x, y: this.findNearestPlatformY(this.sprite.x, this.sprite.y) };
    this.state = 'dead';
    this.vy = -260;
    this.deadTimer = 1.6;
    this.spinachTimer = 0;
    this.sprite.clearTint();
    this.sprite.play('popeye_hurt', true);       // önce darbe karesi, sonra dönerek düşüş
    this.setFacing(this.facing);
    this.hurtT = 0.35;
    window.AudioManager.play(this.scene, 'sfx_die');
    return true;
  }

  revive() {
    this.state = 'ground';
    this.vy = 0;
    this.invulnTimer = window.GAME_CONFIG.invulnDuration;
    const spawn = this.pickRandomSafeSpawn();
    this.sprite.setPosition(spawn.x, spawn.y);
    this.sprite.setVisible(true);
    this.sprite.setAlpha(1);
    this.sprite.play('popeye_idle', true);
  }

  pickRandomSafeSpawn() {
    const plats = this.levelDef.platforms.filter(p => p.id !== 'f4_top' && (p.x2 - p.x1) >= 120);
    const blutoX = this.scene.bluto ? this.scene.bluto.x : -999;
    const blutoY = this.scene.bluto ? this.scene.bluto.y : -999;
    let best = { x: this.levelDef.playerSpawn.x, y: this.levelDef.playerSpawn.y };
    for (let attempt = 0; attempt < 10; attempt++) {
      const p = plats[Math.floor(Math.random() * plats.length)];
      const x = Phaser.Math.FloatBetween(p.x1 + 55, p.x2 - 55);
      best = { x, y: p.y };
      if (Math.hypot(x - blutoX, p.y - blutoY) > 180) break;
    }
    return best;
  }

  // Oyuncunun basabildiği her şey: sabit katlar + kayan platformlar (düşmanlar yalnızca sabit katları kullanır)
  get plats() {
    const base = this.levelDef.platforms.filter((p) => !p.disabled);
    return this.levelDef.movers && this.levelDef.movers.length ? base.concat(this.levelDef.movers) : base;
  }

  // Merdivenin y hizasındaki konumu (t: 0 = alt, 1 = üst); o hizada merdiven yoksa null
  ladderAt(lad, y) {
    if (y < lad.yTop - 2 || y > lad.yBot + 2) return null;
    if (lad.limitY !== undefined && y < lad.limitY - 2) return null;
    const t = Phaser.Math.Clamp((lad.yBot - y) / (lad.yBot - lad.yTop), 0, 1);
    return { t, x: Phaser.Math.Linear(lad.xBot, lad.xTop, t) };
  }

  grabLadder(lad, t) {
    this.activeLadder = lad;
    this.ladderT = t;
    this.state = 'climb';
    this.vy = 0;
    this.enterDX = this.sprite.x - Phaser.Math.Linear(lad.xBot, lad.xTop, t);
  }

  findNearestPlatformY(x, y) {
    let bestY = this.levelDef.playerSpawn.y;
    let bestDist = Infinity;
    for (const p of this.levelDef.platforms) {
      if (x >= p.x1 - 12 && x <= p.x2 + 12) {
        const d = Math.abs(p.y - y);
        if (d < bestDist) { bestDist = d; bestY = p.y; }
      }
    }
    return bestY;
  }

  findPlatformBelow(x, prevY, nextY) {
    let hit = null;
    for (const p of this.plats) {
      if (x >= p.x1 - 10 && x <= p.x2 + 10) {
        if (prevY <= p.y + 6 && nextY >= p.y - 2) {
          if (!hit || p.y < hit.y) hit = p;
        }
      }
    }
    return hit;
  }

  isOnAnyPlatform(x, y) {
    for (const p of this.plats) {
      if (x >= p.x1 - 10 && x <= p.x2 + 10 && Math.abs(y - p.y) <= 8) return p;
    }
    return null;
  }

  tryStartClimb(dirY) {
    const px = this.sprite.x;
    const py = this.sprite.y;
    for (const lad of this.levelDef.ladders) {
      if (lad.limitY !== undefined && lad.limitY >= lad.yBot - 4) continue;   // henüz hiç açılmamış merdiven
      if (dirY < 0 && Math.abs(py - lad.yBot) <= 14 && Math.abs(px - lad.xBot) <= 26) {
        this.activeLadder = lad;
        this.ladderT = 0;
        this.state = 'climb';
        this.enterDX = px - lad.xBot;   // merdiven hattına ışınlanma yok: fark kısa sürede yumuşakça sıfırlanır
        this.sprite.setPosition(px, lad.yBot);
        return true;
      }
      if (dirY > 0 && Math.abs(py - lad.yTop) <= 14 && Math.abs(px - lad.xTop) <= 26) {
        this.activeLadder = lad;
        this.ladderT = 1;
        this.state = 'climb';
        this.enterDX = px - lad.xTop;
        this.sprite.setPosition(px, lad.yTop);
        return true;
      }
    }
    // Dik merdivene ara kattan binme (3. bölüm: f3 hizasından ip merdivene)
    for (const lad of this.levelDef.ladders) {
      if (Math.abs(lad.xTop - lad.xBot) >= 15) continue;
      if (py <= lad.yTop + 14 || py >= lad.yBot - 14 || Math.abs(px - lad.xTop) > 50) continue;
      const at = this.ladderAt(lad, py);
      if (!at) continue;
      if (dirY < 0 && lad.limitY !== undefined && py <= lad.limitY + 2) continue;   // yukarısı henüz yok
      this.grabLadder(lad, at.t);
      return true;
    }
    return false;
  }

  update(dt, input) {
    if (this.spinachTimer > 0) {
      this.spinachTimer -= dt;
      if (this.spinachTimer <= 0) {
        this.spinachTimer = 0;
        this.sprite.clearTint();
      } else {
        const flash = Math.floor(this.spinachTimer * 12) % 2 === 0;
        this.sprite.setTint(flash ? 0x66ff66 : 0xffff66);
      }
    }

    if (this.invulnTimer > 0) {
      this.invulnTimer -= dt;
      this.sprite.setAlpha(Math.floor(this.invulnTimer * 14) % 2 === 0 ? 0.45 : 1);
      if (this.invulnTimer <= 0) this.sprite.setAlpha(1);
    }

    if (this.punchTimer > 0) this.punchTimer -= dt;

    if (this.state === 'dead') {
      if (this.hurtT > 0) { this.hurtT -= dt; if (this.hurtT <= 0) { this.sprite.play('popeye_fall', true); this.setFacing(this.facing); } }
      this.vy += window.GAME_CONFIG.gravity * dt;
      this.sprite.y += this.vy * dt;
      this.deadTimer -= dt;
      return;
    }

    if (this.state === 'win') {
      this.sprite.play('popeye_victory', true);
      this.setFacing(this.facing);
      return;
    }

    const speedBonus = this.scene.speedBoost ? window.GAME_CONFIG.speedBoostBonus : 0;
    const spinachMult = this.hasSpinach ? 1.38 : 1;
    const moveSpeed = (window.GAME_CONFIG.playerSpeed + speedBonus) * spinachMult;

    if (this.state === 'launch') {
      if (this.vy <= 0 && this.vy + window.GAME_CONFIG.gravity * dt > 0) { this.sprite.play('popeye_drop', true); this.setFacing(this.facing); }
      if (input.dirX !== 0) {
        this.setFacing(input.dirX);
        this.sprite.x += input.dirX * moveSpeed * (this.launchAir || 0.75) * dt;
      }
      this.vy += window.GAME_CONFIG.gravity * dt;
      this.sprite.y += this.vy * dt;
      if (this.vy > 0 && this.sprite.y >= this.launchTargetY - 4) {
        const plat = this.findPlatformBelow(this.sprite.x, this.sprite.y - 20, this.sprite.y + 12);
        if (plat) {
          this.sprite.y = plat.y;
          this.vy = 0;
          this.state = 'ground';
        }
      }
      if (this.sprite.y > this.levelDef.waterY) this.kill();
      return;
    }

    if (this.state === 'climb' && this.activeLadder) {
      const lad = this.activeLadder;
      const isVertical = Math.abs(lad.xTop - lad.xBot) < 15;
      if (isVertical && input.dirX !== 0 && this.ladderT > 0.08 && this.ladderT < 0.92) {
        this.activeLadder = null;
        this.setFacing(input.dirX);
        // Yanında aynı hizada kat (ya da kayan platform) varsa düşmeden oraya geç
        for (const p of this.plats) {
          if (Math.abs(p.y - this.sprite.y) > 12) continue;
          const nx = this.sprite.x + input.dirX * 50;
          if (Math.max(Math.min(this.sprite.x, nx), p.x1) > Math.min(Math.max(this.sprite.x, nx), p.x2)) continue;
          this.sprite.x = Phaser.Math.Clamp(this.sprite.x + input.dirX * 20, p.x1 + 6, p.x2 - 6);
          this.sprite.y = p.y;
          this.state = 'ground';
          return;
        }
        this.sprite.x += input.dirX * 14;
        this.startFall();
        return;
      }
      const len = Math.hypot(lad.xTop - lad.xBot, lad.yTop - lad.yBot) || 1;
      const climbStep = (window.GAME_CONFIG.climbSpeed * spinachMult * dt) / len;
      // autoEnter merdivenlerinde (3. bölüm en alt kat) merdiven yönüne yürümek de yukarı çıkarır, tersi indirir
      const goUp = input.up || (lad.autoEnter && input.dirX === lad.autoEnter);
      const goDown = input.down || (lad.autoEnter && input.dirX === -lad.autoEnter);

      // Kısmen açılmış merdivende çıkılabilen en üst nokta
      const tMax = lad.limitY !== undefined ? Phaser.Math.Clamp((lad.yBot - lad.limitY) / (lad.yBot - lad.yTop), 0, 1) : 1;
      if (goUp) {
        this.ladderT = Math.min(tMax, this.ladderT + climbStep);
        if (isVertical) {
          this.sprite.play('popeye_climb_vert', true);
          this.setFacing(1);
        } else {
          this.sprite.play('popeye_climb_side', true);
          this.setFacing(lad.xTop >= lad.xBot ? 1 : -1);
        }
      } else if (goDown) {
        this.ladderT = Math.max(0, this.ladderT - climbStep);
        if (isVertical) {
          this.sprite.play('popeye_climb_vert', true);
          this.setFacing(1);
        } else {
          this.sprite.play('popeye_ladder_side', true);
          this.setFacing(lad.xBot >= lad.xTop ? 1 : -1);
        }
      } else {
        this.sprite.anims.pause();
        this.setFacing(this.facing);
      }
      // Çizgi kaydırması: uçlarda 0, ilk/son %15'te yumuşakça tam değere çıkar (platform noktaları bozulmaz)
      const ramp = Phaser.Math.Clamp(Math.min(this.ladderT, 1 - this.ladderT) / 0.15, 0, 1);
      const k = ramp * ramp * (3 - 2 * ramp);
      // Her merdivenin tek sabit hattı var: nereden binilirse binilsin aynı hatta oturur
      this.enterDX = (this.enterDX || 0) * Math.exp(-dt * 16);
      if (Math.abs(this.enterDX) < 0.5) this.enterDX = 0;
      this.sprite.x = Phaser.Math.Linear(lad.xBot, lad.xTop, this.ladderT) + (lad.dx || 0) * k + this.enterDX;
      this.sprite.y = Phaser.Math.Linear(lad.yBot, lad.yTop, this.ladderT) + (lad.dy || 0) * k;

      if (this.ladderT >= 1) {
        this.sprite.y = lad.yTop;
        this.state = 'ground';
        this.activeLadder = null;
        this.setFacing(this.facing);
        this.sprite.play('popeye_idle', true);
      } else if (this.ladderT <= 0) {
        this.sprite.y = lad.yBot;
        this.state = 'ground';
        this.activeLadder = null;
        this.setFacing(this.facing);
        this.sprite.play('popeye_idle', true);
      }
      return;
    }

    if (this.state === 'fall') {
      // Düşerken yukarı/aşağı basılırsa geçtiği merdivene (neresinden olursa olsun) tutunur
      if (input.up || input.down) {
        for (const lad of this.levelDef.ladders) {
          const at = this.ladderAt(lad, this.sprite.y);
          if (at && Math.abs(this.sprite.x - at.x) <= 24 && at.t > 0.02 && at.t < 0.98) { this.grabLadder(lad, at.t); return; }
        }
      }
      const prevY = this.sprite.y;
      this.sprite.x += input.dirX * moveSpeed * 0.65 * dt;
      this.vy += window.GAME_CONFIG.gravity * dt;
      this.sprite.y += this.vy * dt;

      const hit = this.findPlatformBelow(this.sprite.x, prevY, this.sprite.y);
      if (hit) {
        if (this.vy > 140) window.AudioManager.play(this.scene, 'sfx_land', 0.5);
        if (this.vy > 220) this.landT = 0.16;        // sert iniş: kısa çömelme karesi
        this.sprite.y = hit.y;
        this.vy = 0;
        this.state = 'ground';
      } else if (this.sprite.y > this.levelDef.waterY) {
        this.kill();
      }
      return;
    }

    if (input.up && this.tryStartClimb(-1)) return;
    if (input.down && this.tryStartClimb(1)) return;

    if (this.landT > 0 && input.dirX === 0 && this.punchTimer <= 0) {
      this.landT -= dt;
      this.sprite.play('popeye_land', true);
      this.setFacing(this.facing);
    } else if (input.dirX !== 0) {
      this.landT = 0;
      if (this.punchTimer <= 0) this.sprite.play('popeye_walk', true);
      this.setFacing(input.dirX);
      this.sprite.x += input.dirX * moveSpeed * dt;
      this.stepTimer = (this.stepTimer || 0) - dt;      // ayak sesi: yürürken ~0.33 sn'de bir
      if (this.stepTimer <= 0) { this.stepTimer = 0.33; window.AudioManager.playBag(this.scene, 'step', 0.35); }
    } else {
      if (this.punchTimer <= 0) this.sprite.play('popeye_idle', true);
      this.setFacing(this.facing);
    }

    // En alt katta autoEnter merdiven ucuna yürüyünce düşmeden zorunlu merdivenden yukarı çık
    if (input.dirX !== 0) {
      for (const lad of this.levelDef.ladders) {
        if (!lad.autoEnter || lad.autoEnter !== input.dirX) continue;
        if (Math.abs(this.sprite.y - lad.yBot) <= 12) {
          if ((lad.autoEnter < 0 && this.sprite.x <= lad.xBot + 2) || (lad.autoEnter > 0 && this.sprite.x >= lad.xBot - 2)) {
            this.activeLadder = lad;
            this.ladderT = 0.02;
            this.state = 'climb';
            this.enterDX = this.sprite.x - lad.xBot;
            return;
          }
        }
      }
    }

    // v0.070: stopL/stopR uçlu katlarda duvar gibi durur (yürüme + rüzgâr itmesi)
    for (const p of this.plats) {
      if ((!p.stopL && !p.stopR) || Math.abs(p.y - this.sprite.y) > 3) continue;
      if (p.stopL && this.sprite.x < p.x1 + 14 && this.sprite.x > p.x1 - 70) this.sprite.x = p.x1 + 14;
      if (p.stopR && this.sprite.x > p.x2 - 14 && this.sprite.x < p.x2 + 70) this.sprite.x = p.x2 - 14;
    }
    // Screen wrap (THRU): kameradan tamamen çıkınca karşı tarafın az içerisinden gelir
    if (this.sprite.x < -22) this.sprite.x = 1255;
    else if (this.sprite.x > 1302) this.sprite.x = 25;

    const plat = this.isOnAnyPlatform(this.sprite.x, this.sprite.y);
    if (!plat) {
      this.startFall();
    } else {
      this.sprite.y = plat.y;
    }
  }
};
