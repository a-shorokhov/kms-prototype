import { state, STATUS_META, NOTE_PRIO } from './store.js';
import { IC, esc } from './icons.js';
import { getLaunch, getModule, fmtDates } from './utils.js';

export function renderLaunchHeader(l) {
  const mod = getModule(l.module_id);
  const st = STATUS_META[l.status] || STATUS_META.draft;
  const nCnt = state.notes.filter(n => n.launch_id === l.id).length;
  const tabs = [
    ['overview', 'Обзор'], ['design', 'Форма запуска'], ['materials', 'Разделы и материалы'],
    ['notes', `Заметки (${nCnt})`], ['reflection', 'Рефлексия'], ['ai_retro', 'ИИ-ретроспектива'],
    ['prev', 'Контекст прошлого запуска'],
  ];
  return `
  <button class="back-link" data-action="open-module" data-id="${mod.id}">${IC.back} ${esc(mod.title)}</button>
  <div class="row-between" style="position:relative">
    <div class="row" style="position:relative">
      <div class="h1">${esc(l.title)}</div>
      <button class="badge ${st.cls}" style="padding:6px 12px;font-size:12px" data-action="toggle-dd" data-dd="launch-status">${st.lbl} ▾</button>
      ${state.openDropdown === 'launch-status' ? `<div class="dropdown" style="top:40px;left:160px;min-width:170px">
        ${Object.entries(STATUS_META).map(([k, v]) => `<button class="dd-item" data-action="set-status" data-status="${k}">${l.status===k?'● ':'○ '}${v.lbl}</button>`).join('')}
      </div>` : ''}
    </div>
    <div class="row">
      <button class="btn btn-outline" data-action="start-wizard" data-mode="copy" data-id="${l.id}">${IC.copy} Копировать</button>
      <button class="btn btn-danger-outline" data-action="open-modal" data-modal="delete-launch" data-id="${l.id}">${IC.trash} Удалить</button>
    </div>
  </div>
  <div class="tabs">${tabs.map(([k, lbl]) => `<button class="tab ${state.launchTab===k?'active':''}" data-action="set-launch-tab" data-tab="${k}">${lbl}</button>`).join('')}</div>`;
}

