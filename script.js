// ============================================================
// CASA INTELIGENTE v3.0 — MOTOR DINÂMICO COMPLETO
// ============================================================

const ICONS = {
  luz: '💡', tela: '📺', ar: '❄️', eletro: '🔌', agua: '🚰',
  cortina: '🪟', porta: '🚪', 'sensor-temp': '🌡️', 'sensor-lux': '☀️',
  'sensor-presenca': '📡', 'sensor-fumaca': '🔥', 'sensor-porta': '🚪',
  solar: '☀️', carro: '🚗'
};

const DEFAULT_DB = {
  config: { houseMode: 'home', tariff: 0.85, powerAlertLimit: 5000, ttsEnabled: true, sensorSim: true, solarGen: 1200 },
  rooms: [
    { id: 'sala',     name: 'Sala',     icon: '🛋️', x: 20,  y: 20,  w: 280, h: 180 },
    { id: 'cozinha',  name: 'Cozinha',  icon: '🍳', x: 320, y: 20,  w: 240, h: 180 },
    { id: 'quarto1',  name: 'Quarto',   icon: '🛏️', x: 580, y: 20,  w: 200, h: 180 },
    { id: 'banheiro', name: 'Banheiro', icon: '🚿', x: 580, y: 220, w: 200, h: 150 },
    { id: 'garagem',  name: 'Garagem',  icon: '🚗', x: 20,  y: 220, w: 280, h: 150 },
    { id: 'corredor', name: 'Corredor', icon: '🚶', x: 320, y: 220, w: 240, h: 150 }
  ],
  devices: [
    // Sala
    { id: 'luz-sala', roomId: 'sala', name: 'Luz da Sala', type: 'luz', power: 60, state: false, dimmer: 100, rgb: '#fde047', pos: { x: 50, y: 50 }, value: null },
    { id: 'tv-sala', roomId: 'sala', name: 'TV da Sala', type: 'tela', power: 120, state: false, pos: { x: 170, y: 60 }, value: null },
    { id: 'ar-sala', roomId: 'sala', name: 'Ar da Sala', type: 'ar', power: 1500, state: false, temp: 22, mode: 'cool', pos: { x: 230, y: 40 }, value: null },
    { id: 'cortina-sala', roomId: 'sala', name: 'Cortina Sala', type: 'cortina', power: 20, state: false, pos: { x: 30, y: 120 }, value: null },
    { id: 'sensor-temp-sala', roomId: 'sala', name: 'Temp. Sala', type: 'sensor-temp', power: 1, state: true, value: 24.5, pos: { x: 110, y: 130 } },
    // Cozinha
    { id: 'luz-cozinha', roomId: 'cozinha', name: 'Luz da Cozinha', type: 'luz', power: 60, state: false, dimmer: 100, rgb: '#fde047', pos: { x: 40, y: 50 }, value: null },
    { id: 'microondas', roomId: 'cozinha', name: 'Micro-ondas', type: 'eletro', power: 1200, state: false, pos: { x: 110, y: 60 }, value: null },
    { id: 'geladeira', roomId: 'cozinha', name: 'Geladeira', type: 'eletro', power: 250, state: true, pos: { x: 170, y: 60 }, value: null },
    { id: 'cafeteira', roomId: 'cozinha', name: 'Cafeteira', type: 'eletro', power: 800, state: false, pos: { x: 210, y: 120 }, value: null },
    { id: 'fogao', roomId: 'cozinha', name: 'Fogão', type: 'eletro', power: 2000, state: false, pos: { x: 90, y: 130 }, value: null },
    { id: 'torneira', roomId: 'cozinha', name: 'Torneira', type: 'agua', power: 0, state: false, pos: { x: 180, y: 140 }, value: null },
    // Quarto
    { id: 'luz-quarto', roomId: 'quarto1', name: 'Luz do Quarto', type: 'luz', power: 40, state: false, dimmer: 100, rgb: '#fde047', pos: { x: 50, y: 60 }, value: null },
    { id: 'ar-quarto', roomId: 'quarto1', name: 'Ar do Quarto', type: 'ar', power: 1200, state: false, temp: 21, mode: 'cool', pos: { x: 140, y: 50 }, value: null },
    { id: 'tv-quarto', roomId: 'quarto1', name: 'TV do Quarto', type: 'tela', power: 100, state: false, pos: { x: 90, y: 120 }, value: null },
    { id: 'abajur', roomId: 'quarto1', name: 'Abajur', type: 'luz', power: 30, state: false, dimmer: 80, rgb: '#fbbf24', pos: { x: 160, y: 130 }, value: null },
    // Banheiro
    { id: 'luz-banheiro', roomId: 'banheiro', name: 'Luz do Banheiro', type: 'luz', power: 40, state: false, dimmer: 100, rgb: '#fde047', pos: { x: 40, y: 60 }, value: null },
    { id: 'chuveiro', roomId: 'banheiro', name: 'Chuveiro', type: 'agua', power: 5500, state: false, pos: { x: 100, y: 60 }, value: null },
    { id: 'torneira-banh', roomId: 'banheiro', name: 'Torneira Banh.', type: 'agua', power: 0, state: false, pos: { x: 160, y: 110 }, value: null },
    // Garagem
    { id: 'luz-garagem', roomId: 'garagem', name: 'Luz da Garagem', type: 'luz', power: 60, state: false, dimmer: 100, rgb: '#fde047', pos: { x: 40, y: 60 }, value: null },
    { id: 'portao', roomId: 'garagem', name: 'Portão', type: 'porta', power: 300, state: false, pos: { x: 150, y: 60 }, value: null },
    { id: 'carregador', roomId: 'garagem', name: 'Carregador EV', type: 'carro', power: 7000, state: false, pos: { x: 230, y: 100 }, value: null },
    // Corredor
    { id: 'luz-corredor', roomId: 'corredor', name: 'Luz Corredor', type: 'luz', power: 30, state: false, dimmer: 100, rgb: '#fde047', pos: { x: 60, y: 60 }, value: null },
    { id: 'sensor-presenca', roomId: 'corredor', name: 'Sensor Presença', type: 'sensor-presenca', power: 1, state: false, pos: { x: 180, y: 60 }, value: null }
  ],
  scenes: [
    { id: 'sc-cinema', name: '🎬 Modo Cinema', actions: [
      { deviceId: 'luz-sala', state: false },
      { deviceId: 'tv-sala', state: true },
      { deviceId: 'cortina-sala', state: true }
    ]},
    { id: 'sc-noite', name: '🌙 Boa Noite', actions: [
      { deviceId: 'luz-sala', state: false },
      { deviceId: 'luz-cozinha', state: false },
      { deviceId: 'luz-quarto', state: true },
      { deviceId: 'abajur', state: true }
    ]},
    { id: 'sc-dia', name: '☀️ Bom Dia', actions: [
      { deviceId: 'cortina-sala', state: true },
      { deviceId: 'cafeteira', state: true },
      { deviceId: 'luz-cozinha', state: true }
    ]}
  ],
  rules: [
    { id: 'r1', name: 'Presença acende corredor', sensorId: 'sensor-presenca', cond: 'on', val: 0, actionId: 'luz-corredor', actionState: 'on', delay: 0 }
  ],
  logs: []
};

