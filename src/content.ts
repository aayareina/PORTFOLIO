import type { Lang } from '@/i18n';

export type SectionKey =
  | 'home'
  | 'about'
  | 'projects'
  | 'achievements'
  | 'goals'
  | 'contact';

export interface Achievement {
  title: string;
  detail: string;
  year?: string;
}

export interface Project {
  name: string;
  mode: string;
  status: string;
  description: string;
  contribution?: string;
  demoUrl?: string;
}

export interface Content {
  htmlLang: string;
  documentTitle: string;
  skipToContent: string;
  menu: { open: string; close: string };
  nav: Record<SectionKey, string>;
  langSwitcher: string;
  langShort: string;
  navLabel: string;
  brandLabel: string;
  avatarAlt: string;
  home: {
    eyebrow: string;
    name: string;
    tagline: string;
    scrollHint: string;
    rule: string;
    rule2: string;
  };
  about: {
    title: string;
    intro: string;
    goalLabel: string;
    goal: string;
    educationTitle: string;
    university: string;
    program: string;
    year: string;
    schoolLabel: string;
    school: string;
    coursesTitle: string;
    coursesNote: string;
    courses: string[];
  };
  projects: {
    title: string;
    lead: string;
    aiNote: string;
    contributionLabel: string;
    viewDemo: string;
    items: Project[];
  };
  technologies: {
    title: string;
    lead: string;
    items: string[];
  };
  achievements: {
    title: string;
    lead: string;
    items: Achievement[];
  };
  goals: {
    title: string;
    interestsTitle: string;
    interests: string[];
    goalTitle: string;
    goalText: string;
  };
  contact: {
    title: string;
    lead: string;
    githubLabel: string;
    github: string;
    availabilityNote: string;
  };
  privacy: {
    title: string;
    linkLabel: string;
    body: string;
  };
  footer: string;
}

const en: Content = {
  htmlLang: 'en',
  documentTitle: 'Akylbek Ayanat Torekhankyzy — Portfolio',
  skipToContent: 'Skip to main content',
  menu: { open: 'Open navigation menu', close: 'Close navigation menu' },
  nav: {
    home: 'Home',
    about: 'About',
    projects: 'Projects',
    achievements: 'Achievements',
    goals: 'Goals & Interests',
    contact: 'Contact',
  },
  langSwitcher: 'Language',
  langShort: 'EN',
  navLabel: 'Main navigation',
  brandLabel: 'Portfolio',
  avatarAlt: 'Portrait photo of the site owner',
  home: {
    eyebrow: 'Software Engineering · TSIS #01',
    name: 'Akylbek Ayanat Torekhankyzy',
    tagline: 'Information Systems student at KBTU',
    scrollHint: 'Scroll to explore',
    rule: 'Portfolio',
    rule2: '2026',
  },
  about: {
    title: 'About',
    intro:
      'I am a third-year Information Systems student at Kazakhstan-British Technical University (KBTU), interested in technology, software development and creative problem-solving.',
    goalLabel: 'Goal',
    goal: 'I am interested in the game industry and aspire to become a game designer.',
    educationTitle: 'Education',
    university: 'Kazakhstan-British Technical University (KBTU)',
    program: 'Information Systems',
    year: '3rd-year student',
    schoolLabel: 'Previous school',
    school: 'Atatürk Lyceum No. 4',
    coursesTitle: 'Coursework',
    coursesNote: 'Abbreviations PP1, PP2, ADS and OOP are shown as course names and are not expanded.',
    courses: [
      'PP1',
      'PP2',
      'ADS',
      'OOP',
      'Intelligent Cloud Technologies and Data Processing Based on Huawei Technologies',
      'Operating Systems Based on Huawei openEuler',
      'IT Infrastructure and Computer Networks',
    ],
  },
  projects: {
    title: 'Projects',
    lead: 'Academic projects. Both are works in progress and were developed with AI assistance.',
    aiNote: 'Developed with AI assistance',
    contributionLabel: 'My contribution',
    viewDemo: 'View Demo',
    items: [
      {
        name: 'Hotel Booking System',
        mode: 'Team',
        status: 'In progress',
        description:
          'A team project currently in development, focused on hotel booking.',
        contribution: 'Frontend-backend integration and analytics.',
      },
      {
        name: 'Smart Campus Booking System',
        mode: 'Individual',
        status: 'In progress',
        description:
          'An individual project currently in development, focused on campus booking.',
        demoUrl: 'https://different-incomplete-monkey-zwrjzi.teleporthq.app',
      },
    ],
  },
  technologies: {
    title: 'Technologies used across my academic projects',
    lead: 'Combined list across project work — individual projects may not use every technology listed.',
    items: ['Angular', 'TypeScript', 'HTML', 'CSS', 'JavaScript', 'Java', 'SQL'],
  },
  achievements: {
    title: 'Achievements',
    lead: 'Music and piano competitions.',
    items: [
      {
        title: 'International music competition “Менің қалама 1000 жыл”',
        detail:
          '2nd place, Nomination: Piano. Supported by P. Tchaikovsky Almaty Music College and the “Жандану әлемі” Foundation.',
      },
      {
        title: 'Regional competition for young musicians',
        detail:
          'Department for Development of Human Potential of Turkistan Region. 2nd place, Nomination: Piano.',
        year: '2020',
      },
      {
        title: 'International Pianists’ Competition dedicated to Aida Isakova',
        detail: 'Diploma for 3rd place.',
      },
      {
        title: 'International online competition “Поклонимся великим тем годам”',
        detail: 'Diploma for 1st place, Nomination: Piano.',
        year: '2017',
      },
    ],
  },
  goals: {
    title: 'Goals & Interests',
    interestsTitle: 'Interests',
    interests: ['Music', 'Playing the piano', 'Drawing', 'Video games'],
    goalTitle: 'Goal',
    goalText:
      'I am interested in the game industry and aspire to become a game designer.',
  },
  contact: {
    title: 'Contact',
    lead: 'The best way to reach me is through my GitHub profile.',
    githubLabel: 'GitHub profile',
    github: 'github.com/aayareina',
    availabilityNote:
      'Personal email, phone number and other private information are not published on this page.',
  },
  privacy: {
    title: 'Privacy',
    linkLabel: 'Privacy',
    body:
      'This website is a personal student portfolio. It does not collect personal data about visitors and does not use accounts. It does not publish my phone number, home address, grades or documents. The selected language is stored only in your browser. External links lead to third-party sites with their own policies. The page loads fonts from Google Fonts, and the free hosting provider may process technical logs. To contact me, use the link in the Contact section.',
  },
  footer:
    'Akylbek Ayanat Torekhankyzy — personal portfolio. Built as a student project.',
};

