import { state, STATUS_META } from './store.js';
import { IC, esc } from './icons.js';
import { getModule, moduleLaunches, fmtDates, getLaunch } from './utils.js';

export function renderModules() {
  const toolbar = `
  <div class="h1">Модули</div>
  <div class="row-between">
    <div class="search-wrap" style="width:320px">${IC.search}<input class="input" data-input="moduleSearch" value="${esc(state.moduleSearch)}" placeholder="Поиск..." ${state.skeletonMode || state.loadingNav ? 'disabled' : ''} /></div>
    <button class="btn btn-primary" data-action="open-modal" data-modal="create-module" ${state.skeletonMode || state.loadingNav ? 'disabled' : ''}>${IC.edit} Создать модуль</button>
  </div>`;
  if (state.skeletonMode || state.loadingNav) {
    const sk = Array.from({ length: 7 }, () => `<div class="mod-card" style="background:#F7F7F7;border-color:#E6E6E6;cursor:default">
      <div class="mod-card-body">
        <div class="row-between"><div class="sk" style="width:28px;height:28px"></div><div class="sk-lt" style="width:30px;height:26px"></div></div>
        <div class="sk" style="width:74%;height:17px"></div>
        <div style="display:flex;flex-direction:column;gap:6px"><div class="sk-lt" style="width:100%;height:12px"></div><div class="sk-lt" style="width:94%;height:12px"></div><div class="sk-lt" style="width:68%;height:12px"></div></div>
      </div>
      <div class="mod-card-foot" style="border-color:#E6E6E6"><div class="sk" style="width:74px;height:13px"></div><div class="sk-lt" style="width:62px;height:13px"></div></div>
    </div>`).join('');
    return `${toolbar}<div class="grid-4">${sk}</div>`;
  }
  const q = state.moduleSearch.trim().toLowerCase();
  const list = state.modules.filter(m => !q || m.title.toLowerCase().includes(q) || m.description.toLowerCase().includes(q));
  const body = list.length ? `<div class="grid-4">${list.map(m => {
    const cnt = moduleLaunches(m.id).length;
    return `<div class="mod-card" data-action="open-module" data-id="${m.id}">
      <div class="mod-card-body">
        <div class="row-between">
          <div class="mod-card-icon">${IC.book}</div>
          <button class="btn btn-sm btn-ghost" data-stop="1" data-action="open-modal" data-modal="edit-module" data-id="${m.id}" title="Редактировать">${IC.edit}</button>
        </div>
        <div class="h3">${esc(m.title)}</div>
        <div class="sub" style="font-size:12px">${esc(m.description)}</div>
      </div>
      <div class="mod-card-foot"><span>Запуски: ${cnt}</span><span class="muted">Открыть →</span></div>
    </div>`;
  }).join('')}</div>` : `<div class="empty-box"><div class="h2">Модули не найдены</div><div class="sub">Попробуйте изменить поиск или создайте новый образовательный модуль.</div><button class="btn btn-primary" data-action="open-modal" data-modal="create-module">${IC.plus} Создать модуль</button></div>`;

  return toolbar + body;
}

