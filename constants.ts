import { ExerciseData, ExerciseType } from './types';

export const EXERCISES: ExerciseData[] = [
  // --- CBT Exercises (Existing) ---
  {
    id: 'cbt-thought-catcher',
    type: ExerciseType.CBT,
    title: '🧠 Ловец мыслей',
    description: 'Запишите тревожную мысль и бросьте ей вызов фактами.',
    inputs: [
      { label: 'Тревожная мысль', placeholder: 'Я провалю этот проект...', key: 'thought', rows: 2 },
      { label: 'Доказательства ЗА и ПРОТИВ', placeholder: 'За: Я ошибся один раз. Против: Я успешно сдал 10 проектов...', key: 'evidence', rows: 3 },
      { label: 'Сбалансированная мысль', placeholder: 'Ошибки случаются, но у меня достаточно опыта, чтобы справиться.', key: 'balanced', rows: 2 },
    ],
  },
  {
    id: 'cbt-restructuring',
    type: ExerciseType.CBT,
    title: '⚖️ Когнитивная реструктуризация',
    description: 'Оцените худший, лучший и реалистичный сценарии.',
    inputs: [
      { label: 'Худший сценарий (Катастрофизация)', placeholder: 'Меня уволят и я останусь без денег...', key: 'worst', rows: 2 },
      { label: 'Лучший сценарий', placeholder: 'Меня повысят за отличную работу...', key: 'best', rows: 2 },
      { label: 'Реалистичный сценарий', placeholder: 'Будут правки, мы их обсудим и продолжим работу.', key: 'real', rows: 2 },
    ],
  },
  {
    id: 'cbt-worry-time',
    type: ExerciseType.CBT,
    title: '🕰️ Отложенное беспокойство',
    description: 'Не позволяйте тревоге управлять всем днем. Назначьте ей встречу.',
    inputs: [
      { label: 'О чем я беспокоюсь сейчас?', placeholder: 'Здоровье, финансы, дедлайн...', key: 'worry_topic', rows: 2 },
      { label: 'Могу ли я решить это прямо сейчас?', placeholder: 'Если да — запишите план из 3 шагов. Если нет — переходим к следующему полю.', key: 'action_plan', rows: 2 },
      { label: 'Время для беспокойства', placeholder: 'Я подумаю об этом сегодня в 19:30 в течение 15 минут.', key: 'schedule_time', rows: 1 },
    ],
  },
  {
    id: 'cbt-cost-benefit',
    type: ExerciseType.CBT,
    title: '📊 Анализ "За" и "Против"',
    description: 'Помогает ли вам эта тревожная мысль или только истощает?',
    inputs: [
      { label: 'Выгоды этой мысли (За)', placeholder: 'Она заставляет меня быть бдительным, я чувствую контроль...', key: 'pros', rows: 2 },
      { label: 'Издержки этой мысли (Против)', placeholder: 'Я теряю сон, я раздражен, я не могу сосредоточиться...', key: 'cons', rows: 2 },
      { label: 'Вывод', placeholder: 'В данный момент эта мысль приносит больше вреда, чем пользы.', key: 'conclusion', rows: 2 },
    ],
  },
  {
    id: 'cbt-fact-check',
    type: ExerciseType.CBT,
    title: '🔍 Проверка фактов',
    description: 'Отделите свои интерпретации от голой реальности.',
    inputs: [
      { label: 'Моя интерпретация', placeholder: 'Они смеются, значит, со мной что-то не так.', key: 'interpretation', rows: 2 },
      { label: 'Только факты (видеокамера)', placeholder: 'Люди смеются. Я стою рядом. Никто не смотрит на меня прямо.', key: 'facts', rows: 2 },
      { label: 'Есть ли другое объяснение?', placeholder: 'Возможно, кто-то рассказал шутку.', key: 'alternative', rows: 2 },
    ],
  },
  // --- New CBT Exercises ---
  {
    id: 'cbt-circle-control',
    type: ExerciseType.CBT,
    title: '🎯 Круг контроля',
    description: 'Разделите свои переживания на две зоны: что подвластно вам, а что нет.',
    inputs: [
      { label: 'Вне моего контроля (Отпустить)', placeholder: 'Погода, прошлое, мысли других людей, новости...', key: 'out_control', rows: 2 },
      { label: 'В моем контроле (Действовать)', placeholder: 'Мои слова, мои решения, мое дыхание, моя реакция...', key: 'in_control', rows: 2 },
      { label: 'Фокус внимания', placeholder: 'Сегодня я сосредоточусь только на...', key: 'focus', rows: 1 },
    ],
  },
  {
    id: 'cbt-friend-letter',
    type: ExerciseType.CBT,
    title: '💌 Письмо другу',
    description: 'Мы часто строже к себе, чем к другим. Смените перспективу.',
    inputs: [
      { label: 'Ситуация', placeholder: 'Я допустил ошибку в отчете...', key: 'situation', rows: 1 },
      { label: 'Что говорит мой Внутренний Критик', placeholder: 'Ты безнадежен, вечно косячишь...', key: 'critic', rows: 2 },
      { label: 'Что бы я сказал лучшему другу?', placeholder: 'Ты человек, ты устал. Это поправимо. Давай исправим и пойдем дальше.', key: 'friend_voice', rows: 3 },
    ],
  },
  {
    id: 'cbt-stop',
    type: ExerciseType.CBT,
    title: '🛑 Техника STOP',
    description: 'Экстренная помощь при нарастании паники или гнева.',
    inputs: [
      { label: 'S (Stop) & T (Take a breath)', placeholder: 'Я остановился и сделал глубокий вдох. (Да/Нет)', key: 'stop_breathe', rows: 1 },
      { label: 'O (Observe) - Наблюдение', placeholder: 'Я замечаю сжатие в челюсти и мысли о несправедливости...', key: 'observe', rows: 2 },
      { label: 'P (Proceed) - Действие', placeholder: 'Что сейчас будет самым полезным для меня? (Выпить воды, уйти, промолчать)', key: 'proceed', rows: 2 },
    ],
  },
  {
    id: 'cbt-downward-arrow',
    type: ExerciseType.CBT,
    title: '⬇️ Падающая стрела',
    description: 'Найдите глубинное убеждение, скрывающееся за поверхностным страхом.',
    inputs: [
      { label: 'Чего я боюсь? (Поверхность)', placeholder: 'Я боюсь не сдать экзамен.', key: 'fear_level_1', rows: 1 },
      { label: 'Если это случится, что это значит обо мне?', placeholder: 'Это значит, что я глупый или неудачник.', key: 'core_belief', rows: 2 },
      { label: 'Рациональный ответ', placeholder: 'Один экзамен не определяет мою личность. Я умный во многих других вещах.', key: 'rational_response', rows: 2 },
    ],
  },
  {
    id: 'cbt-behavioral-experiment',
    type: ExerciseType.CBT,
    title: '🧪 Поведенческий эксперимент',
    description: 'Не верьте страху на слово. Проверьте его на практике.',
    inputs: [
      { label: 'Прогноз тревоги', placeholder: 'Если я спрошу цену и не куплю, продавец разозлится.', key: 'prediction', rows: 2 },
      { label: 'Эксперимент (Что сделать?)', placeholder: 'Подойти, спросить цену, сказать "спасибо, я подумаю" и уйти.', key: 'experiment', rows: 2 },
      { label: 'Результат (Что было на самом деле?)', placeholder: 'Он просто сказал "пожалуйста". Никто не злился.', key: 'result', rows: 2 },
    ],
  },

  // --- ACT Exercises (Existing) ---
  {
    id: 'act-sky-clouds',
    type: ExerciseType.ACT,
    title: '🌥️ Небо и облака',
    description: 'Вы — это небо. Ваши мысли — это облака. Наблюдайте, как они проплывают мимо.',
    inputs: [
      { label: 'Текущие "облака" (мысли/чувства)', placeholder: 'Тревога в груди... мысль о будущем... (Просто отметьте их)', key: 'clouds', rows: 3 },
      { label: 'Наблюдение', placeholder: 'Я замечаю мысль о..., и я позволяю ей плыть дальше.', key: 'observation', rows: 2 },
    ],
  },
  {
    id: 'act-values',
    type: ExerciseType.ACT,
    title: '🧭 Компас ценностей',
    description: 'Что для вас важно? Сделайте маленький шаг в эту сторону, несмотря на тревогу.',
    inputs: [
      { label: '3 Ключевые ценности', placeholder: 'Семья, Творчество, Здоровье...', key: 'values', rows: 2 },
      { label: 'Маленький шаг сегодня', placeholder: 'Позвонить маме / Сделать набросок / Прогуляться 10 минут', key: 'action', rows: 2 },
    ],
  },
  {
    id: 'act-5-senses',
    type: ExerciseType.ACT,
    title: '🖐️ Заземление (5 чувств)',
    description: 'Вернитесь из головы в реальный мир через свои ощущения.',
    inputs: [
      { label: '5 вещей, которые я вижу', placeholder: 'Стол, лампа, небо, ручка, цветок...', key: 'sight', rows: 2 },
      { label: 'Осязание и Слух', placeholder: '4 ощущения тела + 3 звука вокруг', key: 'touch_sound', rows: 2 },
      { label: 'Обоняние и Вкус', placeholder: 'Запахи и вкусы, которые доступны сейчас', key: 'smell_taste', rows: 1 },
    ],
  },
  {
    id: 'act-defusion',
    type: ExerciseType.ACT,
    title: '🎈 Расцепление (Крючки)',
    description: 'Снизьте влияние мысли, изменив то, как вы о ней говорите.',
    inputs: [
      { label: 'Навязчивая мысль ("Крючок")', placeholder: 'Я ни на что не годен...', key: 'hook', rows: 2 },
      { label: 'Перефразируйте №1', placeholder: 'У меня есть мысль, что я ни на что не годен.', key: 'rephrase_1', rows: 2 },
      { label: 'Перефразируйте №2', placeholder: 'Я замечаю, что у меня есть мысль, что я ни на что не годен.', key: 'rephrase_2', rows: 2 },
    ],
  },
  {
    id: 'act-expansion',
    type: ExerciseType.ACT,
    title: '🌬️ Пространство для чувств',
    description: 'Не сжимайтесь вокруг боли. Дышите сквозь неё, давая ей место.',
    inputs: [
      { label: 'Где живет эмоция?', placeholder: 'Тяжелый красный шар в груди...', key: 'location', rows: 2 },
      { label: 'Дыхание', placeholder: 'Я делаю вдох прямо в центр этого ощущения...', key: 'breathing', rows: 2 },
      { label: 'Что изменилось?', placeholder: 'Границы ощущения стали мягче / Оно просто есть, и это нормально.', key: 'result', rows: 2 },
    ],
  },
  // --- New ACT Exercises ---
  {
    id: 'act-leaves-stream',
    type: ExerciseType.ACT,
    title: '🍃 Листья на ручье',
    description: 'Классическая техника визуализации для отпускания мыслей.',
    inputs: [
      { label: 'Мысль', placeholder: 'Я не справлюсь...', key: 'thought_leaf', rows: 1 },
      { label: 'Визуализация', placeholder: 'Я кладу эту мысль на осенний лист и смотрю, как ручей уносит его за поворот.', key: 'visualization', rows: 2 },
      { label: 'Ощущения', placeholder: 'Стало немного легче / Я чувствую дистанцию.', key: 'sensation', rows: 1 },
    ],
  },
  {
    id: 'act-thank-mind',
    type: ExerciseType.ACT,
    title: '🤝 Спасибо, разум!',
    description: 'Не спорьте с "внутренним радио". Просто поблагодарите его за работу.',
    inputs: [
      { label: 'Что говорит разум?', placeholder: 'А вдруг что-то случится? А вдруг...', key: 'mind_chatter', rows: 2 },
      { label: 'Ваш ответ (С юмором/теплотой)', placeholder: 'Спасибо, разум! Очень креативная история, но я занят.', key: 'response', rows: 2 },
      { label: 'Возврат к делу', placeholder: 'Я продолжаю делать...', key: 'return_action', rows: 1 },
    ],
  },
  {
    id: 'act-but-to-and',
    type: ExerciseType.ACT,
    title: '⛓️ Замена "Но" на "И"',
    description: 'Слово "Но" останавливает нас. "И" позволяет двигаться вместе с тревогой.',
    inputs: [
      { label: 'Фраза с "НО" (Барьер)', placeholder: 'Я хочу пойти на встречу, НО мне страшно.', key: 'phrase_but', rows: 1 },
      { label: 'Фраза с "И" (Принятие)', placeholder: 'Я хочу пойти на встречу, И мне страшно.', key: 'phrase_and', rows: 1 },
      { label: 'Что меняется?', placeholder: 'Я могу делать и то, и другое одновременно.', key: 'reflection', rows: 2 },
    ],
  },
  {
    id: 'act-observer-self',
    type: ExerciseType.ACT,
    title: '🔭 Наблюдающее Я',
    description: 'Вы — не ваши мысли и не ваши чувства. Вы — тот, кто их осознает.',
    inputs: [
      { label: 'Объект наблюдения (Мысль/Эмоция)', placeholder: 'Грусть, усталость, мысли о работе...', key: 'object', rows: 2 },
      { label: 'Смена фокуса', placeholder: 'Кто замечает это? (Почувствуйте эту тихую, наблюдающую часть себя)', key: 'observer_shift', rows: 2 },
      { label: 'Опыт', placeholder: 'Наблюдатель спокоен, даже если эмоция бурная.', key: 'experience', rows: 2 },
    ],
  },
  {
    id: 'act-choice-point',
    type: ExerciseType.ACT,
    title: '🛤️ Точка выбора',
    description: 'В каждой сложной ситуации есть выбор: уйти от проблемы или пойти к ценностям.',
    inputs: [
      { label: 'Ситуация-триггер', placeholder: 'Критика начальника.', key: 'trigger', rows: 1 },
      { label: 'Движение "Прочь" (На крючке)', placeholder: 'Оправдываться, злиться, уйти в себя, съесть торт.', key: 'away_move', rows: 2 },
      { label: 'Движение "К" (Ценности)', placeholder: 'Выслушать спокойно, извлечь пользу, сохранить профессионализм.', key: 'towards_move', rows: 2 },
    ],
  },
];