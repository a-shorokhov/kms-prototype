import { state } from './store.js';
import { LOGO, IC, esc } from './icons.js';
import { fileUsageCount, fmtSize, idxBadge, moduleLaunches, getModule, getLaunch } from './utils.js';

export function renderLibrary() {
  const q = state.libSearch.trim().toLowerCase();
  const list = state.storedFiles.filter(f => {
    const matchQ = !q || f.original_filename.toLowerCase().includes(q);
    if (!matchQ) return false;
    if (state.libFilter === 'all') return true;
    if (state.libFilter === 'deletion_pending') return f.deletion_pending;
    return !f.deletion_pending && f.indexing_status === state.libFilter;
  });

  const pills = [['all', 'Все'], ['ready', 'ready'], ['processing', 'processing'], ['pending', 'pending'], ['failed', 'failed'], ['deletion_pending', 'deletion_pending']]
    .map(([k, lbl]) => `<button class="badge filter-pill ${state.libFilter===k?'b-dark':'b-done'}" data-action="set-lib-filter" data-val="${k}">${lbl}</button>`).join('');

  const top = `<div class="row-between">
    <div><div class="h1">Библиотека файлов</div><div class="sub">Физические объекты S3 без дублирования между копиями материалов</div></div>
    <div class="search-wrap" style="width:280px">${IC.search}<input class="input" data-input="libSearch" value="${esc(state.libSearch)}" placeholder="Фильтр по имени..." /></div>
  </div>
  <div class="row" style="gap:8px;flex-wrap:wrap">${pills}</div>`;

  if (state.skeletonMode || state.loadingNav) {
    const skRows = Array.from({ length: 6 }, () => `<tr>
      <td><div class="sk" style="width:180px;height:14px"></div><div class="sk-lt" style="width:110px;height:12px;margin-top:5px"></div></td>
      <td><div class="sk" style="width:72px;height:22px"></div></td>
      <td><div class="sk-lt" style="width:84px;height:14px"></div></td>
      <td><div class="sk-lt" style="width:74px;height:14px"></div></td>
      <td style="text-align:right"><div class="row" style="justify-content:flex-end;gap:6px"><div class="sk-lt" style="width:36px;height:28px;border-radius:8px"></div><div class="sk-lt" style="width:36px;height:28px;border-radius:8px"></div><div class="sk-lt" style="width:36px;height:28px;border-radius:8px"></div></div></td>
    </tr>`).join('');
    return top + `<div class="tbl-wrap"><table style="table-layout:fixed"><thead><tr><th style="width:32%">Файл</th><th style="width:24%">Индексация</th><th style="width:15%">Использование</th><th style="width:13%">Индекс</th><th style="width:16%;text-align:right">Действия</th></tr></thead><tbody>${skRows}</tbody></table></div>`;
  }

  const rows = list.map(f => {
    const used = fileUsageCount(f.id);
    return `<tr class="click-row" data-action="select-file" data-id="${f.id}" style="${state.selectedFileId===f.id?'background:#F2F2F2':''}">
      <td><b>${esc(f.original_filename)}</b><div class="muted">ID #${f.id} • ${fmtSize(f.size_bytes)}</div></td>
      <td>${idxBadge(f)}</td>
      <td>${f.deletion_pending ? 'Очистка S3' : (used ? `${used} мат.` : 'Не используется')}</td>
      <td>${esc(f.indexed_at || '—')}</td>
      <td style="text-align:right" data-stop="1">
        <div class="row" style="justify-content:flex-end;gap:6px">
          <button class="btn btn-sm btn-subtle" data-action="reindex-file" data-id="${f.id}" title="Переиндексировать">${IC.refresh}</button>
          <button class="btn btn-sm btn-subtle" data-action="download-file" data-id="${f.id}" title="Скачать">${IC.dl}</button>
          <button class="btn btn-sm ${used || f.deletion_pending ? 'btn-subtle' : 'btn-danger-outline'}" data-action="delete-file" data-id="${f.id}" title="Удалить">${IC.trash}</button>
        </div>
      </td>
    </tr>`;
  }).join('');

  let drawer = '';
  if (state.selectedFileId) {
    const f = state.storedFiles.find(x => x.id === state.selectedFileId);
    if (f) {
      const used = fileUsageCount(f.id);
      drawer = `<div class="drawer">
        <div class="row-between"><span class="badge b-done">Файл #${f.id}</span><button class="btn btn-sm btn-ghost" data-action="close-drawer">✕</button></div>
        <div class="h2">${esc(f.original_filename)}</div>
        <div class="card-gray" style="padding:14px;font-size:12.5px">
          <div><b>MIME:</b> ${esc(f.mime_type)}</div>
          <div><b>Размер:</b> ${fmtSize(f.size_bytes)}</div>
          <div class="row" style="gap:6px"><b>Статус:</b> ${idxBadge(f)}</div>
          <div><b>Индексирован:</b> ${esc(f.indexed_at || '—')}</div>
          <div><b>Ссылок в материалах:</b> ${used}</div>
        </div>
        <div class="row">
          <button class="btn btn-primary" style="flex:1" data-action="reindex-file" data-id="${f.id}">${IC.refresh} Reindex (202)</button>
          <button class="btn btn-outline" data-action="download-file" data-id="${f.id}">${IC.dl} Скачать</button>
        </div>
        <button class="btn btn-danger-outline" style="margin-top:auto" data-action="delete-file" data-id="${f.id}">${IC.trash} Удалить из S3</button>
      </div>`;
    }
  }
  return top + `<div class="tbl-wrap"><table style="table-layout:fixed"><thead><tr><th style="width:32%">Файл</th><th style="width:24%">Индексация</th><th style="width:15%">Использование</th><th style="width:13%">Индекс</th><th style="width:16%;text-align:right">Действия</th></tr></thead><tbody>${rows || '<tr><td colspan="5" class="muted" style="text-align:center;padding:28px">Файлов не найдено</td></tr>'}</tbody></table></div>` + drawer;
}

