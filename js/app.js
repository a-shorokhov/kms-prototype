import { state } from './store.js';
import './store_data.js';
import { LOGO, IC, esc } from './icons.js';
import { getLaunch, getModule, getFile, showToast } from './utils.js';
import { renderAuth, renderProfile, renderUsers } from './views_auth.js';
import { renderModules, renderModuleDetail } from './views_modules.js';
import { renderWizard } from './views_wizard.js';
import { renderLaunchHeader, renderOverview, renderDesign, renderPreviousContext } from './views_launch_core.js';
import { renderMaterialsTab } from './views_materials.js';
import { renderNotesTab, renderReflectionTab, renderAiRetroTab } from './views_notes_ai.js';
import { renderLibrary, renderRag } from './views_library_rag.js';
import { renderModal, setModal } from './modals.js';
import { handleClick } from './actions.js';

function renderMain() {
  if (state.route === 'modules') return renderModules();
  if (state.route === 'module') return renderModuleDetail();
  if (state.route === 'wizard') return renderWizard();
  if (state.route === 'library') return renderLibrary();
  if (state.route === 'ai') return renderRag();
  if (state.route === 'profile') return renderProfile();
  if (state.route === 'users') return renderUsers();
  if (state.route === 'launch') {
    const l = getLaunch(state.selectedLaunchId) || state.launches[0];
    if (!l) { state.route = 'modules'; return renderModules(); }
    const tabMap = {
      overview: renderOverview, design: renderDesign, materials: renderMaterialsTab,
      notes: renderNotesTab, reflection: renderReflectionTab, ai_retro: renderAiRetroTab, prev: renderPreviousContext,
    };
    return renderLaunchHeader(l) + (tabMap[state.launchTab] || renderOverview)(l);
  }
  return renderModules();
}

export function render() {
  const root = document.getElementById('root');
  if (!state.authed) {
    root.innerHTML = renderAuth();
  } else {
    const activeNav = ['modules', 'module', 'launch', 'wizard'].includes(state.route) ? 'modules' : state.route;
    const isProf = state.route === 'profile' || state.route === 'users';
    const navs = [['modules', 'folder', 'Модули'], ['library', 'book', 'Библиотека'], ['ai', 'spark', 'ИИ-ассистент']];
    root.innerHTML = `
    <header class="topbar">
      <div class="brand" data-action="nav" data-route="modules">${LOGO}<span>Модуль</span></div>
      <div style="position:relative">
        <button class="avatar-btn" data-action="toggle-dd" data-dd="account">
          <span class="muted" style="font-weight:500">${esc(state.user.username)}</span>
          <div class="avatar-box ${isProf ? 'active' : ''}">${esc(state.user.initials)}</div>
        </button>
        ${state.openDropdown === 'account' ? `<div class="dropdown" style="top:48px;right:0">
          <button class="dd-item" data-action="nav" data-route="profile">Профиль (${esc(state.user.username)})</button>
          <button class="dd-item" data-action="nav" data-route="users">Справочник преподавателей</button>
          <div class="dd-sep"></div>
          <button class="dd-item danger" data-action="logout">Выйти из аккаунта</button>
        </div>` : ''}
      </div>
    </header>
    <div class="app-body">
      <aside class="sidebar">
        ${navs.map(([k, ic, lbl]) => `<button class="nav-item ${activeNav===k?'active':''}" data-action="nav" data-route="${k}">${IC[ic]}<span>${lbl}</span></button>`).join('')}
      </aside>
      <main class="main">${renderMain()}</main>
    </div>
    <div class="qa-pill">
      <button class="badge filter-pill ${state.skeletonMode?'b-dark':'b-done'}" data-action="toggle-skeleton">Скелетоны: ${state.skeletonMode?'ВКЛ':'ВЫКЛ'}</button>
      <button class="badge filter-pill ${state.latencyMode?'b-dark':'b-done'}" data-action="toggle-latency">Сеть 600мс: ${state.latencyMode?'ВКЛ':'ВЫКЛ'}</button>
      <button class="badge filter-pill b-done" onclick="location.reload()">Сброс (F5)</button>
    </div>`;
  }
  document.getElementById('modal-root').innerHTML = renderModal();
}

