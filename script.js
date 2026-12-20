// ============================================================
// CASA INTELIGENTE v4.0 — CANVAS DIGITAL TWIN ENGINE
// ============================================================

const ICONS = {
  luz: '💡', tela: '📺', ar: '❄️', eletro: '🔌', agua: '🚰',
  cortina: '🪟', porta: '🚪', 'sensor-temp': '🌡️', 'sensor-lux': '☀️',
  'sensor-presenca': '📡', 'sensor-fumaca': '🔥', 'sensor-porta': '🚪',
  solar: '☀️', carro: '🚗'
};

const DEFAULT_DB = {
  config: {
    houseMode: 'home', tariff: 0.85, powerAlertLimit: 5000,
    ttsEnabled: true, sensorSim: true, solarGen: 1200
  },
  rooms: [
    { id: 'sala',     name: 'Sala',     icon: '🛋️', x: 40,  y: 40,  w: 300, h: 200 },
    { id: 'cozinha',  name: 'Cozinha',  icon: '🍳', x: 360, y: 40,  w: 260, h: 200 },
    { id: 'quarto1',  name: 'Quarto',   icon: '🛏️', x: 640, y: 40,  w: 220, h: 200 },
    { id: 'banheiro', name: 'Banheiro', icon: '🚿', x: 640, y: 260, w: 220, h: 160 },
    { id: 'garagem',  name: 'Garagem',  icon: '🚗', x: 40,  y: 260, w: 300, h: 160 },
    { id: 'corredor', name: 'Corredor', icon: '🚶', x: 360, y: 260, w: 260, h: 160 }
  ],
  devices: [
    // Sala
    { id: 'luz-sala', roomId: 'sala', name: 'Luz da Sala', type: 'luz', power: 60, state: false, dimmer: 100, rgb: '#fde047', pos: { x: 60, y: 60 }, value: null },
    { id: 'tv-sala', roomId: 'sala', name: 'TV da Sala', type: 'tela', power: 120, state: false, pos: { x: 180, y: 70 }, value: null },
    { id: 'ar-sala', roomId: 'sala', name: 'Ar da Sala', type: 'ar', power: 1500, state: false, temp: 22, mode: 'cool', pos: { x: 240, y: 50 }, value: null },
    { id: 'cortina-sala', roomId: 'sala', name: 'Cortina Sala', type: 'cortina', power: 20, state: false, pos: { x: 40, y: 130 }, value: null },
    { id: 'sensor-temp-sala', roomId: 'sala', name: 'Temp. Sala', type: 'sensor-temp', power: 1, state: true, value: 24.5, pos: { x: 120, y: 140 } },
    // Cozinha
    { id: 'luz-cozinha', roomId: 'cozinha', name: 'Luz da Cozinha', type: 'luz', power: 60, state: false, dimmer: 100, rgb: '#fde047', pos: { x: 50, y: 60 }, value: null },
    { id: 'microondas', roomId: 'cozinha', name: 'Micro-ondas', type: 'eletro', power: 1200, state: false, pos: { x: 110, y: 70 }, value: null },
    { id: 'geladeira', roomId: 'cozinha', name: 'Geladeira', type: 'eletro', power: 250, state: true, pos: { x: 170, y: 70 }, value: null },
    { id: 'cafeteira', roomId: 'cozinha', name: 'Cafeteira', type: 'eletro', power: 800, state: false, pos: { x: 210, y: 130 }, value: null },
    { id: 'fogao', roomId: 'cozinha', name: 'Fogão', type: 'eletro', power: 2000, state: false, pos: { x: 90, y: 140 }, value: null },
    { id: 'torneira', roomId: 'cozinha', name: 'Torneira', type: 'agua', power: 0, state: false, pos: { x: 180, y: 150 }, value: null },
    // Quarto
    { id: 'luz-quarto', roomId: 'quarto1', name: 'Luz do Quarto', type: 'luz', power: 40, state: false, dimmer: 100, rgb: '#fde047', pos: { x: 50, y: 60 }, value: null },
    { id: 'ar-quarto', roomId: 'quarto1', name: 'Ar do Quarto', type: 'ar', power: 1200, state: false, temp: 21, mode: 'cool', pos: { x: 150, y: 50 }, value: null },
    { id: 'tv-quarto', roomId: 'quarto1', name: 'TV do Quarto', type: 'tela', power: 100, state: false, pos: { x: 90, y: 130 }, value: null },
    { id: 'abajur', roomId: 'quarto1', name: 'Abajur', type: 'luz', power: 30, state: false, dimmer: 80, rgb: '#fbbf24', pos: { x: 160, y: 140 }, value: null },
    // Banheiro
    { id: 'luz-banheiro', roomId: 'banheiro', name: 'Luz do Banheiro', type: 'luz', power: 40, state: false, dimmer: 100, rgb: '#fde047', pos: { x: 50, y: 60 }, value: null },
    { id: 'chuveiro', roomId: 'banheiro', name: 'Chuveiro', type: 'agua', power: 5500, state: false, pos: { x: 110, y: 60 }, value: null },
    { id: 'torneira-banh', roomId: 'banheiro', name: 'Torneira Banh.', type: 'agua', power: 0, state: false, pos: { x: 170, y: 110 }, value: null },
    // Garagem
    { id: 'luz-garagem', roomId: 'garagem', name: 'Luz da Garagem', type: 'luz', power: 60, state: false, dimmer: 100, rgb: '#fde047', pos: { x: 50, y: 60 }, value: null },
    { id: 'portao', roomId: 'garagem', name: 'Portão', type: 'porta', power: 300, state: false, pos: { x: 160, y: 60 }, value: null },
    { id: 'carregador', roomId: 'garagem', name: 'Carregador EV', type: 'carro', power: 7000, state: false, pos: { x: 240, y: 100 }, value: null },
    // Corredor
    { id: 'luz-corredor', roomId: 'corredor', name: 'Luz Corredor', type: 'luz', power: 30, state: false, dimmer: 100, rgb: '#fde047', pos: { x: 60, y: 60 }, value: null },
    { id: 'sensor-presenca', roomId: 'corredor', name: 'Sensor Presença', type: 'sensor-presenca', power: 1, state: false, pos: { x: 190, y: 60 }, value: null }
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
  const raw = localStorage.getItem('smartHomeDB_v4');
  if (raw) {
    try {
      const p = JSON.parse(raw);
      if (p && p.rooms && p.devices) return p;
    } catch (e) {}
  }
  return JSON.parse(JSON.stringify(DEFAULT_DB));
}
function saveDB() { localStorage.setItem('smartHomeDB_v4', JSON.stringify(DB)); }

// ============================================================
// LOGS / TOAST / TTS
// ============================================================
function addLog(msg, type = 'info') {
  DB.logs.unshift({ ts: new Date().toLocaleTimeString('pt-BR'), msg, type });
  if (DB.logs.length > 300) DB.logs.pop();
  saveDB(); renderLogs();
}
let toastTimer;
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}
function speak(text) {
  if (!DB.config.ttsEnabled || !('speechSynthesis' in window)) return;
  try {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'pt-BR'; window.speechSynthesis.speak(u);
  } catch (e) {}
}