export function renderRag() {
  const mod = getModule(state.ragModuleId) || state.modules[0];
  const launches = moduleLaunches(mod.id);
  const activeLaunch = state.ragLaunchId ? getLaunch(state.ragLaunchId) : null;
  const modOpen = state.openDropdown === 'rag-mod';
  const launchOpen = state.openDropdown === 'rag-launch';
  const hasThread = Boolean(state.ragLoading || state.ragResult || state.skeletonMode || state.loadingNav);

  const composer = `
  <form class="ag-composer" data-form="rag">
    <div class="ag-scope-bar">
      <div style="position:relative">
        <button type="button" class="ag-scope-btn ${modOpen ? 'open' : ''}" data-action="toggle-dd" data-dd="rag-mod">
          ${IC.folder}<span>${esc(mod.title)}</span><span class="muted">▾</span>
        </button>
        ${modOpen ? `<div class="ag-popover">
          <div class="ag-pop-head">Модуль (область поиска)</div>
          ${state.modules.map(m => `<button type="button" class="dd-item" style="justify-content:space-between" data-action="pick-rag-mod" data-id="${m.id}">
            <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(m.title)}</span>${m.id === mod.id ? IC.check : ''}
          </button>`).join('')}
        </div>` : ''}
      </div>
      <div style="position:relative">
        <button type="button" class="ag-scope-btn ${launchOpen ? 'open' : ''}" data-action="toggle-dd" data-dd="rag-launch">
          ${IC.book}<span>${activeLaunch ? esc(activeLaunch.title) : 'Все запуски'}</span><span class="muted">▾</span>
        </button>
        ${launchOpen ? `<div class="ag-popover">
          <div class="ag-pop-head">Запуск модуля</div>
          <button type="button" class="dd-item" style="justify-content:space-between" data-action="pick-rag-launch" data-id="">
            <span>Все запуски модуля</span>${!activeLaunch ? IC.check : ''}
          </button>
          <div class="dd-sep"></div>
          ${launches.map(l => `<button type="button" class="dd-item" style="justify-content:space-between" data-action="pick-rag-launch" data-id="${l.id}">
            <span>${esc(l.title)}</span>${activeLaunch?.id === l.id ? IC.check : ''}
          </button>`).join('') || '<div class="muted" style="padding:6px 10px">Нет запусков</div>'}
        </div>` : ''}
      </div>
    </div>
    <div class="ag-input-box">
      <input name="question" data-input-nobuild="ragQuestion" value="${esc(state.ragQuestion)}" placeholder="Спросите что-нибудь по материалам модуля..." required />
      <div class="row-between">
        <span class="muted" style="display:inline-flex;align-items:center;gap:6px">${IC.spark} DeepSeek V4.1 Flash • pgvector Top-5</span>
        <div class="row" style="gap:8px">
          ${state.ragResult ? `<button type="button" class="btn btn-sm btn-ghost" data-action="reset-rag">Новый вопрос</button>` : ''}
          <button class="ag-send" type="submit" ${state.ragLoading ? 'disabled' : ''} title="Отправить">↑</button>
        </div>
      </div>
    </div>
  </form>`;

  if (!hasThread) {
    const prompts = [
      'Какие требования к защите MVP и что вызывало трудности у студентов?',
      'Какие материалы нужно обновить к запуску «Весна 2027»?',
      'Что повторялось в проблемах прошлых запусков модуля?',
    ];
    return `<div class="ag-wrap centered">
      <div style="display:flex;flex-direction:column;align-items:center;gap:14px;margin-bottom:6px">
        <div style="transform:scale(1.55)">${LOGO}</div>
        <div style="font-size:26px;font-weight:700;letter-spacing:-0.02em;text-align:center">Чем помочь с базой знаний, ${esc(state.user.username)}?</div>
      </div>
      <div class="ag-prompts">
        ${prompts.map(p => `<button type="button" class="ag-prompt-btn" data-action="pick-rag-prompt" data-q="${esc(p)}">${IC.spark}<span>${esc(p)}</span></button>`).join('')}
      </div>
      ${composer}
    </div>`;
  }

  let body = '';
  if (state.ragLoading || state.skeletonMode || state.loadingNav) {
    body = `<div class="card" style="width:100%"><div class="row-between"><div class="sk" style="width:220px;height:18px"></div><div class="sk" style="width:110px;height:22px"></div></div><div class="sk-lt" style="width:100%;height:14px"></div><div class="sk-lt" style="width:92%;height:14px"></div><div class="sk-lt" style="width:76%;height:14px"></div></div>
    <div class="grid-3" style="width:100%;gap:12px">${Array.from({ length: 3 }, () => `<div class="card" style="padding:12px"><div class="sk" style="width:65%;height:14px"></div><div class="sk-lt" style="width:90%;height:12px"></div></div>`).join('')}</div>`;
  } else if (state.ragResult?.status === 'no_sources') {
    body = `<div class="empty-box" style="width:100%"><span class="badge b-warn">status: "no_sources"</span><div class="h2">В выбранной области нет проиндексированных источников</div><div class="sub">Выберите другой запуск или откройте Библиотеку для проверки индексации.</div><button class="btn btn-primary" data-action="nav" data-route="library">${IC.book} Открыть Библиотеку</button></div>`;
  } else {
    const r = state.ragResult;
    body = `
    <div class="card-gray" style="width:100%;padding:14px 16px">
      <div class="row-between"><b style="font-size:14px">${esc(state.ragQuestion)}</b><span class="badge b-done">${esc(mod.title)}${activeLaunch ? ` • ${esc(activeLaunch.title)}` : ' • Все запуски'}</span></div>
    </div>
    <div class="card" style="width:100%">
      <div class="row-between"><div class="h3">Ответ ассистента</div><span class="badge b-dark">status: ok • ${r.sources.length} источника</span></div>
      <div style="font-size:13.5px;line-height:1.65;white-space:pre-line">${esc(r.answer)}</div>
    </div>
    <div class="grid-3" style="width:100%;gap:12px">
      ${r.sources.map(s => `<div class="card" style="padding:12px;gap:6px">
        <div class="row-between"><span class="badge b-dark">${s.source_id}</span><button class="btn btn-sm btn-subtle" data-action="download-file" data-id="${s.file_id}">${IC.dl}</button></div>
        <b style="font-size:12.5px">${esc(s.title)}</b>
        <div class="muted" style="font-size:11px">${esc(s.meta)}</div>
        <div style="font-size:11.5px;color:#555">«${esc(s.excerpt)}»</div>
      </div>`).join('')}
    </div>`;
  }

  return `<div class="ag-wrap" style="gap:16px;flex:1;justify-content:space-between">
    <div style="width:100%;display:flex;flex-direction:column;gap:14px">${body}</div>
    ${composer}
  </div>`;
}
