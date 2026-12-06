import { state } from './store.js';

state.designs = {
  12: {
    passport: {
      category: 'Информационные технологии и ИИ', module_type: 'project',
      annotation: 'Интенсивный практический модуль по разработке веб-сервисов с применением AI-ассистентов.',
      target_audience: 'Студенты 2–3 курса ИТ-направлений с базовым опытом Python / JS',
      duration_weeks: 8, duration_academic_hours: 72, delivery_format: 'mixed', language: 'Русский', planned_capacity: 30,
    },
    educational_concept: {
      relevance: 'AI-инструменты стали стандартом индустрии, но студенты часто принимают код без проверки архитектуры и безопасности.',
      goal: 'Сформировать навык осознанной разработки ПО с ИИ-ассистентами: спецификация, ревью и автотесты.',
      learning_outcomes: [
        'Формулировать технические спецификации и декомпозировать задачи для ИИ-агентов',
        'Проводить код-ревью и выявлять уязвимости в сгенерированном коде',
        'Разворачивать рабочий MVP с автотестами и документацией',
      ],
      prerequisites: 'Базовый Python/JS, Git, понимание HTTP и реляционных БД',
      success_criteria: 'Собран работающий MVP, пройдены автотесты (≥70%), защищены архитектурные решения.',
    },
    project: {
      task: 'Спроектировать и реализовать MVP веб-сервиса для автоматизации процессов кампуса с ИИ-инструментами.',
      context: 'Реальные кейсы от кафедр и студенческих лабораторий',
      partner: 'Лаборатория цифровых продуктов',
      expected_output: 'Репозиторий на GitHub, CI-тесты, документация и презентация защиты',
      work_format: 'team',
      stages: [
        { position: 0, student_activity: 'Брифинг и составление спецификации', intermediate_result: 'ТЗ и кликабельный прототип' },
        { position: 1, student_activity: 'Генерация кода, парное ревью и проверка безопасности', intermediate_result: 'Рабочий MVP и промежуточное демо' },
        { position: 2, student_activity: 'Доработка, деплой и финальная защита', intermediate_result: 'Релиз и презентация' },
      ],
    },
  },
};
state.designs[11] = JSON.parse(JSON.stringify(state.designs[12]));

state.sections = [
  { id: 101, launch_id: 11, title: 'Неделя 1–2. Основы промпт-инжиниринга и постановка задач', description: 'Спецификация, декомпозиция и контекст.', position: 0 },
  { id: 102, launch_id: 11, title: 'Неделя 3–5. Вайб-кодинг, отладка и код-ревью', description: 'Практика API, парное ревью и безопасность.', position: 1 },
  { id: 103, launch_id: 11, title: 'Неделя 6–8. Защита проектов и обратная связь', description: 'Финальное демо и рубрикатор.', position: 2 },
  { id: 104, launch_id: 12, title: 'Неделя 1–2. Спецификация и архитектура', description: 'Обновлённый вводный блок.', position: 0 },
  { id: 105, launch_id: 12, title: 'Неделя 3–5. Локальные LLM и ревью', description: 'Новый блок по безопасности.', position: 1 },
];

