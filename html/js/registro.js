
// ==========================================
// SIMULAÇÃO DE CÓDIGOS EM MOVIMENTO
// ==========================================

const canvas = document.getElementById('codeRain');
const ctx = canvas.getContext('2d');

const glyphs = 'アカサタナハマヤラワ0123456789ABCDEF{}[]<>/\\';

let columns = [];
let fontSize = 14;
let animationFrame;

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  canvas.width = Math.floor(window.innerWidth * dpr);
  canvas.height = Math.floor(window.innerHeight * dpr);

  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  fontSize = window.innerWidth < 600 ? 12 : 14;

  columns = Array(
    Math.ceil(window.innerWidth / fontSize)
  ).fill(0).map(() => Math.random() * -80);
}

function drawCodeRain() {
  ctx.fillStyle = 'rgba(3, 8, 6, 0.085)';
  ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);

  ctx.font = `${fontSize}px "DM Mono", monospace`;
  ctx.fillStyle = '#56d879';

  columns.forEach((y, index) => {
    const char = glyphs[
      Math.floor(Math.random() * glyphs.length)
    ];

    ctx.fillText(char, index * fontSize, y * fontSize);

    if (
      y * fontSize > window.innerHeight &&
      Math.random() > 0.975
    ) {
      columns[index] = 0;
    } else {
      columns[index] += 0.42 + Math.random() * 0.28;
    }
  });

  animationFrame = requestAnimationFrame(drawCodeRain);
}

resizeCanvas();

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  drawCodeRain();
}

window.addEventListener('resize', resizeCanvas);


// ==========================================
// CONFIGURAÇÃO DA CONTAGEM REGRESSIVA
// ==========================================

// DATA OFICIAL DE LIBERAÇÃO
const RELEASE_DATE = new Date('2027-02-20T00:00:00-03:00');

// MODO DE TESTE
// Para ativar, adicione ?teste=liberacao ao endereço.
const TEST_MODE =
  new URLSearchParams(window.location.search).get('teste') === 'liberacao';

// ENDEREÇO TEMPORÁRIO PARA TESTAR O QR CODE
const TEST_INSTALL_URL = 'https://mundo-ju-jo.vercel.app/index.html';

// ENDEREÇO DEFINITIVO DO APK
// Será preenchido quando o aplicativo estiver publicado.
const INSTALL_URL = '';


// ==========================================
// ELEMENTOS HTML
// ==========================================

const el = {
  days: document.getElementById('days'),
  hours: document.getElementById('hours'),
  minutes: document.getElementById('minutes'),
  seconds: document.getElementById('seconds'),

  status: document.getElementById('statusLabel'),
  countdown: document.getElementById('countdown'),

  unlockPanel: document.getElementById('unlockPanel'),
  unlockText: document.getElementById('unlockText'),

  qrFrame: document.getElementById('qrFrame'),
  qrCode: document.getElementById('qrCode'),

  downloadLink: document.getElementById('downloadLink')
};


// ==========================================
// FUNÇÕES DO CONTADOR
// ==========================================

const pad = value => String(value).padStart(2, '0');

let pageUnlocked = false;

function unlockPage() {
  if (pageUnlocked) return;

  pageUnlocked = true;

  el.status.textContent = 'PROTOCOLO CONCLUÍDO';

  el.countdown.hidden = true;
  el.unlockPanel.hidden = false;

  const url = TEST_MODE
    ? TEST_INSTALL_URL
    : INSTALL_URL.trim();

  if (url) {
    el.qrCode.src =
      `https://api.qrserver.com/v1/create-qr-code/?size=360x360&data=${encodeURIComponent(url)}`;

    el.qrFrame.hidden = false;

    el.downloadLink.href = url;
    el.downloadLink.hidden = false;

    el.unlockText.textContent = TEST_MODE
      ? 'MODO DE TESTE: escaneie o código para verificar o acesso.'
      : 'Escaneie o código para acessar a instalação.';

    if (TEST_MODE) {
      el.downloadLink.textContent = 'TESTAR ACESSO';
    }

  } else {
    el.unlockText.textContent =
      'O prazo terminou. O endereço de instalação será conectado aqui quando o aplicativo estiver pronto.';
  }
}