export function renderOverview(l) {
  if (state.skeletonMode || state.loadingNav) {
    return `<div style="display:grid;grid-template-columns:1.5fr 1fr;gap:24px;align-items:start">
      <div class="card">
        <div class="row-between"><div class="sk" style="width:210px;height:18px"></div><div class="sk" style="width:94px;height:28px;border-radius:8px"></div></div>
        <div class="grid-3" style="gap:12px">${Array.from({ length: 6 }, () => `<div class="field"><div class="sk-lt" style="width:74px;height:12px"></div><div class="sk-lt" style="width:100%;height:37px"></div></div>`).join('')}</div>
        <div class="field"><div class="sk-lt" style="width:160px;height:12px"></div><div class="sk-lt" style="width:100%;height:76px"></div></div>
        <div class="field"><div class="sk-lt" style="width:160px;height:12px"></div><div class="sk-lt" style="width:100%;height:76px"></div></div>
      </div>
      <div class="card-gray">
        <div class="sk" style="width:150px;height:18px"></div>
        <div class="row-between"><div class="sk-lt" style="width:100px;height:13px"></div><div class="sk" style="width:92px;height:13px"></div></div>
        <div class="row-between"><div class="sk-lt" style="width:130px;height:13px"></div><div class="sk" style="width:44px;height:13px"></div></div>
        <div class="row-between"><div class="sk-lt" style="width:80px;height:13px"></div><div class="sk" style="width:140px;height:13px"></div></div>
        <div class="sk-lt" style="width:100%;height:36px;border-radius:8px;margin-top:8px"></div>
      </div>
    </div>`;
  }
  const src = l.copied_from_launch_id ? getLaunch(l.copied_from_launch_id) : null;
  const sc = state.sections.filter(s => s.launch_id === l.id).length;
  const mc = state.materials.filter(m => m.launch_id === l.id).length;
  return `<form data-form="launch-overview" style="display:grid;grid-template-columns:1.5fr 1fr;gap:24px;align-items:start">
    <div class="card">
      <div class="row-between"><div class="h3">Основные параметры запуска</div><button class="btn btn-sm btn-primary" type="submit">Сохранить</button></div>
      <div class="grid-3" style="gap:12px">
        <div class="field"><label class="label">Название</label><input class="input" name="title" value="${esc(l.title)}" required /></div>
        <div class="field"><label class="label">Год</label><input class="input" type="number" name="year" value="${l.year}" required /></div>
        <div class="field"><label class="label">Семестр</label><input class="input" name="semester" value="${esc(l.semester)}" required /></div>
        <div class="field"><label class="label">Дата начала</label><input class="input" type="date" name="starts_on" value="${esc(l.starts_on || '')}" /></div>
        <div class="field"><label class="label">Дата окончания</label><input class="input" type="date" name="ends_on" value="${esc(l.ends_on || '')}" /></div>
        <div class="field"><label class="label">Участники</label><input class="input" type="number" name="participant_count" value="${l.participant_count ?? ''}" /></div>
      </div>
      <div class="field"><label class="label">Сводка изменений (changes_summary)</label><textarea class="textarea" name="changes_summary">${esc(l.changes_summary || '')}</textarea></div>
      <div class="field"><label class="label">Причина изменений (changes_reason)</label><textarea class="textarea" name="changes_reason">${esc(l.changes_reason || '')}</textarea></div>
    </div>
    <div class="card-gray">
      <div class="h3">Сводка наполнения</div>
      <div class="row-between" style="font-size:13px"><span>Скопирован из:</span><b>${src ? esc(src.title) : 'Создан с нуля'}</b></div>
      <div class="row-between" style="font-size:13px"><span>Разделов / материалов:</span><b>${sc} / ${mc}</b></div>
      <div class="row-between" style="font-size:13px"><span>Период:</span><b>${fmtDates(l.starts_on, l.ends_on)}</b></div>
      <button type="button" class="btn btn-outline" style="margin-top:8px" data-action="set-launch-tab" data-tab="prev">Открыть контекст прошлого запуска</button>
    </div>
  </form>`;
}

