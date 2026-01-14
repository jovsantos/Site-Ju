function irParaNossoMundo() {
  // timeline também ficará dentro de /html
  window.location.href = "timeline.html";
}

// Corações flutuantes
function spawnHeart() {
  const heart = document.createElement('div');
  heart.className = 'heart';
  heart.style.left = (Math.random() * 80 + 10) + 'vw';
  heart.style.animationDuration = (Math.random() * 2 + 3.2) + 's';
  heart.style.opacity = (Math.random() * 0.4 + 0.5).toString();
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 5500);
}
setInterval(spawnHeart, 420);

// Envelope + playlist de músicas
const openLetterBtn = document.getElementById('openLetterBtn');
const envelopeScreen = document.getElementById('envelopeScreen');
const envelopeWrapper = document.getElementById('envelopeWrapper');
const mainCard = document.getElementById('mainCard');

const envelopeSound = document.getElementById('envelopeSound');
const bgMusic = document.getElementById('bgMusic');

// PLAYER
const playPauseBtn = document.getElementById('playPauseBtn');
const volumeSlider = document.getElementById('volumeSlider');
const nextBtn = document.getElementById('nextBtn');
const musicTitle = document.getElementById('musicTitle');
const musicArtist = document.getElementById('musicArtist');

// playlist (atualize nomes se mudar os arquivos)
const playlist = [
  {
    src: "../audio/mirrors.mp3",
    title: "Mirrors",
    artist: "Justin Timberlake"
  },
];
let currentTrackIndex = 0;

function applyTrackInfo() {
  const track = playlist[currentTrackIndex];
  bgMusic.src = track.src;
  bgMusic.currentTime = 0;
  musicTitle.textContent = track.title;
  musicArtist.textContent = track.artist;
}

function playCurrentTrack() {
  applyTrackInfo();
  bgMusic.play().then(() => {
    playPauseBtn.textContent = "⏸";
  }).catch(() => {});
}

// define a primeira música e volume baixo (sem tocar ainda)
applyTrackInfo();
bgMusic.volume = parseFloat(volumeSlider.value);

// quando termina, vai para a próxima
bgMusic.addEventListener('ended', () => {
  currentTrackIndex = (currentTrackIndex + 1) % playlist.length;
  playCurrentTrack();
});

// clique no envelope
openLetterBtn.addEventListener('click', () => {
  envelopeSound.currentTime = 0;
  envelopeSound.play().catch(() => {});

  envelopeWrapper.classList.add('envelope-open');

  setTimeout(() => {
    playCurrentTrack();
  }, 300);

  setTimeout(() => {
    envelopeScreen.classList.add('envelope-hide');
    mainCard.classList.remove('card-hidden');
    mainCard.classList.add('card-show');
  }, 1300);
});

// Play / Pause
playPauseBtn.addEventListener('click', () => {
  if (bgMusic.paused) {
    bgMusic.play().then(() => {
      playPauseBtn.textContent = "⏸";
    }).catch(() => {});
  } else {
    bgMusic.pause();
    playPauseBtn.textContent = "▶";
  }
});

// Volume
volumeSlider.addEventListener('input', () => {
  bgMusic.volume = parseFloat(volumeSlider.value);
});

// Pular música
nextBtn.addEventListener('click', () => {
  currentTrackIndex = (currentTrackIndex + 1) % playlist.length;
  playCurrentTrack();
});
