// ---------- PLAYER / MÚSICA ----------
const bgMusic = document.getElementById('bgMusic');
const playPauseBtn = document.getElementById('playPauseBtn');
const volumeSlider = document.getElementById('volumeSlider');
const nextBtn = document.getElementById('nextBtn');
const musicTitle = document.getElementById('musicTitle');
const musicArtist = document.getElementById('musicArtist');

const playlist = [
  {
    src: "../audio/take.mp3",
    title: "I'll Take Care Of You",
    artist: "Tyler the Creator"
  },
  {
    src: "../audio/photograph.mp3",
    title: "Photograph",
    artist: "Ed Sheeran"
  },
  {
    src: "../audio/die.mp3",
    title: "Die With a Smile",
    artist: "Lady Gaga, Bruno Mars"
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

// ---------- TELINHA DE PARABÉNS + CONFETE ----------
const congratsOverlay = document.getElementById('congratsOverlay');
const congratsMessage = document.getElementById('congratsMessage');
const congratsCloseBtn = document.getElementById('congratsCloseBtn');
const congratsOkBtn = document.getElementById('congratsOkBtn');
const confettiContainer = document.getElementById('confettiContainer');

function createConfettiPiece() {
  if (!confettiContainer) return;

  const colors = ["#ffd7f2", "#ffe392", "#b388ff", "#ff8a80", "#81d4fa"];

  const piece = document.createElement('div');
  piece.classList.add('confetti-piece');

  piece.style.left = Math.random() * 100 + "%";

  const duration = 2 + Math.random() * 2;
  piece.style.animationDuration = duration + "s";

  piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];

  confettiContainer.appendChild(piece);

  setTimeout(() => {
    piece.remove();
  }, duration * 1000);
}

let confettiIntervalId = null;

function startConfetti() {
  if (!confettiContainer) return;
  confettiContainer.innerHTML = "";

  for (let i = 0; i < 35; i++) {
    createConfettiPiece();
  }

  confettiIntervalId = setInterval(() => {
    createConfettiPiece();
  }, 200);
}

function stopConfetti() {
  if (confettiIntervalId) {
    clearInterval(confettiIntervalId);
    confettiIntervalId = null;
  }
  if (confettiContainer) {
    confettiContainer.innerHTML = "";
  }
}

function openCongrats(message) {
  if (message) {
    congratsMessage.textContent = message;
  }
  congratsOverlay.classList.add('show');
  startConfetti();
}

function closeCongrats() {
  congratsOverlay.classList.remove('show');
  stopConfetti();
}

if (congratsCloseBtn && congratsOkBtn) {
  congratsCloseBtn.addEventListener('click', closeCongrats);
  congratsOkBtn.addEventListener('click', closeCongrats);
}

// ---------- QUIZ ----------
const questions = [
  {
    question: "Qual a nossa lanchonete favorita? 🥤",
    options: ["DanDog", "SmashBurguer", "Johnny Rockets", "McDonalds"],
    correctIndex: 1
  },
  {
    question: "Qual foi o dia do nosso primeiro encontro? 👩🏻‍❤️‍💋‍👨🏽",
    options: ["02/06/2025", "06/04/2025", "02/05/2025", "24/05/2025"],
    correctIndex: 2
  },
  {
    question: "Nossa primeira viagem juntos foi para...",
    options: ["Piauí", "Pernambuco", "Praia Bertioga", "Rio de Janeiro"],
    correctIndex: 3
  },
  {
    question: "Qual foi o primeiro filme que assistimos no cinema? 🍿",
    options: ["Karatê Kid: Lendas", "Missão: Impossível - O Acerto Final", "Como Treinar o seu Dragão", "Quarteto Fantástico: Primeiros Passos"],
    correctIndex: 0
  },
  {
    question: "Qual o jogo que eu mais jogo no celular? 🎮",
    options: ["Fifa Mobile", "8 Ball Poll", "Call Of Duty Mobile", "Clash Royale"],
    correctIndex: 3
  },
  {
    question: "Qual o nome do jogo que jogávamos juntos no celular? 📱",
    options: [ "Couple Tree", "Lovify", "It Takes Two", "Kyupid: Tarefas e Casais"],
    correctIndex: 0
  },
  {
    question: "Qual foi o primeiro presente que eu te dei? 🎁",
    options: ["Flores", "Caixa Misteriosa", "3 blusinhas", "Fone Bluetooth"],
    correctIndex: 1
  },
  {
    question: "Para qual time eu torço? ⚽",
    options: ["Corinthians", "Santos", "Palmeiras", "São Paulo"],
    correctIndex: 1
  },
  {
    question: "Marque a alternativa que está o nome de duas tias minhas.👩🏽 👩🏻",
    options: ["Eloise e Tânia", "Tainá e Elisa", "Eloisa e Taís", "Tânia e Eloisa"],
    correctIndex: 3
  },
  {
    question: "Qual o primeiro nome da minha mãe? 👩🏻",
    options: ["Janderleia","Jarlene","Jandirlene","Janderliny"],
    correctIndex: 2
  },
  {
    question: "Qual primeiro nome do meu pai? 👨🏾",
    options: ["Edevaldo", "Everaldo", "Edionaldo", "Eronaldo"],
    correctIndex: 0
  },
  {
    question: "Qual foi o primeiro shopping que fomos juntos? 🏢",
    options: ["Bourbon", "Tietê Plaza","Parque da Cidade","União (Osasco)"],
    correctIndex: 0
  },
  {
    question: "Qual meu filme favorito? 🎥",
    options: ["Bastardos Inglórios", "A Origem", "A Ilha do medo", "Parasita"],
    correctIndex: 2
  },
  {
    question: "Em qual setor eu trabalho na JBS? 🥩",
    options: ["PCA","Plataforma","Estoque","Devolução"],
    correctIndex: 3
  },
  {
    question: "Que dia eu nasci? 🧐",
    options: ["23/11/2005","23/11/2003","22/11/2005","23/11/2004"],
    correctIndex: 3
  },
  {
    question: "Qual curso estou fazendo? 👨🏽‍💻",
    options: ["Téc. Redes de computadores", "Téc. Informática", "Tec. Análise e Desenvolvimento de Sistemas", "Téc. Sistemas para Internet"],
    correctIndex: 2
  },
  {
    question: "Quem é meu líder na JBS? (Armazém) 👷🏼‍♂️",
    options: ["Fábiola","Bento","Silvio","Nilson"],
    correctIndex: 1
  },
  {
    question: "Onde buscamos nossas alianças? 💍",
    options: ["Tatuapé","Itaquera","Campo Limpo","Osasco"],
    correctIndex: 0
  },
  {
    question: "Qual o nome da exposição que a gente visitou? 🖼️",
    options: ["Titanic: Uma Viagem Imersiva","Cosmontanhas: Uma Jornada Entre o Céu e a Terra","Michelangelo: O Mestre da Capela Sistina", "Uma Viagem Imersiva Extraordinária: Júlio Verne 200"],
    correctIndex: 3
  },
  {
    question: "Marque dois jogos que jogamos juntos no meu videogame. 🎮",
    options: ["Hogwarts:Legacy & 8 Ball Pool ","Gang Beasts & Mukiz:Jogo de Música","It Takes Two & Overcooked 2","Fall Guys & Overcooked 1"],
    correctIndex: 2
  }
];

const totalQuestions = questions.length;

// elementos do quiz
const quizQuestionIndex = document.getElementById('quizQuestionIndex');
const quizQuestionTotal = document.getElementById('quizQuestionTotal');
const quizQuestionText = document.getElementById('quizQuestionText');
const quizOptionsContainer = document.getElementById('quizOptions');
const quizNextBtn = document.getElementById('quizNextBtn');
const quizRestartBtn = document.getElementById('quizRestartBtn');
const quizResultText = document.getElementById('quizResultText');

quizQuestionTotal.textContent = totalQuestions;

let currentQuestionIndex = 0;
let score = 0;
let selectedOptionIndex = null;
let showingFeedback = false;

function renderQuestion() {
  const q = questions[currentQuestionIndex];
  quizQuestionIndex.textContent = currentQuestionIndex + 1;
  quizQuestionText.textContent = q.question;
  quizResultText.textContent = "";
  selectedOptionIndex = null;
  showingFeedback = false;

  quizOptionsContainer.innerHTML = "";

  q.options.forEach((opt, index) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-option-btn';
    btn.textContent = opt;
    btn.addEventListener('click', () => {
      selectedOptionIndex = index;
      document
        .querySelectorAll('.quiz-option-btn')
        .forEach(b => b.classList.remove('quiz-option-btn--selected'));
      btn.classList.add('quiz-option-btn--selected');
    });
    quizOptionsContainer.appendChild(btn);
  });

  quizNextBtn.textContent =
    currentQuestionIndex === totalQuestions - 1 ? "Ver resultado" : "Próxima pergunta";
}

