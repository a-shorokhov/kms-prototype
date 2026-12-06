import { state, KIND_META } from './store.js';
import { IC, esc } from './icons.js';
import { getModule } from './utils.js';

export function renderWizard() {
  const mod = getModule(state.selectedModuleId) || state.modules[0];
  const isCopy = state.wizardMode === 'copy';
  const d = state.wizardDraft;
  const steps = isCopy
    ? ['Основные сведения', 'Паспорт', 'Образовательный замысел', 'Проект', 'Материалы']
    : ['Основные сведения', 'Паспорт', 'Образовательный замысел', 'Проект'];
  const step = state.wizardStep;

  let body = '';
  if (step === 0) {
    body = `<div class="grid-2">
      <div style="display:flex;flex-direction:column;gap:12px">
        <div class="field"><label class="label">Название запуска *</label><input class="input" data-wiz="title" value="${esc(d.title)}" placeholder="Например, Весна 2027" /></div>
        <div class="grid-2" style="gap:12px">
          <div class="field"><label class="label">Год *</label><input class="input" type="number" data-wiz="year" value="${esc(d.year)}" /></div>
          <div class="field"><label class="label">Семестр *</label><input class="input" data-wiz="semester" value="${esc(d.semester)}" placeholder="Весна" /></div>
        </div>
        <div class="grid-2" style="gap:12px">
          <div class="field"><label class="label">Дата начала</label><input class="input" type="date" data-wiz="starts_on" value="${esc(d.starts_on)}" /></div>
          <div class="field"><label class="label">Дата окончания</label><input class="input" type="date" data-wiz="ends_on" value="${esc(d.ends_on)}" /></div>
        </div>
        <div class="grid-2" style="gap:12px">
          <div class="field"><label class="label">Статус</label>
            <select class="select" data-wiz="status">
              <option value="draft" ${d.status==='draft'?'selected':''}>Черновик (draft)</option>
              <option value="active" ${d.status==='active'?'selected':''}>В процессе (active)</option>
              <option value="completed" ${d.status==='completed'?'selected':''}>Завершён (completed)</option>
            </select>
          </div>
          <div class="field"><label class="label">Участники</label><input class="input" type="number" data-wiz="participant_count" value="${esc(d.participant_count)}" /></div>
        </div>
      </div>
      <div style="display:flex;flex-direction:column;gap:12px">
        <div class="field"><label class="label">Описание запуска</label><textarea class="textarea" data-wiz="description">${esc(d.description)}</textarea></div>
        <div class="field"><label class="label">Что изменено (changes_summary)</label><textarea class="textarea" data-wiz="changes_summary">${esc(d.changes_summary)}</textarea></div>
        <div class="field"><label class="label">Причина изменений (changes_reason)</label><textarea class="textarea" data-wiz="changes_reason">${esc(d.changes_reason)}</textarea></div>
      </div>
    </div>`;
  } else if (step === 1) {
    body = `<div class="grid-3">
      <div class="field"><label class="label">Категория</label><input class="input" data-wiz="category" value="${esc(d.category)}" /></div>
      <div class="field"><label class="label">Тип модуля</label><select class="select" data-wiz="module_type"><option value="project" ${d.module_type==='project'?'selected':''}>Проектный</option><option value="non_project" ${d.module_type==='non_project'?'selected':''}>Непроектный</option><option value="mixed" ${d.module_type==='mixed'?'selected':''}>Смешанный</option></select></div>
      <div class="field"><label class="label">Формат</label><select class="select" data-wiz="delivery_format"><option value="mixed" ${d.delivery_format==='mixed'?'selected':''}>Смешанный</option><option value="offline" ${d.delivery_format==='offline'?'selected':''}>Очный</option><option value="online" ${d.delivery_format==='online'?'selected':''}>Дистанционный</option></select></div>
      <div class="field"><label class="label">Недель</label><input class="input" type="number" data-wiz="duration_weeks" value="${esc(d.duration_weeks)}" /></div>
      <div class="field"><label class="label">Ак. часов</label><input class="input" type="number" data-wiz="duration_academic_hours" value="${esc(d.duration_academic_hours)}" /></div>
      <div class="field"><label class="label">Вместимость</label><input class="input" type="number" data-wiz="planned_capacity" value="${esc(d.planned_capacity)}" /></div>
    </div>
    <div class="field"><label class="label">Целевая аудитория</label><input class="input" data-wiz="target_audience" value="${esc(d.target_audience)}" /></div>
    <div class="field"><label class="label">Аннотация</label><textarea class="textarea" data-wiz="annotation">${esc(d.annotation)}</textarea></div>`;
  } else if (step === 2) {
    body = `<div class="grid-2">
      <div class="field"><label class="label">Актуальность</label><textarea class="textarea" data-wiz="relevance">${esc(d.relevance)}</textarea></div>
      <div class="field"><label class="label">Образовательная цель</label><textarea class="textarea" data-wiz="goal">${esc(d.goal)}</textarea></div>
      <div class="field"><label class="label">Пререквизиты</label><input class="input" data-wiz="prerequisites" value="${esc(d.prerequisites)}" /></div>
      <div class="field"><label class="label">Критерии освоения</label><input class="input" data-wiz="success_criteria" value="${esc(d.success_criteria)}" /></div>
    </div>`;
  } else if (step === 3) {
    body = `<div class="grid-2">
      <div class="field"><label class="label">Проектная задача</label><textarea class="textarea" data-wiz="task">${esc(d.task)}</textarea></div>
      <div class="field"><label class="label">Ожидаемый продукт</label><textarea class="textarea" data-wiz="expected_output">${esc(d.expected_output)}</textarea></div>
      <div class="field"><label class="label">Партнёр</label><input class="input" data-wiz="partner" value="${esc(d.partner)}" /></div>
      <div class="field"><label class="label">Формат работы</label><select class="select" data-wiz="work_format"><option value="team" ${d.work_format==='team'?'selected':''}>Командная</option><option value="individual" ${d.work_format==='individual'?'selected':''}>Индивидуальная</option><option value="mixed" ${d.work_format==='mixed'?'selected':''}>Смешанная</option></select></div>
    </div>`;
  } else {
    const srcMats = state.materials.filter(m => m.launch_id === state.wizardSourceId);
    const list = srcMats.map(m => {
      const checked = d.copyMatIds?.includes(m.id);
      return `<label class="row-between" style="padding:10px 14px;background:${checked ? '#F6F6F6' : '#FAFAFA'};border:1px solid #E2E2E2;border-radius:8px;cursor:pointer">
        <div class="row"><input type="checkbox" data-action="toggle-copy-mat" data-id="${m.id}" ${checked ? 'checked' : ''} /><b>${esc(m.title)}</b></div>
        <span class="badge b-done">${KIND_META[m.kind] || m.kind}</span>
      </label>`;
    }).join('') || '<div class="muted">В исходном запуске нет материалов.</div>';
    body = `<div class="card"><div class="h3">Выберите материалы для переноса (без дублирования файлов в S3)</div>${list}</div>`;
  }

  return `
  <button class="back-link" data-action="open-module" data-id="${mod.id}">${IC.back} ${esc(mod.title)}</button>
  <div>
    <div class="h1">${isCopy ? 'Скопировать запуск' : 'Новый запуск'}</div>
    ${isCopy ? '<div class="sub" style="margin-top:4px">Перед созданием копии вы можете проверить перенос данных и исключить устаревшие материалы из переноса</div>' : ''}
  </div>
  <div class="tabs">${steps.map((s, i) => `<button class="tab ${i === step ? 'active' : ''}" data-action="wiz-step" data-step="${i}">${s}</button>`).join('')}</div>
  ${body}
  <div class="row-between" style="margin-top:auto;padding-top:16px;border-top:1px solid #EFEFEF">
    <button class="btn btn-ghost" data-action="open-module" data-id="${mod.id}">Отмена</button>
    <div class="row">
      ${step > 0 ? `<button class="btn btn-outline" data-action="wiz-step" data-step="${step - 1}">Назад</button>` : ''}
      ${step < steps.length - 1
        ? `<button class="btn btn-primary" data-action="wiz-step" data-step="${step + 1}">Следующий шаг</button>`
        : `<button class="btn btn-primary" data-action="wiz-submit">${isCopy ? 'Создать копию запуска' : 'Создать запуск'}</button>`}
    </div>
  </div>`;
}
