export const STATUS_META = {
  draft: { lbl: 'Черновик', cls: 'b-draft' },
  active: { lbl: 'В процессе', cls: 'b-active' },
  completed: { lbl: 'Завершён', cls: 'b-done' },
};
export const KIND_META = {
  plan: 'План', presentation: 'Презентация', assignment: 'Задание',
  reading: 'Чтение', feedback: 'Обратная связь', other: 'Другое',
};
export const NOTE_STATUS = {
  open: { lbl: 'Открыта', cls: 'b-outline' },
  in_progress: { lbl: 'В работе', cls: 'b-active' },
  done: { lbl: 'Решена', cls: 'b-done' },
};
export const NOTE_PRIO = {
  high: { lbl: 'Высокий', cls: 'b-dark' },
  medium: { lbl: 'Средний', cls: 'b-draft' },
  low: { lbl: 'Низкий', cls: 'b-done' },
};

export const state = {
  authed: true, authMode: 'login', authError: '',
  route: 'modules', // modules | module | launch | wizard | library | ai | profile | users
  selectedModuleId: 1, selectedLaunchId: 12, launchViewMode: 'table',
  launchTab: 'overview', designSubtab: 'passport',
  wizardMode: 'create', wizardStep: 0, wizardSourceId: null, wizardDraft: {},
  moduleSearch: '', matSearch: '', matKindFilter: 'all', libSearch: '', libFilter: 'all',
  noteStatusFilter: 'all', notePrioFilter: 'all', selectedNoteId: 301,
  selectedMaterialId: null, selectedFileId: null, selectedUserId: 2,
  selectedRetroId: 14, retroCompareMode: true, retroCompareLaunchId: 10, retroLoading: false,
  ragModuleId: 1, ragLaunchId: '11', ragQuestion: '',
  ragLoading: false, ragResult: null,
  openDropdown: null, skeletonMode: false, latencyMode: false, loadingNav: false, nextId: 900,
  user: { id: 1, username: 'a_shorokhov', email: 'a.shorokhov@edu-campus.ru', initials: 'АШ' },
  users: [
    { id: 1, username: 'a_shorokhov', email: 'a.shorokhov@edu-campus.ru', initials: 'АШ', role: 'Текущий аккаунт', modules: 7 },
    { id: 2, username: 'm_sokolova', email: 'm.sokolova@edu-campus.ru', initials: 'МС', role: 'Преподаватель', modules: 4 },
    { id: 3, username: 'd_volkov', email: 'd.volkov@edu-campus.ru', initials: 'ДВ', role: 'Преподаватель', modules: 3 },
    { id: 4, username: 'e_morozova', email: 'e.morozova@edu-campus.ru', initials: 'ЕМ', role: 'Методист', modules: 5 },
  ],
  modules: [
    { id: 1, title: 'Вайб-кодинг и инструменты AI-разработки', description: 'На модуле вы научитесь создавать приложения с помощью ИИ: описывать задачу своими словами, проверять сгенерированный код и проектировать архитектуру.' },
    { id: 2, title: 'UX/UI', description: 'На модуле вы научитесь проектировать удобные интерфейсы: изучать потребности пользователей, собирать прототипы и тестировать сценарии.' },
    { id: 3, title: 'Backend-разработка', description: 'На модуле вы научитесь создавать серверную часть веб-приложений, разрабатывать REST API и работать с базами данных PostgreSQL.' },
    { id: 4, title: 'Web Development', description: 'На модуле вы пройдёте полный цикл веб-разработки: создадите интерфейс, серверную часть и выведете проект в продакшн.' },
    { id: 5, title: 'Базы данных', description: 'На модуле вы узнаете, как устроены реляционные базы данных, научитесь нормализовать схемы и оптимизировать SQL-запросы.' },
    { id: 6, title: 'Frontend-разработка', description: 'На модуле вы научитесь создавать интерфейсы веб-приложений, адаптировать их под разные экраны и управлять состоянием.' },
    { id: 7, title: 'Операционные системы', description: 'На модуле вы научитесь настраивать Linux-серверы, работать в командной строке, управлять процессами и контейнерами.' },
  ],
  launches: [
    { id: 12, module_id: 1, title: 'Весна 2027', year: 2027, semester: 'Весна', starts_on: '2027-04-01', ends_on: '2027-05-31', status: 'draft', participant_count: 24, copied_from_launch_id: 11, description: 'Обновлённый поток с упором на верификацию AI-кода.', changes_summary: 'Добавлен блок по локальным LLM и проверке безопасности кода; переработан кейс недели 3.', changes_reason: 'По итогам рефлексии «Осень 2026» студенты тратили много времени на настройку Docker.' },
    { id: 11, module_id: 1, title: 'Осень 2026', year: 2026, semester: 'Осень', starts_on: '2026-09-01', ends_on: '2026-10-31', status: 'active', participant_count: 24, copied_from_launch_id: 10, description: 'Основной осенний поток 2026 года.', changes_summary: 'Введено обязательное парное код-ревью и чек-лист безопасности перед защитой MVP.', changes_reason: 'В пилотном запуске встречались уязвимости в сгенерированном коде.' },
    { id: 10, module_id: 1, title: 'Осень 2025', year: 2025, semester: 'Осень', starts_on: '2025-09-01', ends_on: '2025-10-31', status: 'completed', participant_count: 24, copied_from_launch_id: null, description: 'Пилотный запуск модуля.', changes_summary: 'Сформирован базовый набор материалов и рубрикатор защиты.', changes_reason: 'Первичный запуск программы.' },
    { id: 21, module_id: 2, title: 'Весна 2026', year: 2026, semester: 'Весна', starts_on: '2026-02-10', ends_on: '2026-04-15', status: 'completed', participant_count: 18, copied_from_launch_id: null, description: 'Поток UX/UI.', changes_summary: 'Базовый поток.', changes_reason: '' },
    { id: 31, module_id: 3, title: 'Осень 2026', year: 2026, semester: 'Осень', starts_on: '2026-09-01', ends_on: '2026-11-20', status: 'active', participant_count: 28, copied_from_launch_id: null, description: 'FastAPI + PostgreSQL.', changes_summary: 'Добавлен блок Alembic.', changes_reason: '' },
    { id: 32, module_id: 3, title: 'Весна 2026', year: 2026, semester: 'Весна', starts_on: '2026-02-01', ends_on: '2026-04-30', status: 'completed', participant_count: 25, copied_from_launch_id: null, description: 'Весенний поток Backend.', changes_summary: '', changes_reason: '' },
  ],
};
