import { state, NOTE_STATUS, NOTE_PRIO } from './store.js';
import { IC, esc } from './icons.js';
import { moduleLaunches } from './utils.js';

export function renderNotesTab(l) {
  const all = state.notes.filter(n => n.launch_id === l.id);
  const filtered = all.filter(n =>
    (state.noteStatusFilter === 'all' || n.status === state.noteStatusFilter) &&
    (state.notePrioFilter === 'all' || n.priority === state.notePrioFilter)
  );
  const sel = filtered.find(n => n.id === state.selectedNoteId) || filtered[0];

  const bar = `<div class="row-between">
    <div class="row" style="gap:6px;flex-wrap:wrap">
      ${[['all', 'Все'], ...Object.entries(NOTE_STATUS).map(([k, v]) => [k, v.lbl])].map(([k, lbl]) =>
        `<button class="badge filter-pill ${state.noteStatusFilter===k?'b-dark':'b-done'}" data-action="set-note-st" data-val="${k}">${lbl}</button>`).join('')}
      <span class="muted" style="margin-left:8px">Приоритет:</span>
      ${[['all', 'Любой'], ...Object.entries(NOTE_PRIO).map(([k, v]) => [k, v.lbl])].map(([k, lbl]) =>
        `<button class="badge filter-pill ${state.notePrioFilter===k?'b-dark':'b-done'}" data-action="set-note-pr" data-val="${k}">${lbl}</button>`).join('')}
    </div>
    <button class="btn btn-primary" data-action="open-modal" data-modal="create-note">${IC.plus} Новая заметка</button>
  </div>`;

  if (state.skeletonMode || state.loadingNav) {
    const skCards = Array.from({ length: 3 }, () => `<div class="card" style="padding:14px"><div class="row-between"><div class="sk" style="width:68%;height:16px"></div><div class="sk" style="width:68px;height:22px"></div></div><div class="sk-lt" style="width:74px;height:22px"></div><div class="sk-lt" style="width:94%;height:13px"></div></div>`).join('');
    return bar + `<div style="display:grid;grid-template-columns:1fr 1.15fr;gap:24px;align-items:start"><div style="display:flex;flex-direction:column;gap:12px">${skCards}</div><div class="card" style="background:#FAFAFA"><div class="row-between"><div class="sk-lt" style="width:92px;height:13px"></div><div class="row"><div class="sk-lt" style="width:78px;height:28px;border-radius:8px"></div><div class="sk-lt" style="width:36px;height:28px;border-radius:8px"></div></div></div><div class="sk" style="width:72%;height:22px"></div><div class="sk-lt" style="width:100%;height:56px"></div><div class="sk-lt" style="width:100%;height:56px"></div><div class="sk-lt" style="width:100%;height:56px"></div></div></div>`;
  }
  if (!filtered.length) return bar + `<div class="empty-box"><div class="h2">Заметок не найдено</div><div class="sub">Фиксируйте наблюдения и проблемы во время проведения запуска.</div><button class="btn btn-primary" data-action="open-modal" data-modal="create-note">${IC.plus} Добавить заметку</button></div>`;

  const listHtml = filtered.map(n => `<div class="card" data-action="select-note" data-id="${n.id}" style="cursor:pointer;padding:14px;border:${sel?.id===n.id?'1.5px solid #141414':'1px solid #E2E2E2'}">
    <div class="row-between"><b style="font-size:13.5px">${esc(n.title)}</b><span class="badge ${NOTE_PRIO[n.priority].cls}">${NOTE_PRIO[n.priority].lbl}</span></div>
    <div class="row" style="gap:6px"><span class="badge ${NOTE_STATUS[n.status].cls}">${NOTE_STATUS[n.status].lbl}</span></div>
    <div class="sub" style="font-size:12px">${esc(n.content)}</div>
  </div>`).join('');

  const detail = sel ? `<div class="card" style="background:#FAFAFA">
    <div class="row-between"><span class="muted">Заметка #${sel.id}</span>
      <div class="row">
        <button class="btn btn-sm btn-subtle" data-action="open-modal" data-modal="edit-note" data-id="${sel.id}">${IC.edit} Правка</button>
        <button class="btn btn-sm btn-danger-outline" data-action="delete-note" data-id="${sel.id}">${IC.trash}</button>
      </div>
    </div>
    <div class="h2">${esc(sel.title)}</div>
    <div class="row">
      <span class="badge ${NOTE_PRIO[sel.priority].cls}">Приоритет: ${NOTE_PRIO[sel.priority].lbl}</span>
      <select class="select" style="width:auto;padding:4px 8px;font-size:12px" data-action="quick-note-status" data-id="${sel.id}">
        ${Object.entries(NOTE_STATUS).map(([k, v]) => `<option value="${k}" ${sel.status===k?'selected':''}>${v.lbl}</option>`).join('')}
      </select>
    </div>
    <div class="card" style="padding:12px"><span class="label">Что произошло</span><div class="sub">${esc(sel.content)}</div></div>
    <div class="card" style="padding:12px"><span class="label">Проблема / практика</span><div class="sub">${esc(sel.problem_or_practice || '—')}</div></div>
    <div class="card" style="padding:12px"><span class="label">Причина</span><div class="sub">${esc(sel.cause || '—')}</div></div>
    <div class="card" style="padding:12px"><span class="label">Предлагаемое решение</span><div class="sub">${esc(sel.proposed_solution || '—')}</div></div>
  </div>` : '';

  return bar + `<div style="display:grid;grid-template-columns:1fr 1.15fr;gap:24px;align-items:start"><div style="display:flex;flex-direction:column;gap:12px">${listHtml}</div>${detail}</div>`;
}