let DB = loadDB();

function loadDB() {
  const raw = localStorage.getItem('smartHomeDB_v3');
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.rooms && parsed.devices) return parsed;
    } catch (e) {}
  }
  return JSON.parse(JSON.stringify(DEFAULT_DB));
}

function saveDB() {
  localStorage.setItem('smartHomeDB_v3', JSON.stringify(DB));
}

// ============================================================
// LOGS E TOAST
// ============================================================
function addLog(msg, type = 'info') {
  const entry = { ts: new Date().toLocaleTimeString('pt-BR'), msg, type };
  DB.logs.unshift(entry);
  if (DB.logs.length > 300) DB.logs.pop();
  saveDB();
  renderLogs();
}

let toastTimer;
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}

function speak(text) {
  if (!DB.config.ttsEnabled || !('speechSynthesis' in window)) return;
  try {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'pt-BR';
    window.speechSynthesis.speak(u);
  } catch (e) {}
}

// ============================================================
// RENDERIZAÇÃO DA PLANTA (SVG COM ZOOM/PAN + DRAG & DROP)
// ============================================================
let view = { x: 0, y: 0, scale: 1 };
let energyFlowVisible = false;
let isPanning = false;
let panStart = { x: 0, y: 0 };

function renderHouse() {
  const container = document.getElementById('svgContainer');
  const maxX = Math.max(900, ...DB.rooms.map(r => r.x + r.w)) + 80;
  const maxY = Math.max(620, ...DB.rooms.map(r => r.y + r.h)) + 80;

  let svg = `<svg id="houseSvg" viewBox="0 0 ${maxX} ${maxY}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#facc15"/>
      </marker>
    </defs>
    <g id="zoomLayer" transform="translate(${view.x},${view.y}) scale(${view.scale})">`;

  // Cômodos
  DB.rooms.forEach(room => {
    svg += `
      <g class="room-group" data-room="${room.id}">
        <rect class="room-box" x="${room.x}" y="${room.y}" width="${room.w}" height="${room.h}" rx="8"/>
        <text class="room-title" x="${room.x + 10}" y="${room.y + 22}">${room.icon} ${room.name}</text>
      </g>`;
  });

  // Fluxo de energia
  if (energyFlowVisible) {
    const active = DB.devices.filter(d => d.state && d.type !== 'sensor-temp' && d.type !== 'sensor-lux');
    active.forEach(dev => {
      const room = DB.rooms.find(r => r.id === dev.roomId);
      if (!room) return;
      svg += `<line class="energy-flow" x1="${room.x + room.w/2}" y1="${room.y + room.h/2}" x2="${room.x + dev.pos.x}" y2="${room.y + dev.pos.y}" marker-end="url(#arrow)"/>`;
    });
  }

  // Dispositivos
  DB.devices.forEach(dev => {
    const room = DB.rooms.find(r => r.id === dev.roomId);
    if (!room) return;
    const absX = room.x + dev.pos.x;
    const absY = room.y + dev.pos.y;
    const onClass = dev.state ? 'on' : '';
    const color = dev.rgb || '#334155';
    const extra = dev.type === 'luz' && dev.state ? `style="color:${color}"` : '';
    svg += `
      <g class="device ${dev.type} ${onClass}" data-device="${dev.id}" transform="translate(${absX},${absY})" ${extra}>
        <circle cx="0" cy="0" r="16"/>
        <text x="0" y="5" text-anchor="middle" font-size="14" fill="#fff">${ICONS[dev.type] || '⚙️'}</text>
        <text x="0" y="30" text-anchor="middle" font-size="9" fill="#cbd5e1">${dev.name.slice(0, 14)}</text>
      </g>`;
  });

  svg += `</g></svg>`;
  container.innerHTML = svg;

  bindSvgEvents();
}

