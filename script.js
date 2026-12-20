// ============================================================
// BANCO DE DISPOSITIVOS (todos os itens automatizáveis)
// ============================================================
const DEVICES = {
  // --- SALA ---
  'luz-sala':      { name: 'Luz da Sala',        room: 'Sala',      icon: '💡', type: 'luz' },
  'tv-sala':       { name: 'TV da Sala',          room: 'Sala',      icon: '📺', type: 'tela' },
  'ar-sala':       { name: 'Ar-condicionado',     room: 'Sala',      icon: '❄️', type: 'ar' },
  'cortina-sala':  { name: 'Cortina da Sala',     room: 'Sala',      icon: '🪟', type: 'cortina' },

  // --- COZINHA ---
  'luz-cozinha':   { name: 'Luz da Cozinha',      room: 'Cozinha',   icon: '💡', type: 'luz' },
  'microondas':    { name: 'Micro-ondas',         room: 'Cozinha',   icon: '🍱', type: 'eletro' },
  'geladeira':     { name: 'Geladeira',           room: 'Cozinha',   icon: '🧊', type: 'eletro' },
  'cafeteira':     { name: 'Cafeteira',           room: 'Cozinha',   icon: '☕', type: 'eletro' },
  'fogao':         { name: 'Fogão',               room: 'Cozinha',   icon: '🔥', type: 'eletro' },
  'coifa':         { name: 'Coifa',               room: 'Cozinha',   icon: '🌬️', type: 'eletro' },
  'torneira':      { name: 'Torneira',            room: 'Cozinha',   icon: '🚰', type: 'agua' },

  // --- QUARTO ---
  'luz-quarto':    { name: 'Luz do Quarto',       room: 'Quarto',    icon: '💡', type: 'luz' },
  'ar-quarto':     { name: 'Ar do Quarto',        room: 'Quarto',    icon: '❄️', type: 'ar' },
  'cortina-quarto':{ name: 'Cortina do Quarto',   room: 'Quarto',    icon: '🪟', type: 'cortina' },
  'tv-quarto':     { name: 'TV do Quarto',        room: 'Quarto',    icon: '📺', type: 'tela' },
  'abajur':        { name: 'Abajur',              room: 'Quarto',    icon: '🪔', type: 'luz' },

  // --- BANHEIRO ---
  'luz-banheiro':  { name: 'Luz do Banheiro',     room: 'Banheiro',  icon: '💡', type: 'luz' },
  'chuveiro':      { name: 'Chuveiro',            room: 'Banheiro',  icon: '🚿', type: 'agua' },
  'torneira-banh': { name: 'Torneira do Banheiro',room: 'Banheiro',  icon: '🚰', type: 'agua' },
  'espelho':       { name: 'Espelho LED',         room: 'Banheiro',  icon: '🪞', type: 'luz' },

  // --- GARAGEM ---
  'luz-garagem':   { name: 'Luz da Garagem',      room: 'Garagem',   icon: '💡', type: 'luz' },
  'portao':        { name: 'Portão Eletrônico',   room: 'Garagem',   icon: '🚪', type: 'porta' },
  'carregador':    { name: 'Carregador EV',       room: 'Garagem',   icon: '🔌', type: 'eletro' },
};

// Estado atual de cada dispositivo
const state = {};
Object.keys(DEVICES).forEach(id => state[id] = false);

// ============================================================
// TOGGLE DE DISPOSITIVO
// ============================================================
function toggleDevice(id, force) {
  if (!DEVICES[id]) return;
  state[id] = (force !== undefined) ? force : !state[id];
  updateVisual(id);
  updateCard(id);
  showToast(`${DEVICES[id].icon} ${DEVICES[id].name} ${state[id] ? 'LIGADO' : 'DESLIGADO'}`);
}

function updateVisual(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.toggle('on', state[id]);
}

function updateCard(id) {
  const card = document.querySelector(`.device-card[data-id="${id}"]`);
  if (!card) return;
  card.classList.toggle('active', state[id]);
  const sw = card.querySelector('.switch');
  if (sw) sw.classList.toggle('on', state[id]);
}

// ============================================================
// RENDERIZA LISTA DE CONTROLES
// ============================================================
function renderDeviceList(filter = '') {
  const list = document.getElementById('deviceList');
  list.innerHTML = '';
  Object.entries(DEVICES).forEach(([id, dev]) => {
    if (filter && !dev.name.toLowerCase().includes(filter.toLowerCase()) &&
        !dev.room.toLowerCase().includes(filter.toLowerCase())) return;

    const card = document.createElement('div');
    card.className = 'device-card' + (state[id] ? ' active' : '');
    card.dataset.id = id;
    card.innerHTML = `
      <div class="info">
        <span class="name">${dev.icon} ${dev.name}</span>
        <span class="room">${dev.room}</span>
      </div>
      <div class="switch ${state[id] ? 'on' : ''}"></div>
    `;
    card.addEventListener('click', () => toggleDevice(id));
    list.appendChild(card);
  });
}

