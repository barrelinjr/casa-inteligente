// ============================================================
// CASA INTELIGENTE v5.0 — GÊMEO DIGITAL 3D (Three.js WebGL)
// ============================================================
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { CSS2DRenderer, CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js';

// ============================================================
// BANCO DE DADOS (mesma estrutura da v4)
// ============================================================
const ICONS = {
  luz: '💡', tela: '📺', ar: '❄️', eletro: '🔌', agua: '🚰',
  cortina: '🪟', porta: '🚪', 'sensor-temp': '🌡️',
  'sensor-presenca': '📡', solar: '☀️', carro: '🚗'
};

const DEFAULT_DB = {
  config: { houseMode: 'home', tariff: 0.85, powerAlertLimit: 5000, ttsEnabled: true, sensorSim: true, solarGen: 1200 },
  rooms: [
    { id: 'sala',     name: 'Sala',     icon: '🛋️', x: 40,  y: 40,  w: 300, h: 200 },
    { id: 'cozinha',  name: 'Cozinha',  icon: '🍳', x: 360, y: 40,  w: 260, h: 200 },
    { id: 'quarto1',  name: 'Quarto',   icon: '🛏️', x: 640, y: 40,  w: 220, h: 200 },
    { id: 'banheiro', name: 'Banheiro', icon: '🚿', x: 640, y: 260, w: 220, h: 160 },
    { id: 'garagem',  name: 'Garagem',  icon: '🚗', x: 40,  y: 260, w: 300, h: 160 },
    { id: 'corredor', name: 'Corredor', icon: '🚶', x: 360, y: 260, w: 260, h: 160 }
  ],
  devices: [
    { id: 'luz-sala', roomId: 'sala', name: 'Luz da Sala', type: 'luz', power: 60, state: false, dimmer: 100, rgb: '#fde047', pos: { x: 60, y: 60 }, value: null },
    { id: 'tv-sala', roomId: 'sala', name: 'TV da Sala', type: 'tela', power: 120, state: false, pos: { x: 180, y: 70 }, value: null },
    { id: 'ar-sala', roomId: 'sala', name: 'Ar da Sala', type: 'ar', power: 1500, state: false, temp: 22, mode: 'cool', pos: { x: 240, y: 50 }, value: null },
    { id: 'cortina-sala', roomId: 'sala', name: 'Cortina Sala', type: 'cortina', power: 20, state: false, pos: { x: 40, y: 130 }, value: null },
    { id: 'sensor-temp-sala', roomId: 'sala', name: 'Temp. Sala', type: 'sensor-temp', power: 1, state: true, value: 24.5, pos: { x: 120, y: 140 } },
    { id: 'luz-cozinha', roomId: 'cozinha', name: 'Luz da Cozinha', type: 'luz', power: 60, state: false, dimmer: 100, rgb: '#fde047', pos: { x: 50, y: 60 }, value: null },
    { id: 'microondas', roomId: 'cozinha', name: 'Micro-ondas', type: 'eletro', power: 1200, state: false, pos: { x: 110, y: 70 }, value: null },
    { id: 'geladeira', roomId: 'cozinha', name: 'Geladeira', type: 'eletro', power: 250, state: true, pos: { x: 170, y: 70 }, value: null },
    { id: 'cafeteira', roomId: 'cozinha', name: 'Cafeteira', type: 'eletro', power: 800, state: false, pos: { x: 210, y: 130 }, value: null },
    { id: 'fogao', roomId: 'cozinha', name: 'Fogão', type: 'eletro', power: 2000, state: false, pos: { x: 90, y: 140 }, value: null },
    { id: 'torneira', roomId: 'cozinha', name: 'Torneira', type: 'agua', power: 0, state: false, pos: { x: 180, y: 150 }, value: null },
    { id: 'luz-quarto', roomId: 'quarto1', name: 'Luz do Quarto', type: 'luz', power: 40, state: false, dimmer: 100, rgb: '#fde047', pos: { x: 50, y: 60 }, value: null },
    { id: 'ar-quarto', roomId: 'quarto1', name: 'Ar do Quarto', type: 'ar', power: 1200, state: false, temp: 21, mode: 'cool', pos: { x: 150, y: 50 }, value: null },
    { id: 'tv-quarto', roomId: 'quarto1', name: 'TV do Quarto', type: 'tela', power: 100, state: false, pos: { x: 90, y: 130 }, value: null },
    { id: 'abajur', roomId: 'quarto1', name: 'Abajur', type: 'luz', power: 30, state: false, dimmer: 80, rgb: '#fbbf24', pos: { x: 160, y: 140 }, value: null },
    { id: 'luz-banheiro', roomId: 'banheiro', name: 'Luz do Banheiro', type: 'luz', power: 40, state: false, dimmer: 100, rgb: '#fde047', pos: { x: 50, y: 60 }, value: null },
    { id: 'chuveiro', roomId: 'banheiro', name: 'Chuveiro', type: 'agua', power: 5500, state: false, pos: { x: 110, y: 60 }, value: null },
    { id: 'torneira-banh', roomId: 'banheiro', name: 'Torneira Banh.', type: 'agua', power: 0, state: false, pos: { x: 170, y: 110 }, value: null },
    { id: 'luz-garagem', roomId: 'garagem', name: 'Luz da Garagem', type: 'luz', power: 60, state: false, dimmer: 100, rgb: '#fde047', pos: { x: 50, y: 60 }, value: null },
    { id: 'portao', roomId: 'garagem', name: 'Portão', type: 'porta', power: 300, state: false, pos: { x: 160, y: 60 }, value: null },
    { id: 'carregador', roomId: 'garagem', name: 'Carregador EV', type: 'carro', power: 7000, state: false, pos: { x: 240, y: 100 }, value: null },
    { id: 'luz-corredor', roomId: 'corredor', name: 'Luz Corredor', type: 'luz', power: 30, state: false, dimmer: 100, rgb: '#fde047', pos: { x: 60, y: 60 }, value: null },
    { id: 'sensor-presenca', roomId: 'corredor', name: 'Sensor Presença', type: 'sensor-presenca', power: 1, state: false, pos: { x: 190, y: 60 }, value: null }
  ],
  scenes: [
    { id: 'sc-cinema', name: '🎬 Modo Cinema', actions: [
      { deviceId: 'luz-sala', state: false }, { deviceId: 'tv-sala', state: true }, { deviceId: 'cortina-sala', state: true }
    ]},
    { id: 'sc-noite', name: '🌙 Boa Noite', actions: [
      { deviceId: 'luz-sala', state: false }, { deviceId: 'luz-cozinha', state: false },
      { deviceId: 'luz-quarto', state: true }, { deviceId: 'abajur', state: true }
    ]},
    { id: 'sc-dia', name: '☀️ Bom Dia', actions: [
      { deviceId: 'cortina-sala', state: true }, { deviceId: 'cafeteira', state: true }, { deviceId: 'luz-cozinha', state: true }
    ]}
  ],
  rules: [
    { id: 'r1', name: 'Presença acende corredor', sensorId: 'sensor-presenca', cond: 'on', val: 0, actionId: 'luz-corredor', actionState: 'on', delay: 0 }
  ],
  logs: []
};

let DB = loadDB();
function loadDB() {
  const raw = localStorage.getItem('smartHomeDB_v5');
  if (raw) { try { const p = JSON.parse(raw); if (p && p.rooms && p.devices) return p; } catch (e) {} }
  return JSON.parse(JSON.stringify(DEFAULT_DB));
}
function saveDB() { localStorage.setItem('smartHomeDB_v5', JSON.stringify(DB)); }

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
  try { const u = new SpeechSynthesisUtterance(text); u.lang = 'pt-BR'; window.speechSynthesis.speak(u); } catch (e) {}
}