export function renderReflectionTab(l) {
  const r = state.reflections[l.id] || {};
  const top = `<div class="row-between">
      <span class="muted">${r.updated_at ? `Последнее обновление: ${esc(r.updated_at)}` : 'Рефлексия ещё не заполнена (все поля null)'}</span>
      <div class="row"><button type="button" class="btn btn-subtle" data-action="clear-reflection" ${state.skeletonMode||state.loadingNav?'disabled':''}>Очистить поля</button><button type="submit" class="btn btn-primary" ${state.skeletonMode||state.loadingNav?'disabled':''}>Сохранить (PUT)</button></div>
    </div>`;
  if (state.skeletonMode || state.loadingNav) {
    return `<div style="display:flex;flex-direction:column;gap:16px">${top}<div class="grid-2">${Array.from({ length: 4 }, () => `<div class="card"><div class="sk" style="width:180px;height:16px"></div><div class="sk-lt" style="width:100%;height:110px"></div></div>`).join('')}</div></div>`;
  }
  return `<form data-form="reflection" style="display:flex;flex-direction:column;gap:16px">${top}
    <div class="grid-2">
      <div class="card"><label class="h3">Что прошло хорошо</label><textarea class="textarea" style="min-height:110px" name="what_went_well" placeholder="Успешные практики и результаты...">${esc(r.what_went_well||'')}</textarea></div>
      <div class="card"><label class="h3">Повторявшиеся проблемы</label><textarea class="textarea" style="min-height:110px" name="recurring_problems" placeholder="С чем студенты сталкиваются снова...">${esc(r.recurring_problems||'')}</textarea></div>
      <div class="card"><label class="h3">Материалы для обновления</label><textarea class="textarea" style="min-height:110px" name="materials_to_update" placeholder="Какие файлы и слайды доработать...">${esc(r.materials_to_update||'')}</textarea></div>
      <div class="card"><label class="h3">Решения для сохранения</label><textarea class="textarea" style="min-height:110px" name="decisions_to_keep" placeholder="Что обязательно оставить в следующем запуске...">${esc(r.decisions_to_keep||'')}</textarea></div>
    </div>
  </form>`;
}