function bindSvgEvents() {
  const svg = document.getElementById('houseSvg');
  if (!svg) return;

  // Clique nos dispositivos
  svg.querySelectorAll('.device').forEach(el => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = el.dataset.device;
      const dev = DB.devices.find(d => d.id === id);
      if (!dev) return;
      if (['luz', 'ar'].includes(dev.type)) openDeviceControl(id);
      else toggleDevice(id);
    });
  });

  // Pan
  const container = document.getElementById('svgContainer');
  container.onmousedown = (e) => {
    if (e.target.closest('.device')) return;
    isPanning = true;
    panStart = { x: e.clientX - view.x, y: e.clientY - view.y };
  };
  container.onmousemove = (e) => {
    if (!isPanning) return;
    view.x = e.clientX - panStart.x;
    view.y = e.clientY - panStart.y;
    const layer = document.getElementById('zoomLayer');
    if (layer) layer.setAttribute('transform', `translate(${view.x},${view.y}) scale(${view.scale})`);
  };
  container.onmouseup = () => { isPanning = false; };
  container.onmouseleave = () => { isPanning = false; };

  // Zoom
  container.onwheel = (e) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? 0.9 : 1.1;
    view.scale = Math.min(3, Math.max(0.3, view.scale * delta));
    renderHouse();
  };
}

// ============================================================
// CONTROLE DE DISPOSITIVOS
// ============================================================
function toggleDevice(id, force) {
  const dev = DB.devices.find(d => d.id === id);
  if (!dev) return;
  dev.state = (force !== undefined) ? force : !dev.state;
  if (dev.type.startsWith('sensor')) dev.value = dev.state ? 1 : 0;
  saveDB();
  renderHouse();
  renderDeviceList(document.getElementById('searchDevice')?.value || '');
  updateKPIs();
  addLog(`${ICONS[dev.type] || ''} ${dev.name} ${dev.state ? 'LIGADO' : 'DESLIGADO'}`);
  showToast(`${ICONS[dev.type] || ''} ${dev.name} ${dev.state ? 'LIGADO' : 'DESLIGADO'}`);
  evaluateRules();
}

// ============================================================
// MODAL DE CONTROLE AVANÇADO (LUZ / AR)
// ============================================================
function openDeviceControl(id) {
  const dev = DB.devices.find(d => d.id === id);
  if (!dev) return;
  document.getElementById('ctrlTitle').textContent = `${ICONS[dev.type]} ${dev.name}`;
  const body = document.getElementById('ctrlBody');

  let html = `
    <label>Estado:
      <div class="switch ${dev.state ? 'on' : ''}" id="ctrlSwitch"></div>
    </label>`;

  if (dev.type === 'luz') {
    html += `
      <label>Brilho (${dev.dimmer}%):
        <input type="range" id="ctrlDimmer" min="0" max="100" value="${dev.dimmer}" />
      </label>
      <label>Cor:
        <input type="color" id="ctrlRgb" value="${dev.rgb || '#fde047'}" />
      </label>`;
  }
  if (dev.type === 'ar') {
    html += `
      <label>Temperatura (${dev.temp}°C):
        <input type="range" id="ctrlTemp" min="16" max="30" value="${dev.temp}" />
      </label>
      <label>Modo:
        <select id="ctrlMode">
          <option value="cool" ${dev.mode === 'cool' ? 'selected' : ''}>❄️ Frio</option>
          <option value="heat" ${dev.mode === 'heat' ? 'selected' : ''}>🔥 Quente</option>
          <option value="fan" ${dev.mode === 'fan' ? 'selected' : ''}>🌬️ Ventilar</option>
        </select>
      </label>`;
  }
  body.innerHTML = html;

  document.getElementById('ctrlSwitch').onclick = () => {
    dev.state = !dev.state;
    saveDB(); renderHouse(); renderDeviceList(); updateKPIs(); evaluateRules();
    openDeviceControl(id);
  };
  const dimmer = document.getElementById('ctrlDimmer');
  if (dimmer) dimmer.oninput = () => { dev.dimmer = +dimmer.value; saveDB(); renderHouse(); };
  const rgb = document.getElementById('ctrlRgb');
  if (rgb) rgb.oninput = () => { dev.rgb = rgb.value; saveDB(); renderHouse(); };
  const temp = document.getElementById('ctrlTemp');
  if (temp) temp.oninput = () => { dev.temp = +temp.value; saveDB(); };
  const mode = document.getElementById('ctrlMode');
  if (mode) mode.onchange = () => { dev.mode = mode.value; saveDB(); };

  document.getElementById('modalDeviceControl').classList.remove('hidden');
}