// ============================================================
// CONVERSÃO DE COORDENADAS (px do DB -> metros da cena 3D)
// ============================================================
const SCALE = 0.02; // 100px = 2m
const WALL_HEIGHT = 2.5;

function roomToWorld(room) {
  const w = room.w * SCALE, d = room.h * SCALE;
  const cx = (room.x + room.w / 2) * SCALE;
  const cz = (room.y + room.h / 2) * SCALE;
  return { cx, cz, w, d };
}
function deviceToWorld(room, dev) {
  const { cx, cz } = roomToWorld(room);
  return {
    x: cx + (dev.pos.x - room.w / 2) * SCALE,
    y: 0,
    z: cz + (dev.pos.y - room.h / 2) * SCALE
  };
}

// ============================================================
// SETUP THREE.JS
// ============================================================
const container = document.getElementById('canvas3d');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x05070d);
scene.fog = new THREE.Fog(0x05070d, 30, 80);

const camera = new THREE.PerspectiveCamera(50, container.clientWidth / container.clientHeight, 0.1, 200);
camera.position.set(18, 18, 22);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(container.clientWidth, container.clientHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.1;
container.appendChild(renderer.domElement);

const labelRenderer = new CSS2DRenderer();
labelRenderer.setSize(container.clientWidth, container.clientHeight);
labelRenderer.domElement.style.position = 'absolute';
labelRenderer.domElement.style.top = '0';
labelRenderer.domElement.style.left = '0';
labelRenderer.domElement.style.pointerEvents = 'none';
container.appendChild(labelRenderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.maxPolarAngle = Math.PI / 2.1;
controls.minDistance = 6;
controls.maxDistance = 60;
controls.target.set(9, 0, 6);

// ============================================================
// LUZES GLOBAIS
// ============================================================
const ambient = new THREE.AmbientLight(0x334155, 0.4);
scene.add(ambient);

const hemi = new THREE.HemisphereLight(0x38bdf8, 0x0f172a, 0.5);
scene.add(hemi);

const sun = new THREE.DirectionalLight(0xffffff, 1.2);
sun.position.set(20, 30, 15);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.left = -30;
sun.shadow.camera.right = 30;
sun.shadow.camera.top = 30;
sun.shadow.camera.bottom = -30;
sun.shadow.camera.near = 1;
sun.shadow.camera.far = 80;
scene.add(sun);

// Piso infinito
const groundMat = new THREE.MeshStandardMaterial({ color: 0x0a1020, roughness: 0.9, metalness: 0.1 });
const ground = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), groundMat);
ground.rotation.x = -Math.PI / 2;
ground.position.y = -0.01;
ground.receiveShadow = true;
scene.add(ground);

// ============================================================
// CAMADAS VISUAIS
// ============================================================
const layers = { glow: true, labels: true, walls: true, shadows: true, energy: false };

// Coleções de objetos
const roomMeshes = new Map();     // roomId -> { floor, walls, label, group }
const deviceMeshes = new Map();   // deviceId -> { group, mesh, light, label, energyLine, particles }
const energyLines = new THREE.Group();
scene.add(energyLines);