const ru: Content = {
  htmlLang: 'ru',
  documentTitle: 'Акылбек Аянат Тореханкызы — Портфолио',
  skipToContent: 'Перейти к основному содержанию',
  menu: { open: 'Открыть меню навигации', close: 'Закрыть меню навигации' },
  nav: {
    home: 'Главная',
    about: 'Обо мне',
    projects: 'Проекты',
    achievements: 'Достижения',
    goals: 'Цели и интересы',
    contact: 'Контакты',
  },
  langSwitcher: 'Язык',
  langShort: 'RU',
  navLabel: 'Основная навигация',
  brandLabel: 'Портфолио',
  avatarAlt: 'Портретное фото владельца сайта',
  home: {
    eyebrow: 'Программная инженерия · TSIS #01',
    name: 'Акылбек Аянат Тореханкызы',
    tagline: 'Студентка КБТУ, «Информационные системы»',
    scrollHint: 'Прокрутите, чтобы узнать больше',
    rule: 'Портфолио',
    rule2: '2026',
  },
  about: {
    title: 'Обо мне',
    intro:
      'Я учусь на третьем курсе Казахстанско-Британского технического университета (КБТУ) по специальности «Информационные системы». Интересуюсь технологиями, разработкой программного обеспечения и творческим решением задач.',
    goalLabel: 'Цель',
    goal: 'Меня интересует игровая индустрия, и в будущем я хочу стать геймдизайнером.',
    educationTitle: 'Образование',
    university: 'Казахстанско-Британский технический университет (КБТУ)',
    program: '«Информационные системы»',
    year: '3 курс',
    schoolLabel: 'Предыдущее место учёбы',
    school: 'Лицей имени Ататюрка №4',
    coursesTitle: 'Пройденные курсы',
    coursesNote:
      'Сокращения PP1, PP2, ADS и OOP приведены как названия курсов и не расшифровываются.',
    courses: [
      'PP1',
      'PP2',
      'ADS',
      'OOP',
      'Интеллектуальные облачные технологии и обработка данных на базе технологий Huawei',
      'Операционные системы на базе Huawei openEuler',
      'ИТ-инфраструктура и компьютерные сети',
    ],
  },
  projects: {
    title: 'Проекты',
    lead: 'Учебные проекты. Оба находятся в разработке и созданы с помощью ИИ.',
    aiNote: 'Разработано с помощью ИИ',
    contributionLabel: 'Мой вклад',
    viewDemo: 'Просмотреть демо',
    items: [
      {
        name: 'Hotel Booking System',
        mode: 'Командный',
        status: 'В разработке',
        description:
          'Командный проект, находящийся в разработке и посвящённый бронированию отелей.',
        contribution: 'Интеграция frontend и backend, аналитика.',
      },
      {
        name: 'Smart Campus Booking System',
        mode: 'Индивидуальный',
        status: 'В разработке',
        description:
          'Индивидуальный проект, находящийся в разработке и посвящённый бронированию в кампусе.',
        demoUrl: 'https://different-incomplete-monkey-zwrjzi.teleporthq.app',
      },
    ],
  },
  technologies: {
    title: 'Технологии, использованные в моих учебных проектах',
    lead: 'Общий список по учебным проектам — в отдельных проектах мог использоваться не каждый инструмент.',
    items: ['Angular', 'TypeScript', 'HTML', 'CSS', 'JavaScript', 'Java', 'SQL'],
  },
  achievements: {
    title: 'Достижения',
    lead: 'Музыкальные конкурсы и фортепиано.',
    items: [
      {
        title: 'Международный музыкальный конкурс «Менің қалама 1000 жыл»',
        detail:
          'II место, номинация «Фортепиано». При поддержке Алматинского музыкального колледжа имени П. Чайковского и фонда «Жандану әлемі».',
      },
      {
        title: 'Областной конкурс молодых музыкантов',
        detail:
          'Управление по развитию человеческого потенциала Туркестанской области. II место, класс фортепиано.',
        year: '2020',
      },
      {
        title: 'Международный конкурс пианистов, посвящённый Аиде Исаковой',
        detail: 'Диплом за III место.',
      },
      {
        title: 'Международный интернет-конкурс «Поклонимся великим тем годам»',
        detail: 'Диплом за I место, номинация «Инструментальный жанр — фортепиано».',
        year: '2017',
      },
    ],
  },
  goals: {
    title: 'Цели и интересы',
    interestsTitle: 'Интересы',
    interests: ['Музыка', 'Игра на пианино', 'Рисование', 'Видеоигры'],
    goalTitle: 'Цель',
    goalText:
      'Меня интересует игровая индустрия, и в будущем я хочу стать геймдизайнером.',
  },
  contact: {
    title: 'Контакты',
    lead: 'Лучший способ связаться со мной — профиль на GitHub.',
    githubLabel: 'Профиль на GitHub',
    github: 'github.com/aayareina',
    availabilityNote:
      'Личная почта, номер телефона и другие личные данные на этой странице не публикуются.',
  },
  privacy: {
    title: 'Конфиденциальность',
    linkLabel: 'Конфиденциальность',
    body:
      'Этот сайт — личное студенческое портфолио. Он не собирает персональные данные посетителей и не использует аккаунты. Я не публикую номер телефона, домашний адрес, оценки и документы. Выбранный язык сохраняется только в вашем браузере. Внешние ссылки ведут на сторонние сайты со своими правилами. Страница загружает шрифты Google Fonts, а бесплатный хостинг-провайдер может обрабатывать технические журналы. Для связи используйте ссылку в разделе «Контакты».',
  },
  footer:
    'Акылбек Аянат Тореханкызы — личное портфолио. Создано как учебный проект.',
};