export function renderDesign(l) {
  const d = state.designs[l.id] || { passport: {}, educational_concept: { learning_outcomes: [] }, project: { stages: [] } };
  const p = d.passport || {}, ec = d.educational_concept || {}, pr = d.project || {};
  const sub = state.designSubtab;
  const topBar = `<div class="row-between">
      <div class="seg">
        <button type="button" class="seg-btn ${sub==='passport'?'active':''}" data-action="set-design-sub" data-sub="passport">1. Паспорт</button>
        <button type="button" class="seg-btn ${sub==='concept'?'active':''}" data-action="set-design-sub" data-sub="concept">2. Образовательный замысел</button>
        <button type="button" class="seg-btn ${sub==='project'?'active':''}" data-action="set-design-sub" data-sub="project">3. Проект</button>
      </div>
      <div class="row"><button type="button" class="btn btn-subtle" data-action="clear-design" ${state.skeletonMode||state.loadingNav?'disabled':''}>Очистить форму</button><button type="submit" class="btn btn-primary" ${state.skeletonMode||state.loadingNav?'disabled':''}>Сохранить (PUT)</button></div>
    </div>`;
  if (state.skeletonMode || state.loadingNav) {
    const skF = `<div class="field"><div class="sk-lt" style="width:110px;height:12px"></div><div class="sk-lt" style="width:100%;height:37px"></div></div>`;
    const skB = sub === 'passport'
      ? `<div class="grid-3" style="gap:14px">${skF.repeat(9)}</div><div class="field"><div class="sk-lt" style="width:90px;height:12px"></div><div class="sk-lt" style="width:100%;height:76px"></div></div>`
      : `<div class="grid-2"><div style="display:flex;flex-direction:column;gap:12px">${skF}${skF}${skF}</div><div class="card"><div class="sk" style="width:160px;height:16px"></div><div class="sk-lt" style="width:100%;height:42px"></div><div class="sk-lt" style="width:100%;height:42px"></div></div></div>`;
    return `<div style="display:flex;flex-direction:column;gap:16px">${topBar}${skB}</div>`;
  }
  let body = '';
  if (sub === 'passport') {
    body = `<div class="grid-3" style="gap:14px">
      <div class="field"><label class="label">Категория</label><input class="input" name="category" value="${esc(p.category||'')}" /></div>
      <div class="field"><label class="label">Тип модуля</label><select class="select" name="module_type"><option value="project" ${p.module_type==='project'?'selected':''}>Проектный</option><option value="non_project" ${p.module_type==='non_project'?'selected':''}>Непроектный</option><option value="mixed" ${p.module_type==='mixed'?'selected':''}>Смешанный</option></select></div>
      <div class="field"><label class="label">Формат</label><select class="select" name="delivery_format"><option value="mixed" ${p.delivery_format==='mixed'?'selected':''}>Смешанный</option><option value="offline" ${p.delivery_format==='offline'?'selected':''}>Очный</option><option value="online" ${p.delivery_format==='online'?'selected':''}>Дистанционный</option></select></div>
      <div class="field"><label class="label">Недель</label><input class="input" type="number" name="duration_weeks" value="${p.duration_weeks||''}" /></div>
      <div class="field"><label class="label">Ак. часов</label><input class="input" type="number" name="duration_academic_hours" value="${p.duration_academic_hours||''}" /></div>
      <div class="field"><label class="label">Плановая вместимость</label><input class="input" type="number" name="planned_capacity" value="${p.planned_capacity||''}" /></div>
      <div class="field"><label class="label">Язык</label><input class="input" name="language" value="${esc(p.language||'')}" /></div>
      <div class="field" style="grid-column:span 2"><label class="label">Целевая аудитория</label><input class="input" name="target_audience" value="${esc(p.target_audience||'')}" /></div>
    </div><div class="field"><label class="label">Аннотация</label><textarea class="textarea" name="annotation">${esc(p.annotation||'')}</textarea></div>`;
  } else if (sub === 'concept') {
    const outs = (ec.learning_outcomes || []).map((o, i) => `<div class="row"><input class="input" data-outcome="${i}" value="${esc(o)}" /><button type="button" class="btn btn-sm btn-subtle" data-action="del-outcome" data-idx="${i}">${IC.trash}</button></div>`).join('');
    body = `<div class="grid-2">
      <div style="display:flex;flex-direction:column;gap:12px">
        <div class="field"><label class="label">Актуальность</label><textarea class="textarea" name="relevance">${esc(ec.relevance||'')}</textarea></div>
        <div class="field"><label class="label">Образовательная цель</label><textarea class="textarea" name="goal">${esc(ec.goal||'')}</textarea></div>
        <div class="field"><label class="label">Пререквизиты</label><input class="input" name="prerequisites" value="${esc(ec.prerequisites||'')}" /></div>
      </div>
      <div style="display:flex;flex-direction:column;gap:12px">
        <div class="card" style="padding:14px"><div class="row-between"><span class="label">Результаты обучения</span><button type="button" class="btn btn-sm btn-subtle" data-action="add-outcome">${IC.plus} Добавить</button></div>${outs || '<div class="muted">Список пуст</div>'}</div>
        <div class="field"><label class="label">Критерии освоения</label><textarea class="textarea" name="success_criteria">${esc(ec.success_criteria||'')}</textarea></div>
      </div>
    </div>`;
  } else {
    const stages = (pr.stages || []).map((s, i) => `<div class="card-gray" style="padding:12px"><div class="row-between"><span class="badge b-dark">Позиция ${i}</span><button type="button" class="btn btn-sm btn-ghost" data-action="del-stage" data-idx="${i}">${IC.trash}</button></div><input class="input" data-stage-act="${i}" value="${esc(s.student_activity)}" placeholder="Деятельность" /><input class="input" data-stage-res="${i}" value="${esc(s.intermediate_result)}" placeholder="Промежуточный результат" /></div>`).join('');
    body = `<div class="grid-2" style="align-items:start">
      <div style="display:flex;flex-direction:column;gap:12px">
        <div class="field"><label class="label">Проектная задача</label><textarea class="textarea" name="task">${esc(pr.task||'')}</textarea></div>
        <div class="field"><label class="label">Контекст</label><input class="input" name="context" value="${esc(pr.context||'')}" /></div>
        <div class="grid-2" style="gap:12px">
          <div class="field"><label class="label">Партнёр</label><input class="input" name="partner" value="${esc(pr.partner||'')}" /></div>
          <div class="field"><label class="label">Формат работы</label><select class="select" name="work_format"><option value="team" ${pr.work_format==='team'?'selected':''}>Командная</option><option value="individual" ${pr.work_format==='individual'?'selected':''}>Индивидуальная</option><option value="mixed" ${pr.work_format==='mixed'?'selected':''}>Смешанная</option></select></div>
        </div>
        <div class="field"><label class="label">Ожидаемый продукт</label><input class="input" name="expected_output" value="${esc(pr.expected_output||'')}" /></div>
      </div>
      <div class="card" style="padding:14px"><div class="row-between"><span class="h3">Этапы проекта</span><button type="button" class="btn btn-sm btn-primary" data-action="add-stage">${IC.plus} Этап</button></div>${stages || '<div class="muted">Этапы не добавлены</div>'}</div>
    </div>`;
  }
  return `<form data-form="design" style="display:flex;flex-direction:column;gap:16px">${topBar}${body}</form>`;
}