// ============================================================
// LISTA DE DISPOSITIVOS
// ============================================================
function renderDeviceList(filter = '') {
  const list = document.getElementById('deviceList');
  if (!list) return;
  list.innerHTML = '';
  DB.devices.forEach(dev => {
    const room = DB.rooms.find(r => r.id === dev.roomId);
    if (filter && !dev.name.toLowerCase().includes(filter.toLowerCase()) &&
        !(room && room.name.toLowerCase().includes(filter.toLowerCase())) &&
        !dev.type.toLowerCase().includes(filter.toLowerCase())) return;

    const card = document.createElement('div');
    card.className = 'device-card' + (dev.state ? ' active' : '');
    card.innerHTML = `
      <div class="info">
        <span class="name">${ICONS[dev.type] || '⚙️'} ${dev.name}</span>
        <span class="room">${room ? room.name : '?'} • ${dev.power}W${dev.value !== null && dev.value !== undefined ? ' • ' + dev.value : ''}</span>
      </div>
      <div class="actions">
        ${['luz', 'ar'].includes(dev.type) ? `<button class="mini-btn" data-ctrl="${dev.id}">⚙️</button>` : ''}
        <div class="switch ${dev.state ? 'on' : ''}"></div>
      </div>
    `;
    card.querySelector('.switch').onclick = (e) => { e.stopPropagation(); toggleDevice(dev.id); };
    const ctrlBtn = card.querySelector('[data-ctrl]');
    if (ctrlBtn) ctrlBtn.onclick = (e) => { e.stopPropagation(); openDeviceControl(dev.id); };
    list.appendChild(card);
  });
}

function renderRoomList() {
  const list = document.getElementById('roomList');
  if (!list) return;
  list.innerHTML = '';
  DB.rooms.forEach(room => {
    const card = document.createElement('div');
    card.className = 'device-card';
    card.innerHTML = `
      <div class="info">
        <span class="name">${room.icon} ${room.name}</span>
        <span class="room">${room.w}×${room.h} px</span>
      </div>
      <div class="actions">
        <button class="mini-btn" data-edit-room="${room.id}">✏️</button>
      </div>`;
    card.querySelector('[data-edit-room]').onclick = () => openRoomModal(room);
    list.appendChild(card);
  });
}

function renderScenes() {
  const list = document.getElementById('sceneList');
  if (!list) return;
  list.innerHTML = '';
  DB.scenes.forEach(sc => {
    const card = document.createElement('div');
    card.className = 'device-card';
    card.innerHTML = `
      <div class="info">
        <span class="name">${sc.name}</span>
        <span class="room">${sc.actions.length} ações</span>
      </div>
      <div class="actions">
        <button class="mini-btn" data-run="${sc.id}">▶️</button>
      </div>`;
    card.querySelector('[data-run]').onclick = () => runScene(sc.id);
    list.appendChild(card);
  });
}

function runScene(id) {
  const sc = DB.scenes.find(s => s.id === id);
  if (!sc) return;
  sc.actions.forEach(a => {
    const dev = DB.devices.find(d => d.id === a.deviceId);
    if (dev) dev.state = a.state;
  });
  saveDB(); renderHouse(); renderDeviceList(); updateKPIs();
  addLog(`🎬 Cena "${sc.name}" executada`);
  showToast(`🎬 Cena "${sc.name}" ativada`);
  evaluateRules();
}

function renderRules() {
  const list = document.getElementById('ruleList');
  if (!list) return;
  list.innerHTML = '';
  DB.rules.forEach(r => {
    const card = document.createElement('div');
    card.className = 'device-card';
    card.innerHTML = `
      <div class="info">
        <span class="name">⚙️ ${r.name}</span>
        <span class="room">SE ${r.sensorId} ${r.cond} ${r.val || ''} → ${r.actionState} ${r.actionId}</span>
      </div>`;
    list.appendChild(card);
  });
}

// ============================================================
// AVALIAÇÃO DE REGRAS
// ============================================================
function evaluateRules() {
  DB.rules.forEach(rule => {
    const sensor = DB.devices.find(d => d.id === rule.sensorId);
    const action = DB.devices.find(d => d.id === rule.actionId);
    if (!sensor || !action) return;

    let triggered = false;
    if (rule.cond === 'on') triggered = !!sensor.state;
    else if (rule.cond === 'off') triggered = !sensor.state;
    else if (rule.cond === 'gt') triggered = (Number(sensor.value) > Number(rule.val));
    else if (rule.cond === 'lt') triggered = (Number(sensor.value) < Number(rule.val));

    if (triggered) {
      const newState = rule.actionState === 'on' ? true : (rule.actionState === 'off' ? false : !action.state);
      if (action.state !== newState) {
        if (rule.delay > 0) {
          setTimeout(() => {
            action.state = newState;
            saveDB(); renderHouse(); renderDeviceList(); updateKPIs();
            addLog(`⚙️ Regra "${rule.name}" executada`, 'rule');
          }, rule.delay * 1000);
        } else {
          action.state = newState;
          saveDB(); renderHouse(); renderDeviceList(); updateKPIs();
          addLog(`⚙️ Regra "${rule.name}" executada`, 'rule');
        }
      }
    }
  });
}