export function renderAiRetroTab(l) {
  const others = moduleLaunches(l.module_id).filter(x => x.id !== l.id);
  const hist = state.retrospectives.filter(r => r.launch_id === l.id);
  const active = hist.find(r => r.id === state.selectedRetroId) || hist[0];
  const right = (state.retroLoading || state.skeletonMode || state.loadingNav)
    ? `<div class="card"><div class="row-between"><div class="sk" style="width:240px;height:20px"></div><div class="sk-lt" style="width:110px;height:22px"></div></div><div class="sk" style="width:42%;height:15px;margin-top:4px"></div><div class="sk-lt" style="width:100%;height:13px"></div><div class="sk-lt" style="width:88%;height:13px"></div><div class="sk" style="width:36%;height:15px;margin-top:6px"></div><div class="sk-lt" style="width:96%;height:13px"></div><div class="sk-lt" style="width:80%;height:13px"></div><div class="sk" style="width:44%;height:15px;margin-top:6px"></div><div class="sk-lt" style="width:92%;height:13px"></div><div class="sk-lt" style="width:100%;height:62px;margin-top:6px"></div></div>`
    : (active ? `<div class="card">
        <div class="row-between"><div class="h2">${esc(active.title)}</div><span class="badge b-done">${esc(active.created_at)}</span></div>
        <div style="font-size:13px;line-height:1.6"><b>## Подтверждённые наблюдения</b><br/>${esc(active.observations)}</div>
        <div style="font-size:13px;line-height:1.6"><b>## Ограничения данных</b><br/>${esc(active.limits)}</div>
        <div style="font-size:13px;line-height:1.6"><b>## Повторяющиеся проблемы</b><br/>${esc(active.problems)}</div>
        <div style="font-size:13px;line-height:1.6"><b>## Рекомендации</b><br/>${esc(active.recommendations)}</div>
        <div class="card-gray" style="padding:12px;font-size:12px"><b>### Источники на момент генерации</b><br/>${active.sources.map(s => `• ${esc(s)}`).join('<br/>')}</div>
      </div>` : `<div class="empty-box"><div class="h2">Отчётов для этого запуска пока нет</div><div class="sub">Нажмите «Сгенерировать отчёт», чтобы проанализировать данные запуска, заметки, рефлексию и материалы.</div></div>`);

  return `<div style="display:grid;grid-template-columns:340px 1fr;gap:24px;align-items:start">
    <div style="display:flex;flex-direction:column;gap:14px">
      <div class="card">
        <div class="h3">Сформировать новый отчёт</div>
        <div class="seg" style="width:100%">
          <button class="seg-btn ${!state.retroCompareMode?'active':''}" style="flex:1;justify-content:center" data-action="set-retro-mode" data-cmp="0">Один запуск</button>
          <button class="seg-btn ${state.retroCompareMode?'active':''}" style="flex:1;justify-content:center" data-action="set-retro-mode" data-cmp="1">Сравнение</button>
        </div>
        ${state.retroCompareMode ? `<div class="field"><label class="label">Сравнить с запуском модуля</label>
          <select class="select" data-action="set-retro-target">${others.map(o => `<option value="${o.id}" ${Number(state.retroCompareLaunchId)===o.id?'selected':''}>${esc(o.title)} (#${o.id})</option>`).join('') || '<option value="">Нет других запусков</option>'}</select>
        </div>` : ''}
        <button class="btn btn-primary" style="width:100%" data-action="gen-retro" ${state.retroLoading?'disabled':''}>${IC.spark} Сгенерировать отчёт</button>
        <div class="hint">Не изменяет ручную рефлексию. Отчёт сохраняется в историю.</div>
      </div>
      <div class="card">
        <div class="h3">История отчётов (${hist.length})</div>
        ${hist.map(r => `<div class="card-gray" data-action="select-retro" data-id="${r.id}" style="padding:10px;cursor:pointer;border:${active?.id===r.id?'1.5px solid #141414':'1px solid #E2E2E2'}"><b style="font-size:12.5px">${esc(r.title)}</b><div class="muted">${esc(r.created_at)}</div></div>`).join('') || '<div class="muted">История пуста</div>'}
      </div>
    </div>${right}
  </div>`;
}