export function renderPreviousContext(l) {
  if (state.skeletonMode || state.loadingNav) {
    return `<div class="grid-3" style="align-items:start">${Array.from({ length: 3 }, () => `<div class="card"><div class="row-between"><div class="sk" style="width:140px;height:16px"></div><div class="sk-lt" style="width:74px;height:22px"></div></div><div class="sk-lt" style="width:100%;height:48px"></div><div class="sk-lt" style="width:90%;height:48px"></div></div>`).join('')}</div>`;
  }
  const src = l.copied_from_launch_id ? getLaunch(l.copied_from_launch_id) : null;
  if (!src) return `<div class="empty-box"><div class="h2">Нет связанного исходного запуска</div><div class="sub">Запуск «${esc(l.title)}» создан с нуля (<code>copied_from_launch_id: null</code>). Контекст доступен для запусков, созданных через копирование.</div></div>`;
  const sNotes = state.notes.filter(n => n.launch_id === src.id);
  const sRef = state.reflections[src.id];
  const sDes = state.designs[src.id];
  return `<div class="grid-3" style="align-items:start">
    <div class="card"><div class="row-between"><div class="h3">Источник: ${esc(src.title)}</div><span class="badge ${STATUS_META[src.status].cls}">${STATUS_META[src.status].lbl}</span></div>
      <div class="muted">${fmtDates(src.starts_on, src.ends_on)} • Участники: ${src.participant_count ?? '—'}</div>
      <div class="sub" style="font-size:12.5px"><b>Цель (форма):</b> ${esc(sDes?.educational_concept?.goal || 'Не заполнена')}</div>
      <button class="btn btn-sm btn-outline" data-action="open-launch" data-id="${src.id}">Перейти в «${esc(src.title)}» →</button>
    </div>
    <div class="card"><div class="row-between"><div class="h3">Заметки источника</div><span class="badge b-done">${sNotes.length}</span></div>
      ${sNotes.map(n => `<div class="card-gray" style="padding:10px"><div class="row-between"><b style="font-size:12.5px">${esc(n.title)}</b><span class="badge ${NOTE_PRIO[n.priority].cls}">${NOTE_PRIO[n.priority].lbl}</span></div><div class="muted">${esc(n.proposed_solution || n.content)}</div></div>`).join('') || '<div class="muted">Заметок нет</div>'}
    </div>
    <div class="card"><div class="h3">Ручная рефлексия источника</div>
      ${sRef ? `<div style="font-size:12.5px"><b>Хорошо:</b> ${esc(sRef.what_went_well)}</div><div style="font-size:12.5px"><b>Проблемы:</b> ${esc(sRef.recurring_problems)}</div><div style="font-size:12.5px"><b>Обновить:</b> ${esc(sRef.materials_to_update)}</div>` : '<div class="muted">Рефлексия не заполнена</div>'}
    </div>
  </div>`;
}
