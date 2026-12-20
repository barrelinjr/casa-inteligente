* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { height: 100%; overflow: hidden; }
body {
  font-family: 'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif;
  background: radial-gradient(circle at 20% 0%, #0b1220 0%, #05070d 100%);
  color: #e2e8f0;
  -webkit-font-smoothing: antialiased;
}
button, select, input { font-family: inherit; }

/* TOPBAR */
.topbar {
  display: flex; justify-content: space-between; align-items: center;
  padding: 10px 18px;
  background: linear-gradient(180deg, rgba(15,23,42,0.95), rgba(11,18,32,0.9));
  border-bottom: 1px solid rgba(51,65,85,0.6);
  backdrop-filter: blur(12px);
  gap: 12px; flex-wrap: wrap;
  box-shadow: 0 4px 24px rgba(0,0,0,0.4);
  z-index: 10; position: relative;
}
.brand { display: flex; align-items: center; gap: 12px; }
.logo {
  width: 38px; height: 38px; border-radius: 10px;
  background: linear-gradient(135deg, #38bdf8, #3b82f6 60%, #8b5cf6);
  display: flex; align-items: center; justify-content: center;
  font-size: 1.2rem; box-shadow: 0 4px 16px rgba(56,189,248,0.35);
}
.brand h1 { font-size: 1rem; letter-spacing: 0.2px; }
.brand .subtitle { font-size: 0.68rem; color: #64748b; display: block; }
.mode-badge {
  font-size: 0.72rem; background: rgba(56,189,248,0.12);
  border: 1px solid rgba(56,189,248,0.3);
  color: #7dd3fc; padding: 4px 10px; border-radius: 999px;
  font-weight: 600;
}

.kpis { display: flex; gap: 6px; flex-wrap: wrap; }
.kpi {
  background: rgba(15,23,42,0.7);
  border: 1px solid rgba(51,65,85,0.7);
  border-radius: 8px;
  padding: 4px 10px;
  min-width: 72px;
  display: flex; flex-direction: column;
  backdrop-filter: blur(6px);
}
.kpi span { font-size: 0.6rem; color: #64748b; text-transform: uppercase; letter-spacing: 0.6px; }
.kpi strong { font-size: 0.82rem; color: #38bdf8; }

.controls { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; }
.btn {
  cursor: pointer; border: none; border-radius: 8px;
  padding: 7px 12px; font-weight: 600; font-size: 0.78rem;
  transition: all 0.2s cubic-bezier(0.2, 0.8, 0.2, 1);
  display: inline-flex; align-items: center; gap: 4px;
}
.btn-primary {
  background: linear-gradient(135deg, #3b82f6, #2563eb);
  color: #fff; box-shadow: 0 4px 12px rgba(59,130,246,0.3);
}
.btn-primary:hover { transform: translateY(-1px); box-shadow: 0 6px 18px rgba(59,130,246,0.45); }
.btn-ghost {
  background: rgba(51,65,85,0.6); color: #cbd5e1;
  border: 1px solid rgba(71,85,105,0.6);
}
.btn-ghost:hover { background: rgba(71,85,105,0.8); color: #fff; }
.btn-voice { background: linear-gradient(135deg, #22c55e, #16a34a); color: #fff; }
.btn-voice.listening { background: linear-gradient(135deg, #ef4444, #dc2626); animation: pulse 1s infinite; }
.btn-danger { background: linear-gradient(135deg, #dc2626, #b91c1c); color: #fff; }
.btn-danger:hover { box-shadow: 0 0 20px rgba(220,38,38,0.5); }
.full-width { width: 100%; margin-top: 8px; justify-content: center; }

@keyframes pulse {
  0%,100% { box-shadow: 0 0 0 0 rgba(239,68,68,0.6); }
  50% { box-shadow: 0 0 0 12px rgba(239,68,68,0); }
}

.clock {
  font-family: 'JetBrains Mono', monospace; font-size: 0.8rem;
  background: rgba(15,23,42,0.8); padding: 6px 10px; border-radius: 8px;
  border: 1px solid rgba(51,65,85,0.8); color: #94a3b8;
}

/* LAYOUT */
.layout {
  display: grid; grid-template-columns: 1fr 380px;
  height: calc(100vh - 62px);
}

/* STAGE (Canvas) */
.stage { position: relative; overflow: hidden; background: #05070d; }
#sceneCanvas { display: block; width: 100%; height: 100%; cursor: grab; }
#sceneCanvas:active { cursor: grabbing; }

.stage-toolbar {
  position: absolute; bottom: 16px; left: 50%; transform: translateX(-50%);
  display: flex; gap: 8px; z-index: 5;
}

.hud { position: absolute; z-index: 5; display: flex; gap: 6px; }
.hud.top-left { top: 12px; left: 12px; }
.hud.top-right { top: 12px; right: 12px; }
.hud.bottom-left { bottom: 16px; left: 12px; }
.hud-btn {
  width: 34px; height: 34px; border-radius: 8px;
  background: rgba(15,23,42,0.75); color: #cbd5e1;
  border: 1px solid rgba(51,65,85,0.8);
  backdrop-filter: blur(8px); cursor: pointer;
  font-size: 0.9rem; display: flex; align-items: center; justify-content: center;
  transition: all 0.2s;
}
.hud-btn:hover { background: rgba(56,189,248,0.15); color: #38bdf8; border-color: #38bdf8; }
.hud-btn.active { background: rgba(56,189,248,0.2); color: #38bdf8; border-color: #38bdf8; }

.info-strip {
  background: rgba(15,23,42,0.7); padding: 6px 12px; border-radius: 8px;
  border: 1px solid rgba(51,65,85,0.6); font-size: 0.68rem;
  color: #94a3b8; gap: 12px; backdrop-filter: blur(8px);
}
.info-strip span { font-family: 'JetBrains Mono', monospace; }

.minimap {
  position: absolute; bottom: 16px; right: 16px;
  width: 180px; height: 120px; border-radius: 10px;
  background: rgba(15,23,42,0.85);
  border: 1px solid rgba(51,65,85,0.8);
  backdrop-filter: blur(8px); z-index: 5;
  box-shadow: 0 4px 16px rgba(0,0,0,0.4);
}

/* Painel de seleção contextual */
.selection-panel {
  position: absolute; top: 12px; right: 180px;
  background: rgba(15,23,42,0.95);
  border: 1px solid rgba(56,189,248,0.35);
  border-radius: 12px; padding: 12px;
  width: 240px; z-index: 6;
  box-shadow: 0 8px 32px rgba(0,0,0,0.5);
  backdrop-filter: blur(12px);
  animation: slideIn 0.25s ease;
}
.selection-panel.hidden { display: none; }
@keyframes slideIn {
  from { opacity: 0; transform: translateX(20px); }
  to { opacity: 1; transform: translateX(0); }
}
.sel-header {
  display: flex; justify-content: space-between; align-items: center;
  margin-bottom: 8px; padding-bottom: 6px;
  border-bottom: 1px solid rgba(51,65,85,0.6);
}
.sel-header strong { font-size: 0.85rem; color: #e2e8f0; }
.sel-header button {
  background: transparent; color: #64748b; border: none;
  cursor: pointer; font-size: 0.9rem; padding: 2px 6px;
}
.sel-header button:hover { color: #ef4444; }
#selBody { font-size: 0.75rem; color: #94a3b8; display: flex; flex-direction: column; gap: 6px; }
#selBody input[type="range"] { width: 100%; accent-color: #38bdf8; }
#selBody input[type="color"] { width: 100%; height: 32px; border-radius: 6px; border: none; cursor: pointer; background: transparent; }

/* PAINEL LATERAL */
.control-panel {
  background: rgba(11,18,32,0.95);
  border-left: 1px solid rgba(51,65,85,0.6);
  display: flex; flex-direction: column;
  backdrop-filter: blur(12px);
  overflow: hidden;
}
.tabs { display: flex; border-bottom: 1px solid rgba(51,65,85,0.6); overflow-x: auto; }
.tab {
  padding: 10px 12px; background: transparent; color: #64748b;
  border: none; border-bottom: 2px solid transparent;
  font-size: 0.75rem; font-weight: 600; cursor: pointer;
  white-space: nowrap; transition: all 0.2s;
}
.tab:hover { color: #94a3b8; }
.tab.active { color: #38bdf8; border-bottom-color: #38bdf8; background: rgba(56,189,248,0.05); }

.tab-content {
  display: none; flex: 1; flex-direction: column;
  overflow: hidden; padding: 12px; gap: 8px;
}
.tab-content.active { display: flex; }

.search-box input {
  width: 100%; padding: 8px 12px; border-radius: 8px;
  border: 1px solid rgba(51,65,85,0.8);
  background: rgba(15,23,42,0.8); color: #fff; font-size: 0.8rem;
  outline: none; transition: all 0.2s;
}
.search-box input:focus { border-color: #38bdf8; box-shadow: 0 0 0 3px rgba(56,189,248,0.15); }

.device-list { flex: 1; overflow-y: auto; display: flex; flex-direction: column; gap: 6px; }
.device-list::-webkit-scrollbar { width: 6px; }
.device-list::-webkit-scrollbar-thumb { background: rgba(51,65,85,0.8); border-radius: 3px; }
.device-list::-webkit-scrollbar-thumb:hover { background: #475569; }

.device-card {
  display: flex; justify-content: space-between; align-items: center;
  gap: 8px; background: rgba(15,23,42,0.8);
  padding: 9px 11px; border-radius: 9px;
  border: 1px solid rgba(51,65,85,0.6);
  transition: all 0.2s;
}
.device-card:hover { border-color: rgba(56,189,248,0.5); transform: translateX(2px); }
.device-card.active {
  border-color: rgba(34,197,94,0.6);
  background: linear-gradient(90deg, rgba(20,83,45,0.25), rgba(15,23,42,0.8));
}
.device-card .info { display: flex; flex-direction: column; min-width: 0; }
.device-card .name { font-size: 0.8rem; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.device-card .room { font-size: 0.66rem; color: #64748b; }
.device-card .actions { display: flex; gap: 4px; align-items: center; }

.switch {
  position: relative; width: 38px; height: 20px;
  background: rgba(71,85,105,0.8); border-radius: 10px;
  cursor: pointer; transition: 0.3s; flex-shrink: 0;
}
.switch::after {
  content: ''; position: absolute; top: 2px; left: 2px;
  width: 16px; height: 16px; background: #fff; border-radius: 50%;
  transition: 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
  box-shadow: 0 1px 4px rgba(0,0,0,0.3);
}
.switch.on { background: linear-gradient(135deg, #22c55e, #16a34a); }
.switch.on::after { transform: translateX(18px); }

.mini-btn {
  background: rgba(51,65,85,0.6); color: #cbd5e1;
  padding: 3px 7px; font-size: 0.68rem; border-radius: 5px; border: none;
  cursor: pointer; transition: all 0.2s;
}
.mini-btn:hover { background: #475569; color: #fff; }

/* MODAIS */
.modal {
  position: fixed; inset: 0; background: rgba(0,0,0,0.75);
  display: flex; align-items: center; justify-content: center;
  z-index: 3000; padding: 12px; backdrop-filter: blur(4px);
}
.modal.hidden { display: none; }
.modal-content {
  background: linear-gradient(180deg, #1e293b, #0f172a);
  padding: 20px; border-radius: 14px;
  border: 1px solid rgba(51,65,85,0.8);
  width: 100%; max-width: 460px; max-height: 90vh; overflow-y: auto;
  display: flex; flex-direction: column; gap: 10px;
  box-shadow: 0 24px 64px rgba(0,0,0,0.6);
  animation: modalIn 0.25s cubic-bezier(0.2, 0.8, 0.2, 1);
}
@keyframes modalIn {
  from { opacity: 0; transform: scale(0.92) translateY(10px); }
  to { opacity: 1; transform: scale(1) translateY(0); }
}
.modal-content h2 { font-size: 1rem; color: #e2e8f0; }
.modal-content label { display: flex; flex-direction: column; gap: 4px; font-size: 0.78rem; color: #cbd5e1; }
.modal-content input, .modal-content select {
  padding: 8px 10px; border-radius: 8px;
  border: 1px solid rgba(51,65,85,0.8);
  background: rgba(15,23,42,0.8); color: #fff; font-size: 0.8rem;
  outline: none; transition: all 0.2s;
}
.modal-content input:focus, .modal-content select:focus {
  border-color: #38bdf8; box-shadow: 0 0 0 3px rgba(56,189,248,0.15);
}
.modal-actions { display: flex; gap: 8px; justify-content: flex-end; margin-top: 8px; }
.row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; }
.row label { font-size: 0.7rem; }

.scene-actions { display: flex; flex-direction: column; gap: 6px; max-height: 180px; overflow-y: auto; }
.scene-action-row { display: flex; gap: 6px; align-items: center; }

/* ENERGIA */
.energy-summary { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
.energy-card {
  background: rgba(15,23,42,0.8); border: 1px solid rgba(51,65,85,0.6);
  border-radius: 8px; padding: 8px; text-align: center;
}
.energy-card span { font-size: 0.62rem; color: #64748b; display: block; text-transform: uppercase; letter-spacing: 0.5px; }
.energy-card strong { font-size: 0.9rem; color: #38bdf8; }
#energyChart {
  width: 100%; height: 140px; background: rgba(15,23,42,0.8);
  border-radius: 8px; border: 1px solid rgba(51,65,85,0.6);
}
.solar-controls { display: flex; align-items: center; gap: 8px; font-size: 0.75rem; }
.solar-controls input[type="range"] { flex: 1; accent-color: #facc15; }

/* LOGS */
.log-filters { display: flex; gap: 4px; flex-wrap: wrap; }
.log-list { flex: 1; overflow-y: auto; display: flex; flex-direction: column; gap: 4px; font-size: 0.72rem; }
.log-item {
  background: rgba(15,23,42,0.8); border-left: 3px solid #38bdf8;
  padding: 6px 8px; border-radius: 4px;
  border-top: 1px solid rgba(51,65,85,0.3);
  border-right: 1px solid rgba(51,65,85,0.3);
  border-bottom: 1px solid rgba(51,65,85,0.3);
}
.log-item.warn { border-left-color: #f59e0b; background: rgba(120,53,15,0.15); }
.log-item.rule { border-left-color: #a78bfa; }
.log-item .ts { color: #475569; font-family: 'JetBrains Mono', monospace; font-size: 0.65rem; margin-right: 6px; }

/* CONFIG */
.config-section { display: flex; flex-direction: column; gap: 10px; font-size: 0.78rem; }
.config-section label { display: flex; flex-direction: column; gap: 4px; color: #cbd5e1; }
.config-section input[type="number"], .config-section select {
  padding: 7px 10px; border-radius: 8px;
  border: 1px solid rgba(51,65,85,0.8);
  background: rgba(15,23,42,0.8); color: #fff;
  outline: none;
}
.config-section input[type="number"]:focus, .config-section select:focus { border-color: #38bdf8; }
.config-section hr { border-color: rgba(51,65,85,0.6); margin: 4px 0; }

/* TOAST */
.toast {
  position: fixed; bottom: 24px; left: 50%;
  transform: translateX(-50%) translateY(120px);
  background: linear-gradient(135deg, #1e293b, #0f172a);
  padding: 11px 22px; border-radius: 10px;
  border: 1px solid rgba(56,189,248,0.4);
  box-shadow: 0 12px 32px rgba(0,0,0,0.5), 0 0 0 1px rgba(56,189,248,0.1);
  transition: all 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);
  opacity: 0; z-index: 4000; font-size: 0.82rem; font-weight: 500;
}
.toast.show { transform: translateX(-50%) translateY(0); opacity: 1; }

/* RESPONSIVO */
@media (max-width: 960px) {
  .layout { grid-template-columns: 1fr; grid-template-rows: 55vh 1fr; }
  .control-panel { border-left: none; border-top: 1px solid rgba(51,65,85,0.6); }
  .kpis { display: none; }
  .minimap { display: none; }
  .hud.bottom-left .info-strip { font-size: 0.6rem; }
}
