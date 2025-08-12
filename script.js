document.addEventListener('DOMContentLoaded', () => {
  const btnAcess = document.getElementById('botao-acessibilidade');
  const menuAcess = document.getElementById('opcoes-acessibilidade');
  const btnDark = document.getElementById('toggle-dark-mode');
  const btnContrast = document.getElementById('toggle-contrast');
  const btnIncreaseFont = document.getElementById('aumentar-fonte');
  const btnDecreaseFont = document.getElementById('diminuir-fonte');
  const btnIncreaseSpacing = document.getElementById('aumentar-espacamento');
  const btnDecreaseSpacing = document.getElementById('diminuir-espacamento');
  const btnLoadLyric = document.getElementById('load-lyric');
  const btnNextTrack = document.getElementById('play-next');
  const lyricsContainer = document.getElementById('lyrics-container');
  const audioPlayer = document.getElementById('audio-player');

  let fontScale = 1;
  let letterSpacing = 0;
  let currentTrack = 0;

  if (btnAcess) {
    btnAcess.addEventListener('click', () => {
      btnAcess.classList.toggle('rotacao-botao');
      menuAcess.classList.toggle('apresenta-lista');
    });
  }

  if (btnDark) {
    btnDark.addEventListener('click', () => {
      document.body.classList.toggle('dark-mode');
    });
  }

  if (btnContrast) {
    btnContrast.addEventListener('click', () => {
      document.body.classList.toggle('high-contrast');
    });
  }

  if (btnIncreaseFont) {
    btnIncreaseFont.addEventListener('click', () => {
      fontScale = Math.min(fontScale + 0.1, 2);
      document.body.style.fontSize = `${fontScale}rem`;
    });
  }

  if (btnDecreaseFont) {
    btnDecreaseFont.addEventListener('click', () => {
      fontScale = Math.max(fontScale - 0.1, 0.8);
      document.body.style.fontSize = `${fontScale}rem`;
    });
  }

  if (btnIncreaseSpacing) {
    btnIncreaseSpacing.addEventListener('click', () => {
      letterSpacing = Math.min(letterSpacing + 0.05, 0.5);
      document.body.style.letterSpacing = `${letterSpacing}em`;
    });
  }

  if (btnDecreaseSpacing) {
    btnDecreaseSpacing.addEventListener('click', () => {
      letterSpacing = Math.max(letterSpacing - 0.05, 0);
      document.body.style.letterSpacing = `${letterSpacing}em`;
    });
  }

  if (btnLoadLyric) {
    btnLoadLyric.addEventListener('click', () => {
      const index = Math.floor(Math.random() * lyrics.length);
      lyricsContainer.textContent = lyrics[index];
    });
  }

  if (audioPlayer && btnNextTrack) {
    audioPlayer.src = tracks[currentTrack];

    btnNextTrack.addEventListener('click', () => {
      currentTrack = (currentTrack + 1) % tracks.length;
      audioPlayer.src = tracks[currentTrack];
      audioPlayer.play();
    });
  }
});
