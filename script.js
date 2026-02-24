// Вопросы теста
const testQuestions = [
    {
        question: "Что тебе больше нравится делать в свободное время?",
        answers: [
            { text: "Играть в компьютерные игры или сидеть в интернете", scores: { programmer: 3, designer: 2 } },
            { text: "Общаться с друзьями и помогать им", scores: { doctor: 2, teacher: 3, psychologist: 2 } },
            { text: "Смотреть фильмы, сериалы, листать соцсети", scores: { designer: 2, marketer: 2, journalist: 1 } },
            { text: "Разбираться, как что-то работает (гаджеты, механизмы)", scores: { engineer: 3, programmer: 2 } },
            { text: "Заниматься с животными или гулять на природе", scores: { veterinarian: 3, doctor: 1 } }
        ]
    },
    {
        question: "Какой школьный предмет тебе дается легче всего?",
        answers: [
            { text: "Математика и информатика", scores: { programmer: 3, engineer: 2, economist: 2 } },
            { text: "Биология и химия", scores: { doctor: 3, veterinarian: 3 } },
            { text: "Изобразительное искусство", scores: { designer: 3, architect: 2 } },
            { text: "Литература и русский язык", scores: { teacher: 2, journalist: 3, lawyer: 2 } },
            { text: "Обществознание и история", scores: { lawyer: 3, psychologist: 2, teacher: 1 } }
        ]
    },
    {
        question: "Если бы тебе дали выбор на уроке, что бы ты предпочел?",
        answers: [
            { text: "Работать одному за компьютером", scores: { programmer: 3, designer: 2 } },
            { text: "Работать в группе и обсуждать идеи", scores: { teacher: 3, doctor: 2, marketer: 2 } },
            { text: "Делать презентацию или проект", scores: { designer: 2, engineer: 2, marketer: 2 } },
            { text: "Проводить эксперимент или опыт", scores: { engineer: 3, doctor: 2 } },
            { text: "Писать эссе или статью", scores: { journalist: 3, lawyer: 2 } }
        ]
    },
    {
        question: "Что для тебя важнее в будущей работе?",
        answers: [
            { text: "Чтобы хорошо платили", scores: { programmer: 3, engineer: 2, lawyer: 2, economist: 2 } },
            { text: "Чтобы помогать людям", scores: { doctor: 3, teacher: 3, psychologist: 3, veterinarian: 2 } },
            { text: "Чтобы было интересно и креативно", scores: { designer: 3, architect: 2, journalist: 2 } },
            { text: "Чтобы был стабильный график", scores: { teacher: 2, engineer: 1 } },
            { text: "Чтобы была свобода и независимость", scores: { programmer: 2, designer: 2, journalist: 2 } }
        ]
    },
    {
        question: "Какое видео на YouTube ты скорее посмотришь?",
        answers: [
            { text: "Как создать сайт или приложение", scores: { programmer: 3 } },
            { text: "Интересные факты о здоровье", scores: { doctor: 3, veterinarian: 2 } },
            { text: "Обзор дизайна или туториал", scores: { designer: 3, architect: 2 } },
            { text: "Разбор психологии людей", scores: { psychologist: 3, marketer: 2 } },
            { text: "Новости и расследования", scores: { journalist: 3, lawyer: 1 } }
        ]
    },
    {
        question: "Как ты относишься к новым технологиям и гаджетам?",
        answers: [
            { text: "Обожаю! Всегда хочу попробовать что-то новое", scores: { programmer: 3, engineer: 2 } },
            { text: "Пользуюсь, но не фанатею", scores: { teacher: 1, doctor: 1 } },
            { text: "Интересуюсь, как это выглядит и работает", scores: { designer: 2, programmer: 1 } },
            { text: "Предпочитаю живое общение гаджетам", scores: { teacher: 3, doctor: 2 } }
        ]
    },
    {
        question: "Что тебя больше мотивирует учиться?",
        answers: [
            { text: "Когда получается решить сложную задачу", scores: { programmer: 3, engineer: 2 } },
            { text: "Когда вижу, что мои знания кому-то помогли", scores: { doctor: 3, teacher: 3 } },
            { text: "Когда могу проявить креатив", scores: { designer: 3 } },
            { text: "Когда понимаю, что это пригодится в жизни", scores: { engineer: 2, teacher: 1 } }
        ]
    },
    {
        question: "Какой у тебя стиль мышления?",
        answers: [
            { text: "Люблю логику, алгоритмы, четкие правила", scores: { programmer: 3, engineer: 2 } },
            { text: "Хорошо понимаю людей и их эмоции", scores: { doctor: 3, teacher: 2 } },
            { text: "Мыслю образами, люблю фантазировать", scores: { designer: 3 } },
            { text: "Люблю систематизировать и структурировать", scores: { engineer: 2, programmer: 1 } }
        ]
    },
    {
        question: "Как ты ведешь себя в стрессовой ситуации (контрольная, экзамен)?",
        answers: [
            { text: "Спокойно анализирую и ищу решение", scores: { programmer: 2, engineer: 2 } },
            { text: "Стараюсь успокоиться и помочь другим", scores: { doctor: 3, teacher: 2 } },
            { text: "Отвлекаюсь на что-то творческое", scores: { designer: 2 } },
            { text: "Составляю план и действую по нему", scores: { engineer: 3, programmer: 1 } }
        ]
    },
    {
        question: "Какой кружок или секцию ты бы выбрал?",
        answers: [
            { text: "Программирование или робототехника", scores: { programmer: 3, engineer: 2 } },
            { text: "Волонтерство или помощь младшим", scores: { doctor: 2, teacher: 3 } },
            { text: "Художественная студия или дизайн", scores: { designer: 3 } },
            { text: "Научный клуб или изобретательство", scores: { engineer: 3, programmer: 1 } }
        ]
    },
    {
        question: "Какой результат работы тебя больше порадует?",
        answers: [
            { text: "Когда программа или проект работает как надо", scores: { programmer: 3, engineer: 2 } },
            { text: "Когда кому-то стало лучше благодаря мне", scores: { doctor: 3, teacher: 2 } },
            { text: "Когда создал что-то красивое", scores: { designer: 3 } },
            { text: "Когда другие оценили мою работу", scores: { teacher: 2, designer: 1 } }
        ]
    },
    {
        question: "Как ты относишься к монотонной работе?",
        answers: [
            { text: "Ищу способ автоматизировать или упростить", scores: { programmer: 3, engineer: 2 } },
            { text: "Делаю ответственно, понимаю что это важно", scores: { doctor: 2, teacher: 2 } },
            { text: "Быстро надоедает, хочется чего-то нового", scores: { designer: 2 } },
            { text: "Стараюсь оптимизировать процесс", scores: { engineer: 3 } }
        ]
    },
    {
        question: "Где бы ты хотел работать в будущем?",
        answers: [
            { text: "В офисе IT-компании или удаленно", scores: { programmer: 3, designer: 2 } },
            { text: "В больнице или клинике", scores: { doctor: 3 } },
            { text: "В креативном агентстве или студии", scores: { designer: 3 } },
            { text: "В школе, университете или образовательном центре", scores: { teacher: 3 } }
        ]
    },
    {
        question: "Что тебе легче дается?",
        answers: [
            { text: "Работать с цифрами, кодом, данными", scores: { programmer: 3, engineer: 2 } },
            { text: "Общаться и находить общий язык с людьми", scores: { teacher: 3, doctor: 2 } },
            { text: "Придумывать идеи и воплощать их визуально", scores: { designer: 3 } },
            { text: "Проектировать и конструировать", scores: { engineer: 3 } }
        ]
    },
    {
        question: "Какой график работы тебе подходит?",
        answers: [
            { text: "Гибкий, можно работать из дома", scores: { programmer: 3, designer: 2 } },
            { text: "Готов к сменному графику, если это важно", scores: { doctor: 2 } },
            { text: "Обычный рабочий день с 9 до 18", scores: { teacher: 2, engineer: 2 } },
            { text: "Проектный, с дедлайнами", scores: { designer: 2, programmer: 1 } }
        ]
    },
    {
        question: "Какие новости тебя больше интересуют?",
        answers: [
            { text: "Новые технологии, гаджеты, игры", scores: { programmer: 3, engineer: 2 } },
            { text: "Медицина, здоровье, наука", scores: { doctor: 3 } },
            { text: "Искусство, дизайн, тренды", scores: { designer: 3 } },
            { text: "Образование, психология, саморазвитие", scores: { teacher: 2 } }
        ]
    },
    {
        question: "Как ты обычно учишь что-то новое?",
        answers: [
            { text: "Пробую сам, методом проб и ошибок", scores: { programmer: 3, engineer: 2 } },
            { text: "Читаю инструкции и учебники", scores: { doctor: 2, teacher: 2 } },
            { text: "Смотрю примеры и повторяю", scores: { designer: 3 } },
            { text: "Прохожу курсы или смотрю обучающие видео", scores: { teacher: 2, programmer: 1 } }
        ]
    },
    {
        question: "Какой школьный проект тебе было бы интереснее делать?",
        answers: [
            { text: "Создать игру или приложение", scores: { programmer: 3 } },
            { text: "Исследовать влияние чего-то на здоровье", scores: { doctor: 3 } },
            { text: "Разработать дизайн плаката или сайта", scores: { designer: 3 } },
            { text: "Подготовить урок или презентацию для класса", scores: { teacher: 3 } }
        ]
    },
    {
        question: "Что для тебя важнее в команде?",
        answers: [
            { text: "Чтобы все были профессионалами", scores: { programmer: 2, engineer: 2 } },
            { text: "Чтобы была хорошая атмосфера и поддержка", scores: { doctor: 3, teacher: 3 } },
            { text: "Чтобы можно было креативить вместе", scores: { designer: 3 } },
            { text: "Чтобы все было четко организовано", scores: { engineer: 2 } }
        ]
    },
    {
        question: "О каком достижении ты бы мечтал?",
        answers: [
            { text: "Создать популярное приложение или игру", scores: { programmer: 3, engineer: 2 } },
            { text: "Помочь многим людям выздороветь", scores: { doctor: 3 } },
            { text: "Создать крутой дизайн, который все увидят", scores: { designer: 3 } },
            { text: "Воспитать успешных учеников", scores: { teacher: 3 } }
        ]
    }
];