function showResult() {
  const porcentagem = Math.round((score / totalQuestions) * 100);
  let mensagem;

  if (porcentagem >= 90) {
    mensagem = `Você acertou ${score} de ${totalQuestions} (${porcentagem}%). Parabénssss!!! você lembra de cada pedacinho da nossa história 💓`;
  } else if (porcentagem >= 70) {
    mensagem = `Você acertou ${score} de ${totalQuestions} (${porcentagem}%). Você foi muito bem! Mas acho que dá pra fazer melhor não acha? 😏`;
  } else {
    mensagem = `Você acertou ${score} de ${totalQuestions} (${porcentagem}%).  O Tony te atrapalhou né? tenho CERTEZA! Tenta de novo 😤`;
  }

  quizResultText.textContent = mensagem;

  openCongrats("Você terminou o quiz! Obrigado por responder tudo comigo, buxexuda. 💜");
}

quizNextBtn.addEventListener('click', () => {
  const q = questions[currentQuestionIndex];

  if (!showingFeedback) {
    if (selectedOptionIndex === null) {
      quizResultText.textContent = "Ei, Escolhe uma opção antes de continuar Buxexuda. 🧐";
      return;
    }

    const optionButtons = document.querySelectorAll('.quiz-option-btn');

    optionButtons[q.correctIndex].classList.add('quiz-option-btn--correct');

    if (selectedOptionIndex !== q.correctIndex) {
      optionButtons[selectedOptionIndex].classList.add('quiz-option-btn--wrong');
      quizResultText.textContent = "IIIIIh Essa não era a resposta certa, vamos refrescar essa memória aí hein, agora você já sabe buxexuda. 💜";
    } else {
      score++;
      quizResultText.textContent = "Acertouuuuu! Essa não tem como esquecer né? Vamos pra próxima! ✨";
    }

    optionButtons.forEach(btn => (btn.disabled = true));

    showingFeedback = true;
    quizNextBtn.textContent =
      currentQuestionIndex === totalQuestions - 1 ? "Ver resultado" : "Ir para a próxima";
    return;
  }

  showingFeedback = false;

  if (currentQuestionIndex < totalQuestions - 1) {
    currentQuestionIndex++;
    renderQuestion();
  } else {
    showResult();
    quizNextBtn.disabled = true;
  }
});