// ============================================================
// KPIs E ENERGIA
// ============================================================
function updateKPIs() {
  const active = DB.devices.filter(d => d.state).length;
  const totalPower = DB.devices.reduce((sum, d) => sum + (d.state ? d.power : 0), 0);
  const cost = (totalPower / 1000) * DB.config.tariff;
  const temps = DB.devices.filter(d => d.type === 'sensor-temp' && d.value !== null);
  const avgTemp = temps.length ? (temps.reduce((s, d) => s + Number(d.value), 0) / temps.length).toFixed(1) : '--';

  document.getElementById('kpiActive').textContent = active;
  document.getElementById('kpiPower').textContent = `${totalPower} W`;
  document.getElementById('kpiCost').textContent = `R$ ${cost.toFixed(2)}`;
  document.getElementById('kpiTemp').textContent = `${avgTemp}°C`;

  const alerts = totalPower > DB.config.powerAlertLimit ? 1 : 0;
  document.getElementById('kpiAlerts').textContent = alerts;
  if (alerts) addLog(`⚠️ Consumo alto: ${totalPower}W excede limite de ${DB.config.powerAlertLimit}W`, 'warn');

  renderEnergyPanel(totalPower, cost);
}

let energyHistory = [];
function renderEnergyPanel(totalPower, cost) {
  const summary = document.getElementById('energySummary');
  if (!summary) return;
  const solar = DB.config.solarGen;
  const net = totalPower - solar;
  summary.innerHTML = `
    <div class="energy-card"><span>Consumo</span><strong>${totalPower} W</strong></div>
    <div class="energy-card"><span>Solar</span><strong>${solar} W</strong></div>
    <div class="energy-card"><span>Balanço</span><strong>${net >= 0 ? '+' : ''}${net} W</strong></div>
    <div class="energy-card"><span>Custo/h</span><strong>R$ ${cost.toFixed(2)}</strong></div>`;

  energyHistory.push(totalPower);
  if (energyHistory.length > 60) energyHistory.shift();
  drawEnergyChart();

  const byRoom = document.getElementById('energyByRoom');
  if (!byRoom) return;
  byRoom.innerHTML = '';
  DB.rooms.forEach(room => {
    const roomPower = DB.devices.filter(d => d.roomId === room.id && d.state)
      .reduce((s, d) => s + d.power, 0);
    const card = document.createElement('div');
    card.className = 'device-card';
    card.innerHTML = `<div class="info"><span class="name">${room.icon} ${room.name}</span></div><strong>${roomPower} W</strong>`;
    byRoom.appendChild(card);
  });
}

