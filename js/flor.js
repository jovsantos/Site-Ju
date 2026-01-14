// flor.js

const tulip = document.querySelector('.tulip-wrapper');
const audio = document.getElementById('bgMusic');

let flowerShown = false;

// tempo aproximado em segundos onde começa a frase "That I should've bought you flowers"
const FLOWERS_TIME = 1.6; // ajuste ouvindo a música

if (audio && tulip) {
  audio.addEventListener('timeupdate', () => {
    if (!flowerShown && audio.currentTime >= FLOWERS_TIME) {
      flowerShown = true;
      tulip.classList.add('show-flower');   
    }
  });
}

// opcional: deixar a tulipa dar um pulinho se clicar
tulip.addEventListener('click', () => {
  tulip.classList.add('tulip-clicked');
  setTimeout(() => tulip.classList.remove('tulip-clicked'), 600);
});

// ---------- PLAYER / MÚSICA ----------
const bgMusic = document.getElementById('bgMusic');
const playPauseBtn = document.getElementById('playPauseBtn');
const volumeSlider = document.getElementById('volumeSlider');
const nextBtn = document.getElementById('nextBtn');
const musicTitle = document.getElementById('musicTitle');
const musicArtist = document.getElementById('musicArtist');

const playlist = [
  {
    src: "../audio/flower.mp3",
    title: "'When I Was Your Man",
    artist: "Bruno Mars"
  }
];

let currentTrackIndex = 0;

function loadTrack(play = false) {
  const track = playlist[currentTrackIndex];
  bgMusic.src = track.src;
  bgMusic.currentTime = 0;
  musicTitle.textContent = track.title;
  musicArtist.textContent = track.artist;

  if (play) {
    bgMusic.play().then(() => {
      playPauseBtn.textContent = "⏸";
    }).catch(() => {});
  }
}

loadTrack(false);
bgMusic.volume = parseFloat(volumeSlider.value);
loadTrack(true);

bgMusic.addEventListener('ended', () => {
  currentTrackIndex = (currentTrackIndex + 1) % playlist.length;
  loadTrack(true);
});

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

volumeSlider.addEventListener('input', () => {
  bgMusic.volume = parseFloat(volumeSlider.value);
});

nextBtn.addEventListener('click', () => {
  currentTrackIndex = (currentTrackIndex + 1) % playlist.length;
  loadTrack(true);
});