state.storedFiles = [
  { id: 501, original_filename: 'syllabus_ai_2026.pdf', mime_type: 'application/pdf', size_bytes: 1468006, indexing_status: 'ready', indexing_error_code: null, deletion_pending: false, indexed_at: '02.09.2026' },
  { id: 502, original_filename: 'lecture_01_spec.pptx', mime_type: 'application/vnd.openxmlformats-officedocument.presentationml.presentation', size_bytes: 4404019, indexing_status: 'ready', indexing_error_code: null, deletion_pending: false, indexed_at: '01.09.2026' },
  { id: 503, original_filename: 'lab_02_api_task.docx', mime_type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', size_bytes: 655360, indexing_status: 'ready', indexing_error_code: null, deletion_pending: false, indexed_at: '10.09.2026' },
  { id: 504, original_filename: 'security_checklist.txt', mime_type: 'text/plain', size_bytes: 49152, indexing_status: 'processing', indexing_error_code: null, deletion_pending: false, indexed_at: null },
  { id: 505, original_filename: 'student_feedback_2026.xlsx', mime_type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', size_bytes: 319488, indexing_status: 'ready', indexing_error_code: null, deletion_pending: false, indexed_at: '02.11.2026' },
  { id: 506, original_filename: 'scan_prototypes.pdf', mime_type: 'application/pdf', size_bytes: 5033164, indexing_status: 'failed', indexing_error_code: 'INDEX_EMPTY_TEXT', deletion_pending: false, indexed_at: null },
  { id: 507, original_filename: 'draft_rubric_v1.csv', mime_type: 'text/csv', size_bytes: 18432, indexing_status: 'pending', indexing_error_code: null, deletion_pending: false, indexed_at: null },
  { id: 508, original_filename: 'old_slides_2024.pptx', mime_type: 'application/vnd.openxmlformats-officedocument.presentationml.presentation', size_bytes: 3250585, indexing_status: 'ready', indexing_error_code: null, deletion_pending: true, indexed_at: '15.09.2025' },
];

state.materials = [
  { id: 201, launch_id: 11, section_id: 101, stored_file_id: 501, title: 'Тематический план модуля (Осень 2026)', description: 'Актуальный силлабус с критериями защиты.', kind: 'plan', position: 0, copied_from_material_id: null },
  { id: 202, launch_id: 11, section_id: 101, stored_file_id: 502, title: 'Презентация: От идеи к спецификации', description: 'Слайды первой недели.', kind: 'presentation', position: 1, copied_from_material_id: 180 },
  { id: 203, launch_id: 11, section_id: 102, stored_file_id: 503, title: 'Практическое задание №2: REST API с AI-ассистентом', description: 'FastAPI + автотесты + код-ревью.', kind: 'assignment', position: 0, copied_from_material_id: null },
  { id: 204, launch_id: 11, section_id: 102, stored_file_id: 504, title: 'Чек-лист безопасности сгенерированного кода', description: 'Памятка проверки PR.', kind: 'reading', position: 1, copied_from_material_id: null },
  { id: 205, launch_id: 11, section_id: 103, stored_file_id: 505, title: 'Таблица оценок и обратная связь студентов', description: 'Результаты опроса после защиты.', kind: 'feedback', position: 0, copied_from_material_id: null },
  { id: 206, launch_id: 11, section_id: 103, stored_file_id: 506, title: 'Архив сканов прототипов', description: 'Бумажные эскизы команд.', kind: 'other', position: 1, copied_from_material_id: null },
  { id: 211, launch_id: 12, section_id: 104, stored_file_id: 501, title: 'Тематический план модуля (Весна 2027)', description: 'Перенесён из Осень 2026.', kind: 'plan', position: 0, copied_from_material_id: 201 },
  { id: 212, launch_id: 12, section_id: 105, stored_file_id: 503, title: 'Практическое задание №2: REST API', description: 'Требует обновления под ARM64.', kind: 'assignment', position: 0, copied_from_material_id: 203 },
];

state.notes = [
  { id: 301, launch_id: 11, section_id: 102, material_id: 203, priority: 'high', status: 'in_progress', title: 'Сложности с настройкой Docker на неделе 3', content: 'У 7 из 24 студентов не запустился Docker Compose локально, потеряли 40 минут пары.', problem_or_practice: 'Проблема инфраструктуры на практике', cause: 'Устаревшая инструкция под macOS ARM64 в lab_02_api_task.docx', proposed_solution: 'Добавить devcontainer и проверить образ за неделю до старта Весны 2027.' },
  { id: 302, launch_id: 11, section_id: 102, material_id: null, priority: 'medium', status: 'done', title: 'Отличный отклик на парное код-ревью с ИИ', content: 'Формат взаимной проверки PR после генерации резко снизил долю багов.', problem_or_practice: 'Удачная практика', cause: 'Чёткий чек-лист проверки перед сдачей', proposed_solution: 'Сохранить практику в следующих запусках.' },
  { id: 303, launch_id: 11, section_id: 103, material_id: 205, priority: 'low', status: 'open', title: 'Уточнить критерии оценки защиты в рубрикаторе', content: 'Студенты спрашивали про вес презентации относительно качества кода.', problem_or_practice: 'Неясность критериев', cause: 'В таблице не указаны веса критериев', proposed_solution: 'Добавить балльную разбивку в силлабус.' },
  { id: 304, launch_id: 12, section_id: 105, material_id: 212, priority: 'high', status: 'open', title: 'Проверить devcontainer до старта Весны 2027', content: 'Нужно протестировать образ на Apple Silicon до 1 апреля.', problem_or_practice: 'Подготовка запуска', cause: 'Проблема из Осень 2026', proposed_solution: 'Запустить прогон с двумя ассистентами.' },
];

state.reflections = {
  11: {
    what_went_well: 'Командный формат и обязательное парное код-ревью дали 100% доходимость до защиты (24 из 24 студентов).',
    recurring_problems: 'Второй запуск подряд возникают проблемы с локальным Docker-окружением на 3-й неделе и нехватка времени на тесты.',
    materials_to_update: 'Обновить lab_02_api_task.docx (добавить devcontainer) и переработать слайды 12–18 в lecture_01_spec.pptx.',
    decisions_to_keep: 'Сохранить промежуточное демо на 4-й неделе, чек-лист безопасности и взаимное ревью.',
    updated_at: '03.11.2026 18:10',
  },
};

state.retrospectives = [
  { id: 14, launch_id: 11, compared_to_launch_id: 10, created_at: '04.11.2026 11:20', title: 'Отчёт #14: Осень 2026 vs Осень 2025',
    observations: 'В запуске «Осень 2026» все 24 студента дошли до защиты [S1]. Парное код-ревью снизило долю дефектов [S3].',
    limits: 'Использована выборка Top-5 фрагментов файлов. Файлы scan_prototypes.pdf (failed) и security_checklist.txt (processing) не учтены [S1].',
    problems: 'Проблема настройки локального Docker-окружения повторяется в «Осень 2025» и «Осень 2026» (7 из 24 студентов) [S3] [S4].',
    recommendations: 'Обновить lab_02_api_task.docx под ARM64 (devcontainer) и выделить доп. время на тесты в «Весна 2027» [S4] [S5].',
    sources: ['[S1] Данные запуска; launch_id=11; year=2026', '[S3] Заметка; id=301', '[S4] Ручная рефлексия; launch_id=11', '[S5] Фрагмент материала; material_id=205; sheet="Feedback"'],
  },
  { id: 12, launch_id: 11, compared_to_launch_id: null, created_at: '01.11.2026 16:05', title: 'Отчёт #12: Анализ «Осень 2026»',
    observations: 'Запуск проведён в плановые сроки (1 сент. — 31 окт. 2026), 24 участника [S1].',
    limits: 'Выборка Top-5 фрагментов pgvector. Часть файлов ещё не проиндексирована [S1].',
    problems: 'Задержка на 3-й неделе из-за Docker Compose на macOS ARM64 [S3].',
    recommendations: 'Подготовить готовый образ окружения и уточнить веса в рубрикаторе [S3] [S4].',
    sources: ['[S1] Данные запуска; launch_id=11', '[S3] Заметка; id=301', '[S4] Заметка; id=303'],
  },
];
