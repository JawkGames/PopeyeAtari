window.addEventListener('load', async () => {
  // Phaser yazıları bir kez çizer: fontlar yüklenmeden oyun başlamasın (en çok 2,5 sn bekler)
  try {
    await Promise.race([
      Promise.all(// İkinci yükleme latin-ext alt kümesini (İ, ı, ğ, ş...) de önceden getirir; yoksa canvas yazıda bu harfler yedek fonta düşer
      ['400 40px Bangers', '800 20px Nunito'].flatMap((f) => [document.fonts.load(f), document.fonts.load(f, 'İıĞğŞşŁąěő')])),
      new Promise((r) => setTimeout(r, 2500))
    ]);
  } catch (e) {}
  const config = {
    type: Phaser.AUTO,
    parent: 'game-container',
    width: window.GAME_CONFIG.width,
    height: window.GAME_CONFIG.height,
    backgroundColor: '#06131f',
    scale: {
      // EXPAND: 1280x720 oyun alanı hep tam görünür, telefonun fazla eni/boyu da kullanılır (yanlarda boşluk kalmaz)
      mode: Phaser.Scale.EXPAND,
      autoCenter: Phaser.Scale.CENTER_BOTH
    },
    input: {
      activePointers: 4
    },
    scene: [window.BootScene, window.MenuScene, window.GameScene, window.LevelSelectScene, window.IntermissionScene, window.BossVictoryScene, window.LoseScene]
  };
  window.GAME = new Phaser.Game(config);
  window.Ads.start();
  window.Store.start();
});