// База знаний о профессиях
const professionsData = {
    'программист': {
        description: 'Программисты создают приложения, сайты и программы. Это одна из самых востребованных профессий!',
        subjects: ['Математика', 'Информатика', 'Английский язык'],
        skills: ['Логическое мышление', 'Внимательность', 'Усидчивость'],
        salary: 'от 80 000 до 300 000+ рублей',
        future: 'Отличные перспективы! Спрос на программистов растет каждый год.'
    },
    'врач': {
        description: 'Врачи помогают людям быть здоровыми, диагностируют и лечат болезни.',
        subjects: ['Биология', 'Химия', 'Русский язык'],
        skills: ['Ответственность', 'Эмпатия', 'Стрессоустойчивость'],
        salary: 'от 50 000 до 200 000+ рублей',
        future: 'Профессия всегда будет востребована, особенно узкие специализации.'
    },
    'дизайнер': {
        description: 'Дизайнеры создают визуальные решения: от логотипов до интерфейсов приложений.',
        subjects: ['Изобразительное искусство', 'Информатика', 'Английский язык'],
        skills: ['Креативность', 'Чувство стиля', 'Внимание к деталям'],
        salary: 'от 40 000 до 200 000+ рублей',
        future: 'Высокий спрос на UX/UI дизайнеров и графических дизайнеров.'
    },
    'учитель': {
        description: 'Учителя передают знания и помогают развиваться новому поколению.',
        subjects: ['Предмет специализации', 'Педагогика', 'Психология'],
        skills: ['Коммуникабельность', 'Терпение', 'Любовь к детям'],
        salary: 'от 35 000 до 80 000 рублей',
        future: 'Стабильная профессия с возможностью карьерного роста.'
    },
    'инженер': {
        description: 'Инженеры проектируют и создают технические решения в разных областях.',
        subjects: ['Математика', 'Физика', 'Информатика'],
        skills: ['Аналитическое мышление', 'Точность', 'Техническая грамотность'],
        salary: 'от 60 000 до 250 000+ рублей',
        future: 'Востребованы в промышленности, IT, строительстве.'
    },
    'маркетолог': {
        description: 'Маркетологи продвигают товары и услуги, анализируют рынок и создают рекламные кампании.',
        subjects: ['Обществознание', 'Математика', 'Английский язык'],
        skills: ['Креативность', 'Аналитическое мышление', 'Коммуникабельность'],
        salary: 'от 50 000 до 200 000+ рублей',
        future: 'Высокий спрос в эпоху цифрового маркетинга и соцсетей.'
    },
    'психолог': {
        description: 'Психологи помогают людям решать эмоциональные проблемы и развиваться.',
        subjects: ['Биология', 'Обществознание', 'Русский язык'],
        skills: ['Эмпатия', 'Умение слушать', 'Аналитическое мышление'],
        salary: 'от 40 000 до 150 000 рублей',
        future: 'Растущий спрос на психологическую помощь в современном мире.'
    },
    'юрист': {
        description: 'Юристы защищают права людей, работают с законами и документами.',
        subjects: ['Обществознание', 'История', 'Русский язык'],
        skills: ['Логическое мышление', 'Внимательность', 'Ответственность'],
        salary: 'от 50 000 до 300 000+ рублей',
        future: 'Стабильная профессия с возможностью высокого дохода.'
    },
    'архитектор': {
        description: 'Архитекторы проектируют здания и пространства, сочетая искусство и технику.',
        subjects: ['Математика', 'Изобразительное искусство', 'Физика'],
        skills: ['Пространственное мышление', 'Креативность', 'Внимание к деталям'],
        salary: 'от 60 000 до 250 000+ рублей',
        future: 'Востребованы в строительстве и городском планировании.'
    },
    'журналист': {
        description: 'Журналисты собирают и распространяют информацию, пишут статьи и создают контент.',
        subjects: ['Русский язык', 'Литература', 'Обществознание'],
        skills: ['Коммуникабельность', 'Любознательность', 'Грамотность'],
        salary: 'от 40 000 до 150 000 рублей',
        future: 'Трансформация в цифровую журналистику и блогинг.'
    },
    'экономист': {
        description: 'Экономисты анализируют финансовые данные и помогают принимать бизнес-решения.',
        subjects: ['Математика', 'Обществознание', 'Английский язык'],
        skills: ['Аналитическое мышление', 'Внимательность', 'Работа с числами'],
        salary: 'от 50 000 до 200 000+ рублей',
        future: 'Востребованы в бизнесе, банках и государственных структурах.'
    },
    'ветеринар': {
        description: 'Ветеринары лечат животных и заботятся об их здоровье.',
        subjects: ['Биология', 'Химия', 'Русский язык'],
        skills: ['Любовь к животным', 'Ответственность', 'Эмпатия'],
        salary: 'от 40 000 до 150 000 рублей',
        future: 'Стабильный спрос, особенно в городах.'
    }
};