function updateCountdown() {

  // LIBERAÇÃO IMEDIATA NO MODO DE TESTE
  if (TEST_MODE) {
    unlockPage();
    return;
  }

  // CONTAGEM REGRESSIVA OFICIAL
  const remaining = RELEASE_DATE.getTime() - Date.now();

  if (remaining <= 0) {
    unlockPage();
    return;
  }

  const total = Math.floor(remaining / 1000);

  const days = Math.floor(total / 86400);
  const hours = Math.floor((total % 86400) / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;

  el.days.textContent = pad(days);
  el.hours.textContent = pad(hours);
  el.minutes.textContent = pad(minutes);
  el.seconds.textContent = pad(seconds);
}


// ==========================================
// TERMINAL COM DIGITAÇÃO AUTOMÁTICA
// ==========================================

const consoleLines = document.getElementById('consoleLines');

const terminalMessages = [
  { text: '[SYSTEM] Inicializando ambiente...', type: 'normal' },
  { text: '[NETWORK] Verificando conexão...', type: 'normal' },
  { text: '[ACCESS] Consultando registros disponíveis...', type: 'normal' },
  { text: '[WARNING] Um arquivo foi localizado.', type: 'warning' },
  { text: '[SEARCH] Arquivo 20-02-2027 encontrado.', type: 'normal' },
  { text: '[SECURITY] Identidade do operador: DESCONHECIDA.', type: 'warning' },
  { text: '[ERROR] Permissão insuficiente.', type: 'error' },
  { text: '[ACCESS] Acesso ao conteúdo: NEGADO.', type: 'error' },
  { text: '[SYSTEM] Identificando origem do arquivo...', type: 'normal' },
  { text: '[PROTOCOL] Protocolo final: AGUARDANDO.', type: 'warning' },
  { text: '[DATA] Informações temporariamente bloqueadas.', type: 'warning' },
  { text: '[SECURITY] Integridade dos dados confirmada.', type: 'normal' },
  { text: '[SYSTEM] Sincronizando dados...', type: 'normal' },
  { text: '[STATUS] Aguardando próxima sincronização...', type: 'normal' }
];

let messageIndex = 0;
let activeCursor = null;


// ==========================================
// CURSOR PISCANDO
// ==========================================

const cursorStyle = document.createElement('style');

cursorStyle.textContent = `
  .terminal-cursor {
    display: inline-block;
    color: #56d879;
    margin-left: 3px;
    animation: cursorBlink 0.8s steps(2, start) infinite;
  }

  @keyframes cursorBlink {
    to {
      visibility: hidden;
    }
  }
`;

document.head.appendChild(cursorStyle);


// ==========================================
// RELÓGIO DO SISTEMA
// ==========================================

const syncStatus = document.createElement('div');

syncStatus.style.cssText = `
  color: #56d879;
  font-family: "DM Mono", monospace;
  font-size: 11px;
  opacity: 0.75;
  margin-top: 12px;
  letter-spacing: 1px;
`;

syncStatus.textContent = 'SYSTEM TIME: --:--:--';

consoleLines.insertAdjacentElement('afterend', syncStatus);

function updateSystemTime() {
  const now = new Date();

  const time = now.toLocaleTimeString('pt-BR', {
    timeZone: 'America/Sao_Paulo',
    hour12: false
  });

  syncStatus.textContent = `SYSTEM TIME: ${time}`;
}

updateSystemTime();
setInterval(updateSystemTime, 1000);


// ==========================================
// EFEITO DE DIGITAÇÃO
// ==========================================

function addTerminalMessage() {
  if (activeCursor) {
    activeCursor.remove();
    activeCursor = null;
  }

  if (messageIndex >= terminalMessages.length) {
    messageIndex = 0;
    consoleLines.innerHTML = '';
  }

  const message = terminalMessages[messageIndex];

  const line = document.createElement('p');
  const content = document.createElement('span');
  const cursor = document.createElement('span');

  cursor.className = 'terminal-cursor';
  cursor.textContent = '▌';

  if (message.type === 'warning') {
    content.style.color = '#d5ff83';
  }

  if (message.type === 'error') {
    content.style.color = '#ff7777';
  }

  line.appendChild(content);
  line.appendChild(cursor);

  consoleLines.appendChild(line);

  activeCursor = cursor;

  while (consoleLines.children.length > 5) {
    consoleLines.removeChild(consoleLines.firstElementChild);
  }

  // Digita uma letra por vez.
  let characterIndex = 0;

  function typeCharacter() {
    if (characterIndex < message.text.length) {
      content.textContent += message.text.charAt(characterIndex);

      characterIndex++;

      setTimeout(typeCharacter, 35);
    } else {
      // Aguarda antes de mostrar a próxima mensagem.
      messageIndex++;

      setTimeout(addTerminalMessage, 2000);
    }
  }

  typeCharacter();
}


// ==========================================
// INICIALIZAÇÃO
// ==========================================

updateCountdown();

setInterval(updateCountdown, 1000);

// Primeira mensagem após carregar a página.
setTimeout(addTerminalMessage, 1000);