function drawEnergyChart() {
  const canvas = document.getElementById('energyChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = '#334155';
  ctx.beginPath(); ctx.moveTo(0, canvas.height - 10); ctx.lineTo(canvas.width, canvas.height - 10); ctx.stroke();

  if (energyHistory.length < 2) return;
  const max = Math.max(...energyHistory, 100);
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 2;
  ctx.beginPath();
  energyHistory.forEach((v, i) => {
    const x = (i / (energyHistory.length - 1)) * canvas.width;
    const y = canvas.height - 10 - (v / max) * (canvas.height - 20);
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  });
  ctx.stroke();
}

// ============================================================
// LOGS
// ============================================================
let logFilter = 'all';
function renderLogs() {
  const list = document.getElementById('logList');
  if (!list) return;
  list.innerHTML = '';
  DB.logs.filter(l => logFilter === 'all' || l.type === logFilter).forEach(l => {
    const div = document.createElement('div');
    div.className = 'log-item ' + l.type;
    div.innerHTML = `<span class="ts">${l.ts}</span>${l.msg}`;
    list.appendChild(div);
  });
}

document.querySelectorAll('[data-logfilter]').forEach(btn => {
  btn.onclick = () => { logFilter = btn.dataset.logfilter; renderLogs(); };
});

// ============================================================
// MODAIS DE CADASTRO
// ============================================================
function populateSelects() {
  const roomSel = document.getElementById('devRoom');
  if (roomSel) roomSel.innerHTML = DB.rooms.map(r => `<option value="${r.id}">${r.icon} ${r.name}</option>`).join('');
  const sensorSel = document.getElementById('ruleSensor');
  if (sensorSel) sensorSel.innerHTML = DB.devices.map(d => `<option value="${d.id}">${ICONS[d.type] || ''} ${d.name}</option>`).join('');
  const actionSel = document.getElementById('ruleAction');
  if (actionSel) actionSel.innerHTML = DB.devices.map(d => `<option value="${d.id}">${ICONS[d.type] || ''} ${d.name}</option>`).join('');
}

function openRoomModal(room) {
  document.getElementById('roomEditId').value = room ? room.id : '';
  document.getElementById('roomName').value = room ? room.name : '';
  document.getElementById('roomIcon').value = room ? room.icon : '🏠';
  document.getElementById('roomX').value = room ? room.x : 40;
  document.getElementById('roomY').value = room ? room.y : 40;
  document.getElementById('roomW').value = room ? room.w : 260;
  document.getElementById('roomH').value = room ? room.h : 180;
  document.getElementById('modalRoom').classList.remove('hidden');
}

document.getElementById('btnAddRoom').onclick = () => openRoomModal(null);
document.getElementById('saveRoom').onclick = () => {
  const id = document.getElementById('roomEditId').value;
  const data = {
    name: document.getElementById('roomName').value.trim(),
    icon: document.getElementById('roomIcon').value.trim() || '🏠',
    x: +document.getElementById('roomX').value,
    y: +document.getElementById('roomY').value,
    w: +document.getElementById('roomW').value,
    h: +document.getElementById('roomH').value
  };
  if (!data.name) return;
  if (id) {
    const r = DB.rooms.find(r => r.id === id);
    Object.assign(r, data);
  } else {
    DB.rooms.push({ id: 'room-' + Date.now(), ...data });
  }
  saveDB(); renderHouse(); renderRoomList(); populateSelects();
  document.getElementById('modalRoom').classList.add('hidden');
  showToast(`🏠 Cômodo "${data.name}" salvo`);
};

document.getElementById('btnAddDevice').onclick = () => {
  populateSelects();
  document.getElementById('devEditId').value = '';
  document.getElementById('devName').value = '';
  document.getElementById('devPower').value = 60;
  document.getElementById('devX').value = 40;
  document.getElementById('devY').value = 60;
  document.getElementById('modalDevice').classList.remove('hidden');
};

document.getElementById('saveDevice').onclick = () => {
  const name = document.getElementById('devName').value.trim();
  const roomId = document.getElementById('devRoom').value;
  const type = document.getElementById('devType').value;
  if (!name || !roomId) return;
  DB.devices.push({
    id: 'dev-' + Date.now(),
    roomId, name, type,
    power: +document.getElementById('devPower').value || 0,
    state: false,
    dimmer: 100, rgb: '#fde047', temp: 22, mode: 'cool', value: null,
    pos: { x: +document.getElementById('devX').value, y: +document.getElementById('devY').value }
  });
  saveDB(); renderHouse(); renderDeviceList(); populateSelects();
  document.getElementById('modalDevice').classList.add('hidden');
  showToast(`🔌 Dispositivo "${name}" adicionado`);
};

// Cenas
document.getElementById('btnAddScene').onclick = () => {
  document.getElementById('sceneName').value = '';
  document.getElementById('sceneActionsList').innerHTML = '';
  document.getElementById('modalScene').classList.remove('hidden');
};
document.getElementById('addSceneAction').onclick = () => {
  const row = document.createElement('div');
  row.className = 'scene-action-row';
  row.innerHTML = `
    <select class="scene-dev">${DB.devices.map(d => `<option value="${d.id}">${ICONS[d.type] || ''} ${d.name}</option>`).join('')}</select>
    <select class="scene-state"><option value="true">Ligar</option><option value="false">Desligar</option></select>`;
  document.getElementById('sceneActionsList').appendChild(row);
};
document.getElementById('saveScene').onclick = () => {
  const name = document.getElementById('sceneName').value.trim();
  if (!name) return;
  const actions = [...document.querySelectorAll('#sceneActionsList .scene-action-row')].map(row => ({
    deviceId: row.querySelector('.scene-dev').value,
    state: row.querySelector('.scene-state').value === 'true'
  }));
  DB.scenes.push({ id: 'sc-' + Date.now(), name, actions });
  saveDB(); renderScenes();
  document.getElementById('modalScene').classList.add('hidden');
  showToast(`🎬 Cena "${name}" criada`);
};

// Regras
document.getElementById('btnAddRule').onclick = () => {
  populateSelects();
  document.getElementById('ruleName').value = '';
  document.getElementById('modalRule').classList.remove('hidden');
};
document.getElementById('saveRule').onclick = () => {
  const name = document.getElementById('ruleName').value.trim();
  if (!name) return;
  DB.rules.push({
    id: 'r-' + Date.now(),
    name,
    sensorId: document.getElementById('ruleSensor').value,
    cond: document.getElementById('ruleCond').value,
    val: +document.getElementById('ruleVal').value,
    actionId: document.getElementById('ruleAction').value,
    actionState: document.getElementById('ruleActionState').value,
    delay: +document.getElementById('ruleDelay').value || 0
  });
  saveDB(); renderRules();
  document.getElementById('modalRule').classList.add('hidden');
  showToast(`⚙️ Regra "${name}" criada`);
};

// Fechar modais
document.querySelectorAll('[data-close]').forEach(btn => {
  btn.onclick = () => document.getElementById(btn.dataset.close).classList.add('hidden');
});

// Tabs
document.querySelectorAll('.tab').forEach(tab => {
  tab.onclick = () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(tc => tc.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById('tab-' + tab.dataset.tab).classList.add('active');
  };
});

// Export / Import
document.getElementById('btnExport').onclick = () => {
  const blob = new Blob([JSON.stringify(DB, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'casa-inteligente-v3.json';
  a.click();
};
document.getElementById('btnImport').onclick = () => document.getElementById('fileImport').click();
document.getElementById('fileImport').onchange = (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    try {
      DB = JSON.parse(ev.target.result);
      saveDB(); renderAll();
      showToast('📂 Configuração importada!');
    } catch (err) { showToast('❌ Erro ao importar JSON'); }
  };
  reader.readAsText(file);
};

// Ações globais
document.getElementById('btnAllOff').onclick = () => {
  DB.devices.forEach(d => d.state = false);
  saveDB(); renderHouse(); renderDeviceList(); updateKPIs();
  addLog('⏻ Todos os dispositivos desligados');
  showToast('⏻ Tudo desligado');
};
document.getElementById('btnPanic').onclick = () => {
  DB.devices.forEach(d => { if (d.type === 'luz') d.state = true; });
  saveDB(); renderHouse(); renderDeviceList(); updateKPIs();
  addLog('🚨 MODO PÂNICO ATIVADO — todas as luzes acesas', 'warn');
  showToast('🚨 Modo Pânico ativado!');
  speak('Modo pânico ativado');
};

// Busca
document.getElementById('searchDevice')?.addEventListener('input', e => renderDeviceList(e.target.value));

// Relógio
function updateClock() {
  document.getElementById('clock').textContent = new Date().toLocaleTimeString('pt-BR');
}
setInterval(updateClock, 1000);
updateClock();

// Config
document.getElementById('houseMode').onchange = (e) => {
  DB.config.houseMode = e.target.value;
  document.getElementById('houseModeBadge').textContent = 'Modo: ' + e.target.options[e.target.selectedIndex].text;
  saveDB();
  applyHouseMode(e.target.value);
};
document.getElementById('tariff').onchange = (e) => { DB.config.tariff = +e.target.value; saveDB(); updateKPIs(); };
document.getElementById('powerAlertLimit').onchange = (e) => { DB.config.powerAlertLimit = +e.target.value; saveDB(); };
document.getElementById('ttsEnabled').onchange = (e) => { DB.config.ttsEnabled = e.target.checked; saveDB(); };
document.getElementById('sensorSim').onchange = (e) => { DB.config.sensorSim = e.target.checked; saveDB(); };

document.getElementById('solarGen').oninput = (e) => {
  DB.config.solarGen = +e.target.value;
  document.getElementById('solarLabel').textContent = `${e.target.value} W`;
  saveDB(); updateKPIs();
};
document.getElementById('btnToggleEnergy').onclick = () => {
  energyFlowVisible = !energyFlowVisible;
  renderHouse();
};
document.getElementById('btnResetView').onclick = () => {
  view = { x: 0, y: 0, scale: 1 };
  renderHouse();
};
document.getElementById('btnSaveTemplate').onclick = () => {
  localStorage.setItem('smartHomeTemplate', JSON.stringify(DB));
  showToast('💾 Template salvo');
};
document.getElementById('btnLoadDefault').onclick = () => {
  if (!confirm('Restaurar configuração padrão? Isso apagará suas alterações.')) return;
  DB = JSON.parse(JSON.stringify(DEFAULT_DB));
  saveDB(); renderAll(); showToast('🔄 Configuração restaurada');
};
document.getElementById('btnClearLogs').onclick = () => {
  DB.logs = []; saveDB(); renderLogs(); showToast('🧹 Logs limpos');
};

function applyHouseMode(mode) {
  if (mode === 'cinema') runSceneByName('Cinema');
  if (mode === 'night') runSceneByName('Boa Noite');
  if (mode === 'away' || mode === 'vacation') {
    DB.devices.forEach(d => { if (d.type !== 'geladeira') d.state = false; });
  }
  if (mode === 'eco') {
    DB.devices.forEach(d => { if (d.type === 'ar') d.state = false; });
  }
  saveDB(); renderHouse(); renderDeviceList(); updateKPIs();
}
function runSceneByName(part) {
  const sc = DB.scenes.find(s => s.name.toLowerCase().includes(part.toLowerCase()));
  if (sc) runScene(sc.id);
}

// ============================================================
// SIMULAÇÃO CONTÍNUA (sensores + presença randômica + gráfico)
// ============================================================
setInterval(() => {
  const speed = +document.getElementById('simSpeed').value || 1;
  if (DB.config.sensorSim) {
    DB.devices.forEach(d => {
      if (d.type === 'sensor-temp') {
        const drift = (Math.random() - 0.5) * 0.3 * speed;
        d.value = Math.min(35, Math.max(16, +(Number(d.value || 24) + drift).toFixed(1)));
      }
      if (d.type === 'sensor-lux') {
        d.value = Math.round(Math.max(0, Math.min(1000, (Number(d.value || 300) + (Math.random() - 0.5) * 50 * speed))));
      }
      if (d.type === 'sensor-presenca') {
        if (Math.random() < 0.08 * speed) d.state = !d.state;
      }
      if (d.type === 'sensor-fumaca') {
        if (Math.random() < 0.01) d.state = true;
      }
    });
  }
  if (DB.config.houseMode === 'vacation') {
    if (Math.random() < 0.05) {
      const lights = DB.devices.filter(d => d.type === 'luz');
      if (lights.length) {
        const l = lights[Math.floor(Math.random() * lights.length)];
        l.state = !l.state;
        saveDB(); renderHouse(); renderDeviceList();
      }
    }
  }
  evaluateRules();
  updateKPIs();
}, 2000);

// ============================================================
// VOZ AVANÇADA (NLU SIMPLES + TTS)
// ============================================================
const btnVoice = document.getElementById('btnVoice');
const voiceModal = document.getElementById('voiceModal');
const voiceText = document.getElementById('voiceText');
let recognition;
if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  recognition = new SR();
  recognition.lang = 'pt-BR';
  recognition.onresult = (e) => {
    const txt = e.results[0][0].transcript.toLowerCase();
    voiceText.textContent = `Você disse: "${txt}"`;
    processVoiceCommand(txt);
    setTimeout(() => {
      voiceModal.classList.add('hidden');
      btnVoice.classList.remove('listening');
    }, 1200);
  };
  recognition.onend = () => btnVoice.classList.remove('listening');
}
btnVoice.onclick = () => {
  if (!recognition) return;
  voiceModal.classList.remove('hidden');
  voiceText.textContent = 'Diga o comando...';
  btnVoice.classList.add('listening');
  recognition.start();
};
document.getElementById('closeVoice').onclick = () => {
  voiceModal.classList.add('hidden');
  btnVoice.classList.remove('listening');
  try { recognition && recognition.stop(); } catch (e) {}
};

function processVoiceCommand(txt) {
  // Modos de casa
  if (txt.includes('modo cinema')) { applyHouseMode('cinema'); speak('Modo cinema ativado'); return; }
  if (txt.includes('boa noite')) { applyHouseMode('night'); speak('Boa noite'); return; }
  if (txt.includes('tudo desligado') || txt.includes('desligar tudo')) {
    DB.devices.forEach(d => d.state = false);
    saveDB(); renderHouse(); renderDeviceList(); updateKPIs();
    speak('Tudo desligado'); return;
  }
  if (txt.includes('quanto') && (txt.includes('gastando') || txt.includes('consumo'))) {
    const total = DB.devices.reduce((s, d) => s + (d.state ? d.power : 0), 0);
    speak(`O consumo atual é de ${total} watts`);
    showToast(`⚡ Consumo atual: ${total}W`);
    return;
  }

  // Ajuste de temperatura
  const tempMatch = txt.match(/(\d{2})\s*(graus|°c)/);
  if (tempMatch && txt.includes('ar')) {
    const temp = +tempMatch[1];
    const ar = DB.devices.find(d => d.type === 'ar' && txt.includes(d.name.toLowerCase().split(' ')[0]));
    if (ar) { ar.temp = temp; ar.state = true; saveDB(); renderHouse(); updateKPIs(); speak(`Ar ajustado para ${temp} graus`); return; }
  }

  // Ajuste de brilho
  const dimMatch = txt.match(/(\d{1,3})\s*%/);
  if (dimMatch) {
    const val = +dimMatch[1];
    DB.devices.forEach(d => {
      if (d.type === 'luz' && txt.includes(d.name.toLowerCase().split(' ').slice(-1)[0])) {
        d.dimmer = val; d.state = true;
      }
    });
    saveDB(); renderHouse(); updateKPIs(); speak(`Brilho em ${val} por cento`); return;
  }

  // Comando genérico por dispositivo
  const turnOn = /(acender|ligar|ativar|abrir|tocar)/.test(txt);
  const turnOff = /(apagar|desligar|desativar|fechar|parar)/.test(txt);
  let found = null, best = 0;
  DB.devices.forEach(d => {
    const words = d.name.toLowerCase().split(' ');
    const matches = words.filter(w => w.length > 2 && txt.includes(w));
    const score = matches.length / words.length;
    if (score > best && score >= 0.4) { best = score; found = d; }
  });
  if (found) {
    if (turnOn) toggleDevice(found.id, true);
    else if (turnOff) toggleDevice(found.id, false);
    else toggleDevice(found.id);
    speak(`${found.name} ${found.state ? 'ligado' : 'desligado'}`);
  } else {
    showToast('❓ Comando não reconhecido');
  }
}

// ============================================================
// INICIALIZAÇÃO
// ============================================================
function renderAll() {
  renderHouse();
  renderDeviceList();
  renderRoomList();
  renderScenes();
  renderRules();
  renderLogs();
  populateSelects();
  updateKPIs();
  document.getElementById('houseMode').value = DB.config.houseMode;
  document.getElementById('tariff').value = DB.config.tariff;
  document.getElementById('powerAlertLimit').value = DB.config.powerAlertLimit;
  document.getElementById('ttsEnabled').checked = DB.config.ttsEnabled;
  document.getElementById('sensorSim').checked = DB.config.sensorSim;
  document.getElementById('solarGen').value = DB.config.solarGen;
  document.getElementById('solarLabel').textContent = `${DB.config.solarGen} W`;
}
renderAll();
addLog('🏠 Sistema Casa Inteligente v3.0 iniciado');
