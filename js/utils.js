import { state } from './store.js';
import { IC, esc } from './icons.js';

export const getModule = (id) => state.modules.find(m => m.id === Number(id));
export const getLaunch = (id) => state.launches.find(l => l.id === Number(id));
export const getFile = (id) => state.storedFiles.find(f => f.id === Number(id));
export const moduleLaunches = (mid) => state.launches.filter(l => l.module_id === Number(mid));
export const fileUsageCount = (fid) => state.materials.filter(m => m.stored_file_id === Number(fid)).length;

export function fmtDates(s, e) {
  if (!s && !e) return 'Даты не указаны';
  const fmt = (d) => {
    if (!d) return '…';
    const [y, m, day] = d.split('-');
    const ms = ['', 'янв.', 'февр.', 'мар.', 'апр.', 'мая', 'июн.', 'июл.', 'авг.', 'сент.', 'окт.', 'нояб.', 'дек.'];
    return `${Number(day)} ${ms[Number(m)] || m} ${y}`;
  };
  return `${fmt(s)} — ${fmt(e)}`;
}

export function fmtSize(b) {
  if (b >= 1048576) return `${(b / 1048576).toFixed(1)} МБ`;
  return `${Math.max(1, Math.round(b / 1024))} КБ`;
}

export function idxBadge(f) {
  if (!f) return '<span class="badge b-draft">—</span>';
  if (f.deletion_pending) return '<span class="badge b-warn">deletion_pending</span>';
  if (f.indexing_status === 'ready') return '<span class="badge b-dark">ready</span>';
  if (f.indexing_status === 'processing') return '<span class="badge b-active">processing</span>';
  if (f.indexing_status === 'pending') return '<span class="badge b-draft">pending</span>';
  return `<span class="badge b-err">failed${f.indexing_error_code ? ` (${esc(f.indexing_error_code)})` : ''}</span>`;
}

let toastTimer = null;
export function showToast(msg) {
  const el = document.getElementById('toast-root');
  if (!el) return;
  el.innerHTML = `<div class="toast">${IC.check}<span>${esc(msg)}</span></div>`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.innerHTML = ''; }, 3200);
}