// ============================================================
// CANVAS ENGINE (Digital Twin 2D)
// ============================================================
const canvas = document.getElementById('sceneCanvas');
const ctx = canvas.getContext('2d');
const minimap = document.getElementById('minimap');
const mctx = minimap.getContext('2d');

const view = { x: 80, y: 60, scale: 1, targetScale: 1 };
const layers = { grid: true, labels: true, energy: false, glow: true };
let selectedId = null;
let hoverId = null;
let draggingId = null;
let dragOffset = { x: 0, y: 0 };
let isPanning = false;
let panStart = { x: 0, y: 0 };
let time = 0;
let fps = 60;
let lastFrame = performance.now();
let frameCount = 0;
let fpsTimer = performance.now();

function resizeCanvas() {
  const rect = canvas.parentElement.getBoundingClientRect();
  canvas.width = rect.width * window.devicePixelRatio;
  canvas.height = rect.height * window.devicePixelRatio;
  canvas.style.width = rect.width + 'px';
  canvas.style.height = rect.height + 'px';
  ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
}
window.addEventListener('resize', () => { resizeCanvas(); resizeMinimap(); });
resizeCanvas();

function resizeMinimap() {
  const rect = minimap.getBoundingClientRect();
  minimap.width = rect.width * window.devicePixelRatio;
  minimap.height = rect.height * window.devicePixelRatio;
  mctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
}
resizeMinimap();

