import { state, KIND_META } from './store.js';
import { IC, esc } from './icons.js';
import { getFile, fmtSize, idxBadge } from './utils.js';

export function renderMaterialsTab(l) {
  const secs = state.sections.filter(s => s.launch_id === l.id).sort((a, b) => a.position - b.position);
  const q = state.matSearch.trim().toLowerCase();
  const mats = state.materials.filter(m =>
    m.launch_id === l.id &&
    (state.matKindFilter === 'all' || m.kind === state.matKindFilter) &&
    (!q || m.title.toLowerCase().includes(q))
  );

  const pills = [['all', 'Все'], ...Object.entries(KIND_META)].map(([k, lbl]) =>
    `<button class="badge filter-pill ${state.matKindFilter===k?'b-dark':'b-done'}" data-action="set-mat-kind" data-kind="${k}">${lbl}</button>`
  ).join('');

  const top = `<div class="row-between">
    <div class="row" style="gap:8px;flex-wrap:wrap">${pills}</div>
    <div class="row">
      <div class="search-wrap" style="width:220px">${IC.search}<input class="input" data-input="matSearch" value="${esc(state.matSearch)}" placeholder="Поиск материала..." /></div>
      <button class="btn btn-outline" data-action="open-modal" data-modal="create-section">${IC.plus} Раздел</button>
      <button class="btn btn-primary" data-action="open-modal" data-modal="upload-material">${IC.upload} Загрузить материал</button>
    </div>
  </div>`;

  if (state.skeletonMode || state.loadingNav) {
    const skRow = `<div class="row-between" style="padding:10px 12px;min-height:50px;background:#F7F7F7;border-radius:8px">
      <div class="row" style="gap:8px"><div class="sk" style="width:16px;height:16px"></div><div class="sk" style="width:230px;height:14px"></div><div class="sk-lt" style="width:74px;height:22px"></div><div class="sk-lt" style="width:130px;height:12px"></div></div>
      <div class="row"><div class="sk" style="width:54px;height:22px"></div><div class="sk-lt" style="width:36px;height:28px;border-radius:8px"></div><div class="sk-lt" style="width:36px;height:28px;border-radius:8px"></div><div class="sk-lt" style="width:36px;height:28px;border-radius:8px"></div></div>
    </div>`;
    const skSec = `<div class="card" style="padding:16px">
      <div class="row-between">
        <div class="row"><div class="sk" style="width:54px;height:22px"></div><div class="sk" style="width:320px;height:17px"></div></div>
        <div class="row"><div class="sk-lt" style="width:44px;height:13px"></div><div class="sk-lt" style="width:36px;height:28px;border-radius:8px"></div><div class="sk-lt" style="width:36px;height:28px;border-radius:8px"></div></div>
      </div>${skRow}${skRow}
    </div>`;
    return top + skSec + skSec;
  }
  if (!secs.length && !mats.length) {
    return top + `<div class="empty-box"><div class="h2">Разделы и материалы пока не добавлены</div><div class="sub">Создайте структуру разделов по неделям или сразу загрузите материалы.</div><div class="row"><button class="btn btn-outline" data-action="open-modal" data-modal="create-section">${IC.plus} Создать раздел</button><button class="btn btn-primary" data-action="open-modal" data-modal="upload-material">${IC.upload} Загрузить</button></div></div>`;
  }

  const renderMatRow = (m) => {
    const f = getFile(m.stored_file_id);
    return `<div class="row-between" style="padding:10px 12px;min-height:50px;background:${state.selectedMaterialId===m.id?'#EAEAEA':'#F7F7F7'};border-radius:8px;cursor:pointer" data-action="select-material" data-id="${m.id}">
      <div class="row" style="flex-wrap:wrap;gap:8px">${IC.file}<b>${esc(m.title)}</b>
        <span class="badge b-done">${KIND_META[m.kind]||m.kind}</span>
        ${m.copied_from_material_id ? `<span class="badge b-outline">Копия #${m.copied_from_material_id}</span>` : ''}
        <span class="muted">${f ? `${esc(f.original_filename)} • ${fmtSize(f.size_bytes)}` : ''}</span>
      </div>
      <div class="row" data-stop="1">
        ${idxBadge(f)}
        <button class="btn btn-sm btn-subtle" data-action="download-file" data-id="${m.stored_file_id}" title="Скачать">${IC.dl}</button>
        <button class="btn btn-sm btn-subtle" data-action="open-modal" data-modal="copy-material" data-id="${m.id}" title="Копировать">${IC.copy}</button>
        <button class="btn btn-sm btn-subtle" data-action="open-modal" data-modal="delete-material" data-id="${m.id}" title="Удалить">${IC.trash}</button>
      </div>
    </div>`;
  };

  const groups = secs.map(s => {
    const sm = mats.filter(m => m.section_id === s.id).sort((a, b) => a.position - b.position);
    return `<div class="card" style="padding:16px">
      <div class="row-between">
        <div class="row"><span class="badge b-dark">Поз. ${s.position}</span><div class="h3">${esc(s.title)}</div></div>
        <div class="row">
          <span class="muted">${sm.length} мат.</span>
          <button class="btn btn-sm btn-subtle" data-action="open-modal" data-modal="edit-section" data-id="${s.id}">${IC.edit}</button>
          <button class="btn btn-sm btn-subtle" data-action="open-modal" data-modal="delete-section" data-id="${s.id}">${IC.trash}</button>
        </div>
      </div>
      ${sm.length ? sm.map(renderMatRow).join('') : '<div class="muted" style="padding:4px 0">В этом разделе пока нет материалов</div>'}
    </div>`;
  }).join('');

  const ungrouped = mats.filter(m => !m.section_id || !secs.some(s => s.id === m.section_id));
  const extra = ungrouped.length ? `<div class="card" style="padding:16px"><div class="h3">Без раздела</div>${ungrouped.map(renderMatRow).join('')}</div>` : '';

  let drawer = '';
  if (state.selectedMaterialId) {
    const m = state.materials.find(x => x.id === state.selectedMaterialId);
    if (m) {
      const f = getFile(m.stored_file_id);
      drawer = `<div class="drawer">
        <div class="row-between"><div class="row"><span class="badge b-done">Материал #${m.id}</span>${idxBadge(f)}</div><button class="btn btn-sm btn-ghost" data-action="close-drawer">✕</button></div>
        <form data-form="edit-material" data-id="${m.id}" style="display:flex;flex-direction:column;gap:12px;flex:1">
          <div class="field"><label class="label">Название</label><input class="input" name="title" value="${esc(m.title)}" required /></div>
          <div class="grid-2" style="gap:10px">
            <div class="field"><label class="label">Категория</label><select class="select" name="kind">${Object.entries(KIND_META).map(([k, v]) => `<option value="${k}" ${m.kind===k?'selected':''}>${v}</option>`).join('')}</select></div>
            <div class="field"><label class="label">Раздел</label><select class="select" name="section_id"><option value="">Без раздела</option>${secs.map(s => `<option value="${s.id}" ${m.section_id===s.id?'selected':''}>${esc(s.title)}</option>`).join('')}</select></div>
          </div>
          <div class="field"><label class="label">Описание</label><textarea class="textarea" name="description">${esc(m.description||'')}</textarea></div>
          <div class="card-gray" style="padding:12px">
            <div class="row-between"><b style="font-size:12.5px">Файл S3 (#${f?.id})</b>${idxBadge(f)}</div>
            <div class="muted">${f ? `${esc(f.original_filename)} • ${fmtSize(f.size_bytes)}` : '—'}</div>
            <div class="row" style="margin-top:6px">
              <button type="button" class="btn btn-sm btn-outline" data-action="download-file" data-id="${m.stored_file_id}">${IC.dl} Скачать</button>
              <button type="button" class="btn btn-sm btn-primary" data-action="replace-material-file" data-id="${m.id}">${IC.refresh} Заменить файл</button>
            </div>
          </div>
          <div class="row-between" style="margin-top:auto">
            <button type="button" class="btn btn-sm btn-danger-outline" data-action="open-modal" data-modal="delete-material" data-id="${m.id}">${IC.trash} Удалить</button>
            <div class="row"><button type="button" class="btn btn-sm btn-outline" data-action="open-modal" data-modal="copy-material" data-id="${m.id}">${IC.copy} Копировать</button><button type="submit" class="btn btn-sm btn-primary">Сохранить</button></div>
          </div>
        </form>
      </div>`;
    }
  }
  return top + groups + extra + drawer;
}
