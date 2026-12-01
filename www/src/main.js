window.addEventListener('load', () => {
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
    scene: [window.BootScene, window.MenuScene, window.GameScene, window.LoseScene]
  };
  window.GAME = new Phaser.Game(config);
  window.Ads.start();
});