// ============================================================
// CONSTRUÇÃO DE CÔMODOS 3D
// ============================================================
function buildRooms() {
  // Limpa cômodos antigos
  roomMeshes.forEach(({ group }) => scene.remove(group));
  roomMeshes.clear();

  DB.rooms.forEach(room => {
    const group = new THREE.Group();
    const { cx, cz, w, d } = roomToWorld(room);

    // Piso
    const floorMat = new THREE.MeshStandardMaterial({ color: 0x1a2438, roughness: 0.85, metalness: 0.05 });
    const floor = new THREE.Mesh(new THREE.BoxGeometry(w, 0.05, d), floorMat);
    floor.position.set(cx, 0.025, cz);
    floor.receiveShadow = true;
    floor.castShadow = true;
    group.add(floor);

    // Paredes (4 lados finos)
    const wallMat = new THREE.MeshStandardMaterial({
      color: 0x334155, roughness: 0.95, metalness: 0.02,
      transparent: true, opacity: 0.95
    });
    const t = 0.08; // espessura
    const walls = new THREE.Group();
    // Norte (z - d/2)
    const wN = new THREE.Mesh(new THREE.BoxGeometry(w, WALL_HEIGHT, t), wallMat);
    wN.position.set(cx, WALL_HEIGHT / 2, cz - d / 2);
    wN.castShadow = true; wN.receiveShadow = true;
    walls.add(wN);
    // Sul
    const wS = new THREE.Mesh(new THREE.BoxGeometry(w, WALL_HEIGHT, t), wallMat);
    wS.position.set(cx, WALL_HEIGHT / 2, cz + d / 2);
    wS.castShadow = true; wS.receiveShadow = true;
    walls.add(wS);
    // Oeste
    const wW = new THREE.Mesh(new THREE.BoxGeometry(t, WALL_HEIGHT, d), wallMat);
    wW.position.set(cx - w / 2, WALL_HEIGHT / 2, cz);
    wW.castShadow = true; wW.receiveShadow = true;
    walls.add(wW);
    // Leste
    const wE = new THREE.Mesh(new THREE.BoxGeometry(t, WALL_HEIGHT, d), wallMat);
    wE.position.set(cx + w / 2, WALL_HEIGHT / 2, cz);
    wE.castShadow = true; wE.receiveShadow = true;
    walls.add(wE);
    group.add(walls);

    // Rótulo CSS2D
    const labelDiv = document.createElement('div');
    labelDiv.className = 'room-label';
    labelDiv.textContent = `${room.icon} ${room.name}`;
    labelDiv.style.color = '#94a3b8';
    labelDiv.style.fontSize = '13px';
    labelDiv.style.fontWeight = '700';
    labelDiv.style.textShadow = '0 1px 4px rgba(0,0,0,0.8)';
    const label = new CSS2DObject(labelDiv);
    label.position.set(cx, WALL_HEIGHT + 0.3, cz);
    group.add(label);

    scene.add(group);
    roomMeshes.set(room.id, { group, floor, walls, label, floorMat });
  });
}

// ============================================================
// CONSTRUÇÃO DE DISPOSITIVOS 3D
// ============================================================
function buildDevices() {
  deviceMeshes.forEach(({ group, light }) => {
    scene.remove(group);
    if (light) scene.remove(light);
  });
  deviceMeshes.clear();

  DB.devices.forEach(dev => {
    const room = DB.rooms.find(r => r.id === dev.roomId);
    if (!room) return;
    const pos = deviceToWorld(room, dev);

    const group = new THREE.Group();
    group.position.set(pos.x, 0, pos.z);

    let mesh, light = null, baseY = 0.6;

    if (dev.type === 'luz') {
      // Esfera luminosa + poste
      mesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.22, 20, 20),
        new THREE.MeshStandardMaterial({ color: 0x475569, emissive: 0x000000, emissiveIntensity: 0 })
      );
      mesh.position.y = 2.0;
      baseY = 2.0;
      mesh.castShadow = true;
      group.add(mesh);

      // Poste fino
      const pole = new THREE.Mesh(
        new THREE.CylinderGeometry(0.03, 0.03, 2.0, 8),
        new THREE.MeshStandardMaterial({ color: 0x1e293b })
      );
      pole.position.y = 1.0;
      group.add(pole);

      // PointLight
      light = new THREE.PointLight(0xfde047, 0, 12, 2);
      light.position.set(0, 2.0, 0);
      light.castShadow = layers.shadows;
      light.shadow.mapSize.set(512, 512);
      group.add(light);
    }
    else if (dev.type === 'tela') {
      // Caixa achatada
      mesh = new THREE.Mesh(
        new THREE.BoxGeometry(1.2, 0.7, 0.1),
        new THREE.MeshStandardMaterial({ color: 0x111827, emissive: 0x000000, emissiveIntensity: 0 })
      );
      mesh.position.y = 1.4;
      baseY = 1.4;
      mesh.castShadow = true;
      group.add(mesh);
      // Suporte
      const stand = new THREE.Mesh(
        new THREE.BoxGeometry(0.2, 1.0, 0.2),
        new THREE.MeshStandardMaterial({ color: 0x1e293b })
      );
      stand.position.y = 0.5;
      group.add(stand);

      light = new THREE.PointLight(0x38bdf8, 0, 8, 2);
      light.position.set(0, 1.6, 0.3);
      group.add(light);
    }
    else if (dev.type === 'ar') {
      // Caixa alongada suspensa
      mesh = new THREE.Mesh(
        new THREE.BoxGeometry(1.4, 0.3, 0.4),
        new THREE.MeshStandardMaterial({ color: 0xe2e8f0, emissive: 0x000000, emissiveIntensity: 0 })
      );
      mesh.position.y = 2.2;
      baseY = 2.2;
      mesh.castShadow = true;
      group.add(mesh);
    }
    else if (dev.type === 'eletro') {
      mesh = new THREE.Mesh(
        new THREE.BoxGeometry(0.7, 0.9, 0.7),
        new THREE.MeshStandardMaterial({ color: 0x334155, emissive: 0x000000, emissiveIntensity: 0 })
      );
      mesh.position.y = 0.45;
      baseY = 0.45;
      mesh.castShadow = true;
      group.add(mesh);
    }
    else if (dev.type === 'agua') {
      mesh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.18, 0.18, 0.7, 16),
        new THREE.MeshStandardMaterial({ color: 0x64748b, emissive: 0x000000, emissiveIntensity: 0 })
      );
      mesh.position.y = 0.35;
      baseY = 0.35;
      mesh.castShadow = true;
      group.add(mesh);
    }
    else if (dev.type === 'cortina') {
      mesh = new THREE.Mesh(
        new THREE.BoxGeometry(0.1, 2.2, 1.5),
        new THREE.MeshStandardMaterial({ color: 0x475569, emissive: 0x000000, emissiveIntensity: 0 })
      );
      mesh.position.y = 1.1;
      baseY = 1.1;
      mesh.castShadow = true;
      group.add(mesh);
    }
    else if (dev.type === 'porta') {
      mesh = new THREE.Mesh(
        new THREE.BoxGeometry(1.2, 2.2, 0.15),
        new THREE.MeshStandardMaterial({ color: 0x475569, emissive: 0x000000, emissiveIntensity: 0 })
      );
      mesh.position.y = 1.1;
      baseY = 1.1;
      mesh.castShadow = true;
      group.add(mesh);
    }
    else if (dev.type === 'sensor-temp' || dev.type === 'sensor-presenca') {
      mesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.15, 16, 16),
        new THREE.MeshStandardMaterial({ color: 0x64748b, emissive: 0x000000, emissiveIntensity: 0 })
      );
      mesh.position.y = 1.5;
      baseY = 1.5;
      group.add(mesh);
    }
    else if (dev.type === 'solar') {
      mesh = new THREE.Mesh(
        new THREE.BoxGeometry(1.5, 0.1, 1.0),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, emissive: 0x000000, emissiveIntensity: 0 })
      );
      mesh.position.y = 1.8;
      mesh.rotation.x = -Math.PI / 6;
      baseY = 1.8;
      mesh.castShadow = true;
      group.add(mesh);
    }
    else if (dev.type === 'carro') {
      mesh = new THREE.Mesh(
        new THREE.BoxGeometry(1.6, 0.7, 0.8),
        new THREE.MeshStandardMaterial({ color: 0x22c55e, emissive: 0x000000, emissiveIntensity: 0 })
      );
      mesh.position.y = 0.5;
      baseY = 0.5;
      mesh.castShadow = true;
      group.add(mesh);
    }
    else {
      mesh = new THREE.Mesh(
        new THREE.BoxGeometry(0.5, 0.5, 0.5),
        new THREE.MeshStandardMaterial({ color: 0x475569 })
      );
      mesh.position.y = 0.25;
      group.add(mesh);
    }

    // Tag de raycast
    mesh.userData = { deviceId: dev.id };
    group.userData = { deviceId: dev.id, roomId: dev.roomId };

    // Rótulo
    const labelDiv = document.createElement('div');
    labelDiv.className = 'device-label';
    labelDiv.textContent = dev.name;
    labelDiv.style.color = '#cbd5e1';
    labelDiv.style.fontSize = '10px';
    labelDiv.style.background = 'rgba(15,23,42,0.75)';
    labelDiv.style.padding = '2px 6px';
    labelDiv.style.borderRadius = '4px';
    labelDiv.style.border = '1px solid rgba(51,65,85,0.7)';
    labelDiv.style.whiteSpace = 'nowrap';
    const label = new CSS2DObject(labelDiv);
    label.position.set(0, baseY + 0.6, 0);
    group.add(label);

    // Linha de energia (inicialmente invisível)
    const lineMat = new THREE.LineBasicMaterial({ color: 0xfacc15, transparent: true, opacity: 0.0 });
    const lineGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, 0.05, 0),
      new THREE.Vector3(0, 0.05, 0)
    ]);
    const energyLine = new THREE.Line(lineGeo, lineMat);
    energyLines.add(energyLine);

    scene.add(group);
    deviceMeshes.set(dev.id, {
      group, mesh, light, label, baseY, energyLine, labelDiv
    });

    updateDeviceVisual(dev);
  });
}