// ============================================================
// CLIQUES NO SVG
// ============================================================
document.querySelectorAll('#houseSvg .device').forEach(el => {
  el.addEventListener('click', () => {
    const id = el.dataset.device;
    toggleDevice(id);
  });
});

// ============================================================
// BUSCA
// ============================================================
document.getElementById('searchDevice').addEventListener('input', (e) => {
  renderDeviceList(e.target.value);
});

// ============================================================
// BOTÃO "TUDO DESLIGADO"
// ============================================================
document.getElementById('btnAllOff').addEventListener('click', () => {
  Object.keys(state).forEach(id => toggleDevice(id, false));
  showToast('⏻ Todos os dispositivos desligados');
});

// ============================================================
// TOAST
// ============================================================
let toastTimer;
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}

// ============================================================
// RELÓGIO
// ============================================================
function updateClock() {
  const now = new Date();
  document.getElementById('clock').textContent =
    now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
}
setInterval(updateClock, 1000);
updateClock();

// ============================================================
// COMANDO DE VOZ (Web Speech API)
// ============================================================
const btnVoice = document.getElementById('btnVoice');
const voiceModal = document.getElementById('voiceModal');
const voiceText = document.getElementById('voiceText');

let recognition;
if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  recognition = new SR();
  recognition.lang = 'pt-BR';
  recognition.continuous = false;
  recognition.interimResults = false;

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript.toLowerCase();
    voiceText.textContent = `Você disse: "${transcript}"`;
    processVoiceCommand(transcript);
    setTimeout(closeVoiceModal, 1200);
  };

  recognition.onerror = (e) => {
    voiceText.textContent = `Erro: ${e.error}`;
    setTimeout(closeVoiceModal, 1500);
  };

  recognition.onend = () => {
    btnVoice.classList.remove('listening');
  };
} else {
  btnVoice.disabled = true;
  btnVoice.textContent = '🎤 Voz não suportada';
}

btnVoice.addEventListener('click', () => {
  if (!recognition) return;
  voiceModal.classList.remove('hidden');
  voiceText.textContent = 'Diga: "acender luz da cozinha"';
  btnVoice.classList.add('listening');
  recognition.start();
});

document.getElementById('closeVoice').addEventListener('click', closeVoiceModal);
function closeVoiceModal() {
  voiceModal.classList.add('hidden');
  btnVoice.classList.remove('listening');
  try { recognition && recognition.stop(); } catch(e) {}
}

// ============================================================
// PROCESSADOR DE COMANDOS DE VOZ
// ============================================================
function processVoiceCommand(text) {
  // Comandos de ambiente (desligar tudo, modo cinema, etc.)
  if (text.includes('tudo desligado') || text.includes('desligar tudo')) {
    Object.keys(state).forEach(id => toggleDevice(id, false));
    return;
  }
  if (text.includes('modo cinema')) {
    toggleDevice('luz-sala', false);
    toggleDevice('tv-sala', true);
    toggleDevice('cortina-sala', true);
    return;
  }
  if (text.includes('modo festa')) {
    toggleDevice('luz-sala', true);
    toggleDevice('luz-cozinha', true);
    toggleDevice('tv-sala', true);
    return;
  }
  if (text.includes('boa noite')) {
    toggleDevice('luz-sala', false);
    toggleDevice('luz-cozinha', false);
    toggleDevice('luz-quarto', true);
    toggleDevice('abajur', true);
    return;
  }
  if (text.includes('bom dia')) {
    toggleDevice('cortina-quarto', true);
    toggleDevice('cafeteira', true);
    toggleDevice('luz-cozinha', true);
    return;
  }

  // Comando genérico: "acender/apagar <dispositivo>"
  const turnOn = /(acender|ligar|ativar|abrir|tocar)/.test(text);
  const turnOff = /(apagar|desligar|desativar|fechar|parar)/.test(text);

  // Procura dispositivo pelo nome
  let foundId = null;
  let bestMatch = 0;
  Object.entries(DEVICES).forEach(([id, dev]) => {
    const nameWords = dev.name.toLowerCase().split(' ');
    const matches = nameWords.filter(w => text.includes(w.replace('da ','').replace('do ','')));
    const score = matches.length / nameWords.length;
    if (score > bestMatch && score >= 0.4) {
      bestMatch = score;
      foundId = id;
    }
  });

  if (foundId) {
    if (turnOn) toggleDevice(foundId, true);
    else if (turnOff) toggleDevice(foundId, false);
    else toggleDevice(foundId); // alterna
  } else {
    showToast('❓ Comando não reconhecido');
  }
}

// ============================================================
// INICIALIZAÇÃO
// ============================================================
renderDeviceList();
showToast('🏠 Casa Inteligente pronta! Clique nos dispositivos ou use a voz.');