// ============================================================
// HELPERS DE COR
// ============================================================
function hexToRgb(hex) {
  const m = hex.replace('#', '').match(/^([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i);
  if (!m) return { r: 253, g: 224, b: 71 };
  return { r: parseInt(m[1], 16), g: parseInt(m[2], 16), b: parseInt(m[3], 16) };
}
function rgba(hex, a) {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r},${g},${b},${a})`;
}
function lerpColor(hex1, hex2, t) {
  const c1 = hexToRgb(hex1), c2 = hexToRgb(hex2);
  const r = Math.round(c1.r + (c2.r - c1.r) * t);
  const g = Math.round(c1.g + (c2.g - c1.g) * t);
  const b = Math.round(c1.b + (c2.b - c1.b) * t);
  return `rgb(${r},${g},${b})`;
}

// ============================================================
// SISTEMA DE PARTÍCULAS (água, ar, solar)
// ============================================================
const particles = [];

function spawnParticle(x, y, type, color) {
  if (particles.length > 300) return;
  particles.push({
    x, y,
    vx: type === 'water' ? (Math.random() - 0.5) * 20 : (Math.random() - 0.5) * 40,
    vy: type === 'water' ? 40 + Math.random() * 40 : -20 - Math.random() * 30,
    life: 1, maxLife: 1.2 + Math.random() * 0.8,
    type, color, size: 1.5 + Math.random() * 2
  });
}

// ============================================================
// LOOP PRINCIPAL DE RENDERIZAÇÃO
// ============================================================
function render(now) {
  const dt = Math.min(0.05, (now - lastFrame) / 1000);
  lastFrame = now;
  time += dt;

  // FPS
  frameCount++;
  if (now - fpsTimer > 500) {
    fps = Math.round(frameCount / ((now - fpsTimer) / 1000));
    frameCount = 0; fpsTimer = now;
    const el = document.getElementById('hudFps');
    if (el) el.textContent = `${fps} FPS`;
  }

  // Smooth zoom
  view.scale += (view.targetScale - view.scale) * 0.15;

  drawScene();
  drawMinimap();
  requestAnimationFrame(render);
}

function drawScene() {
  const W = canvas.width / window.devicePixelRatio;
  const H = canvas.height / window.devicePixelRatio;

  // Fundo arquitetônico
  const bg = ctx.createRadialGradient(W * 0.5, H * 0.4, 50, W * 0.5, H * 0.5, Math.max(W, H));
  bg.addColorStop(0, '#0a1020');
  bg.addColorStop(1, '#03050a');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Modo noturno: escurece levemente
  const nightDark = DB.config.houseMode === 'night' ? 0.35 : 0;

  ctx.save();
  ctx.translate(view.x, view.y);
  ctx.scale(view.scale, view.scale);

  // Grade de fundo (infinita)
  if (layers.grid) drawGrid(W, H);

  // Cômodos
  DB.rooms.forEach(room => drawRoom(room, nightDark));

  // Iluminação volumétrica (aditiva) — antes dos dispositivos
  if (layers.glow) drawLighting();

  // Fluxo de energia
  if (layers.energy) drawEnergyFlow();

  // Dispositivos
  DB.devices.forEach(dev => drawDevice(dev));

  // Partículas
  drawParticles();

  ctx.restore();

  // Vinheta de alerta (fora do transform)
  if (DB.config.powerAlertLimit && currentTotalPower > DB.config.powerAlertLimit) {
    const v = ctx.createRadialGradient(W/2, H/2, Math.min(W,H)*0.3, W/2, H/2, Math.max(W,H)*0.7);
    const alpha = 0.15 + Math.sin(time * 4) * 0.08;
    v.addColorStop(0, 'rgba(220,38,38,0)');
    v.addColorStop(1, `rgba(220,38,38,${alpha})`);
    ctx.fillStyle = v;
    ctx.fillRect(0, 0, W, H);
  }
}

function drawGrid(W, H) {
  ctx.save();
  ctx.strokeStyle = 'rgba(56,189,248,0.05)';
  ctx.lineWidth = 1 / view.scale;
  const step = 40;
  const startX = Math.floor((-view.x / view.scale) / step) * step;
  const startY = Math.floor((-view.y / view.scale) / step) * step;
  const endX = startX + W / view.scale + step;
  const endY = startY + H / view.scale + step;
  ctx.beginPath();
  for (let x = startX; x < endX; x += step) {
    ctx.moveTo(x, startY); ctx.lineTo(x, endY);
  }
  for (let y = startY; y < endY; y += step) {
    ctx.moveTo(startX, y); ctx.lineTo(endX, y);
  }
  ctx.stroke();
  ctx.restore();
}

function drawRoom(room, nightDark) {
  const { x, y, w, h } = room;

  // Sombra do cômodo
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.6)';
  ctx.shadowBlur = 24;
  ctx.shadowOffsetY = 8;

  // Fundo do piso
  const floorGrad = ctx.createLinearGradient(x, y, x, y + h);
  floorGrad.addColorStop(0, '#1a2438');
  floorGrad.addColorStop(1, '#0f172a');
  ctx.fillStyle = floorGrad;
  ctx.fillRect(x, y, w, h);
  ctx.restore();

  // Tint dinâmico baseado nas luzes acesas
  const roomLights = DB.devices.filter(d =>
    d.roomId === room.id && d.type === 'luz' && d.state
  );
  if (roomLights.length > 0) {
    // Média das cores
    let r=0, g=0, b=0, total=0;
    roomLights.forEach(l => {
      const c = hexToRgb(l.rgb || '#fde047');
      const w2 = (l.dimmer || 100) / 100;
      r += c.r * w2; g += c.g * w2; b += c.b * w2; total += w2;
    });
    if (total > 0) {
      r = Math.round(r / total); g = Math.round(g / total); b = Math.round(b / total);
      const tintAlpha = Math.min(0.25, total * 0.08);
      ctx.fillStyle = `rgba(${r},${g},${b},${tintAlpha})`;
      ctx.fillRect(x, y, w, h);
    }
  }

  // Modo noturno escurece
  if (nightDark > 0) {
    ctx.fillStyle = `rgba(0,0,0,${nightDark})`;
    ctx.fillRect(x, y, w, h);
  }

  // Paredes (borda superior mais iluminada)
  ctx.strokeStyle = 'rgba(71,85,105,0.9)';
  ctx.lineWidth = 3 / view.scale;
  ctx.strokeRect(x, y, w, h);

  // Rodapé / linha de parede inferior (perspectiva sutil)
  ctx.strokeStyle = 'rgba(30,41,59,0.9)';
  ctx.lineWidth = 1 / view.scale;
  ctx.beginPath();
  ctx.moveTo(x, y + h);
  ctx.lineTo(x + w, y + h);
  ctx.stroke();

  // Nome do cômodo
  if (layers.labels) {
    ctx.save();
    ctx.font = `bold ${13 / view.scale}px Inter, sans-serif`;
    ctx.fillStyle = 'rgba(148,163,184,0.9)';
    ctx.textBaseline = 'top';
    ctx.fillText(`${room.icon} ${room.name}`, x + 10, y + 8);
    ctx.restore();
  }
}

function drawLighting() {
  // Cada luz acesa projeta um gradiente radial aditivo
  DB.devices.forEach(dev => {
    if (dev.type !== 'luz' || !dev.state) return;
    const room = DB.rooms.find(r => r.id === dev.roomId);
    if (!room) return;

    const cx = room.x + dev.pos.x;
    const cy = room.y + dev.pos.y;
    const radius = Math.max(room.w, room.h) * 0.9;
    const dim = (dev.dimmer || 100) / 100;
    const pulse = 0.85 + Math.sin(time * 2 + cx) * 0.15;
    const alpha = dim * 0.45 * pulse;

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
    const color = dev.rgb || '#fde047';
    grad.addColorStop(0, rgba(color, alpha));
    grad.addColorStop(0.4, rgba(color, alpha * 0.4));
    grad.addColorStop(1, rgba(color, 0));
    ctx.fillStyle = grad;
    ctx.fillRect(room.x, room.y, room.w, room.h);
    ctx.restore();
  });

  // TVs projetam brilho azulado piscante
  DB.devices.forEach(dev => {
    if (dev.type !== 'tela' || !dev.state) return;
    const room = DB.rooms.find(r => r.id === dev.roomId);
    if (!room) return;
    const cx = room.x + dev.pos.x;
    const cy = room.y + dev.pos.y;
    const radius = 180;
    const flicker = 0.7 + Math.sin(time * 12 + cx) * 0.15 + Math.random() * 0.05;
    const alpha = 0.35 * flicker;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
    grad.addColorStop(0, `rgba(56,189,248,${alpha})`);
    grad.addColorStop(0.5, `rgba(56,189,248,${alpha * 0.3})`);
    grad.addColorStop(1, 'rgba(56,189,248,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(room.x, room.y, room.w, room.h);
    ctx.restore();
  });

  // Modo Festa: pulsação global colorida
  if (DB.config.houseMode === 'party') {
    const hue = (time * 60) % 360;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const grad = ctx.createRadialGradient(500, 300, 50, 500, 300, 600);
    grad.addColorStop(0, `hsla(${hue}, 100%, 60%, 0.08)`);
    grad.addColorStop(1, 'transparent');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1200, 800);
    ctx.restore();
  }
}

function drawEnergyFlow() {
  DB.devices.forEach(dev => {
    if (!dev.state || dev.type.startsWith('sensor')) return;
    const room = DB.rooms.find(r => r.id === dev.roomId);
    if (!room) return;
    const cx = room.x + room.w / 2;
    const cy = room.y + room.h / 2;
    const dx = room.x + dev.pos.x;
    const dy = room.y + dev.pos.y;
    ctx.save();
    ctx.strokeStyle = 'rgba(250,204,21,0.6)';
    ctx.lineWidth = 2 / view.scale;
    ctx.setLineDash([6, 6]);
    ctx.lineDashOffset = -time * 30;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(dx, dy);
    ctx.stroke();
    ctx.restore();
  });
}

function drawDevice(dev) {
  const room = DB.rooms.find(r => r.id === dev.roomId);
  if (!room) return;
  const cx = room.x + dev.pos.x;
  const cy = room.y + dev.pos.y;
  const isSelected = selectedId === dev.id;
  const isHover = hoverId === dev.id;
  const isSensor = dev.type.startsWith('sensor');

  // Anel de seleção/hover
  if (isSelected || isHover) {
    ctx.save();
    ctx.strokeStyle = isSelected ? '#38bdf8' : 'rgba(56,189,248,0.5)';
    ctx.lineWidth = 2 / view.scale;
    ctx.beginPath();
    ctx.arc(cx, cy, 22, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // Corpo
  let baseColor = '#334155';
  let glowColor = null;

  if (dev.state) {
    if (dev.type === 'luz') { baseColor = dev.rgb || '#fde047'; glowColor = dev.rgb || '#fde047'; }
    else if (dev.type === 'tela') { baseColor = '#0ea5e9'; glowColor = '#0ea5e9'; }
    else if (dev.type === 'ar') { baseColor = dev.mode === 'heat' ? '#f97316' : '#38bdf8'; glowColor = baseColor; }
    else if (dev.type === 'eletro') { baseColor = '#f97316'; glowColor = '#f97316'; }
    else if (dev.type === 'agua') { baseColor = '#22d3ee'; glowColor = '#22d3ee'; }
    else if (dev.type === 'cortina') { baseColor = '#a78bfa'; glowColor = '#a78bfa'; }
    else if (dev.type === 'porta') { baseColor = '#4ade80'; glowColor = '#4ade80'; }
    else if (dev.type === 'solar') { baseColor = '#facc15'; glowColor = '#facc15'; }
    else if (dev.type === 'carro') { baseColor = '#22c55e'; glowColor = '#22c55e'; }
    else if (isSensor) { baseColor = '#f59e0b'; glowColor = '#f59e0b'; }
  } else if (isSensor) {
    baseColor = '#475569';
  }

  // Halo do dispositivo
  if (glowColor && layers.glow) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const pulse = 0.8 + Math.sin(time * 3 + cx) * 0.2;
    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, 34);
    grad.addColorStop(0, rgba(glowColor, 0.6 * pulse));
    grad.addColorStop(1, rgba(glowColor, 0));
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Círculo do dispositivo
  ctx.save();
  ctx.shadowColor = baseColor;
  ctx.shadowBlur = dev.state ? 14 : 0;
  ctx.fillStyle = baseColor;
  ctx.beginPath();
  ctx.arc(cx, cy, 16, 0, Math.PI * 2);
  ctx.fill();

  // Borda
  ctx.strokeStyle = dev.state ? 'rgba(255,255,255,0.6)' : 'rgba(100,116,139,0.8)';
  ctx.lineWidth = 1.5 / view.scale;
  ctx.stroke();
  ctx.restore();

  // Ícone
  ctx.save();
  ctx.font = '14px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(ICONS[dev.type] || '⚙️', cx, cy);
  ctx.restore();

  // Nome
  if (layers.labels) {
    ctx.save();
    ctx.font = `${10 / view.scale}px Inter, sans-serif`;
    ctx.fillStyle = 'rgba(203,213,225,0.85)';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(dev.name.slice(0, 16), cx, cy + 20);
    ctx.restore();
  }

  // Valor numérico do sensor
  if (isSensor && dev.value !== null && dev.value !== undefined) {
    ctx.save();
    ctx.font = `bold ${10 / view.scale}px Inter, sans-serif`;
    ctx.fillStyle = '#f59e0b';
    ctx.textAlign = 'center';
    ctx.fillText(`${dev.value}`, cx, cy - 24);
    ctx.restore();
  }

  // Efeitos por tipo
  if (dev.state) {
    if (dev.type === 'agua') {
      if (Math.random() < 0.5) spawnParticle(cx, cy + 10, 'water', '#22d3ee');
    }
    if (dev.type === 'ar') {
      const color = dev.mode === 'heat' ? '#f97316' : '#38bdf8';
      ctx.save();
      ctx.strokeStyle = rgba(color, 0.4);
      ctx.lineWidth = 1.5 / view.scale;
      for (let i = 0; i < 2; i++) {
        const off = (time * 40 + i * 20) % 40;
        ctx.beginPath();
        ctx.arc(cx + off, cy, 5 + i * 4, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    }
    if (dev.type === 'solar') {
      ctx.save();
      const pulse = 0.4 + Math.sin(time * 4) * 0.3;
      ctx.strokeStyle = `rgba(250,204,21,${pulse})`;
      ctx.lineWidth = 1.5 / view.scale;
      for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + time;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(ang) * 20, cy + Math.sin(ang) * 20);
        ctx.lineTo(cx + Math.cos(ang) * 30, cy + Math.sin(ang) * 30);
        ctx.stroke();
      }
      ctx.restore();
    }
  }
}

function drawParticles() {
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx * 0.016;
    p.y += p.vy * 0.016;
    p.life -= 0.016;
    if (p.life <= 0) { particles.splice(i, 1); continue; }
    ctx.save();
    ctx.globalAlpha = p.life / p.maxLife;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

// ============================================================
// MINIMAPA
// ============================================================
function drawMinimap() {
  const W = minimap.width / window.devicePixelRatio;
  const H = minimap.height / window.devicePixelRatio;
  mctx.clearRect(0, 0, W, H);
  mctx.fillStyle = 'rgba(15,23,42,0.9)';
  mctx.fillRect(0, 0, W, H);

  // Bounding box da casa
  const minX = Math.min(...DB.rooms.map(r => r.x)) - 40;
  const minY = Math.min(...DB.rooms.map(r => r.y)) - 40;
  const maxX = Math.max(...DB.rooms.map(r => r.x + r.w)) + 40;
  const maxY = Math.max(...DB.rooms.map(r => r.y + r.h)) + 40;
  const houseW = maxX - minX;
  const houseH = maxY - minY;
  const scale = Math.min((W - 20) / houseW, (H - 20) / houseH);
  const ox = 10 - minX * scale;
  const oy = 10 - minY * scale;

  // Cômodos
  DB.rooms.forEach(room => {
    mctx.fillStyle = 'rgba(51,65,85,0.6)';
    mctx.fillRect(ox + room.x * scale, oy + room.y * scale, room.w * scale, room.h * scale);
    mctx.strokeStyle = 'rgba(100,116,139,0.8)';
    mctx.lineWidth = 1;
    mctx.strokeRect(ox + room.x * scale, oy + room.y * scale, room.w * scale, room.h * scale);
  });

  // Dispositivos ativos
  DB.devices.forEach(dev => {
    if (!dev.state) return;
    const room = DB.rooms.find(r => r.id === dev.roomId);
    if (!room) return;
    const cx = ox + (room.x + dev.pos.x) * scale;
    const cy = oy + (room.y + dev.pos.y) * scale;
    mctx.fillStyle = dev.type === 'luz' ? '#fde047' : '#38bdf8';
    mctx.beginPath();
    mctx.arc(cx, cy, 2.5, 0, Math.PI * 2);
    mctx.fill();
  });

  // Viewport atual
  const vw = canvas.width / window.devicePixelRatio;
  const vh = canvas.height / window.devicePixelRatio;
  const vx = (-view.x / view.scale) * scale + ox;
  const vy = (-view.y / view.scale) * scale + oy;
  const vwScaled = (vw / view.scale) * scale;
  const vhScaled = (vh / view.scale) * scale;
  mctx.strokeStyle = '#38bdf8';
  mctx.lineWidth = 1.5;
  mctx.strokeRect(vx, vy, vwScaled, vhScaled);
}

// ============================================================
// INTERAÇÃO (hit testing, drag, zoom, pan)
// ============================================================
function screenToWorld(sx, sy) {
  const rect = canvas.getBoundingClientRect();
  const x = sx - rect.left;
  const y = sy - rect.top;
  return {
    x: (x - view.x) / view.scale,
    y: (y - view.y) / view.scale
  };
}

function hitTestDevice(wx, wy) {
  for (let i = DB.devices.length - 1; i >= 0; i--) {
    const dev = DB.devices[i];
    const room = DB.rooms.find(r => r.id === dev.roomId);
    if (!room) continue;
    const cx = room.x + dev.pos.x;
    const cy = room.y + dev.pos.y;
    const dist = Math.hypot(wx - cx, wy - cy);
    if (dist <= 20) return dev;
  }
  return null;
}

function hitTestRoom(wx, wy) {
  for (let i = DB.rooms.length - 1; i >= 0; i--) {
    const r = DB.rooms[i];
    if (wx >= r.x && wx <= r.x + r.w && wy >= r.y && wy <= r.y + r.h) return r;
  }
  return null;
}

canvas.addEventListener('mousedown', (e) => {
  const w = screenToWorld(e.clientX, e.clientY);
  const dev = hitTestDevice(w.x, w.y);
  if (dev) {
    selectedId = dev.id;
    draggingId = dev.id;
    const room = DB.rooms.find(r => r.id === dev.roomId);
    dragOffset = { x: w.x - (room.x + dev.pos.x), y: w.y - (room.y + dev.pos.y) };
    updateSelectionPanel();
  } else {
    selectedId = null;
    updateSelectionPanel();
    isPanning = true;
    panStart = { x: e.clientX - view.x, y: e.clientY - view.y };
  }
});

canvas.addEventListener('mousemove', (e) => {
  const w = screenToWorld(e.clientX, e.clientY);

  if (draggingId) {
    const dev = DB.devices.find(d => d.id === draggingId);
    const room = DB.rooms.find(r => r.id === dev.roomId);
    if (dev && room) {
      const nx = w.x - dragOffset.x - room.x;
      const ny = w.y - dragOffset.y - room.y;
      dev.pos.x = Math.max(24, Math.min(room.w - 24, nx));
      dev.pos.y = Math.max(24, Math.min(room.h - 24, ny));
    }
    return;
  }

  if (isPanning) {
    view.x = e.clientX - panStart.x;
    view.y = e.clientY - panStart.y;
    return;
  }

  const hit = hitTestDevice(w.x, w.y);
  hoverId = hit ? hit.id : null;
  canvas.style.cursor = hit ? 'pointer' : 'grab';
});

window.addEventListener('mouseup', () => {
  if (draggingId) saveDB();
  draggingId = null;
  isPanning = false;
});

canvas.addEventListener('wheel', (e) => {
  e.preventDefault();
  const rect = canvas.getBoundingClientRect();
  const mx = e.clientX - rect.left;
  const my = e.clientY - rect.top;
  const before = screenToWorld(e.clientX, e.clientY);
  const delta = e.deltaY > 0 ? 0.9 : 1.1;
  view.targetScale = Math.min(3, Math.max(0.4, view.targetScale * delta));
  // zoom no cursor
  setTimeout(() => {
    const after = screenToWorld(e.clientX, e.clientY);
    view.x += (after.x - before.x) * view.scale;
    view.y += (after.y - before.y) * view.scale;
  }, 0);
});

canvas.addEventListener('click', (e) => {
  if (draggingId) return;
  const w = screenToWorld(e.clientX, e.clientY);
  const dev = hitTestDevice(w.x, w.y);
  if (dev) {
    if (['luz', 'ar'].includes(dev.type)) openDeviceControl(dev.id);
    else toggleDevice(dev.id);
    selectedId = dev.id;
    updateSelectionPanel();
  }
});

// ============================================================
// PAINEL DE SELEÇÃO CONTEXTUAL
// ============================================================
function updateSelectionPanel() {
  const panel = document.getElementById('selectionPanel');
  if (!selectedId) { panel.classList.add('hidden'); return; }
  const dev = DB.devices.find(d => d.id === selectedId);
  if (!dev) { panel.classList.add('hidden'); return; }
  panel.classList.remove('hidden');
  document.getElementById('selName').textContent = `${ICONS[dev.type]} ${dev.name}`;
  const body = document.getElementById('selBody');
  let html = `
    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
      <span>Estado: <strong style="color:${dev.state ? '#22c55e' : '#64748b'}">${dev.state ? 'LIGADO' : 'DESLIGADO'}</strong></span>
      <div class="switch ${dev.state ? 'on' : ''}" id="selSwitch"></div>
    </div>
    <span style="font-size:0.68rem;color:#475569">Potência: ${dev.power}W • ${dev.type}</span>`;
  if (dev.type === 'luz') {
    html += `
      <label style="display:flex;flex-direction:column;gap:2px">Brilho ${dev.dimmer}%
        <input type="range" id="selDimmer" min="0" max="100" value="${dev.dimmer}">
      </label>
      <label style="display:flex;flex-direction:column;gap:2px">Cor
        <input type="color" id="selColor" value="${dev.rgb || '#fde047'}">
      </label>`;
  }
  if (dev.type === 'ar') {
    html += `
      <label style="display:flex;flex-direction:column;gap:2px">Temperatura ${dev.temp}°C
        <input type="range" id="selTemp" min="16" max="30" value="${dev.temp}">
      </label>`;
  }
  html += `<button class="btn btn-ghost" style="width:100%;margin-top:4px" id="selEdit">✏️ Editar</button>`;
  body.innerHTML = html;

  document.getElementById('selSwitch').onclick = () => { toggleDevice(dev.id); updateSelectionPanel(); };
  const dim = document.getElementById('selDimmer');
  if (dim) dim.oninput = () => { dev.dimmer = +dim.value; saveDB(); updateSelectionPanel(); };
  const col = document.getElementById('selColor');
  if (col) col.oninput = () => { dev.rgb = col.value; saveDB(); };
  const tmp = document.getElementById('selTemp');
  if (tmp) tmp.oninput = () => { dev.temp = +tmp.value; saveDB(); updateSelectionPanel(); };
  document.getElementById('selEdit').onclick = () => openDeviceControl(dev.id);
}

document.getElementById('selClose').onclick = () => {
  selectedId = null; updateSelectionPanel();
};

// ============================================================
// CONTROLES GERAIS
// ============================================================
function toggleDevice(id, force) {
  const dev = DB.devices.find(d => d.id === id);
  if (!dev) return;
  dev.state = (force !== undefined) ? force : !dev.state;
  if (dev.type.startsWith('sensor')) dev.value = dev.state ? 1 : 0;
  saveDB(); renderDeviceList(document.getElementById('searchDevice')?.value || '');
  updateKPIs();
  addLog(`${ICONS[dev.type] || ''} ${dev.name} ${dev.state ? 'LIGADO' : 'DESLIGADO'}`);
  showToast(`${ICONS[dev.type] || ''} ${dev.name} ${dev.state ? 'LIGADO' : 'DESLIGADO'}`);
  evaluateRules();
  if (selectedId === id) updateSelectionPanel();
}

function openDeviceControl(id) {
  const dev = DB.devices.find(d => d.id === id);
  if (!dev) return;
  document.getElementById('ctrlTitle').textContent = `${ICONS[dev.type]} ${dev.name}`;
  const body = document.getElementById('ctrlBody');
  let html = `<label>Estado: <div class="switch ${dev.state ? 'on' : ''}" id="ctrlSwitch"></div></label>`;
  if (dev.type === 'luz') {
    html += `<label>Brilho (${dev.dimmer}%): <input type="range" id="ctrlDimmer" min="0" max="100" value="${dev.dimmer}"></label>
             <label>Cor: <input type="color" id="ctrlRgb" value="${dev.rgb || '#fde047'}"></label>`;
  }
  if (dev.type === 'ar') {
    html += `<label>Temperatura (${dev.temp}°C): <input type="range" id="ctrlTemp" min="16" max="30" value="${dev.temp}"></label>
             <label>Modo: <select id="ctrlMode">
               <option value="cool" ${dev.mode === 'cool' ? 'selected' : ''}>❄️ Frio</option>
               <option value="heat" ${dev.mode === 'heat' ? 'selected' : ''}>🔥 Quente</option>
               <option value="fan" ${dev.mode === 'fan' ? 'selected' : ''}>🌬️ Ventilar</option>
             </select></label>`;
  }
  body.innerHTML = html;
  document.getElementById('ctrlSwitch').onclick = () => { dev.state = !dev.state; saveDB(); updateKPIs(); openDeviceControl(id); };
  const dim = document.getElementById('ctrlDimmer');
  if (dim) dim.oninput = () => { dev.dimmer = +dim.value; saveDB(); };
  const rgb = document.getElementById('ctrlRgb');
  if (rgb) rgb.oninput = () => { dev.rgb = rgb.value; saveDB(); };
  const tmp = document.getElementById('ctrlTemp');
  if (tmp) tmp.oninput = () => { dev.temp = +tmp.value; saveDB(); };
  const mode = document.getElementById('ctrlMode');
  if (mode) mode.onchange = () => { dev.mode = mode.value; saveDB(); };
  document.getElementById('modalDeviceControl').classList.remove('hidden');
}

// ============================================================
// KPIs E ENERGIA
// ============================================================
let currentTotalPower = 0;
function updateKPIs() {
  const active = DB.devices.filter(d => d.state).length;
  currentTotalPower = DB.devices.reduce((s, d) => s + (d.state ? d.power : 0), 0);
  const cost = (currentTotalPower / 1000) * DB.config.tariff;
  const temps = DB.devices.filter(d => d.type === 'sensor-temp' && d.value !== null);
  const avgTemp = temps.length ? (temps.reduce((s, d) => s + Number(d.value), 0) / temps.length).toFixed(1) : '--';
  document.getElementById('kpiActive').textContent = active;
  document.getElementById('kpiPower').textContent = `${currentTotalPower} W`;
  document.getElementById('kpiCost').textContent = `R$ ${cost.toFixed(2)}`;
  document.getElementById('kpiTemp').textContent = `${avgTemp}°C`;
  const alerts = currentTotalPower > DB.config.powerAlertLimit ? 1 : 0;
  document.getElementById('kpiAlerts').textContent = alerts;
  if (alerts) addLog(`⚠️ Consumo alto: ${currentTotalPower}W`, 'warn');
  renderEnergyPanel(currentTotalPower, cost);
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
    const rp = DB.devices.filter(d => d.roomId === room.id && d.state).reduce((s, d) => s + d.power, 0);
    const card = document.createElement('div');
    card.className = 'device-card';
    card.innerHTML = `<div class="info"><span class="name">${room.icon} ${room.name}</span></div><strong>${rp} W</strong>`;
    byRoom.appendChild(card);
  });
}
function drawEnergyChart() {
  const c = document.getElementById('energyChart');
  if (!c) return;
  const cx2 = c.getContext('2d');
  cx2.clearRect(0, 0, c.width, c.height);
  cx2.strokeStyle = '#334155';
  cx2.beginPath(); cx2.moveTo(0, c.height - 10); cx2.lineTo(c.width, c.height - 10); cx2.stroke();
  if (energyHistory.length < 2) return;
  const max = Math.max(...energyHistory, 100);
  cx2.strokeStyle = '#38bdf8';
  cx2.lineWidth = 2;
  cx2.beginPath();
  energyHistory.forEach((v, i) => {
    const x = (i / (energyHistory.length - 1)) * c.width;
    const y = c.height - 10 - (v / max) * (c.height - 20);
    if (i === 0) cx2.moveTo(x, y); else cx2.lineTo(x, y);
  });
  cx2.stroke();
}

// ============================================================
// REGRAS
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
            saveDB(); updateKPIs();
            addLog(`⚙️ Regra "${rule.name}" executada`, 'rule');
          }, rule.delay * 1000);
        } else {
          action.state = newState;
          saveDB(); updateKPIs();
          addLog(`⚙️ Regra "${rule.name}" executada`, 'rule');
        }
      }
    }
  });
}

// ============================================================
// LISTAS E RENDERIZAÇÃO DE PAINÉIS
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
      </div>`;
    card.querySelector('.switch').onclick = (e) => { e.stopPropagation(); toggleDevice(dev.id); };
    const cb = card.querySelector('[data-ctrl]');
    if (cb) cb.onclick = (e) => { e.stopPropagation(); openDeviceControl(dev.id); };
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
        <span class="room">${room.w}×${room.h}</span>
      </div>
      <div class="actions"><button class="mini-btn" data-edit-room="${room.id}">✏️</button></div>`;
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
      <div class="actions"><button class="mini-btn" data-run="${sc.id}">▶️</button></div>`;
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
  saveDB(); renderDeviceList(); updateKPIs();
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
// MODAIS E CADASTROS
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
  saveDB(); renderRoomList(); populateSelects();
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
    id: 'dev-' + Date.now(), roomId, name, type,
    power: +document.getElementById('devPower').value || 0,
    state: false, dimmer: 100, rgb: '#fde047', temp: 22, mode: 'cool', value: null,
    pos: { x: +document.getElementById('devX').value, y: +document.getElementById('devY').value }
  });
  saveDB(); renderDeviceList(); populateSelects();
  document.getElementById('modalDevice').classList.add('hidden');
  showToast(`🔌 Dispositivo "${name}" adicionado`);
};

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

