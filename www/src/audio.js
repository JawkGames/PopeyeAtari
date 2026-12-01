// Ses yöneticisi: Yalnızca proje içindeki telifsiz ses dosyalarını shuffle-bag ile çalar.
// Ses; oyuncu kapatınca, reklam açıkken ve uygulama arka plandayken susar.
window.AudioManager = {
  muted: localStorage.getItem('popeye_mute') === '1',
  adPaused: false,
  hidden: false,
  bags: {},
  music: null,
  wantMusic: null,

  apply() {
    const g = window.GAME;
    if (g && g.sound) g.sound.mute = this.muted || this.adPaused || this.hidden;
  },
  setAdPause(p) { this.adPaused = !!p; this.apply(); },
  setHidden(h) { this.hidden = !!h; this.apply(); },

  registerBag(key, keys) {
    this.bags[key] = { all: keys.slice(), pool: [] };
  },

  play(scene, key, volume = 0.8) {
    if (!scene || !scene.sound || !scene.cache.audio.exists(key)) return;
    scene.sound.play(key, { volume });
  },

  playBag(scene, bagKey, volume = 0.8) {
    const bag = this.bags[bagKey];
    if (!bag || !bag.all.length) return;
    if (bag.pool.length === 0) {
      bag.pool = bag.all.slice();
      for (let i = bag.pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [bag.pool[i], bag.pool[j]] = [bag.pool[j], bag.pool[i]];
      }
    }
    this.play(scene, bag.pool.pop(), volume);
  },

  // Tek müzik çalar: aynı parça zaten çalıyorsa dokunmaz
  playMusic(scene, key, volume = 0.45, loop = true) {
    if (!scene) return;
    this.wantMusic = key;
    if (!scene.cache.audio.exists(key)) {
      this.stopMusic();
      const url = window.MUSIC_LAZY && window.MUSIC_LAZY[key];
      if (!url) return;
      scene.load.audio(key, url);           // bölüm müziği ilk kez: arka planda yükle, gelince çal
      scene.load.once('complete', () => {
        if (this.wantMusic === key && scene.sys.isActive()) this.playMusic(scene, key, volume, loop);
      });
      scene.load.start();
      return;
    }
    if (this.music && this.music.key === key && this.music.isPlaying) return;
    this.stopMusic();
    this.music = scene.sound.add(key, { loop, volume });
    this.music.play();
  },

  // Tek seferlik kısa müzik (Game Start, Olive Kidnapped, Stage Clear); bitince isteğe bağlı geri çağırım
  playMusicOnce(scene, key, volume = 0.50, onComplete) {
    if (!scene || !scene.cache.audio.exists(key)) {
      if (onComplete) onComplete();
      return;
    }
    this.wantMusic = key;
    this.stopMusic();
    const snd = scene.sound.add(key, { loop: false, volume });
    this.music = snd;
    if (onComplete) {
      snd.once('complete', () => {
        if (this.music === snd) this.music = null;
        if (scene.sys.isActive()) onComplete();
      });
    }
    snd.play();
  },

  stopMusic() {
    if (this.music) { this.music.stop(); this.music.destroy(); this.music = null; }
  },

  toggleMute() {
    this.muted = !this.muted;
    localStorage.setItem('popeye_mute', this.muted ? '1' : '0');
    this.apply();
    return this.muted;
  }
};