let navTimer = null;
const NAV_ACTS = new Set(['nav', 'open-module', 'open-launch', 'open-launch-tab', 'set-launch-tab', 'set-launch-view']);
document.addEventListener('click', (e) => {
  const stop = e.target.closest('[data-stop]');
  const btn = e.target.closest('[data-action]');
  if (btn) {
    e.stopPropagation();
    const isNav = state.latencyMode && NAV_ACTS.has(btn.dataset.action);
    if (isNav) {
      state.loadingNav = true;
      handleClick(btn, render);
      clearTimeout(navTimer);
      navTimer = setTimeout(() => { state.loadingNav = false; render(); }, 600);
      return;
    }
    handleClick(btn, render);
    return;
  }
  if (!stop && state.openDropdown) { state.openDropdown = null; render(); }
});

document.addEventListener('input', (e) => {
  const t = e.target;
  if (t.dataset.input) { state[t.dataset.input] = t.value; render(); const f = document.querySelector(`[data-input="${t.dataset.input}"]`); if (f) { f.focus(); f.setSelectionRange(f.value.length, f.value.length); } }
  if (t.dataset.inputNobuild) state[t.dataset.inputNobuild] = t.value;
  if (t.dataset.wiz) state.wizardDraft[t.dataset.wiz] = t.value;
  if (t.dataset.outcome !== undefined) { const d = state.designs[state.selectedLaunchId]; if (d) d.educational_concept.learning_outcomes[Number(t.dataset.outcome)] = t.value; }
  if (t.dataset.stageAct !== undefined) { const d = state.designs[state.selectedLaunchId]; if (d) d.project.stages[Number(t.dataset.stageAct)].student_activity = t.value; }
  if (t.dataset.stageRes !== undefined) { const d = state.designs[state.selectedLaunchId]; if (d) d.project.stages[Number(t.dataset.stageRes)].intermediate_result = t.value; }
});

document.addEventListener('change', (e) => {
  const t = e.target;
  if (t.dataset.inputNobuild) state[t.dataset.inputNobuild] = t.value;
  if (t.dataset.wiz) state.wizardDraft[t.dataset.wiz] = t.value;
  if (t.dataset.action === 'quick-note-status') { const n = state.notes.find(x => x.id === Number(t.dataset.id)); if (n) { n.status = t.value; showToast('Статус заметки обновлён'); render(); } }
  if (t.dataset.action === 'set-retro-target') { state.retroCompareLaunchId = Number(t.value); }
  if (t.dataset.action === 'rag-mod-change') { state.ragModuleId = Number(t.value); state.ragLaunchId = ''; render(); }
});