document.getElementById('btnAddRule').onclick = () => {
  populateSelects();
  document.getElementById('ruleName').value = '';
  document.getElementById('modalRule').classList.remove('hidden');
};
document.getElementById('saveRule').onclick = () => {
  const name = document.getElementById('ruleName').value.trim();
  if (!name) return;
  DB.rules.push({
    id: 'r-' + Date.now(), name,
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

document.querySelectorAll('[data-close]').forEach(btn => {
  btn.onclick = () => document.getElementById(btn.dataset.close).classList.add('hidden');
});
document.querySelectorAll('.tab').forEach(tab => {
  tab.onclick = () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(tc => tc.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById('tab-' + tab.dataset.tab).classList.add('active');
  };
});

document.getElementById('btnExport').onclick = () => {
  const blob = new Blob([JSON.stringify(DB, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'casa-inteligente-v4.json';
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

document.getElementById('btnAllOff').onclick = () => {
  DB.devices.forEach(d => d.state = false);
  saveDB(); renderDeviceList(); updateKPIs();
  addLog('⏻ Todos os dispositivos desligados');
  showToast('⏻ Tudo desligado');
};
document.getElementById('btnPanic').onclick = () => {
  DB.devices.forEach(d => { if (d.type === 'luz') d.state = true; });
  saveDB(); renderDeviceList(); updateKPIs();
  addLog('🚨 MODO PÂNICO ATIVADO', 'warn');
  showToast('🚨 Modo Pânico ativado!');
  speak('Modo pânico ativado');
};

document.getElementById('searchDevice')?.addEventListener('input', e => renderDeviceList(e.target.value));

function updateClock() {
  document.getElementById('clock').textContent = new Date().toLocaleTimeString('pt-BR');
}
setInterval(updateClock, 1000); updateClock();

document.getElementById('houseMode').onchange = (e) => {
  DB.config.houseMode = e.target.value;
  document.getElementById('houseModeBadge').textContent = e.target.options[e.target.selectedIndex].text;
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
  layers.energy = !layers.energy;
  document.querySelector('[data-layer="energy"]').classList.toggle('active', layers.energy);
};
document.querySelectorAll('[data-layer]').forEach(btn => {
  btn.onclick = () => {
    const k = btn.dataset.layer;
    layers[k] = !layers[k];
    btn.classList.toggle('active', layers[k]);
  };
});
document.getElementById('btnZoomIn').onclick = () => { view.targetScale = Math.min(3, view.targetScale * 1.2); document.getElementById('hudZoom').textContent = Math.round(view.targetScale * 100) + '%'; };
document.getElementById('btnZoomOut').onclick = () => { view.targetScale = Math.max(0.4, view.targetScale / 1.2); document.getElementById('hudZoom').textContent = Math.round(view.targetScale * 100) + '%'; };
document.getElementById('btnResetView').onclick = () => { view.x = 80; view.y = 60; view.targetScale = 1; document.getElementById('hudZoom').textContent = '100%'; };

document.getElementById('btnSaveTemplate').onclick = () => {
  localStorage.setItem('smartHomeTemplate', JSON.stringify(DB));
  showToast('💾 Template salvo');
};
document.getElementById('btnLoadDefault').onclick = () => {
  if (!confirm('Restaurar padrão? Alterações serão perdidas.')) return;
  DB = JSON.parse(JSON.stringify(DEFAULT_DB));
  saveDB(); renderAll(); showToast('🔄 Padrão restaurado');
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
  if (mode === 'party') {
    DB.devices.forEach(d => {
      if (d.type === 'luz') {
        d.state = true;
        d.rgb = '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
      }
    });
  }
  saveDB(); renderDeviceList(); updateKPIs();
}
function runSceneByName(part) {
  const sc = DB.scenes.find(s => s.name.toLowerCase().includes(part.toLowerCase()));
  if (sc) runScene(sc.id);
}

// Simulação contínua
setInterval(() => {
  const speed = +document.getElementById('simSpeed').value || 1;
  if (DB.config.sensorSim) {
    DB.devices.forEach(d => {
      if (d.type === 'sensor-temp') {
        const drift = (Math.random() - 0.5) * 0.3 * speed;
        d.value = Math.min(35, Math.max(16, +(Number(d.value || 24) + drift).toFixed(1)));
      }
      if (d.type === 'sensor-lux') {
        d.value = Math.round(Math.max(0, Math.min(1000, Number(d.value || 300) + (Math.random() - 0.5) * 50 * speed)));
      }
      if (d.type === 'sensor-presenca' && Math.random() < 0.08 * speed) d.state = !d.state;
      if (d.type === 'sensor-fumaca' && Math.random() < 0.01) d.state = true;
    });
  }
  evaluateRules();
  updateKPIs();
}, 2000);

// Voz
const btnVoice = document.getElementById('btnVoice');
const voiceModal = document.getElementById('voiceModal');
const voiceText = document.getElementById('voiceText');
let recognition;
if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  recognition = new SR(); recognition.lang = 'pt-BR';
  recognition.onresult = (e) => {
    const txt = e.results[0][0].transcript.toLowerCase();
    voiceText.textContent = `Você disse: "${txt}"`;
    processVoiceCommand(txt);
    setTimeout(() => { voiceModal.classList.add('hidden'); btnVoice.classList.remove('listening'); }, 1200);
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
  voiceModal.classList.add('hidden'); btnVoice.classList.remove('listening');
  try { recognition && recognition.stop(); } catch (e) {}
};
function processVoiceCommand(txt) {
  if (txt.includes('modo cinema')) { applyHouseMode('cinema'); speak('Modo cinema ativado'); return; }
  if (txt.includes('boa noite')) { applyHouseMode('night'); speak('Boa noite'); return; }
  if (txt.includes('tudo desligado') || txt.includes('desligar tudo')) {
    DB.devices.forEach(d => d.state = false);
    saveDB(); renderDeviceList(); updateKPIs(); speak('Tudo desligado'); return;
  }
  if (txt.includes('quanto') && (txt.includes('gastando') || txt.includes('consumo'))) {
    speak(`O consumo atual é de ${currentTotalPower} watts`); return;
  }
  const tempMatch = txt.match(/(\d{2})\s*(graus|°c)/);
  if (tempMatch && txt.includes('ar')) {
    const temp = +tempMatch[1];
    const ar = DB.devices.find(d => d.type === 'ar' && txt.includes(d.name.toLowerCase().split(' ')[0]));
    if (ar) { ar.temp = temp; ar.state = true; saveDB(); updateKPIs(); speak(`Ar ajustado para ${temp} graus`); return; }
  }
  const dimMatch = txt.match(/(\d{1,3})\s*%/);
  if (dimMatch) {
    const val = +dimMatch[1];
    DB.devices.forEach(d => {
      if (d.type === 'luz' && txt.includes(d.name.toLowerCase().split(' ').slice(-1)[0])) {
        d.dimmer = val; d.state = true;
      }
    });
    saveDB(); updateKPIs(); speak(`Brilho em ${val} por cento`); return;
  }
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
  renderDeviceList(); renderRoomList(); renderScenes();
  renderRules(); renderLogs(); populateSelects(); updateKPIs();
  document.getElementById('houseMode').value = DB.config.houseMode;
  document.getElementById('tariff').value = DB.config.tariff;
  document.getElementById('powerAlertLimit').value = DB.config.powerAlertLimit;
  document.getElementById('ttsEnabled').checked = DB.config.ttsEnabled;
  document.getElementById('sensorSim').checked = DB.config.sensorSim;
  document.getElementById('solarGen').value = DB.config.solarGen;
  document.getElementById('solarLabel').textContent = `${DB.config.solarGen} W`;
}
renderAll();
addLog('🏠 Sistema Casa Inteligente v4.0 Canvas iniciado');
requestAnimationFrame(render);
