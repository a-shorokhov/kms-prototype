import { state } from './store.js';
import { getLaunch, getModule, getFile, fileUsageCount, showToast, moduleLaunches } from './utils.js';
import { setModal } from './modals.js';

export function handleClick(el, render) {
  const act = el.dataset.action, id = Number(el.dataset.id);
  if (act === 'overlay-bg') { if (el.classList.contains('overlay')) { setModal(null); render(); } return; }
  if (act === 'close-modal') { setModal(null); return render(); }
  if (act === 'close-drawer') { state.selectedMaterialId = null; state.selectedFileId = null; return render(); }
  if (act === 'toggle-dd') { state.openDropdown = state.openDropdown === el.dataset.dd ? null : el.dataset.dd; return render(); }
  if (act === 'toggle-auth') { state.authMode = state.authMode === 'login' ? 'register' : 'login'; state.authError = ''; return render(); }
  if (act === 'logout') { state.authed = false; state.authMode = 'login'; state.openDropdown = null; return render(); }
  if (act === 'toggle-skeleton') { state.skeletonMode = !state.skeletonMode; return render(); }
  if (act === 'toggle-latency') { state.latencyMode = !state.latencyMode; showToast(state.latencyMode ? 'Имитация сети 600 мс включена' : 'Имитация сети выключена'); return render(); }
  if (act === 'nav') { state.route = el.dataset.route; state.openDropdown = null; state.selectedFileId = null; state.selectedMaterialId = null; return render(); }
  if (act === 'select-user') { state.selectedUserId = id; return render(); }
  if (act === 'open-module') { state.route = 'module'; state.selectedModuleId = id; state.openDropdown = null; return render(); }
  if (act === 'set-launch-view') { state.launchViewMode = el.dataset.mode; return render(); }
  if (act === 'open-launch') { state.route = 'launch'; state.selectedLaunchId = id; state.launchTab = 'overview'; state.openDropdown = null; state.selectedMaterialId = null; return render(); }
  if (act === 'open-launch-tab') { state.route = 'launch'; state.selectedLaunchId = id; state.launchTab = el.dataset.tab; state.openDropdown = null; return render(); }
  if (act === 'set-launch-tab') { state.launchTab = el.dataset.tab; state.selectedMaterialId = null; return render(); }
  if (act === 'set-design-sub') { state.designSubtab = el.dataset.sub; return render(); }
  if (act === 'set-status') { const l = getLaunch(state.selectedLaunchId); if (l) { l.status = el.dataset.status; showToast('Статус запуска обновлён'); } state.openDropdown = null; return render(); }
  if (act === 'set-mat-kind') { state.matKindFilter = el.dataset.kind; return render(); }
  if (act === 'select-material') { state.selectedMaterialId = id; return render(); }
  if (act === 'select-file') { state.selectedFileId = id; return render(); }
  if (act === 'set-lib-filter') { state.libFilter = el.dataset.val; return render(); }
  if (act === 'set-note-st') { state.noteStatusFilter = el.dataset.val; return render(); }
  if (act === 'set-note-pr') { state.notePrioFilter = el.dataset.val; return render(); }
  if (act === 'select-note') { state.selectedNoteId = id; return render(); }
  if (act === 'select-retro') { state.selectedRetroId = id; return render(); }
  if (act === 'set-retro-mode') { state.retroCompareMode = el.dataset.cmp === '1'; return render(); }
  if (act === 'ask-module') { state.route = 'ai'; state.ragModuleId = id; state.ragLaunchId = ''; state.ragResult = null; state.ragQuestion = ''; return render(); }
  if (act === 'pick-rag-mod') { state.ragModuleId = id; state.ragLaunchId = ''; state.openDropdown = null; return render(); }
  if (act === 'pick-rag-launch') { state.ragLaunchId = el.dataset.id || ''; state.openDropdown = null; return render(); }
  if (act === 'reset-rag') { state.ragResult = null; state.ragQuestion = ''; return render(); }
  if (act === 'pick-rag-prompt') {
    state.ragQuestion = el.dataset.q; render();
    const form = document.querySelector('form[data-form="rag"]');
    if (form) form.requestSubmit();
    return;
  }
  if (act === 'open-modal') { state.openDropdown = null; setModal({ type: el.dataset.modal, id: el.dataset.id }); return render(); }

  if (act === 'start-wizard') {
    state.route = 'wizard'; state.wizardMode = el.dataset.mode; state.wizardStep = 0; state.openDropdown = null;
    if (el.dataset.mode === 'copy') {
      const src = getLaunch(id); const des = state.designs[id] || {};
      state.wizardSourceId = id;
      state.wizardDraft = {
        title: `Копия «${src.title}»`, year: src.year + 1, semester: src.semester, starts_on: src.starts_on || '', ends_on: src.ends_on || '',
        status: 'draft', participant_count: src.participant_count || 24, description: src.description || '', changes_summary: '', changes_reason: '',
        ...(des.passport || {}), ...(des.educational_concept || {}), ...(des.project || {}),
        copyMatIds: state.materials.filter(m => m.launch_id === id).map(m => m.id),
      };
    } else {
      state.wizardSourceId = null;
      state.wizardDraft = { title: '', year: 2027, semester: 'Весна', starts_on: '2027-04-01', ends_on: '2027-05-31', status: 'draft', participant_count: 24, module_type: 'project', delivery_format: 'mixed', work_format: 'team' };
    }
    return render();
  }
  if (act === 'wiz-step') { state.wizardStep = Number(el.dataset.step); return render(); }
  if (act === 'toggle-copy-mat') {
    const arr = state.wizardDraft.copyMatIds || [];
    state.wizardDraft.copyMatIds = arr.includes(id) ? arr.filter(x => x !== id) : [...arr, id];
    return render();
  }
  if (act === 'wiz-submit') {
    const d = state.wizardDraft; const nid = ++state.nextId;
    state.launches.unshift({
      id: nid, module_id: state.selectedModuleId, title: d.title || 'Новый запуск', year: Number(d.year) || 2027,
      semester: d.semester || 'Весна', starts_on: d.starts_on || null, ends_on: d.ends_on || null,
      status: d.status || 'draft', participant_count: Number(d.participant_count) || 0,
      copied_from_launch_id: state.wizardSourceId, description: d.description || '',
      changes_summary: d.changes_summary || '', changes_reason: d.changes_reason || '',
    });
    if (state.wizardSourceId) {
      const secMap = {};
      state.sections.filter(s => s.launch_id === state.wizardSourceId).forEach(s => {
        const sid = ++state.nextId; secMap[s.id] = sid;
        state.sections.push({ ...s, id: sid, launch_id: nid });
      });
      (d.copyMatIds || []).forEach(mid => {
        const m = state.materials.find(x => x.id === mid);
        if (m) state.materials.push({ ...m, id: ++state.nextId, launch_id: nid, section_id: secMap[m.section_id] || null, copied_from_material_id: m.id });
      });
    }
    state.selectedLaunchId = nid; state.route = 'launch'; state.launchTab = 'overview';
    showToast(state.wizardSourceId ? 'Копия запуска создана (без дублей S3)' : 'Новый запуск создан');
    return render();
  }
  if (act === 'download-file') { const f = getFile(id); showToast(`Временная ссылка на ${f?.original_filename || 'файл'} (3600 сек.)`); return; }
  if (act === 'reindex-file') {
    const f = getFile(id);
    if (f?.deletion_pending) { showToast('Файл помечен на удаление (deletion_pending)'); return; }
    if (f) { f.indexing_status = 'processing'; f.indexing_error_code = null; render(); showToast('HTTP 202: файл отправлен на переиндексацию'); setTimeout(() => { f.indexing_status = 'ready'; f.indexed_at = 'Только что'; render(); showToast(`Индексация ${f.original_filename} завершена`); }, 1200); }
    return;
  }
  if (act === 'delete-file') {
    const used = fileUsageCount(id); const f = getFile(id);
    if (used > 0) { setModal({ type: 'error-409', extra: `Файл «${f?.original_filename}» используется в ${used} материалах. Удалите или отвяжите их перед удалением из S3.` }); return render(); }
    state.storedFiles = state.storedFiles.filter(x => x.id !== id); state.selectedFileId = null; showToast('Файл удалён из S3 и БД'); return render();
  }
  if (act === 'replace-material-file') {
    const m = state.materials.find(x => x.id === id);
    if (m) {
      const nf = { id: ++state.nextId, original_filename: `updated_v2_${m.id}.pdf`, mime_type: 'application/pdf', size_bytes: 720000, indexing_status: 'processing', indexing_error_code: null, deletion_pending: false, indexed_at: null };
      state.storedFiles.unshift(nf); m.stored_file_id = nf.id; render(); showToast('Файл заменён и отправлен на индексацию');
      setTimeout(() => { nf.indexing_status = 'ready'; nf.indexed_at = 'Только что'; render(); }, 1100);
    }
    return;
  }
  if (act === 'add-outcome' || act === 'del-outcome' || act === 'add-stage' || act === 'del-stage' || act === 'clear-design') {
    const lid = state.selectedLaunchId;
    if (act === 'clear-design') { state.designs[lid] = { passport: {}, educational_concept: { learning_outcomes: [] }, project: { stages: [] } }; showToast('Форма запуска очищена (data={})'); return render(); }
    const des = state.designs[lid] || (state.designs[lid] = { passport: {}, educational_concept: { learning_outcomes: [] }, project: { stages: [] } });
    if (act === 'add-outcome') des.educational_concept.learning_outcomes.push('Новый результат обучения');
    if (act === 'del-outcome') des.educational_concept.learning_outcomes.splice(Number(el.dataset.idx), 1);
    if (act === 'add-stage') des.project.stages.push({ position: des.project.stages.length, student_activity: 'Новый этап', intermediate_result: 'Результат этапа' });
    if (act === 'del-stage') des.project.stages.splice(Number(el.dataset.idx), 1);
    return render();
  }
  if (act === 'clear-reflection') { delete state.reflections[state.selectedLaunchId]; showToast('Поля рефлексии очищены'); return render(); }
  if (act === 'delete-note') { state.notes = state.notes.filter(n => n.id !== id); showToast('Заметка удалена'); return render(); }
  if (act === 'gen-retro') {
    state.retroLoading = true; render();
    setTimeout(() => {
      const l = getLaunch(state.selectedLaunchId); const cmp = state.retroCompareMode ? getLaunch(state.retroCompareLaunchId) : null;
      const rid = ++state.nextId;
      state.retrospectives.unshift({
        id: rid, launch_id: l.id, compared_to_launch_id: cmp?.id || null, created_at: 'Только что',
        title: cmp ? `Отчёт #${rid}: ${l.title} vs ${cmp.title}` : `Отчёт #${rid}: Анализ «${l.title}»`,
        observations: `Проанализированы параметры запуска «${l.title}» (${l.participant_count ?? 0} участников), заметки и материалы [S1].`,
        limits: 'Использована выборка Top-5 фрагментов pgvector. Непроиндексированные файлы не учтены [S1].',
        problems: 'Выявлены организационные и инфраструктурные узкие места по заметкам преподавателя [S2].',
        recommendations: 'Рекомендуется обновить проблемные задания и закрепить удачные практики в следующем запуске [S2] [S3].',
        sources: [`[S1] Данные запуска; launch_id=${l.id}`, `[S2] Заметки преподавателя (${state.notes.filter(n => n.launch_id === l.id).length} шт.)`, '[S3] Ручная рефлексия и Top-5 фрагментов'],
      });
      state.retroLoading = false; state.selectedRetroId = rid; showToast('ИИ-ретроспектива сформирована и сохранена'); render();
    }, 850);
    return;
  }
  if (act.startsWith('confirm-delete-')) {
    if (act === 'confirm-delete-module') { state.modules = state.modules.filter(m => m.id !== id); state.launches = state.launches.filter(l => l.module_id !== id); state.route = 'modules'; showToast('Модуль удалён'); }
    if (act === 'confirm-delete-launch') { state.launches = state.launches.filter(l => l.id !== id); state.route = 'module'; showToast('Запуск удалён'); }
    if (act === 'confirm-delete-section') { state.sections = state.sections.filter(s => s.id !== id); state.materials.forEach(m => { if (m.section_id === id) m.section_id = null; }); showToast('Раздел удалён'); }
    if (act === 'confirm-delete-material') { state.materials = state.materials.filter(m => m.id !== id); state.selectedMaterialId = null; showToast('Материал удалён'); }
    if (act === 'confirm-delete-account') { state.authed = false; state.authMode = 'login'; showToast('Аккаунт удалён'); }
    setModal(null); return render();
  }
}