quizRestartBtn.addEventListener('click', () => {
  currentQuestionIndex = 0;
  score = 0;
  quizNextBtn.disabled = false;
  renderQuestion();
  quizResultText.textContent = "";
});

renderQuestion();

// ---------- JOGO DA MEMÓRIA ----------

const memoryImages = [
  "../img/memory/1.jpg",
  "../img/memory/2.jpg",    
  "../img/memory/3.jpg",
  "../img/memory/4.jpg",
  "../img/memory/5.jpg",
  "../img/memory/6.jpg",
  "../img/memory/7.jpg",
  "../img/memory/8.jpg",
  "../img/memory/9.jpg",
  "../img/memory/10.jpg",
  "../img/memory/11.jpg",
  "../img/memory/12.jpg",
  "../img/memory/13.jpg",
  "../img/memory/14.jpg",
  "../img/memory/15.jpg",
  "../img/memory/16.jpg",
  "../img/memory/17.jpg",
  "../img/memory/18.jpg",
  "../img/memory/19.jpg",
  "../img/memory/20.jpg",
  "../img/memory/21.jpg",
  "../img/memory/22.jpg",
  "../img/memory/23.jpg",
  "../img/memory/24.jpg",
  "../img/memory/25.jpg",
  "../img/memory/26.jpg",
  "../img/memory/27.jpg",
  "../img/memory/28.jpg",
  "../img/memory/29.jpg",
  "../img/memory/30.jpg",
  "../img/memory/31.jpg",
  "../img/memory/32.jpg"
];