// База знаний чат-бота
const chatbotKnowledge = {
    // Информация о ОГЭ и ЕГЭ
    exams: {
        oge: {
            required: ['Русский язык', 'Математика'],
            elective: 2,
            total: 4,
            info: 'На ОГЭ нужно сдать 4 предмета: русский язык и математику (обязательно) + 2 предмета по выбору.'
        },
        ege: {
            required: ['Русский язык', 'Математика'],
            elective: 'зависит от вуза',
            info: 'На ЕГЭ обязательны русский язык и математика. Остальные предметы выбираешь в зависимости от вуза и специальности.'
        }
    },
    
    // Вузы по профессиям
    universities: {
        'программист': [
            'МГУ (факультет ВМК)',
            'МФТИ (факультет ФПМИ)',
            'НИУ ВШЭ (факультет компьютерных наук)',
            'МГТУ им. Баумана',
            'СПбГУ (математико-механический факультет)',
            'Университет ИТМО',
            'Иннополис'
        ],
        'врач': [
            'Первый МГМУ им. Сеченова',
            'РНИМУ им. Пирогова',
            'СПбГМУ им. Павлова',
            'Казанский ГМУ',
            'Сибирский ГМУ'
        ],
        'дизайнер': [
            'МГХПА им. Строганова',
            'ВГИК (факультет художников)',
            'НИУ ВШЭ (дизайн)',
            'МАРХИ',
            'Британская высшая школа дизайна'
        ],
        'учитель': [
            'МПГУ',
            'РГПУ им. Герцена',
            'НИУ ВШЭ (педагогика)',
            'Московский городской педагогический университет'
        ],
        'инженер': [
            'МГТУ им. Баумана',
            'МАИ',
            'МИФИ',
            'Политех (СПбПУ)',
            'МАДИ'
        ],
        'маркетолог': [
            'НИУ ВШЭ (маркетинг)',
            'РЭУ им. Плеханова',
            'Финансовый университет',
            'МГУ (факультет менеджмента)'
        ],
        'психолог': [
            'МГУ (факультет психологии)',
            'НИУ ВШЭ (психология)',
            'СПбГУ (психология)',
            'МГППУ'
        ],
        'юрист': [
            'МГУ (юридический факультет)',
            'НИУ ВШЭ (право)',
            'МГЮА (МГЮУ им. Кутафина)',
            'СПбГУ (юридический факультет)'
        ],
        'архитектор': [
            'МАРХИ',
            'МАрхИ СПбГАСУ',
            'МГСУ',
            'УралГАХА'
        ],
        'журналист': [
            'МГУ (факультет журналистики)',
            'НИУ ВШЭ (медиакоммуникации)',
            'СПбГУ (журналистика)',
            'РУДН'
        ],
        'экономист': [
            'НИУ ВШЭ (экономика)',
            'МГУ (экономический факультет)',
            'РЭУ им. Плеханова',
            'Финансовый университет',
            'СПбГУ (экономика)'
        ],
        'ветеринар': [
            'МГАВМиБ им. Скрябина',
            'СПбГАВМ',
            'Казанская ГАВМ',
            'Омский ГАУ'
        ]
    },
    
    // Предметы для ЕГЭ по профессиям
    egeSubjects: {
        'программист': ['Русский язык', 'Математика (профиль)', 'Информатика'],
        'врач': ['Русский язык', 'Математика', 'Биология', 'Химия'],
        'дизайнер': ['Русский язык', 'Математика', 'Литература', 'Творческий экзамен'],
        'учитель': ['Русский язык', 'Математика', 'Обществознание'],
        'инженер': ['Русский язык', 'Математика (профиль)', 'Физика'],
        'маркетолог': ['Русский язык', 'Математика', 'Обществознание'],
        'психолог': ['Русский язык', 'Математика', 'Биология', 'Обществознание'],
        'юрист': ['Русский язык', 'Математика', 'Обществознание', 'История'],
        'архитектор': ['Русский язык', 'Математика (профиль)', 'Творческий экзамен'],
        'журналист': ['Русский язык', 'Математика', 'Литература', 'Обществознание'],
        'экономист': ['Русский язык', 'Математика (профиль)', 'Обществознание'],
        'ветеринар': ['Русский язык', 'Математика', 'Биология', 'Химия']
    },
    
    // Предметы для ОГЭ по профессиям
    ogeSubjects: {
        'программист': ['Информатика', 'Английский язык'],
        'врач': ['Биология', 'Химия'],
        'дизайнер': ['Обществознание', 'Английский язык'],
        'учитель': ['Обществознание', 'Литература'],
        'инженер': ['Физика', 'Информатика'],
        'маркетолог': ['Обществознание', 'Английский язык'],
        'психолог': ['Биология', 'Обществознание'],
        'юрист': ['Обществознание', 'История'],
        'архитектор': ['Физика', 'Обществознание'],
        'журналист': ['Литература', 'Обществознание'],
        'экономист': ['Обществознание', 'Английский язык'],
        'ветеринар': ['Биология', 'Химия']
    },
    
    // Что делать сейчас для подготовки
    preparation: {
        'программист': [
            'Начни изучать Python или JavaScript на бесплатных платформах (Stepik, Codecademy)',
            'Решай задачи на Codeforces или LeetCode',
            'Создавай свои проекты (сайты, боты, игры)',
            'Участвуй в олимпиадах по информатике',
            'Подтяни математику и английский'
        ],
        'врач': [
            'Углубленно изучай биологию и химию',
            'Читай научно-популярные книги о медицине',
            'Смотри документальные фильмы о врачах',
            'Попробуй волонтерство в больницах',
            'Готовься к ЕГЭ по биологии и химии'
        ],
        'дизайнер': [
            'Практикуйся в рисовании каждый день',
            'Изучай Adobe Photoshop, Illustrator, Figma',
            'Создавай свое портфолио работ',
            'Следи за трендами в дизайне',
            'Участвуй в конкурсах дизайна'
        ],
        'учитель': [
            'Попробуй репетиторство младших школьников',
            'Развивай навыки публичных выступлений',
            'Читай книги по педагогике и психологии',
            'Участвуй в школьном самоуправлении',
            'Подтяни предмет, который хочешь преподавать'
        ],
        'инженер': [
            'Углубленно изучай физику и математику',
            'Занимайся в кружках робототехники',
            'Участвуй в инженерных олимпиадах',
            'Изучай CAD-программы (AutoCAD, SolidWorks)',
            'Создавай свои технические проекты'
        ],
        'маркетолог': [
            'Изучай основы маркетинга онлайн',
            'Веди свой блог или соцсети',
            'Анализируй рекламные кампании брендов',
            'Читай книги по маркетингу',
            'Практикуйся в создании контента'
        ],
        'психолог': [
            'Читай книги по психологии',
            'Развивай эмпатию и навыки слушания',
            'Изучай биологию (нейробиология важна)',
            'Практикуй медитацию и самоанализ',
            'Помогай друзьям с их проблемами'
        ],
        'юрист': [
            'Читай новости о законах и судебных делах',
            'Изучай обществознание углубленно',
            'Развивай логическое мышление',
            'Участвуй в дебатах и дискуссиях',
            'Читай книги о праве'
        ],
        'архитектор': [
            'Практикуйся в рисовании и черчении',
            'Изучай историю архитектуры',
            'Осваивай программы 3D-моделирования',
            'Посещай архитектурные выставки',
            'Создавай свои проекты зданий'
        ],
        'журналист': [
            'Веди свой блог или пиши статьи',
            'Читай много книг и новостей',
            'Развивай грамотность и стиль письма',
            'Учись брать интервью',
            'Участвуй в школьной газете'
        ],
        'экономист': [
            'Изучай основы экономики',
            'Следи за финансовыми новостями',
            'Читай книги по экономике',
            'Практикуйся в анализе данных',
            'Изучай Excel и основы статистики'
        ],
        'ветеринар': [
            'Углубленно изучай биологию',
            'Волонтерь в приютах для животных',
            'Читай книги о ветеринарии',
            'Наблюдай за животными',
            'Готовься к ЕГЭ по биологии и химии'
        ]
    }
};