const kz: Content = {
  htmlLang: 'kk',
  documentTitle: 'Ақылбек Аянат Төреханқызы — Портфолио',
  skipToContent: 'Негізгі мазмұнға өту',
  menu: { open: 'Навигация мәзірін ашу', close: 'Навигация мәзірін жабу' },
  nav: {
    home: 'Басты бет',
    about: 'Мен туралы',
    projects: 'Жобалар',
    achievements: 'Жетістіктер',
    goals: 'Мақсаттар мен қызығушылықтар',
    contact: 'Байланыс',
  },
  langSwitcher: 'Тіл',
  langShort: 'KZ',
  navLabel: 'Негізгі навигация',
  brandLabel: 'Портфолио',
  avatarAlt: 'Сайт иесінің портреттік фотосы',
  home: {
    eyebrow: 'Бағдарламалық инженерия · TSIS #01',
    name: 'Ақылбек Аянат Төреханқызы',
    tagline: 'ҚБТУ студенты, «Ақпараттық жүйелер»',
    scrollHint: 'Көбірек білуге скролл жасаңыз',
    rule: 'Портфолио',
    rule2: '2026',
  },
  about: {
    title: 'Мен туралы',
    intro:
      'Мен Қазақстан-Британ техникалық университетінде (ҚБТУ) «Ақпараттық жүйелер» мамандығы бойынша үшінші курста оқимын. Технологияларға, бағдарламалық жасақтама әзірлеуге және шығармашылық жолмен мәселелерді шешуге қызығамын.',
    goalLabel: 'Мақсат',
    goal: 'Мен ойын индустриясына қызығамын және болашақта гейм-дизайнер болуды мақсат етемін.',
    educationTitle: 'Білім',
    university: 'Қазақстан-Британ техникалық университеті (ҚБТУ)',
    program: '«Ақпараттық жүйелер»',
    year: '3-курс',
    schoolLabel: 'Алдыңғы оқу орны',
    school: 'Ататүрік атындағы №4 лицей',
    coursesTitle: 'Оқыған пәндер',
    coursesNote:
      'PP1, PP2, ADS және OOP қысқартулары пән атаулары ретінде көрсетілген және ашылмайды.',
    courses: [
      'PP1',
      'PP2',
      'ADS',
      'OOP',
      'Huawei технологиялары негізінде зияткерлік бұлттық технологиялар және деректерді өңдеу',
      'Huawei openEuler негізіндегі операциялық жүйелер',
      'АТ-инфрақұрылымы және компьютерлік желілер',
    ],
  },
  projects: {
    title: 'Жобалар',
    lead: 'Оқу жобалары. Екеуі де әзірленіп жатыр және ЖИ көмегімен жасалған.',
    aiNote: 'ЖИ көмегімен әзірленген',
    contributionLabel: 'Мен қосқан үлес',
    viewDemo: 'Демоны көру',
    items: [
      {
        name: 'Hotel Booking System',
        mode: 'Топтық',
        status: 'Әзірленуде',
        description:
          'Қонақүй брондауға арналған, әзірленіп жатқан топтық жоба.',
        contribution: 'Frontend пен backend интеграциясы және аналитика.',
      },
      {
        name: 'Smart Campus Booking System',
        mode: 'Жеке',
        status: 'Әзірленуде',
        description:
          'Кампус ішінде брондауға арналған, әзірленіп жатқан жеке жоба.',
        demoUrl: 'https://different-incomplete-monkey-zwrjzi.teleporthq.app',
      },
    ],
  },
  technologies: {
    title: 'Оқу жобаларымда қолданылған технологиялар',
    lead: 'Оқу жұмыстары бойынша жалпы тізім — жеке жобаларда аталған технологиялардың барлығы қолданылмауы мүмкін.',
    items: ['Angular', 'TypeScript', 'HTML', 'CSS', 'JavaScript', 'Java', 'SQL'],
  },
  achievements: {
    title: 'Жетістіктер',
    lead: 'Музыка және фортепиано байқаулары.',
    items: [
      {
        title: '«Менің қалама 1000 жыл» халықаралық музыкалық байқауы',
        detail:
          '«Фортепиано» номинациясы бойынша II орын. П. Чайковский атындағы Алматы музыкалық колледжі мен «Жандану әлемі» қорының қолдауымен.',
      },
      {
        title: 'Жас музыканттардың облыстық байқауы',
        detail:
          'Түркістан облысының Адам әлеуетін дамыту басқармасы. Фортепиано сыныбы бойынша II орын.',
        year: '2020',
      },
      {
        title: 'Аида Исаковаға арналған пианисттердің халықаралық байқауы',
        detail: 'III орын дипломы.',
      },
      {
        title: '«Поклонимся великим тем годам» халықаралық интернет-байқауы',
        detail:
          'I орын үшін диплом, «Аспаптық жанр — фортепиано» номинациясы.',
        year: '2017',
      }
    ],
  },
  goals: {
    title: 'Мақсаттар мен қызығушылықтар',
    interestsTitle: 'Қызығушылықтар',
    interests: ['Музыка', 'Фортепианода ойнау', 'Сурет салу', 'Бейнеойындар'],
    goalTitle: 'Мақсат',
    goalText:
      'Мен ойын индустриясына қызығамын және болашақта гейм-дизайнер болуды мақсат етемін.',
  },
  contact: {
    title: 'Байланыс',
    lead: 'Менімен байланысудың ең жақсы жолы — GitHub профилім.',
    githubLabel: 'GitHub профилі',
    github: 'github.com/aayareina',
    availabilityNote:
      'Жеке электрондық пошта, телефон нөмірі және басқа да жеке деректер бұл бетте жарияланбайды.',
  },
  privacy: {
    title: 'Құпиялылық',
    linkLabel: 'Құпиялылық',
    body:
      'Бұл сайт — студенттің жеке портфолиосы. Ол келушілердің жеке деректерін жинамайды және аккаунттарды пайдаланбайды. Мен телефон нөмірімді, үй мекенжайымды, бағаларымды және құжаттарымды жарияламаймын. Таңдалған тіл тек сіздің браузеріңізде сақталады. Сыртқы сілтемелер өз ережелері бар үшінші тарап сайттарына апарады. Бет Google Fonts қаріптерін жүктейді, ал тегін хостинг провайдері техникалық журналдарды өңдеуі мүмкін. Байланысу үшін «Байланыс» бөліміндегі сілтемені пайдаланыңыз.',
  },
  footer:
    'Ақылбек Аянат Төреханқызы — жеке портфолио. Оқу жобасы ретінде жасалған.',
};

export const content: Record<Lang, Content> = { en, ru, kz };