const memoryGrid = document.getElementById('memoryGrid');
const memoryRestartBtn = document.getElementById('memoryRestartBtn');

const memoryMovesEl = document.getElementById('memoryMoves');
const memoryMatchesEl = document.getElementById('memoryMatches');
const memoryBestEl = document.getElementById('memoryBest');

let memoryCards = [];
let firstCard = null;
let secondCard = null;
let lockBoard = false;
let movesCount = 0;
let matchesCount = 0;

// ---------- RECORD POR JOGADAS ----------
const MEMORY_BEST_KEY = 'memoryBestMoves';

function loadMemoryBest() {
  const best = localStorage.getItem(MEMORY_BEST_KEY);
  if (best && memoryBestEl) {
    memoryBestEl.textContent = best;
  } else if (memoryBestEl) {
    memoryBestEl.textContent = "--";
  }
}

function updateMemoryBestIfNeeded() {
  const best = localStorage.getItem(MEMORY_BEST_KEY);
  if (best === null || movesCount < Number(best)) {
    localStorage.setItem(MEMORY_BEST_KEY, String(movesCount));
    if (memoryBestEl) {
      memoryBestEl.textContent = movesCount;
    }
    openCongrats(`Você completou o jogo da memória em ${movesCount} jogadas! NOVO RECORDE! 🧠🏆`);
  } else {
    openCongrats(`Você completou o jogo da memória em ${movesCount} jogadas! Recorde atual: ${best} jogadas. 🧩💜`);
  }
}

// embaralhar
function shuffle(array) {
  const arr = array.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function createMemoryDeck() {
  const pairs = memoryImages.concat(memoryImages); // 32 * 2 = 64
  const shuffled = shuffle(pairs);

  memoryGrid.innerHTML = "";
  memoryCards = [];
  firstCard = null;
  secondCard = null;
  lockBoard = false;
  movesCount = 0;
  matchesCount = 0;

  memoryMovesEl.textContent = movesCount;
  memoryMatchesEl.textContent = matchesCount;

  loadMemoryBest();

  shuffled.forEach((imgSrc, index) => {
    const card = document.createElement('div');
    card.className = 'memory-card';
    card.dataset.image = imgSrc;

    card.innerHTML = `
      <div class="memory-card-inner">
        <div class="memory-card-front">
          <img src="${imgSrc}" alt="Foto nossa ${index + 1}">
        </div>
        <div class="memory-card-back">
          💜
        </div>
      </div>
    `;

    card.addEventListener('click', () => handleCardClick(card));
    memoryGrid.appendChild(card);
    memoryCards.push(card);
  });
}

function handleCardClick(card) {
  if (lockBoard) return;
  if (card.classList.contains('flipped') || card.classList.contains('matched')) return;

  card.classList.add('flipped');

  if (!firstCard) {
    firstCard = card;
    return;
  }

  if (!secondCard) {
    secondCard = card;
    movesCount++;
    memoryMovesEl.textContent = movesCount;
    checkForMatch();
  }
}

function checkForMatch() {
  if (!firstCard || !secondCard) return;

  const isMatch = firstCard.dataset.image === secondCard.dataset.image;

  if (isMatch) {
    firstCard.classList.add('matched');
    secondCard.classList.add('matched');
    matchesCount++;
    memoryMatchesEl.textContent = matchesCount;

    if (matchesCount === 32) {
      updateMemoryBestIfNeeded();
    }

    resetTurn();
  } else {
    lockBoard = true;
    setTimeout(() => {
      firstCard.classList.remove('flipped');
      secondCard.classList.remove('flipped');
      resetTurn();
    }, 900);
  }
}

function resetTurn() {
  [firstCard, secondCard] = [null, null];
  lockBoard = false;
}

memoryRestartBtn.addEventListener('click', () => {
  createMemoryDeck();
});

createMemoryDeck();

// ---------- VOUCHERS VIRANDO ----------
const voucherCards = document.querySelectorAll('.voucher-card');

voucherCards.forEach(card => {
  card.addEventListener('click', () => {
    card.classList.toggle('voucher-flipped');
  });
});
