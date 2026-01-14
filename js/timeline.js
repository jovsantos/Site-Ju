// ---------- PLAYER / MÚSICA ----------
const bgMusic = document.getElementById('bgMusic');

const playPauseBtn = document.getElementById('playPauseBtn');
const volumeSlider = document.getElementById('volumeSlider');
const nextBtn = document.getElementById('nextBtn');
const musicTitle = document.getElementById('musicTitle');
const musicArtist = document.getElementById('musicArtist');

const playlist = [
  {
    src: "../audio/alianca.mp3",
    title: "Aliança",
    artist: "Tribalistas"
  },
  {
    src: "../audio/demais.mp3",
    title: "Te Amar Demais",
    artist: "Sodré"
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

// volume inicial
loadTrack(false);
bgMusic.volume = parseFloat(volumeSlider.value);

// toca ao entrar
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


// ---------- CONTADOR DE TEMPO JUNTOS ----------
const startDate = new Date(2025, 6, 20); // 20/07/2025

const yearsValue = document.getElementById('yearsValue');
const monthsValue = document.getElementById('monthsValue');
const daysValue = document.getElementById('daysValue');
const hoursValue = document.getElementById('hoursValue');
const minutesValue = document.getElementById('minutesValue');
const secondsValue = document.getElementById('secondsValue');
const fullDaysText = document.getElementById('fullDaysText');

function updateTimer() {
  const now = new Date();
  let diffMs = now - startDate;
  if (diffMs < 0) diffMs = 0;

  const totalSeconds = Math.floor(diffMs / 1000);
  const totalMinutes = Math.floor(totalSeconds / 60);
  const totalHours = Math.floor(totalMinutes / 60);
  const totalDays = Math.floor(totalHours / 24);

  let years = Math.floor(totalDays / 365);
  let months = Math.floor((totalDays % 365) / 30);
  let days = totalDays - years * 365 - months * 30;

  const hours = totalHours % 24;
  const minutes = totalMinutes % 60;
  const seconds = totalSeconds % 60;

  yearsValue.textContent = years;
  monthsValue.textContent = months;
  daysValue.textContent = days;
  hoursValue.textContent = hours;
  minutesValue.textContent = minutes;
  secondsValue.textContent = seconds;

  fullDaysText.textContent =
    `Já se passaram aproximadamente ${totalDays} dias desde o começo da nossa história. Passou rápido né? 😁`;
}

updateTimer();
setInterval(updateTimer, 1000);


// ---------- BODAS ----------
const bodasData = [
  1, 2, 3, 4, 5,
  6, 7, 8, 9, 10,
  11, 12, 13, 14, 15,
  16, 17, 18, 19, 20,
  25, 30, 35, 40, 45,
  50, 55, 60, 65, 70,
  75, 80, 85, 90, 95, 100
];

const bodasInfoMap = {
  1:  { name: "Bodas de Papel",        color: "paper",      meaning: "O começo delicado, onde cada página da história ainda está sendo escrita." },
  2:  { name: "Bodas de Algodão",      color: "cotton",     meaning: "A fase macia e aconchegante, em que o relacionamento ganha conforto." },
  3:  { name: "Bodas de Trigo",        color: "wheat",      meaning: "Prosperidade e colheita de tudo o que foi plantado juntos." },
  4:  { name: "Bodas de Flores",       color: "flowers",    meaning: "Um amor que floresce, cheio de cores, cheiros e delicadeza." },
  5:  { name: "Bodas de Madeira",      color: "wood-light", meaning: "As raízes se aprofundam e o relacionamento se torna mais firme." },
  6:  { name: "Bodas de Perfume",      color: "perfume",    meaning: "Os pequenos gestos e detalhes deixam o amor com um perfume único." },
  7:  { name: "Bodas de Lã",           color: "wool",       meaning: "Calor, aconchego e cuidado em cada detalhe." },
  8:  { name: "Bodas de Barro",        color: "clay",       meaning: "Algo moldado com carinho, que precisa de cuidado para não quebrar." },
  9:  { name: "Bodas de Vime",         color: "wicker",     meaning: "Flexível e forte, como quem se adapta e continua junto." },
  10: { name: "Bodas de Estanho",      color: "tin",        meaning: "Durabilidade e proteção, simbolizando um amor que resiste." },
  11: { name: "Bodas de Aço",          color: "steel",      meaning: "Um laço firme, difícil de quebrar, construído com muita parceria." },
  12: { name: "Bodas de Ônix",         color: "onyx",       meaning: "Profundidade e proteção contra tudo que não faz bem." },
  13: { name: "Bodas de Linho",        color: "linen",      meaning: "Simplicidade elegante, leve e natural." },
  14: { name: "Bodas de Marfim",       color: "ivory",      meaning: "Raro e precioso, representando a importância da história de vocês." },
  15: { name: "Bodas de Cristal",      color: "crystal",    meaning: "Transparência e confiança total, onde tudo é claro entre vocês." },
  16: { name: "Bodas de Safira",       color: "sapphire",   meaning: "Um amor leal, profundo e muito valioso." },
  17: { name: "Bodas de Rosa",         color: "rose",       meaning: "Beleza com espinhos, lembrando que o cuidado é essencial." },
  18: { name: "Bodas de Turquesa",     color: "turquoise",  meaning: "Calma e equilíbrio, um amor que traz paz para o dia a dia." },
  19: { name: "Bodas de Água Marinha", color: "aquamarine", meaning: "Um amor que lembra o mar: profundo, calmo e cheio de mistérios bonitos." },
  20: { name: "Bodas de Porcelana",    color: "porcelain",  meaning: "Delicado e valioso, merece ser cuidado com todo carinho do mundo." },
  25: { name: "Bodas de Prata",        color: "silver",     meaning: "Uma união nobre, brilhante e cheia de história compartilhada." },
  30: { name: "Bodas de Pérola",       color: "pearl",      meaning: "Tesouros que surgem com o tempo, como cada lembrança a dois." },
  35: { name: "Bodas de Coral",        color: "coral",      meaning: "Beleza que nasce da profundidade, construída pouco a pouco." },
  40: { name: "Bodas de Esmeralda",    color: "emerald",    meaning: "Amor verde, cheio de vida, renovação e esperança." },
  45: { name: "Bodas de Rubi",         color: "ruby",       meaning: "Paixão amadurecida, intensa e cheia de significado." },
  50: { name: "Bodas de Ouro",         color: "gold",       meaning: "Brilho, valor e uma vida inteira de parceria lado a lado." },
  55: { name: "Bodas de Ametista",     color: "amethyst",   meaning: "Sabedoria e espiritualidade, um amor que inspira." },
  60: { name: "Bodas de Diamante",     color: "diamond",    meaning: "Quase inquebrável, lapidado pelo tempo e pelas vivências." },
  65: { name: "Bodas de Platina",      color: "platinum",   meaning: "Força, nobreza e estabilidade total da união." },
  70: { name: "Bodas de Vinho",        color: "wine",       meaning: "Quanto mais o tempo passa, mais intenso e especial fica." },
  75: { name: "Bodas de Brilhante",    color: "bright",     meaning: "Uma luz que continua acesa, iluminando gerações." },
  80: { name: "Bodas de Carvalho",     color: "oak",        meaning: "Raízes profundas e tronco forte: quase impossível derrubar." },
  85: { name: "Bodas de Girassol",     color: "sunflower",  meaning: "Um amor que sempre encontra o lado claro, como quem busca o sol." },
  90: { name: "Bodas de Álamo",        color: "aspen",      meaning: "Altura, firmeza e história de longa data." },
  95: { name: "Bodas de Sândalo",      color: "sandal",     meaning: "Perfume que fica, como a lembrança da vida em comum." },
  100:{ name: "Bodas de Jequitibá",    color: "jequitiba",  meaning: "Um amor gigante e histórico, que atravessa o tempo inteiro." }
};

const bodasSlider = document.getElementById('bodasSlider');
const slider = bodasSlider;

function buildBodas() {
  const now = new Date();

  bodasData.forEach(years => {
    const bodaDate = new Date(startDate);
    bodaDate.setFullYear(startDate.getFullYear() + years);

    const diffMs = bodaDate - now;
    const totalDays = Math.max(0, Math.floor(diffMs / (1000 * 60 * 60 * 24)));
    const diffText = diffMs <= 0
      ? "Essa boda já chegou (ou está pertinho)!"
      : `${totalDays} dia${totalDays !== 1 ? "s" : ""} para completar`;

    const info = bodasInfoMap[years] || {
      name: `Bodas de ${years} anos`,
      color: "default",
      meaning: "Uma etapa especial da nossa história juntos."
    };

    const card = document.createElement('article');
    card.className = 'boda-card';
    card.dataset.meaning = info.meaning;

    // escolhe qual arquivo de imagem usar
    const imageFile = years === 1
      ? "1.svg"              // bodas de papel (1 ano)
      : `${years}.svg`;      // as outras bodas (2.svg, 3.svg, ...)

    card.innerHTML = `
      <div class="boda-chip">${years} ano${years > 1 ? "s" : ""}</div>

      <div class="boda-circle boda-circle--${info.color}">
        <div class="boda-image-wrapper">
          <img src="../img/bodas/${imageFile}" alt="${info.name}">
        </div>
      </div>

      <p class="boda-name">${info.name}</p>
      <p class="boda-days">${diffText}</p>

      <button class="boda-meaning-btn" type="button">significado</button>
      <p class="boda-meaning-text"></p>
    `;

    bodasSlider.appendChild(card);
  });
}

buildBodas();
slider.scrollLeft = 0;   // garante que começa na boda de 1 ano

// texto de significado embaixo
bodasSlider.addEventListener('click', (e) => {
  const btn = e.target.closest('.boda-meaning-btn');
  if (!btn) return;

  const card = btn.closest('.boda-card');
  if (!card) return;

  const meaning = card.dataset.meaning || "Essa boda é mais um capítulo especial da nossa história.";
  const textEl = card.querySelector('.boda-meaning-text');
  if (!textEl) return;

  if (textEl.textContent.trim()) {
    textEl.textContent = "";
  } else {
    textEl.textContent = meaning;
  }
});


// ---------- DRAG ----------
let isDown = false;
let startX;
let scrollLeft;

slider.addEventListener('mousedown', (e) => {
  isDown = true;
  slider.classList.add('dragging');
  startX = e.pageX - slider.offsetLeft;
  scrollLeft = slider.scrollLeft;
});

window.addEventListener('mouseup', () => {
  isDown = false;
  slider.classList.remove('dragging');
});

slider.addEventListener('mouseleave', () => {
  isDown = false;
  slider.classList.remove('dragging');
});

slider.addEventListener('mousemove', (e) => {
  if (!isDown) return;
  e.preventDefault();
  const x = e.pageX - slider.offsetLeft;
  const walk = (x - startX) * 1.8;
  slider.scrollLeft = scrollLeft - walk;
});


// ---------- FOCO NO CARD CENTRAL ----------
function updateActiveBoda() {
  const cards = slider.querySelectorAll('.boda-card');
  if (!cards.length) return;

  const sliderRect = slider.getBoundingClientRect();
  const center = sliderRect.left + sliderRect.width / 2;

  let closest = null;
  let closestDist = Infinity;

  cards.forEach(card => {
    const rect = card.getBoundingClientRect();
    const c = rect.left + rect.width / 2;
    const dist = Math.abs(c - center);
    if (dist < closestDist) {
      closestDist = dist;
      closest = card;
    }
  });

  cards.forEach(c => c.classList.remove('active'));
  if (closest) closest.classList.add('active');
}

slider.addEventListener('scroll', () => {
  window.requestAnimationFrame(updateActiveBoda);
});

// ativa foco logo que a página carrega
updateActiveBoda();


// ---------- LIGHTBOX DAS FOTOS DA TIMELINE ----------
const lightbox = document.getElementById('photoLightbox');
const lightboxImg = document.getElementById('photoLightboxImg');

document.querySelectorAll('.event-photo img').forEach(img => {
  img.addEventListener('click', () => {
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt || '';
    lightbox.classList.add('show');
  });
});

// fecha ao clicar fora ou na própria imagem
lightbox.addEventListener('click', () => {
  lightbox.classList.remove('show');
});