export function renderModuleDetail() {
  const mod = getModule(state.selectedModuleId) || state.modules[0];
  if (!mod) return renderModules();
  const list = moduleLaunches(mod.id);
  const ddOpen = state.openDropdown === 'mod-actions';
  const header = `
  <button class="back-link" data-action="nav" data-route="modules">${IC.back} Все модули</button>
  <div class="row-between" style="position:relative">
    <div style="max-width:760px"><div class="h1">${esc(mod.title)}</div><div class="sub" style="margin-top:4px">${esc(mod.description)}</div></div>
    <div class="row" style="position:relative">
      <button class="btn btn-outline" data-action="ask-module" data-id="${mod.id}">${IC.spark} ИИ по модулю</button>
      <button class="btn btn-subtle" data-action="toggle-dd" data-dd="mod-actions">${IC.dots} Действия</button>
      ${ddOpen ? `<div class="dropdown" style="top:44px;right:0">
        <button class="dd-item" data-action="open-modal" data-modal="edit-module" data-id="${mod.id}">${IC.edit} Редактировать модуль</button>
        <div class="dd-sep"></div>
        <button class="dd-item danger" data-action="open-modal" data-modal="delete-module" data-id="${mod.id}">${IC.trash} Удалить модуль</button>
      </div>` : ''}
    </div>
  </div>
  <div class="row-between">
    <div class="row"><div class="h2" style="font-size:22px">Запуски</div><span style="font-size:22px;font-weight:700;color:#8C8C8C">${list.length}</span></div>
    <div class="row">
      <div class="seg">
        <button class="seg-btn ${state.launchViewMode === 'table' ? 'active' : ''}" data-action="set-launch-view" data-mode="table">${IC.table} Таблица</button>
        <button class="seg-btn ${state.launchViewMode === 'cards' ? 'active' : ''}" data-action="set-launch-view" data-mode="cards">${IC.grid} Карточки</button>
      </div>
      <button class="btn btn-primary" data-action="start-wizard" data-mode="create">${IC.plus} Создать запуск</button>
    </div>
  </div>`;

  if (state.skeletonMode || state.loadingNav) {
    if (state.launchViewMode === 'cards') {
      const skCards = Array.from({ length: 3 }, () => `<div class="card" style="background:#F7F7F7;border-color:#E6E6E6;min-height:262px">
        <div class="row-between"><div class="sk" style="width:82px;height:22px"></div><div class="sk-lt" style="width:32px;height:26px"></div></div>
        <div><div class="sk" style="width:54%;height:22px"></div><div class="sk-lt" style="width:78%;height:13px;margin-top:6px"></div></div>
        <div style="display:flex;flex-direction:column;gap:6px;min-height:38px"><div class="sk-lt" style="width:100%;height:12px"></div><div class="sk-lt" style="width:82%;height:12px"></div></div>
        <div class="row" style="gap:6px"><div class="sk-lt" style="width:72px;height:22px"></div><div class="sk-lt" style="width:86px;height:22px"></div><div class="sk-lt" style="width:68px;height:22px"></div></div>
        <div class="row-between" style="flex-wrap:nowrap;border-top:1px solid #E6E6E6;padding-top:12px;margin-top:auto">
          <div class="sk-lt" style="width:84px;height:13px"></div>
          <div class="row" style="gap:6px"><div class="sk-lt" style="width:66px;height:28px;border-radius:8px"></div><div class="sk" style="width:72px;height:28px;border-radius:8px"></div></div>
        </div>
      </div>`).join('');
      return header + `<div class="grid-3" style="align-items:start">${skCards}</div>`;
    }
    return header + `<div class="tbl-wrap"><table style="table-layout:fixed"><thead><tr><th style="width:34%">Название</th><th style="width:24%">Даты</th><th style="width:18%">Статус</th><th style="width:14%">Участники</th><th style="width:10%"></th></tr></thead><tbody>${Array.from({ length: 3 }, () => `<tr><td><div class="sk" style="width:120px;height:14px"></div><div class="sk-lt" style="width:160px;height:12px;margin-top:5px"></div></td><td><div class="sk-lt" style="width:148px;height:14px"></div></td><td><div class="sk" style="width:86px;height:23px"></div></td><td><div class="sk-lt" style="width:28px;height:14px"></div></td><td style="text-align:right"><div class="sk-lt" style="width:37px;height:28px;border-radius:8px;margin-left:auto"></div></td></tr>`).join('')}</tbody></table></div>`;
  }
  if (!list.length) {
    return header + `<div class="empty-box"><div class="h2">В этом модуле ещё нет запусков</div><div class="sub">Создайте первый запуск на нужный семестр и наполните его материалами.</div><button class="btn btn-primary" data-action="start-wizard" data-mode="create">${IC.plus} Создать первый запуск</button></div>`;
  }

  if (state.launchViewMode === 'cards') {
    const cards = list.map(l => {
      const st = STATUS_META[l.status] || STATUS_META.draft;
      const src = l.copied_from_launch_id ? getLaunch(l.copied_from_launch_id) : null;
      const sc = state.sections.filter(s => s.launch_id === l.id).length;
      const mc = state.materials.filter(m => m.launch_id === l.id).length;
      const nc = state.notes.filter(n => n.launch_id === l.id).length;
      return `<div class="card" style="background:#F7F7F7;border-color:#DCDCDC;min-height:262px">
        <div class="row-between"><span class="badge ${st.cls}">${st.lbl}</span>
          <button class="btn btn-sm btn-ghost" data-action="open-modal" data-modal="delete-launch" data-id="${l.id}" title="Удалить">${IC.trash}</button>
        </div>
        <div><div class="h2">${esc(l.title)}</div><div class="muted" style="margin-top:2px">${fmtDates(l.starts_on, l.ends_on)} • Участники: ${l.participant_count ?? '—'}</div></div>
        <div class="sub" style="font-size:12.5px;min-height:38px">${esc(l.changes_summary || l.description || 'Без описания')}</div>
        <div class="row" style="gap:6px;flex-wrap:wrap"><span class="badge b-done" style="padding:3px 8px">Разд.: ${sc}</span><span class="badge b-done" style="padding:3px 8px">Мат.: ${mc}</span><span class="badge b-done" style="padding:3px 8px">Зам.: ${nc}</span></div>
        <div class="row-between" style="flex-wrap:nowrap;gap:8px;border-top:1px solid #E0E0E0;padding-top:12px;margin-top:auto">
          <span class="muted" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${src ? `Из «${esc(src.title)}»` : 'Исходный'}</span>
          <div class="row" style="gap:6px;flex-shrink:0">
            <button class="btn btn-sm btn-outline" data-action="start-wizard" data-mode="copy" data-id="${l.id}">${IC.copy} Копия</button>
            <button class="btn btn-sm btn-primary" data-action="open-launch" data-id="${l.id}">Открыть</button>
          </div>
        </div>
      </div>`;
    }).join('');
    return header + `<div class="grid-3" style="align-items:start">${cards}</div>`;
  }

  const rows = list.map(l => {
    const st = STATUS_META[l.status] || STATUS_META.draft;
    const src = l.copied_from_launch_id ? getLaunch(l.copied_from_launch_id) : null;
    const ddKey = `launch-${l.id}`;
    return `<tr class="click-row" data-action="open-launch" data-id="${l.id}">
      <td><b>${esc(l.title)}</b><div class="muted">${esc(l.semester)} ${l.year}${src ? ` • Копия «${esc(src.title)}»` : ''}</div></td>
      <td>${fmtDates(l.starts_on, l.ends_on)}</td>
      <td><span class="badge ${st.cls}">${st.lbl}</span></td>
      <td><b>${l.participant_count ?? '—'}</b></td>
      <td style="text-align:right;position:relative" data-stop="1">
        <button class="btn btn-sm btn-subtle" data-action="toggle-dd" data-dd="${ddKey}">${IC.dots}</button>
        ${state.openDropdown === ddKey ? `<div class="dropdown" style="top:44px;right:16px">
          <button class="dd-item" data-action="open-launch" data-id="${l.id}">${IC.book} Открыть запуск</button>
          <button class="dd-item" data-action="start-wizard" data-mode="copy" data-id="${l.id}">${IC.copy} Скопировать запуск</button>
          <button class="dd-item" data-action="open-launch-tab" data-id="${l.id}" data-tab="ai_retro">${IC.spark} ИИ-ретроспектива</button>
          <div class="dd-sep"></div>
          <button class="dd-item danger" data-action="open-modal" data-modal="delete-launch" data-id="${l.id}">${IC.trash} Удалить запуск</button>
        </div>` : ''}
      </td>
    </tr>`;
  }).join('');
  return header + `<div class="tbl-wrap"><table style="table-layout:fixed"><thead><tr><th style="width:34%">Название</th><th style="width:24%">Даты</th><th style="width:18%">Статус</th><th style="width:14%">Участники</th><th style="width:10%"></th></tr></thead><tbody>${rows}</tbody></table></div>`;
}