// ============================================================
// ATUALIZAÇÃO VISUAL DE UM DISPOSITIVO
// ============================================================
function updateDeviceVisual(dev) {
  const entry = deviceMeshes.get(dev.id);
  if (!entry) return;
  const { mesh, light, labelDiv } = entry;
  if (!mesh) return;

  const mat = mesh.material;
  const room = DB.rooms.find(r => r.id === dev.roomId);
  if (!room) return;
  const wpos = deviceToWorld(room, dev);
  const px = wpos.x, pz = wpos.z;

  if (dev.type === 'luz') {
    const color = new THREE.Color(dev.rgb || '#fde047');
    const intensity = dev.state ? (dev.dimmer || 100) / 100 : 0;
    mat.emissive.copy(color);
    mat.emissiveIntensity = intensity * 2.2;
    mat.color.set(dev.state ? color : 0x475569);
    if (light) {
      light.color.copy(color);
      light.intensity = intensity * 6;
      light.position.set(0, 2.0, 0);
    }
  }
  else if (dev.type === 'tela') {
    mat.emissive.set(dev.state ? 0x0ea5e9 : 0x000000);
    mat.emissiveIntensity = dev.state ? 1.6 : 0;
    mat.color.set(dev.state ? 0x0ea5e9 : 0x111827);
    if (light) light.intensity = dev.state ? 2.2 : 0;
  }
  else if (dev.type === 'ar') {
    const color = dev.mode === 'heat' ? 0xf97316 : 0x38bdf8;
    mat.emissive.set(dev.state ? color : 0x000000);
    mat.emissiveIntensity = dev.state ? 1.0 : 0;
    mat.color.set(dev.state ? color : 0xe2e8f0);
  }
  else if (dev.type === 'eletro') {
    mat.emissive.set(dev.state ? 0xf97316 : 0x000000);
    mat.emissiveIntensity = dev.state ? 0.9 : 0;
    mat.color.set(dev.state ? 0xf97316 : 0x334155);
  }
  else if (dev.type === 'agua') {
    mat.emissive.set(dev.state ? 0x22d3ee : 0x000000);
    mat.emissiveIntensity = dev.state ? 1.2 : 0;
    mat.color.set(dev.state ? 0x22d3ee : 0x64748b);
  }
  else if (dev.type === 'cortina') {
    mat.emissive.set(dev.state ? 0xa78bfa : 0x000000);
    mat.emissiveIntensity = dev.state ? 0.8 : 0;
    mat.color.set(dev.state ? 0xa78bfa : 0x475569);
  }
  else if (dev.type === 'porta') {
    mat.emissive.set(dev.state ? 0x4ade80 : 0x000000);
    mat.emissiveIntensity = dev.state ? 0.8 : 0;
    mat.color.set(dev.state ? 0x4ade80 : 0x475569);
  }
  else if (dev.type === 'sensor-temp' || dev.type === 'sensor-presenca') {
    mat.emissive.set(dev.state ? 0xf59e0b : 0x000000);
    mat.emissiveIntensity = dev.state ? 1.0 : 0;
    mat.color.set(dev.state ? 0xf59e0b : 0x64748b);
  }
  else if (dev.type === 'solar') {
    mat.emissive.set(dev.state ? 0xfacc15 : 0x000000);
    mat.emissiveIntensity = dev.state ? 1.4 : 0;
    mat.color.set(dev.state ? 0xfacc15 : 0x1e293b);
  }
  else if (dev.type === 'carro') {
    mat.emissive.set(dev.state ? 0x22c55e : 0x000000);
    mat.emissiveIntensity = dev.state ? 1.0 : 0;
    mat.color.set(dev.state ? 0x22c55e : 0x1e293b);
  }

  // Rótulo visível apenas se camada labels estiver ativa
  labelDiv.style.display = layers.labels ? 'block' : 'none';

  // Label de sensor com valor
  if (dev.type === 'sensor-temp' && dev.value !== null) {
    labelDiv.textContent = `${dev.name}: ${dev.value}°C`;
  } else {
    labelDiv.textContent = dev.name;
  }

  // Linha de energia
  if (entry.energyLine) {
    const roomCenter = roomToWorld(room);
    const positions = entry.energyLine.geometry.attributes.position;
    positions.setXYZ(0, wpos.x, 0.05, wpos.z);
    positions.setXYZ(1, roomCenter.cx, 0.05, roomCenter.cz);
    positions.needsUpdate = true;
    entry.energyLine.material.opacity = (layers.energy && dev.state && !dev.type.startsWith('sensor')) ? 0.7 : 0;
  }
}

