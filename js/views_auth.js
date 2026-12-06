import { state } from './store.js';
import { LOGO, IC, esc } from './icons.js';

export function renderAuth() {
  const isReg = state.authMode === 'register';
  return `
  <div style="flex:1;display:flex;align-items:center;justify-content:center;padding:32px;background:#FFFFFF">
    <form data-form="auth" style="width:400px;display:flex;flex-direction:column;align-items:center;gap:14px">
      <div style="transform:scale(1.6);margin-bottom:8px">${LOGO}</div>
      <div style="font-size:25px;font-weight:800;text-align:center">Ваш помощник в проектировании модулей.</div>
      <div style="font-size:17px;font-weight:700;color:#8C8C8C;margin-bottom:6px">
        ${isReg ? 'Зарегистрируйтесь со своей почтой' : 'Войдите в свой аккаунт'}
      </div>
      <div style="width:100%;display:flex;flex-direction:column;gap:12px">
        <div class="field">
          <label class="label">Имя пользователя</label>
          <input class="input ${state.authError ? 'error' : ''}" name="username" value="${isReg ? '' : 'a_shorokhov'}" placeholder="Придумайте имя пользователя..." required />
        </div>
        ${isReg ? `<div class="field"><label class="label">Адрес электронной почты</label><input class="input" type="email" name="email" placeholder="Введите адрес электронной почты..." required /></div>` : ''}
        <div class="field">
          <label class="label">Пароль</label>
          <input class="input ${state.authError ? 'error' : ''}" type="password" name="password" value="${isReg ? '' : 'DemoPass123'}" placeholder="Введите пароль..." required />
          ${isReg ? '<span class="hint">Минимум 8 символов, хотя бы одна цифра и одна заглавная буква</span>' : ''}
        </div>
        ${state.authError ? `<div class="err-text">${esc(state.authError)}</div>` : ''}
        <button class="btn btn-primary" style="width:100%;padding:11px;margin-top:4px" type="submit">
          ${isReg ? 'Создать аккаунт' : 'Войти'}
        </button>
        <div style="text-align:center;font-size:13px;color:#8C8C8C">
          ${isReg ? 'Уже есть аккаунт?' : 'Нет аккаунта?'}
          <button type="button" data-action="toggle-auth" style="color:#141414;font-weight:600;text-decoration:underline;margin-left:4px">
            ${isReg ? 'Войти' : 'Зарегистрироваться'}
          </button>
        </div>
      </div>
    </form>
  </div>`;
}

export function renderProfile() {
  const u = state.user;
  const top = `<div class="row-between">
    <div><div class="h1">Профиль пользователя</div><div class="sub">Управление учётной записью владельца модулей (ID #${u.id})</div></div>
    <button class="btn btn-outline" data-action="nav" data-route="users">Справочник преподавателей →</button>
  </div>`;
  if (state.skeletonMode || state.loadingNav) {
    return top + `<div class="grid-2" style="align-items:start">
      <div class="card"><div class="row"><div class="sk" style="width:48px;height:48px"></div><div><div class="sk" style="width:130px;height:20px"></div><div class="sk-lt" style="width:240px;height:12px;margin-top:6px"></div></div></div>
        <div class="sk-lt" style="width:100%;height:38px"></div><div class="sk-lt" style="width:100%;height:38px"></div><div class="sk-lt" style="width:100%;height:38px"></div>
        <div class="row" style="justify-content:flex-end"><div class="sk" style="width:168px;height:36px;border-radius:8px"></div></div>
      </div>
      <div class="card"><div class="row"><div class="sk" style="width:170px;height:20px"></div><div class="sk-lt" style="width:96px;height:22px"></div></div><div class="sk-lt" style="width:92%;height:13px"></div><div class="sk-lt" style="width:74%;height:13px"></div><div class="row" style="justify-content:flex-end;margin-top:8px"><div class="sk-lt" style="width:150px;height:36px;border-radius:8px"></div></div></div>
    </div>`;
  }
  return `${top}
  <div class="grid-2" style="align-items:start">
    <form class="card" data-form="profile">
      <div class="row">
        <div class="avatar-box" style="width:48px;height:48px;font-size:16px">${esc(u.initials)}</div>
        <div><div class="h2">${esc(u.username)}</div><div class="muted">${esc(u.email)} • ${state.modules.length} модулей • ${state.storedFiles.length} файлов</div></div>
      </div>
      <div class="field"><label class="label">Имя пользователя (нельзя изменить)</label><input class="input" value="${esc(u.username)}" disabled /></div>
      <div class="field"><label class="label">Электронная почта</label><input class="input" type="email" name="email" value="${esc(u.email)}" required /></div>
      <div class="field"><label class="label">Новый пароль (опционально)</label><input class="input" type="password" name="password" placeholder="Оставьте пустым, чтобы не менять..." /></div>
      <div class="row" style="justify-content:flex-end">
        <button class="btn btn-primary" type="submit">Сохранить изменения</button>
      </div>
    </form>
    <div class="card" style="border-color:#FECDD3;background:#FFFDFD">
      <div class="row"><div class="h2">Удаление аккаунта</div><span class="badge b-err">Опасная зона</span></div>
      <div class="sub">Удаление учётной записи безвозвратно удалит профиль <b>${esc(u.username)}</b> и завершит текущую сессию.</div>
      <div class="row" style="justify-content:flex-end;margin-top:8px">
        <button class="btn btn-danger-outline" data-action="open-modal" data-modal="delete-account">${IC.trash} Удалить аккаунт</button>
      </div>
    </div>
  </div>`;
}