document.addEventListener('submit', (e) => {
  e.preventDefault();
  const f = e.target, type = f.dataset.form, fd = Object.fromEntries(new FormData(f).entries());
  const id = Number(f.dataset.id);
  if (type === 'auth') {
    if (state.authMode === 'register' && (fd.username.length < 4 || fd.password.length < 8 || !/[A-ZА-Я]/.test(fd.password) || !/\d/.test(fd.password))) {
      state.authError = 'Логин от 4 симв., пароль ≥ 8 симв. с цифрой и заглавной буквой (HTTP 422)'; return render();
    }
    state.user.username = fd.username || 'a_shorokhov'; if (fd.email) state.user.email = fd.email;
    state.authed = true; state.authError = ''; state.route = 'modules'; showToast(`Добро пожаловать, ${state.user.username}`); return render();
  }
  if (type === 'profile') { state.user.email = fd.email; showToast('Профиль обновлён'); return render(); }
  if (type === 'create-module') { state.modules.unshift({ id: ++state.nextId, title: fd.title, description: fd.description }); setModal(null); showToast('Модуль создан'); return render(); }
  if (type === 'edit-module') { const m = getModule(id); if (m) { m.title = fd.title; m.description = fd.description; } setModal(null); showToast('Модуль обновлён'); return render(); }
  if (type === 'launch-overview') { const l = getLaunch(state.selectedLaunchId); Object.assign(l, { title: fd.title, year: Number(fd.year), semester: fd.semester, starts_on: fd.starts_on || null, ends_on: fd.ends_on || null, participant_count: fd.participant_count ? Number(fd.participant_count) : null, changes_summary: fd.changes_summary, changes_reason: fd.changes_reason }); showToast('Параметры запуска сохранены'); return render(); }
  if (type === 'design') {
    const lid = state.selectedLaunchId;
    const des = state.designs[lid] || (state.designs[lid] = { passport: {}, educational_concept: { learning_outcomes: [] }, project: { stages: [] } });
    const k = state.designSubtab === 'passport' ? 'passport' : (state.designSubtab === 'concept' ? 'educational_concept' : 'project');
    Object.assign(des[k], fd); showToast('Форма запуска сохранена (PUT)'); return render();
  }
  if (type === 'create-section') { state.sections.push({ id: ++state.nextId, launch_id: state.selectedLaunchId, title: fd.title, description: fd.description, position: Number(fd.position) || 0 }); setModal(null); showToast('Раздел создан'); return render(); }
  if (type === 'edit-section') { const s = state.sections.find(x => x.id === id); if (s) Object.assign(s, { title: fd.title, description: fd.description, position: Number(fd.position) || 0 }); setModal(null); showToast('Раздел обновлён'); return render(); }
  if (type === 'upload-material') {
    const fid = ++state.nextId; const nf = { id: fid, original_filename: fd.filename, mime_type: 'application/pdf', size_bytes: 540000, indexing_status: 'processing', indexing_error_code: null, deletion_pending: false, indexed_at: null };
    state.storedFiles.unshift(nf);
    state.materials.push({ id: ++state.nextId, launch_id: state.selectedLaunchId, section_id: fd.section_id ? Number(fd.section_id) : null, stored_file_id: fid, title: fd.title, description: fd.description, kind: fd.kind, position: 0, copied_from_material_id: null });
    setModal(null); showToast('Материал загружен, запущена ИИ-индексация'); render();
    setTimeout(() => { nf.indexing_status = 'ready'; nf.indexed_at = 'Только что'; render(); }, 1200); return;
  }
  if (type === 'edit-material') { const m = state.materials.find(x => x.id === id); if (m) Object.assign(m, { title: fd.title, kind: fd.kind, section_id: fd.section_id ? Number(fd.section_id) : null, description: fd.description }); showToast('Материал обновлён'); return render(); }
  if (type === 'copy-material') { const m = state.materials.find(x => x.id === id); if (m) state.materials.push({ ...m, id: ++state.nextId, launch_id: Number(fd.launch_id), section_id: null, copied_from_material_id: m.id }); setModal(null); showToast('Материал скопирован без дубля S3'); return render(); }
  if (type === 'create-note') { const nid = ++state.nextId; state.notes.unshift({ id: nid, launch_id: state.selectedLaunchId, section_id: null, material_id: null, ...fd }); state.selectedNoteId = nid; setModal(null); showToast('Заметка добавлена'); return render(); }
  if (type === 'edit-note') { const n = state.notes.find(x => x.id === id); if (n) Object.assign(n, fd); setModal(null); showToast('Заметка обновлена'); return render(); }
  if (type === 'reflection') { state.reflections[state.selectedLaunchId] = { ...fd, updated_at: 'Только что' }; showToast('Ручная рефлексия сохранена'); return render(); }
  if (type === 'rag') {
    state.ragQuestion = fd.question; state.ragLoading = true; state.openDropdown = null; render();
    setTimeout(() => {
      const targetMats = state.materials.filter(m => {
        const l = getLaunch(m.launch_id); if (!l || l.module_id !== state.ragModuleId) return false;
        if (state.ragLaunchId && l.id !== Number(state.ragLaunchId)) return false;
        const sf = getFile(m.stored_file_id); return sf && sf.indexing_status === 'ready' && !sf.deletion_pending;
      });
      state.ragLoading = false;
      state.ragResult = !targetMats.length ? { status: 'no_sources' } : {
        status: 'ok',
        answer: `По найденным проиндексированным материалам (${targetMats.length} док.) на вопрос «${fd.question}»:\n\nДля успешного прохождения модуля требуется рабочий MVP с автотестами ≥70% и презентацией архитектуры [S1]. Среди ключевых трудностей в прошлых потоках отмечена настройка локального Docker-окружения на macOS ARM64 и нехватка времени на интеграционное тестирование [S2].`,
        sources: targetMats.slice(0, 3).map((m, i) => ({ source_id: `S${i + 1}`, title: m.title, file_id: m.stored_file_id, meta: `material_id=${m.id} • chunk #${i + 2}`, excerpt: m.description || 'Релевантный фрагмент учебного материала.' })),
      };
      render();
    }, 750);
  }
});

render();