function updateAllDeviceVisuals() {
  DB.devices.forEach(d => updateDeviceVisual(d));
}

// ============================================================
// ATUALIZAÇÃO DE CAMADAS
// ============================================================
function applyLayers() {
  roomMeshes.forEach(({ walls }) => { walls.visible = layers.walls; });
  deviceMeshes.forEach(({ labelDiv }) => { labelDiv.style.display = layers.labels ? 'block' : 'none'; });
  scene.traverse(obj => {
    if (obj.isPointLight) obj.castShadow = layers.shadows;
  });
  updateAllDeviceVisuals();
}

// ============================================================
// INTERAÇÃO: RAYCASTER + DRAG
// ============================================================
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let selectedId = null, hoverId = null, draggingId = null;
let dragPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
let dragIntersect = new THREE.Vector3();
let dragOffset = new THREE.Vector3();

function getPointerNDC(e) {
  const rect = renderer.domElement.getBoundingClientRect();
  pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
}

function pickDevice(e) {
  getPointerNDC(e);
  raycaster.setFromCamera(pointer, camera);
  const meshes = [];
  deviceMeshes.forEach(({ mesh }) => { if (mesh) meshes.push(mesh); });
  const hits = raycaster.intersectObjects(meshes, false);
  if (hits.length > 0) {
    return hits[0].object.userData.deviceId;
  }
  return null;
}

renderer.domElement.addEventListener('pointerdown', (e) => {
  const id = pickDevice(e);
  if (id) {
    selectedId = id;
    draggingId = id;
    controls.enabled = false;
    const dev = DB.devices.find(d => d.id === id);
    const room = DB.rooms.find(r => r.id === dev.roomId);
    const entry = deviceMeshes.get(id);
    getPointerNDC(e);
    raycaster.setFromCamera(pointer, camera);
    raycaster.ray.intersectPlane(dragPlane, dragIntersect);
    dragOffset.copy(entry.group.position).sub(dragIntersect);
    updateSelectionPanel();
  }
});

renderer.domElement.addEventListener('pointermove', (e) => {
  if (draggingId) {
    const dev = DB.devices.find(d => d.id === draggingId);
    const room = DB.rooms.find(r => r.id === dev.roomId);
    const entry = deviceMeshes.get(draggingId);
    if (!dev || !room || !entry) return;
    getPointerNDC(e);
    raycaster.setFromCamera(pointer, camera);
    raycaster.ray.intersectPlane(dragPlane, dragIntersect);
    const target = dragIntersect.clone().add(dragOffset);

    // Converte posição do mundo para posição relativa dentro do cômodo
    const roomCenter = roomToWorld(room);
    const halfW = room.w / 2 * SCALE;
    const halfD = room.h / 2 * SCALE;
    let relX = target.x - roomCenter.cx;
    let relZ = target.z - roomCenter.cz;
    relX = Math.max(-halfW + 0.3, Math.min(halfW - 0.3, relX));
    relZ = Math.max(-halfD + 0.3, Math.min(halfD - 0.3, relZ));
    entry.group.position.set(roomCenter.cx + relX, 0, roomCenter.cz + relZ);
    dev.pos.x = (relX / SCALE) + room.w / 2;
    dev.pos.y = (relZ / SCALE) + room.h / 2;
    updateDeviceVisual(dev);
    return;
  }
  // Hover
  const id = pickDevice(e);
  if (id !== hoverId) {
    hoverId = id;
    renderer.domElement.style.cursor = id ? 'pointer' : 'grab';
  }
});

window.addEventListener('pointerup', () => {
  if (draggingId) {
    saveDB();
    draggingId = null;
    controls.enabled = true;
  }
});

renderer.domElement.addEventListener('dblclick', (e) => {
  const id = pickDevice(e);
  if (!id) return;
  const dev = DB.devices.find(d => d.id === id);
  if (!dev) return;
  if (['luz', 'ar'].includes(dev.type)) openDeviceControl(id);
  else toggleDevice(id);
});