// Добавление сообщения в чат
function addMessage(text, isUser = false) {
    const chatMessages = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUser ? 'user-message' : 'bot-message'}`;
    
    if (!isUser) {
        const avatarDiv = document.createElement('div');
        avatarDiv.className = 'message-avatar';
        avatarDiv.innerHTML = `
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="10" stroke="#8b5cf6" stroke-width="2"/>
                <path d="M8 14C8 14 9.5 16 12 16C14.5 16 16 14 16 14" stroke="#8b5cf6" stroke-width="2" stroke-linecap="round"/>
                <circle cx="9" cy="9" r="1.5" fill="#8b5cf6"/>
                <circle cx="15" cy="9" r="1.5" fill="#8b5cf6"/>
            </svg>
        `;
        messageDiv.appendChild(avatarDiv);
    }
    
    // Добавляем заголовок с именем отправителя
    const headerDiv = document.createElement('div');
    headerDiv.className = 'message-header-user';
    headerDiv.innerHTML = `
        <span class="message-sender-label ${isUser ? 'user' : 'bot'}">
            ${isUser ? 'Вы' : 'ИИ-Помощник'}
        </span>
        <span class="message-time-label">${new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}</span>
    `;
    messageDiv.appendChild(headerDiv);
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.innerHTML = text;
    
    messageDiv.appendChild(contentDiv);
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    return messageDiv;
}

// Генерация ответа ИИ с использованием AI
async function generateAIResponse(userText) {
    // Временно используем только базовые ответы
    // API можно подключить позже
    return generateResponse(userText);
}

// Проверка, онлайн ли админ
function isAdminOnline() {
    // Проверяем, открыта ли админ-панель
    const adminCheckKey = 'admin_online_check';
    const lastCheck = localStorage.getItem(adminCheckKey);
    
    if (!lastCheck) return false;
    
    const lastCheckTime = new Date(lastCheck).getTime();
    const now = Date.now();
    
    // Админ считается онлайн, если проверка была менее 10 секунд назад
    return (now - lastCheckTime) < 10000;
}

// Умная генерация ответа
function generateResponse(userText) {
    const lowerText = userText.toLowerCase();
    
    // Приветствия
    if (lowerText.match(/привет|здравствуй|добрый день|хай|hello/)) {
        return `Привет! Я твой карьерный помощник. По результатам теста тебе подходит профессия <strong>${recommendedProfession}</strong>. Чем могу помочь?`;
    }
    
    // Как дела
    if (lowerText.match(/как дела|как ты|что нового/)) {
        return 'У меня все отлично! Я готов помочь тебе с выбором профессии. Задавай любые вопросы!';
    }
    
    // Как зовут
    if (lowerText.match(/как тебя зовут|кто ты|твое имя/)) {
        return 'Я - ИИ-помощник по профориентации. Помогаю школьникам выбрать профессию и подготовиться к поступлению!';
    }
    
    // Математические вопросы
    if (lowerText.match(/сколько будет|посчитай|реши/)) {
        const mathMatch = lowerText.match(/(\d+)\s*[\+\-\*\/]\s*(\d+)/);
        if (mathMatch) {
            try {
                const result = eval(mathMatch[0]);
                return `${mathMatch[0]} = ${result}`;
            } catch (e) {
                return 'Хм, не могу решить это. Давай лучше поговорим о твоей будущей профессии!';
            }
        }
    }
    
    // Вопросы про ОГЭ
    if (lowerText.match(/огэ|9 класс|экзамен.*9/)) {
        if (lowerText.match(/какие предметы|что сдавать|предметы по выбору/)) {
            const subjects = chatbotKnowledge.ogeSubjects[recommendedProfession];
            return `На ОГЭ нужно сдать 4 предмета: <strong>русский язык и математику</strong> (обязательно) + <strong>2 предмета по выбору</strong>.
            <br><br>
            Для профессии <strong>${recommendedProfession}</strong> рекомендую выбрать: <strong>${subjects.join(' и ')}</strong>.
            <br><br>
            Эти предметы помогут тебе подготовиться к ЕГЭ и поступлению в вуз!`;
        }
        return chatbotKnowledge.exams.oge.info;
    }
    
    // Вопросы про ЕГЭ
    if (lowerText.match(/егэ|11 класс|экзамен.*11|поступлени/)) {
        if (lowerText.match(/какие предметы|что сдавать/)) {
            const subjects = chatbotKnowledge.egeSubjects[recommendedProfession];
            return `Для поступления на <strong>${recommendedProfession}</strong> нужно сдать ЕГЭ по следующим предметам:
            <br><br>
            ${subjects.map(s => `• ${s}`).join('<br>')}
            <br><br>
            Обязательны русский и математика, остальные - по требованиям вуза. Начинай готовиться уже сейчас!`;
        }
        return `На ЕГЭ обязательны <strong>русский язык и математика</strong>. Остальные предметы зависят от вуза и специальности. Для ${recommendedProfession} обычно требуются дополнительные предметы.`;
    }
    
    // Вопросы про вузы
    if (lowerText.match(/вуз|университет|институт|где учиться|куда поступ/)) {
        const unis = chatbotKnowledge.universities[recommendedProfession];
        return `Для профессии <strong>${recommendedProfession}</strong> можно поступить в эти вузы:
        <br><br>
        ${unis.slice(0, 5).map(u => `• ${u}`).join('<br>')}
        <br><br>
        Это одни из лучших вузов России по этому направлению. Изучи их сайты и выбери подходящий!`;
    }
    
    // Что делать сейчас
    if (lowerText.match(/что делать|как готовиться|с чего начать|что изучать|как подготовиться/)) {
        const tips = chatbotKnowledge.preparation[recommendedProfession];
        return `Вот что ты можешь делать <strong>уже сейчас</strong> для подготовки к профессии ${recommendedProfession}:
        <br><br>
        ${tips.map(t => `• ${t}`).join('<br>')}
        <br><br>
        Начни с малого и постепенно развивайся. Главное - практика!`;
    }
    
    // Вопросы про зарплату
    if (lowerText.match(/зарплат|сколько платят|доход|заработ/)) {
        const profData = professionsData[recommendedProfession];
        return `Зарплата ${recommendedProfession}: <strong>${profData.salary}</strong>
        <br><br>
        ${profData.future}
        <br><br>
        Помни, что зарплата зависит от опыта, региона и компании. В крупных городах и IT-компаниях платят больше!`;
    }
    
    // Вопросы про навыки
    if (lowerText.match(/навык|умени|качеств|что нужно уметь/)) {
        const profData = professionsData[recommendedProfession];
        return `Для профессии <strong>${recommendedProfession}</strong> важны следующие навыки:
        <br><br>
        ${profData.skills.map(s => `• ${s}`).join('<br>')}
        <br><br>
        Развивай эти качества, и ты станешь отличным специалистом!`;
    }
    
    // Вопросы про предметы в школе
    if (lowerText.match(/предмет|что учить|на что обратить внимание/)) {
        const profData = professionsData[recommendedProfession];
        return `В школе обрати особое внимание на эти предметы:
        <br><br>
        ${profData.subjects.map(s => `• ${s}`).join('<br>')}
        <br><br>
        Они будут основой для твоей будущей профессии!`;
    }
    
    // Альтернативные профессии
    if (lowerText.match(/другие профессии|альтернатив|еще варианты|что еще/)) {
        const sortedProfs = Object.entries(testScores)
            .sort((a, b) => b[1] - a[1])
            .slice(1, 4)
            .map(([key]) => professionMapping[key]);
        
        return `Кроме ${recommendedProfession}, тебе также могут подойти:
        <br><br>
        ${sortedProfs.map(p => `• ${p.charAt(0).toUpperCase() + p.slice(1)}`).join('<br>')}
        <br><br>
        Изучи и эти варианты - возможно, найдешь что-то интересное!`;
    }
    
    // Вопросы про конкретную профессию
    for (const profession in professionsData) {
        if (lowerText.includes(profession)) {
            const profData = professionsData[profession];
            return `<strong>${profession.charAt(0).toUpperCase() + profession.slice(1)}</strong>
            <br><br>
            ${profData.description}
            <br><br>
            <strong>Важные предметы:</strong> ${profData.subjects.join(', ')}
            <br><strong>Зарплата:</strong> ${profData.salary}
            <br><strong>Перспективы:</strong> ${profData.future}`;
        }
    }
    
    // Благодарность
    if (lowerText.match(/спасибо|благодар|thanks/)) {
        return 'Пожалуйста! Рад помочь. Если есть еще вопросы - задавай!';
    }
    
    // Прощание
    if (lowerText.match(/пока|до свидания|bye/)) {
        return 'Удачи в выборе профессии! Возвращайся, если понадобится помощь!';
    }
    
    // Ответ по умолчанию
    const adminOnline = isAdminOnline();
    
    // Проверяем, был ли уже вызван админ
    const sessionKey = `chat_session_${window.sessionId}`;
    const sessionData = JSON.parse(localStorage.getItem(sessionKey));
    const adminAlreadyCalled = sessionData && sessionData.adminCalled;
    
    if (adminOnline && !adminAlreadyCalled) {
        // Админ онлайн и еще не был вызван - вызываем его
        if (sessionData) {
            sessionData.adminCalled = true;
            localStorage.setItem(sessionKey, JSON.stringify(sessionData));
        }
        
        return `Хм, интересный вопрос! Я позвал администратора, чтобы он помог тебе лучше разобраться. 
        <br><br>
        <div style="text-align: center; padding: 15px; background: rgba(0, 112, 204, 0.1); border-radius: 12px; border: 1px solid rgba(0, 112, 204, 0.3); margin-top: 10px;">
            <strong style="color: #0070cc;">📞 Администратор вызван</strong><br>
            <span style="color: #cbd5e1; font-size: 0.9em;">Ожидайте ответа...</span>
        </div>
        <br>
        А пока попробуй спросить:
        <br>• "Какие предметы сдавать на ЕГЭ?"
        <br>• "В какие вузы можно поступить?"
        <br>• "Что делать уже сейчас?"`;
    } else if (adminOnline && adminAlreadyCalled) {
        // Админ уже был вызван
        return `Администратор уже получил уведомление о твоем вопросе и скоро ответит.
        <br><br>
        А пока попробуй переформулировать вопрос или спроси:
        <br>• "Какие предметы сдавать на ЕГЭ?"
        <br>• "В какие вузы можно поступить?"
        <br>• "Что делать уже сейчас?"
        <br>• "Какая зарплата?"`;
    } else {
        // Админ оффлайн - просим переформулировать
        return `Извини, я не совсем понял твой вопрос. 
        <br><br>
        <div style="text-align: center; padding: 15px; background: rgba(100, 116, 139, 0.1); border-radius: 12px; border: 1px solid rgba(100, 116, 139, 0.3); margin-top: 10px;">
            <strong style="color: #94a3b8;">⚠️ Администраторов нет в сети</strong><br>
            <span style="color: #cbd5e1; font-size: 0.9em;">Попробуй переформулировать вопрос</span>
        </div>
        <br>
        Вот что я могу рассказать о профессии <strong>${recommendedProfession}</strong>:
        <br><br>
        Попробуй спросить:
        <br>• "Какие предметы сдавать на ЕГЭ?"
        <br>• "В какие вузы можно поступить?"
        <br>• "Что делать уже сейчас?"
        <br>• "Какая зарплата?"`;
    }
}

// Анти-спам система
const antiSpam = {
    messages: [],
    maxMessages: 5, // Максимум сообщений
    timeWindow: 10000, // За 10 секунд
    blockDuration: 30000, // Блокировка на 30 секунд
    blockedUntil: null,
    warningShown: false,
    
    // Проверка на спам
    checkSpam: function() {
        const now = Date.now();
        
        // Проверяем, заблокирован ли пользователь
        if (this.blockedUntil && now < this.blockedUntil) {
            const remainingTime = Math.ceil((this.blockedUntil - now) / 1000);
            return {
                blocked: true,
                message: `Вы заблокированы за спам. Подождите ${remainingTime} секунд.`,
                remainingTime: remainingTime
            };
        }
        
        // Сбрасываем блокировку, если время истекло
        if (this.blockedUntil && now >= this.blockedUntil) {
            this.blockedUntil = null;
            this.messages = [];
            this.warningShown = false;
        }
        
        // Удаляем старые сообщения
        this.messages = this.messages.filter(time => now - time < this.timeWindow);
        
        // Добавляем текущее сообщение
        this.messages.push(now);
        
        // Проверяем количество сообщений
        if (this.messages.length > this.maxMessages) {
            this.blockedUntil = now + this.blockDuration;
            return {
                blocked: true,
                message: `Слишком много сообщений! Вы заблокированы на ${this.blockDuration / 1000} секунд.`,
                remainingTime: this.blockDuration / 1000
            };
        }
        
        // Предупреждение при приближении к лимиту
        if (this.messages.length >= this.maxMessages - 1 && !this.warningShown) {
            this.warningShown = true;
            return {
                blocked: false,
                warning: true,
                message: `⚠️ Внимание! Осталось ${this.maxMessages - this.messages.length + 1} сообщение до блокировки.`
            };
        }
        
        return { blocked: false };
    },
    
    // Сброс счетчика (для админа)
    reset: function() {
        this.messages = [];
        this.blockedUntil = null;
        this.warningShown = false;
    }
};

// Сохранение сообщения в сессию
function saveMessageToSession(sender, text) {
    if (!window.sessionId) return;
    
    const sessionKey = `chat_session_${window.sessionId}`;
    const sessionData = JSON.parse(localStorage.getItem(sessionKey) || '{"messages":[]}');
    
    // Очищаем HTML теги для хранения
    const cleanText = text.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
    
    sessionData.messages.push({
        sender: sender,
        text: cleanText,
        timestamp: new Date().toISOString()
    });
    
    sessionData.lastActivity = new Date().toISOString();
    sessionData.profession = recommendedProfession;
    
    localStorage.setItem(sessionKey, JSON.stringify(sessionData));
}

// Проверка сообщений от админа
function checkAdminMessages() {
    if (!window.sessionId) return;
    
    const sessionKey = `chat_session_${window.sessionId}`;
    const sessionData = JSON.parse(localStorage.getItem(sessionKey));
    
    if (!sessionData) return;
    
    // Проверяем последнее сообщение
    const lastMessage = sessionData.messages[sessionData.messages.length - 1];
    if (lastMessage && lastMessage.sender === 'admin' && !lastMessage.displayed) {
        // Удаляем сообщение "Ваше сообщение получено" из DOM
        const waitingMessages = document.querySelectorAll('.waiting-for-admin');
        waitingMessages.forEach(msg => msg.remove());
        
        // Показываем сообщение от админа
        addMessage(`<strong style="color: #0070cc;">💬 Сообщение от администратора:</strong><br><br>${lastMessage.text}`);
        
        // Помечаем как отображенное
        lastMessage.displayed = true;
        localStorage.setItem(sessionKey, JSON.stringify(sessionData));
    }
    
    // Проверяем системные сообщения
    const systemMessages = sessionData.messages.filter(m => m.sender === 'system' && !m.displayed);
    systemMessages.forEach(msg => {
        if (msg.text.includes('Бот выключен')) {
            addMessage(`<div style="text-align: center; padding: 15px; background: rgba(0, 112, 204, 0.1); border-radius: 12px; border: 1px solid rgba(0, 112, 204, 0.3);">
                <strong style="color: #0070cc;">⚠️ Режим администратора</strong><br>
                <span style="color: #cbd5e1; font-size: 0.9em;">Сейчас с вами общается администратор</span>
            </div>`);
        } else if (msg.text.includes('Бот включен')) {
            addMessage(`<div style="text-align: center; padding: 15px; background: rgba(34, 197, 94, 0.1); border-radius: 12px; border: 1px solid rgba(34, 197, 94, 0.3);">
                <strong style="color: #4ade80;">✓ Бот включен</strong><br>
                <span style="color: #cbd5e1; font-size: 0.9em;">Продолжаем общение с ИИ-помощником</span>
            </div>`);
        }
        msg.displayed = true;
    });
    
    if (systemMessages.length > 0) {
        localStorage.setItem(sessionKey, JSON.stringify(sessionData));
    }
}

// Обработка отправки сообщения
async function handleSend() {
    const userInput = document.getElementById('userInput');
    const sendBtn = document.getElementById('sendBtn');
    const text = userInput.value.trim();
    if (!text) return;
    
    // АНТИ-СПАМ ПРОВЕРКА
    const spamCheck = antiSpam.checkSpam();
    
    // Если заблокирован
    if (spamCheck.blocked) {
        addMessage(`<div style="text-align: center; padding: 15px; background: rgba(239, 68, 68, 0.1); border-radius: 12px; border: 1px solid rgba(239, 68, 68, 0.3);">
            <strong style="color: #ef4444;">🚫 ${spamCheck.message}</strong>
        </div>`);
        
        // Показываем таймер обратного отсчета
        let remainingTime = spamCheck.remainingTime;
        const timerInterval = setInterval(() => {
            remainingTime--;
            if (remainingTime <= 0) {
                clearInterval(timerInterval);
                addMessage(`<div style="text-align: center; padding: 15px; background: rgba(34, 197, 94, 0.1); border-radius: 12px; border: 1px solid rgba(34, 197, 94, 0.3);">
                    <strong style="color: #4ade80;">✓ Блокировка снята</strong><br>
                    <span style="color: #cbd5e1; font-size: 0.9em;">Теперь вы можете отправлять сообщения</span>
                </div>`);
            }
        }, 1000);
        
        return;
    }
    
    // Если предупреждение
    if (spamCheck.warning) {
        addMessage(`<div style="text-align: center; padding: 10px; background: rgba(245, 158, 11, 0.1); border-radius: 8px; border: 1px solid rgba(245, 158, 11, 0.3);">
            <strong style="color: #f59e0b;">${spamCheck.message}</strong>
        </div>`);
    }
    
    addMessage(text, true);
    saveMessageToSession('user', text);
    userInput.value = '';
    sendBtn.disabled = true;
    
    // Проверяем, включен ли бот
    const sessionKey = `chat_session_${window.sessionId}`;
    const sessionData = JSON.parse(localStorage.getItem(sessionKey));
    const botEnabled = sessionData ? (sessionData.botEnabled !== false) : true;
    
    if (!botEnabled) {
        // Бот выключен - показываем сообщение о том, что админ ответит
        setTimeout(() => {
            const waitingMsg = 'Ваше сообщение получено. Администратор скоро ответит...';
            const messageElement = addMessage(waitingMsg);
            // Помечаем это сообщение специальным классом для удаления
            messageElement.classList.add('waiting-for-admin');
            saveMessageToSession('bot', waitingMsg);
            sendBtn.disabled = false;
        }, 500);
        return;
    }
    
    // Бот включен - генерируем ответ
    const loadingMsg = addMessage('<div class="loading-dots"><span></span><span></span><span></span></div>', false);
    
    setTimeout(async () => {
        loadingMsg.remove();
        const response = await generateAIResponse(text);
        addMessage(response);
        saveMessageToSession('bot', response);
        sendBtn.disabled = false;
    }, 800);
}

// События чата
document.addEventListener('DOMContentLoaded', function() {
    const sendBtn = document.getElementById('sendBtn');
    const userInput = document.getElementById('userInput');
    
    if (sendBtn) {
        sendBtn.addEventListener('click', handleSend);
    }
    
    if (userInput) {
        userInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                handleSend();
            }
        });
    }
    
    // Проверяем сообщения от админа каждые 3 секунды
    setInterval(checkAdminMessages, 3000);
});


// Состояние теста
let currentQuestionIndex = 0;
let userAnswers = [];
let testScores = {
    programmer: 0,
    doctor: 0,
    designer: 0,
    teacher: 0,
    engineer: 0,
    marketer: 0,
    psychologist: 0,
    lawyer: 0,
    architect: 0,
    journalist: 0,
    economist: 0,
    veterinarian: 0
};
let recommendedProfession = '';

// Маппинг профессий
const professionMapping = {
    programmer: 'программист',
    doctor: 'врач',
    designer: 'дизайнер',
    teacher: 'учитель',
    engineer: 'инженер',
    marketer: 'маркетолог',
    psychologist: 'психолог',
    lawyer: 'юрист',
    architect: 'архитектор',
    journalist: 'журналист',
    economist: 'экономист',
    veterinarian: 'ветеринар'
};

// Инициализация теста
function initTest() {
    showQuestion(0);
    updateProgress();
}

// Показать вопрос
function showQuestion(index) {
    const questionContainer = document.getElementById('questionContainer');
    const question = testQuestions[index];
    
    questionContainer.innerHTML = `
        <div class="question-text">${question.question}</div>
        <div class="answers-grid">
            ${question.answers.map((answer, i) => `
                <div class="answer-option ${userAnswers[index] === i ? 'selected' : ''}" data-index="${i}">
                    <div class="answer-radio"></div>
                    <div class="answer-text">${answer.text}</div>
                </div>
            `).join('')}
        </div>
    `;
    
    // Добавляем обработчики
    document.querySelectorAll('.answer-option').forEach(option => {
        option.addEventListener('click', () => selectAnswer(option));
    });
}

// Выбор ответа
function selectAnswer(option) {
    const answerIndex = parseInt(option.dataset.index);
    userAnswers[currentQuestionIndex] = answerIndex;
    
    // Обновляем визуально
    document.querySelectorAll('.answer-option').forEach(opt => {
        opt.classList.remove('selected');
    });
    option.classList.add('selected');
    
    // Включаем кнопку "Далее"
    document.getElementById('nextBtn').disabled = false;
}

// Обновление прогресса
function updateProgress() {
    const progress = ((currentQuestionIndex + 1) / testQuestions.length) * 100;
    document.getElementById('progressFill').style.width = progress + '%';
    document.getElementById('currentQuestion').textContent = currentQuestionIndex + 1;
    
    // Управление кнопками
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    prevBtn.style.display = currentQuestionIndex > 0 ? 'block' : 'none';
    nextBtn.textContent = currentQuestionIndex === testQuestions.length - 1 ? 'Завершить' : 'Далее';
    nextBtn.disabled = userAnswers[currentQuestionIndex] === undefined;
}

// Следующий вопрос
function nextQuestion() {
    if (currentQuestionIndex < testQuestions.length - 1) {
        currentQuestionIndex++;
        showQuestion(currentQuestionIndex);
        updateProgress();
    } else {
        finishTest();
    }
}

// Предыдущий вопрос
function prevQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        showQuestion(currentQuestionIndex);
        updateProgress();
    }
}

// Завершение теста
function finishTest() {
    // Подсчет баллов
    testScores = {
        programmer: 0,
        doctor: 0,
        designer: 0,
        teacher: 0,
        engineer: 0,
        marketer: 0,
        psychologist: 0,
        lawyer: 0,
        architect: 0,
        journalist: 0,
        economist: 0,
        veterinarian: 0
    };
    
    userAnswers.forEach((answerIndex, questionIndex) => {
        const question = testQuestions[questionIndex];
        const answer = question.answers[answerIndex];
        
        for (const [profession, score] of Object.entries(answer.scores)) {
            testScores[profession] += score;
        }
    });
    
    // Определяем рекомендуемую профессию
    let maxScore = 0;
    for (const [profession, score] of Object.entries(testScores)) {
        if (score > maxScore) {
            maxScore = score;
            recommendedProfession = professionMapping[profession];
        }
    }
    
    showResults();
}

// Показать результаты
function showResults() {
    document.getElementById('testSection').style.display = 'none';
    document.getElementById('resultsSection').style.display = 'block';
    
    const resultsContent = document.getElementById('resultsContent');
    const profData = professionsData[recommendedProfession];
    
    // Сортируем профессии по баллам
    const sortedProfessions = Object.entries(testScores)
        .sort((a, b) => b[1] - a[1])
        .map(([key, value]) => ({ name: professionMapping[key], score: value }));
    
    resultsContent.innerHTML = `
        <div class="main-result">
            <h3>Тебе подходит профессия:</h3>
            <div class="profession-result">${recommendedProfession.charAt(0).toUpperCase() + recommendedProfession.slice(1)}</div>
            <p class="profession-description">${profData.description}</p>
        </div>
        
        <div class="result-details">
            <div class="detail-block">
                <h4>Важные предметы:</h4>
                <ul>
                    ${profData.subjects.map(s => `<li>${s}</li>`).join('')}
                </ul>
            </div>
            
            <div class="detail-block">
                <h4>Необходимые навыки:</h4>
                <ul>
                    ${profData.skills.map(s => `<li>${s}</li>`).join('')}
                </ul>
            </div>
            
            <div class="detail-block">
                <h4>Зарплата:</h4>
                <p>${profData.salary}</p>
            </div>
            
            <div class="detail-block">
                <h4>Перспективы:</h4>
                <p>${profData.future}</p>
            </div>
        </div>
        
        <div class="all-scores">
            <h4>Твои результаты по всем профессиям:</h4>
            <div class="scores-chart">
                ${sortedProfessions.map(prof => `
                    <div class="score-bar">
                        <div class="score-label">${prof.name.charAt(0).toUpperCase() + prof.name.slice(1)}</div>
                        <div class="score-progress">
                            <div class="score-fill" style="width: ${(prof.score / 60) * 100}%"></div>
                        </div>
                        <div class="score-value">${prof.score}</div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

// Начать чат
function startChat() {
    document.getElementById('resultsSection').style.display = 'none';
    document.getElementById('chatSection').style.display = 'block';
    
    const chatMessages = document.getElementById('chatMessages');
    chatMessages.innerHTML = '';
    
    const profData = professionsData[recommendedProfession];
    
    // Создаем или получаем сессию пользователя
    if (!window.sessionId) {
        window.sessionId = 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }
    
    // Инициализируем сессию в localStorage
    const sessionKey = `chat_session_${window.sessionId}`;
    if (!localStorage.getItem(sessionKey)) {
        const sessionData = {
            profession: recommendedProfession,
            startTime: new Date().toISOString(),
            lastActivity: new Date().toISOString(),
            messages: []
        };
        localStorage.setItem(sessionKey, JSON.stringify(sessionData));
    }
    
    // Приветственное сообщение
    const welcomeText = `Привет! По результатам теста тебе подходит профессия <strong>${recommendedProfession}</strong>. 
    <br><br>
    ${profData.description}
    <br><br>
    Я могу ответить на любые твои вопросы:
    <br>• Где учиться на эту профессию?
    <br>• Какие экзамены нужно сдавать?
    <br>• Что делать уже сейчас для подготовки?
    <br>• Какие есть альтернативные профессии?
    <br><br>
    Задавай любые вопросы! 🚀`;
    
    addMessage(welcomeText);
    saveMessageToSession('bot', welcomeText);
    
    // Добавляем быстрые вопросы
    showQuickQuestions();
}

// Показать быстрые вопросы
function showQuickQuestions() {
    const quickQuestionsDiv = document.getElementById('quickQuestions');
    const questions = [
        'Какие предметы сдавать на ЕГЭ?',
        'В какие вузы поступать?',
        'Что делать уже сейчас?',
        'Какая зарплата?',
        'Какие предметы на ОГЭ?'
    ];
    
    quickQuestionsDiv.innerHTML = questions.map(q => 
        `<button class="quick-question-btn" data-question="${q}">${q}</button>`
    ).join('');
    
    // Добавляем обработчики
    document.querySelectorAll('.quick-question-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const question = btn.dataset.question;
            document.getElementById('userInput').value = question;
            handleSend();
        });
    });
}

// Вернуться к тесту
function resetTest() {
    currentQuestionIndex = 0;
    userAnswers = [];
    testScores = {
        programmer: 0,
        doctor: 0,
        designer: 0,
        teacher: 0,
        engineer: 0,
        marketer: 0,
        psychologist: 0,
        lawyer: 0,
        architect: 0,
        journalist: 0,
        economist: 0,
        veterinarian: 0
    };
    recommendedProfession = '';
    
    document.getElementById('chatSection').style.display = 'none';
    document.getElementById('resultsSection').style.display = 'none';
    document.getElementById('testSection').style.display = 'block';
    
    initTest();
}

// События
document.addEventListener('DOMContentLoaded', function() {
    const nextBtn = document.getElementById('nextBtn');
    const prevBtn = document.getElementById('prevBtn');
    const startChatBtn = document.getElementById('startChatBtn');
    const backToTestBtn = document.getElementById('backToTestBtn');
    
    if (nextBtn) nextBtn.addEventListener('click', nextQuestion);
    if (prevBtn) prevBtn.addEventListener('click', prevQuestion);
    if (startChatBtn) startChatBtn.addEventListener('click', startChat);
    if (backToTestBtn) backToTestBtn.addEventListener('click', resetTest);
    
    // Инициализация при загрузке
    initTest();
});


// ========================================
// ПЕРЕКЛЮЧАТЕЛЬ ТЕМ (PlayStation 5 Style)
// ========================================

// Проверяем сохранённую тему
const savedTheme = localStorage.getItem('theme') || 'dark';
document.documentElement.setAttribute('data-theme', savedTheme);

// Переключатель темы
const themeToggle = document.getElementById('themeToggle');
if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        // PS5 анимация переключения
        themeToggle.style.transform = 'rotate(180deg) scale(0.8)';
        setTimeout(() => {
            themeToggle.style.transform = '';
        }, 400);
    });
}

// Применяем PS5 классы к элементам
document.addEventListener('DOMContentLoaded', () => {
    // Добавляем PS5 классы к кнопкам
    const buttons = document.querySelectorAll('.nav-btn, .send-btn');
    buttons.forEach(btn => {
        if (!btn.classList.contains('ps5-button')) {
            btn.classList.add('ps5-button');
        }
    });
    
    // Добавляем PS5 классы к карточкам
    const cards = document.querySelectorAll('.glass-card');
    cards.forEach(card => {
        if (!card.classList.contains('ps5-card')) {
            card.classList.add('ps5-card', 'ps5-animate');
        }
    });
    
    // Добавляем PS5 классы к вариантам ответов
    const options = document.querySelectorAll('.answer-option');
    options.forEach(option => {
        if (!option.classList.contains('ps5-option')) {
            option.classList.add('ps5-option');
        }
    });
    
    // Добавляем PS5 классы к сообщениям
    const messages = document.querySelectorAll('.message');
    messages.forEach(msg => {
        if (!msg.classList.contains('ps5-message')) {
            msg.classList.add('ps5-message');
        }
    });
    
    // Создаём частицы
    createParticles();
});

// ========================================
// СИСТЕМА ЧАСТИЦ
// ========================================

function createParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;
    
    const particleCount = 50; // Количество частиц
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Случайная позиция по X
        const startX = Math.random() * 100;
        particle.style.left = startX + '%';
        
        // Случайный дрифт (смещение по X во время движения)
        const drift = (Math.random() - 0.5) * 200;
        particle.style.setProperty('--drift', drift + 'px');
        
        // Случайная длительность анимации (от 10 до 25 секунд)
        const duration = 10 + Math.random() * 15;
        particle.style.animationDuration = duration + 's';
        
        // Случайная задержка старта
        const delay = Math.random() * 10;
        particle.style.animationDelay = delay + 's';
        
        // Случайный размер (от 2px до 6px)
        const size = 2 + Math.random() * 4;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        
        particlesContainer.appendChild(particle);
    }
}
