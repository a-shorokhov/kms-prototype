import { state, KIND_META, NOTE_PRIO, NOTE_STATUS } from './store.js';
import { IC, esc } from './icons.js';
import { getModule, getLaunch } from './utils.js';

export let activeModal = null;
export function setModal(m) { activeModal = m; }

export function renderModal() {
  if (!activeModal) return '';
  const { type, id, extra } = activeModal;
  let inner = '';

  if (type === 'create-module' || type === 'edit-module') {
    const m = type === 'edit-module' ? getModule(id) : null;
    inner = `<form class="modal" data-form="${type}" data-id="${id || ''}">
      <div class="h1" style="font-size:23px">${m ? 'Редактировать модуль' : 'Создать модуль'}</div>
      <div class="field"><label class="label">Название модуля *</label><input class="input" name="title" value="${esc(m?.title || '')}" placeholder="Введите название модуля..." required /></div>
      <div class="field"><label class="label">Описание модуля *</label><textarea class="textarea" name="description" placeholder="Введите описание модуля..." required>${esc(m?.description || '')}</textarea></div>
      <div class="row" style="justify-content:flex-end"><button type="button" class="btn btn-ghost" data-action="close-modal">Отмена</button><button type="submit" class="btn btn-primary">${m ? 'Сохранить' : 'Создать'}</button></div>
    </form>`;
  } else if (type === 'delete-module' || type === 'delete-launch' || type === 'delete-section' || type === 'delete-material' || type === 'delete-account') {
    const titles = {
      'delete-module': ['Удалить модуль?', 'Все запуски, разделы, материалы, заметки и рефлексии модуля будут удалены.'],
      'delete-launch': ['Удалить запуск?', 'Запуск и его содержимое будут удалены; неиспользуемые файлы в S3 очистятся.'],
      'delete-section': ['Удалить раздел?', 'Раздел будет удалён, а материалы останутся в запуске без раздела.'],
      'delete-material': ['Удалить материал?', 'Материал удалится из запуска. Физический файл останется в S3, если используется в копиях.'],
      'delete-account': ['Удалить аккаунт?', 'Профиль a_shorokhov будет удалён и вы вернётесь на экран входа.'],
    };
    const [h, d] = titles[type];
    inner = `<div class="modal">
      <div class="h2">${h}</div><div class="sub">${d}</div>
      <div class="row" style="justify-content:flex-end">
        <button class="btn btn-ghost" data-action="close-modal">Отмена</button>
        <button class="btn btn-danger-outline" data-action="confirm-${type}" data-id="${id || ''}">${IC.trash} Удалить</button>
      </div>
    </div>`;
  } else if (type === 'create-section' || type === 'edit-section') {
    const s = type === 'edit-section' ? state.sections.find(x => x.id === Number(id)) : null;
    inner = `<form class="modal" data-form="${type}" data-id="${id || ''}">
      <div class="h2">${s ? 'Редактировать раздел' : 'Создать раздел'}</div>
      <div class="field"><label class="label">Название *</label><input class="input" name="title" value="${esc(s?.title || '')}" placeholder="Например, Неделя 6–8. Защита" required /></div>
      <div class="field"><label class="label">Описание</label><textarea class="textarea" name="description">${esc(s?.description || '')}</textarea></div>
      <div class="field"><label class="label">Позиция</label><input class="input" type="number" min="0" name="position" value="${s?.position ?? state.sections.filter(x => x.launch_id === state.selectedLaunchId).length}" /></div>
      <div class="row" style="justify-content:flex-end"><button type="button" class="btn btn-ghost" data-action="close-modal">Отмена</button><button type="submit" class="btn btn-primary">Сохранить</button></div>
    </form>`;
  } else if (type === 'upload-material') {
    const secs = state.sections.filter(s => s.launch_id === state.selectedLaunchId);
    inner = `<form class="modal modal-lg" data-form="upload-material">
      <div class="h2">Загрузить учебный материал</div>
      <div class="grid-2" style="gap:12px">
        <div class="field"><label class="label">Название материала *</label><input class="input" name="title" placeholder="Например, Презентация лекции 3" required /></div>
        <div class="field"><label class="label">Имя файла (имитация загрузки)</label><input class="input" name="filename" value="lecture_03_agents.pdf" required /></div>
        <div class="field"><label class="label">Категория</label><select class="select" name="kind">${Object.entries(KIND_META).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select></div>
        <div class="field"><label class="label">Раздел</label><select class="select" name="section_id"><option value="">Без раздела</option>${secs.map(s => `<option value="${s.id}">${esc(s.title)}</option>`).join('')}</select></div>
      </div>
      <div class="field"><label class="label">Описание</label><input class="input" name="description" placeholder="Краткая заметка о файле..." /></div>
      <div class="row" style="justify-content:flex-end"><button type="button" class="btn btn-ghost" data-action="close-modal">Отмена</button><button type="submit" class="btn btn-primary">${IC.upload} Загрузить</button></div>
    </form>`;
  } else if (type === 'copy-material') {
    const m = state.materials.find(x => x.id === Number(id));
    inner = `<form class="modal" data-form="copy-material" data-id="${id}">
      <div class="h2">Копировать материал</div>
      <div class="card-gray" style="padding:10px;font-size:12.5px"><b>Источник:</b> ${esc(m?.title)} (S3 файл без дублирования)</div>
      <div class="field"><label class="label">Целевой запуск *</label><select class="select" name="launch_id">${state.launches.map(l => `<option value="${l.id}">${esc(getModule(l.module_id)?.title)} — ${esc(l.title)}</option>`).join('')}</select></div>
      <div class="row" style="justify-content:flex-end"><button type="button" class="btn btn-ghost" data-action="close-modal">Отмена</button><button type="submit" class="btn btn-primary">${IC.copy} Скопировать</button></div>
    </form>`;
  } else if (type === 'create-note' || type === 'edit-note') {
    const n = type === 'edit-note' ? state.notes.find(x => x.id === Number(id)) : null;
    inner = `<form class="modal modal-lg" data-form="${type}" data-id="${id || ''}">
      <div class="h2">${n ? 'Редактировать заметку' : 'Новая заметка'}</div>
      <div class="field"><label class="label">Заголовок *</label><input class="input" name="title" value="${esc(n?.title || '')}" required /></div>
      <div class="grid-2" style="gap:12px">
        <div class="field"><label class="label">Приоритет</label><select class="select" name="priority">${Object.entries(NOTE_PRIO).map(([k, v]) => `<option value="${k}" ${(n?.priority||'medium')===k?'selected':''}>${v.lbl}</option>`).join('')}</select></div>
        <div class="field"><label class="label">Статус</label><select class="select" name="status">${Object.entries(NOTE_STATUS).map(([k, v]) => `<option value="${k}" ${(n?.status||'open')===k?'selected':''}>${v.lbl}</option>`).join('')}</select></div>
      </div>
      <div class="field"><label class="label">Что произошло *</label><textarea class="textarea" name="content" required>${esc(n?.content || '')}</textarea></div>
      <div class="grid-3" style="gap:10px">
        <div class="field"><label class="label">Проблема / практика</label><input class="input" name="problem_or_practice" value="${esc(n?.problem_or_practice || '')}" /></div>
        <div class="field"><label class="label">Причина</label><input class="input" name="cause" value="${esc(n?.cause || '')}" /></div>
        <div class="field"><label class="label">Решение</label><input class="input" name="proposed_solution" value="${esc(n?.proposed_solution || '')}" /></div>
      </div>
      <div class="row" style="justify-content:flex-end"><button type="button" class="btn btn-ghost" data-action="close-modal">Отмена</button><button type="submit" class="btn btn-primary">Сохранить</button></div>
    </form>`;
  } else if (type === 'error-409') {
    inner = `<div class="modal" style="border:1.5px solid #E11D48">
      <div class="h2" style="color:#E11D48">HTTP 409 Conflict — Файл используется</div>
      <div class="sub">${esc(extra || 'Файл используется в материалах. Отвяжите или удалите связанные материалы перед удалением объекта из S3.')}</div>
      <div class="row" style="justify-content:flex-end"><button class="btn btn-primary" data-action="close-modal">Понятно</button></div>
    </div>`;
  }
  return `<div class="overlay" data-action="overlay-bg">${inner}</div>`;
}