// Clique simples sem arrastar: alterna estado
let pointerDownAt = 0;
renderer.domElement.addEventListener('pointerdown', () => { pointerDownAt = performance.now(); });
renderer.domElement.addEventListener('click', (e) => {
  const held = performance.now() - pointerDownAt;
  if (held > 250) return; // foi drag
  const id = pickDevice(e);
  if (!id) return;
  const dev = DB.devices.find(d => d.id === id);
  if (!dev) return;
  if (['luz', 'ar'].includes(dev.type)) openDeviceControl(id);
  else toggleDevice(id);
  selectedId = id;
  updateSelectionPanel();
});

// ============================================================
// PAINEL DE SELEÇÃO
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
    html += `<label style="display:flex;flex-direction:column;gap:2px">Brilho ${dev.dimmer}%
      <input type="range" id="selDimmer" min="0" max="100" value="${dev.dimmer}"></label>
      <label style="display:flex;flex-direction:column;gap:2px">Cor
      <input type="color" id="selColor" value="${dev.rgb || '#fde047'}"></label>`;
  }
  if (dev.type === 'ar') {
    html += `<label style="display:flex;flex-direction:column;gap:2px">Temperatura ${dev.temp}°C
      <input type="range" id="selTemp" min="16" max="30" value="${dev.temp}"></label>`;
  }
  html += `<button class="btn btn-ghost" style="width:100%;margin-top:4px" id="selEdit">✏️ Editar</button>`;
  body.innerHTML = html;
  document.getElementById('selSwitch').onclick = () => { toggleDevice(dev.id); updateSelectionPanel(); };
  const dim = document.getElementById('selDimmer'); if (dim) dim.oninput = () => { dev.dimmer = +dim.value; saveDB(); updateDeviceVisual(dev); updateSelectionPanel(); };
  const col = document.getElementById('selColor'); if (col) col.oninput = () => { dev.rgb = col.value; saveDB(); updateDeviceVisual(dev); };
  const tmp = document.getElementById('selTemp'); if (tmp) tmp.oninput = () => { dev.temp = +tmp.value; saveDB(); updateSelectionPanel(); };
  document.getElementById('selEdit').onclick = () => openDeviceControl(dev.id);
}
document.getElementById('selClose').onclick = () => { selectedId = null; updateSelectionPanel(); };

// ============================================================
// CONTROLE DE DISPOSITIVOS
// ============================================================
function toggleDevice(id, force) {
  const dev = DB.devices.find(d => d.id === id);
  if (!dev) return;
  dev.state = (force !== undefined) ? force : !dev.state;
  if (dev.type.startsWith('sensor')) dev.value = dev.state ? 1 : 0;
  saveDB();
  updateDeviceVisual(dev);
  renderDeviceList(document.getElementById('searchDevice')?.value || '');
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
  document.getElementById('ctrlSwitch').onclick = () => { dev.state = !dev.state; saveDB(); updateDeviceVisual(dev); updateKPIs(); openDeviceControl(id); };
  const dim = document.getElementById('ctrlDimmer'); if (dim) dim.oninput = () => { dev.dimmer = +dim.value; saveDB(); updateDeviceVisual(dev); };
  const rgb = document.getElementById('ctrlRgb'); if (rgb) rgb.oninput = () => { dev.rgb = rgb.value; saveDB(); updateDeviceVisual(dev); };
  const tmp = document.getElementById('ctrlTemp'); if (tmp) tmp.oninput = () => { dev.temp = +tmp.value; saveDB(); };
  const mode = document.getElementById('ctrlMode'); if (mode) mode.onchange = () => { dev.mode = mode.value; saveDB(); updateDeviceVisual(dev); };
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
  cx2.strokeStyle = '#38bdf8'; cx2.lineWidth = 2;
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
          setTimeout(() => { action.state = newState; saveDB(); updateDeviceVisual(action); updateKPIs(); addLog(`⚙️ Regra "${rule.name}" executada`, 'rule'); }, rule.delay * 1000);
        } else {
          action.state = newState; saveDB(); updateDeviceVisual(action); updateKPIs(); addLog(`⚙️ Regra "${rule.name}" executada`, 'rule');
        }
      }
    }
  });
}

// ============================================================
// LISTAS E PAINÉIS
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
    card.querySelector('.switch').onclick = e => { e.stopPropagation(); toggleDevice(dev.id); };
    const cb = card.querySelector('[data-ctrl]');
    if (cb) cb.onclick = e => { e.stopPropagation(); openDeviceControl(dev.id); };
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
      <div class="info"><span class="name">${room.icon} ${room.name}</span><span class="room">${room.w}×${room.h}</span></div>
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
      <div class="info"><span class="name">${sc.name}</span><span class="room">${sc.actions.length} ações</span></div>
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
  saveDB(); updateAllDeviceVisuals(); renderDeviceList(); updateKPIs();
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
    card.innerHTML = `<div class="info"><span class="name">⚙️ ${r.name}</span><span class="room">SE ${r.sensorId} ${r.cond} → ${r.actionState} ${r.actionId}</span></div>`;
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
  if (id) Object.assign(DB.rooms.find(r => r.id === id), data);
  else DB.rooms.push({ id: 'room-' + Date.now(), ...data });
  saveDB(); buildRooms(); renderRoomList(); populateSelects();
  document.getElementById('modalRoom').classList.add('hidden');
  showToast(`🏠 Cômodo "${data.name}" salvo`);
};