export function renderUsers() {
  const top = `<div class="back-link" data-action="nav" data-route="profile">${IC.back} Назад в профиль</div><div class="h1">Пользователи системы</div>`;
  if (state.skeletonMode || state.loadingNav) {
    const skRows = Array.from({ length: 4 }, () => `<tr><td><div class="sk" style="width:26px;height:14px"></div></td><td><div class="row"><div class="sk" style="width:28px;height:28px"></div><div class="sk" style="width:110px;height:14px"></div></div></td><td><div class="sk-lt" style="width:170px;height:14px"></div></td><td><div class="sk" style="width:96px;height:22px"></div></td><td><div class="sk-lt" style="width:22px;height:14px"></div></td></tr>`).join('');
    return top + `<div style="display:grid;grid-template-columns:1.6fr 1fr;gap:24px;align-items:start">
      <div class="tbl-wrap"><table style="table-layout:fixed"><thead><tr><th style="width:9%">ID</th><th style="width:27%">Пользователь</th><th style="width:32%">Email</th><th style="width:20%">Статус</th><th style="width:12%">Модули</th></tr></thead><tbody>${skRows}</tbody></table></div>
      <div class="card"><div class="row-between"><div class="sk-lt" style="width:86px;height:13px"></div><div class="sk-lt" style="width:94px;height:22px"></div></div><div class="row"><div class="sk" style="width:44px;height:44px"></div><div><div class="sk" style="width:120px;height:19px"></div><div class="sk-lt" style="width:170px;height:13px;margin-top:6px"></div></div></div><div class="sk-lt" style="width:100%;height:56px"></div></div>
    </div>`;
  }
  const sel = state.users.find(x => x.id === state.selectedUserId) || state.users[0];
  const rows = state.users.map(u => `
    <tr class="click-row" data-action="select-user" data-id="${u.id}" style="${u.id === sel.id ? 'background:#F4F4F4' : ''}">
      <td><b>#${u.id}</b></td>
      <td><div class="row"><div class="avatar-box" style="width:28px;height:28px;font-size:11px">${esc(u.initials)}</div><b>${esc(u.username)}</b></div></td>
      <td>${esc(u.email)}</td>
      <td><span class="badge ${u.id === state.user.id ? 'b-dark' : 'b-done'}">${esc(u.role)}</span></td>
      <td>${u.modules}</td>
    </tr>`).join('');
  return `${top}
  <div style="display:grid;grid-template-columns:1.6fr 1fr;gap:24px;align-items:start">
    <div class="tbl-wrap"><table style="table-layout:fixed"><thead><tr><th style="width:9%">ID</th><th style="width:27%">Пользователь</th><th style="width:32%">Email</th><th style="width:20%">Статус</th><th style="width:12%">Модули</th></tr></thead><tbody>${rows}</tbody></table></div>
    <div class="card">
      <div class="row-between"><span class="muted">GET /users/${sel.id}</span><span class="badge b-done">${sel.id === state.user.id ? 'Владелец' : 'Только чтение'}</span></div>
      <div class="row"><div class="avatar-box" style="width:44px;height:44px;font-size:15px">${esc(sel.initials)}</div>
        <div><div class="h2">${esc(sel.username)}</div><div class="sub">${esc(sel.email)}</div></div>
      </div>
      <div class="card-gray" style="padding:12px;font-size:12.5px;color:#555">
        Доступ к содержимому чужих модулей и файлов ограничен владельцем. Редактирование доступно только для собственного профиля.
      </div>
    </div>
  </div>`;
}