document.getElementById('btnAddDevice').onclick = () => {
  populateSelects();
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
  saveDB(); buildDevices(); renderDeviceList(); populateSelects();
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

// ============================================================
// EXPORT / IMPORT / GLOBAIS
// ============================================================
document.getElementById('btnExport').onclick = () => {
  const blob = new Blob([JSON.stringify(DB, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'casa-inteligente-v5-3d.json';
  a.click();
};
document.getElementById('btnImport').onclick = () => document.getElementById('fileImport').click();
document.getElementById('fileImport').onchange = e => {
  const file = e.target.files[0]; if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    try {
      DB = JSON.parse(ev.target.result);
      saveDB(); buildRooms(); buildDevices(); renderAll(); showToast('📂 Configuração importada!');
    } catch (err) { showToast('❌ Erro ao importar JSON'); }
  };
  reader.readAsText(file);
};

document.getElementById('btnAllOff').onclick = () => {
  DB.devices.forEach(d => d.state = false);
  saveDB(); updateAllDeviceVisuals(); renderDeviceList(); updateKPIs();
  addLog('⏻ Todos os dispositivos desligados');
  showToast('⏻ Tudo desligado');
};
document.getElementById('btnPanic').onclick = () => {
  DB.devices.forEach(d => { if (d.type === 'luz') d.state = true; });
  saveDB(); updateAllDeviceVisuals(); renderDeviceList(); updateKPIs();
  addLog('🚨 MODO PÂNICO ATIVADO', 'warn');
  showToast('🚨 Modo Pânico ativado!');
  speak('Modo pânico ativado');
};

document.getElementById('searchDevice')?.addEventListener('input', e => renderDeviceList(e.target.value));

function updateClock() { document.getElementById('clock').textContent = new Date().toLocaleTimeString('pt-BR'); }
setInterval(updateClock, 1000); updateClock();

document.getElementById('houseMode').onchange = e => {
  DB.config.houseMode = e.target.value;
  document.getElementById('houseModeBadge').textContent = e.target.options[e.target.selectedIndex].text;
  saveDB(); applyHouseMode(e.target.value);
};
document.getElementById('tariff').onchange = e => { DB.config.tariff = +e.target.value; saveDB(); updateKPIs(); };
document.getElementById('powerAlertLimit').onchange = e => { DB.config.powerAlertLimit = +e.target.value; saveDB(); };
document.getElementById('ttsEnabled').onchange = e => { DB.config.ttsEnabled = e.target.checked; saveDB(); };
document.getElementById('sensorSim').onchange = e => { DB.config.sensorSim = e.target.checked; saveDB(); };
document.getElementById('solarGen').oninput = e => {
  DB.config.solarGen = +e.target.value;
  document.getElementById('solarLabel').textContent = `${e.target.value} W`;
  saveDB(); updateKPIs();
};
document.querySelectorAll('[data-layer]').forEach(btn => {
  btn.onclick = () => {
    const k = btn.dataset.layer;
    layers[k] = !layers[k];
    btn.classList.toggle('active', layers[k]);
    applyLayers();
  };
});

// Câmeras
function setCamera(pos, target) {
  camera.position.set(...pos);
  controls.target.set(...target);
  controls.update();
}
document.getElementById('btnCamTop').onclick = () => setCamera([9, 28, 6.01], [9, 0, 6]);
document.getElementById('btnCamIso').onclick = () => setCamera([18, 18, 22], [9, 0, 6]);
document.getElementById('btnCamFront').onclick = () => setCamera([9, 8, 22], [9, 1, 6]);
document.getElementById('btnCamReset').onclick = () => setCamera([18, 18, 22], [9, 0, 6]);
document.getElementById('btnNightMode').onclick = () => {
  const isNight = DB.config.houseMode === 'night';
  DB.config.houseMode = isNight ? 'home' : 'night';
  saveDB(); applyHouseMode(DB.config.houseMode);
  document.getElementById('houseMode').value = DB.config.houseMode;
  document.getElementById('houseModeBadge').textContent = isNight ? '🏠 Casa' : '🌙 Noturno';
};

document.getElementById('btnSaveTemplate').onclick = () => { localStorage.setItem('smartHomeTemplate', JSON.stringify(DB)); showToast('💾 Template salvo'); };
document.getElementById('btnLoadDefault').onclick = () => {
  if (!confirm('Restaurar padrão?')) return;
  DB = JSON.parse(JSON.stringify(DEFAULT_DB));
  saveDB(); buildRooms(); buildDevices(); renderAll(); showToast('🔄 Padrão restaurado');
};
document.getElementById('btnClearLogs').onclick = () => { DB.logs = []; saveDB(); renderLogs(); showToast('🧹 Logs limpos'); };

function applyHouseMode(mode) {
  // Ajusta iluminação global
  if (mode === 'night' || mode === 'cinema') {
    ambient.intensity = 0.1;
    hemi.intensity = 0.15;
    sun.intensity = 0.15;
    scene.background = new THREE.Color(0x02040a);
    scene.fog.color.set(0x02040a);
  } else if (mode === 'away' || mode === 'eco') {
    ambient.intensity = 0.35;
    hemi.intensity = 0.4;
    sun.intensity = 0.8;
    scene.background = new THREE.Color(0x0a1020);
    scene.fog.color.set(0x0a1020);
  } else {
    ambient.intensity = 0.4;
    hemi.intensity = 0.5;
    sun.intensity = 1.2;
    scene.background = new THREE.Color(0x05070d);
    scene.fog.color.set(0x05070d);
  }

  if (mode === 'cinema') runSceneByName('Cinema');
  if (mode === 'night') runSceneByName('Boa Noite');
  if (mode === 'away' || mode === 'vacation') DB.devices.forEach(d => { if (d.type !== 'geladeira') d.state = false; });
  if (mode === 'eco') DB.devices.forEach(d => { if (d.type === 'ar') d.state = false; });
  if (mode === 'party') DB.devices.forEach(d => {
    if (d.type === 'luz') { d.state = true; d.rgb = '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0'); }
  });
  saveDB(); updateAllDeviceVisuals(); renderDeviceList(); updateKPIs();
}
function runSceneByName(part) {
  const sc = DB.scenes.find(s => s.name.toLowerCase().includes(part.toLowerCase()));
  if (sc) runScene(sc.id);
}

// ============================================================
// SIMULAÇÃO CONTÍNUA
// ============================================================
setInterval(() => {
  const speed = +document.getElementById('simSpeed').value || 1;
  if (DB.config.sensorSim) {
    DB.devices.forEach(d => {
      if (d.type === 'sensor-temp') {
        const drift = (Math.random() - 0.5) * 0.3 * speed;
        d.value = Math.min(35, Math.max(16, +(Number(d.value || 24) + drift).toFixed(1)));
        updateDeviceVisual(d);
      }
      if (d.type === 'sensor-presenca' && Math.random() < 0.08 * speed) {
        d.state = !d.state;
        updateDeviceVisual(d);
      }
    });
  }
  evaluateRules();
  updateKPIs();
}, 2000);

// ============================================================
// VOZ
// ============================================================
const btnVoice = document.getElementById('btnVoice');
const voiceModal = document.getElementById('voiceModal');
const voiceText = document.getElementById('voiceText');
let recognition;
if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  recognition = new SR(); recognition.lang = 'pt-BR';
  recognition.onresult = e => {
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
    saveDB(); updateAllDeviceVisuals(); renderDeviceList(); updateKPIs(); speak('Tudo desligado'); return;
  }
  if (txt.includes('quanto') && (txt.includes('gastando') || txt.includes('consumo'))) {
    speak(`O consumo atual é de ${currentTotalPower} watts`); return;
  }
  const tempMatch = txt.match(/(\d{2})\s*(graus|°c)/);
  if (tempMatch && txt.includes('ar')) {
    const temp = +tempMatch[1];
    const ar = DB.devices.find(d => d.type === 'ar' && txt.includes(d.name.toLowerCase().split(' ')[0]));
    if (ar) { ar.temp = temp; ar.state = true; saveDB(); updateDeviceVisual(ar); updateKPIs(); speak(`Ar ajustado para ${temp} graus`); return; }
  }
  const dimMatch = txt.match(/(\d{1,3})\s*%/);
  if (dimMatch) {
    const val = +dimMatch[1];
    DB.devices.forEach(d => {
      if (d.type === 'luz' && txt.includes(d.name.toLowerCase().split(' ').slice(-1)[0])) { d.dimmer = val; d.state = true; updateDeviceVisual(d); }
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
  } else showToast('❓ Comando não reconhecido');
}

// ============================================================
// LOOP DE RENDERIZAÇÃO 3D
// ============================================================
let frameCount = 0, fpsTimer = performance.now();
let time = 0, lastFrame = performance.now();

function animate(now) {
  const dt = Math.min(0.05, (now - lastFrame) / 1000);
  lastFrame = now;
  time += dt;

  frameCount++;
  if (now - fpsTimer > 500) {
    const fps = Math.round(frameCount / ((now - fpsTimer) / 1000));
    frameCount = 0; fpsTimer = now;
    const el = document.getElementById('hudFps');
    if (el) el.textContent = fps + ' FPS';
  }

  // Pulsação das luzes (respiração)
  deviceMeshes.forEach((entry, id) => {
    const dev = DB.devices.find(d => d.id === id);
    if (!dev || !dev.state) return;
    if (dev.type === 'luz') {
      const pulse = 0.85 + Math.sin(time * 2 + entry.group.position.x) * 0.15;
      const intensity = (dev.dimmer || 100) / 100;
      if (entry.light) entry.light.intensity = intensity * 6 * pulse;
    }
    if (dev.type === 'tela') {
      const flicker = 0.7 + Math.sin(time * 12) * 0.15 + Math.random() * 0.05;
      if (entry.light) entry.light.intensity = 2.2 * flicker;
    }
  });

  // Modo festa: luzes em ritmo
  if (DB.config.houseMode === 'party') {
    DB.devices.forEach(d => {
      if (d.type === 'luz' && d.state) {
        const entry = deviceMeshes.get(d.id);
        if (entry && entry.light) {
          const hue = (time * 0.2 + entry.group.position.x * 0.1) % 1;
          entry.light.color.setHSL(hue, 1, 0.6);
          entry.mesh.material.emissive.setHSL(hue, 1, 0.6);
        }
      }
    });
  }

  // Partículas 3D (água e ar)
  updateParticles(dt);

  controls.update();
  renderer.render(scene, camera);
  labelRenderer.render(scene, camera);

  requestAnimationFrame(animate);
}

// ============================================================
// PARTÍCULAS 3D SIMPLES (água caindo / ar soprando)
// ============================================================
const particleSystems = [];
function createWaterParticles(devId) {
  const count = 30;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 0.2;
    positions[i * 3 + 1] = Math.random() * 1.2;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 0.2;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({ color: 0x22d3ee, size: 0.07, transparent: true, opacity: 0.8 });
  const points = new THREE.Points(geo, mat);
  points.userData = { devId, type: 'water' };
  return points;
}

function updateParticles(dt) {
  deviceMeshes.forEach((entry, id) => {
    const dev = DB.devices.find(d => d.id === id);
    if (!dev) return;
    if (dev.type === 'agua' && dev.state) {
      if (!entry.particles) {
        entry.particles = createWaterParticles(id);
        entry.group.add(entry.particles);
      }
      const pos = entry.particles.geometry.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        let y = pos.getY(i) - dt * 2.0;
        if (y < 0) y = 1.2;
        pos.setY(i, y);
      }
      pos.needsUpdate = true;
    } else if (entry.particles) {
      entry.group.remove(entry.particles);
      entry.particles.geometry.dispose();
      entry.particles.material.dispose();
      entry.particles = null;
    }
  });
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

window.addEventListener('resize', () => {
  const w = container.clientWidth, h = container.clientHeight;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
  labelRenderer.setSize(w, h);
});

buildRooms();
buildDevices();
renderAll();
applyLayers();
addLog('🏠 Sistema Casa Inteligente v5.0 3D iniciado');
requestAnimationFrame(animate);
