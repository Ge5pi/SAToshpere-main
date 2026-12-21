import { Locale } from '../types';

export interface LandingNav {
  how: string;
  results: string;
  faq: string;
  cta: string;
}

export interface LandingStat {
  value: string;
  label: string;
}

export interface LandingHero {
  eyebrow: string;
  headline: string;
  headlineAccent: string;
  subheadline: string;
  cta: string;
  ctaNote: string;
  whatsappMessage: string;
  stats: LandingStat[];
}

export interface LandingStep {
  index: string;
  meta: string;
  title: string;
  text: string;
}

export interface LandingSteps {
  label: string;
  title: string;
  text: string;
  items: LandingStep[];
}

export interface LandingCase {
  label: string;
  before: number;
  after: number;
  admitted: string;
}

export interface LandingDestination {
  id: string;
  name: string;
  min: number;
  grant: number;
  start: string;
}

export interface LandingResults {
  title: string;
  text: string;
  cases: LandingCase[];
  benchmarksTitle: string;
  benchmarksText: string;
  benchmarkMinLabel: string;
  benchmarkGrantLabel: string;
  destinations: LandingDestination[];
}

export interface LandingFaqItem {
  q: string;
  a: string;
}

export interface LandingFaq {
  label: string;
  title: string;
  text: string;
  items: LandingFaqItem[];
  ctaTitle: string;
  ctaText: string;
  cta: string;
}

export interface LandingFooter {
  tagline: string;
  note: string;
  contactLabel: string;
  whatsappLabel: string;
  schedule: string;
}

export interface LandingContent {
  nav: LandingNav;
  hero: LandingHero;
  steps: LandingSteps;
  results: LandingResults;
  faq: LandingFaq;
  footer: LandingFooter;
}

export const LANDING: Record<Locale, LandingContent> = {
  ru: {
    nav: {
      how: 'Как это работает',
      results: 'Результаты',
      faq: 'FAQ',
      cta: 'WhatsApp',
    },
    hero: {
      eyebrow: 'Digital SAT · 9–11 класс · онлайн',
      headline: 'SAT 1500+.',
      headlineAccent: 'Один на один.',
      subheadline:
        'За 8 недель готовим учеников 9–11 классов к Digital SAT с преподавателями 1550+. 5 лет практики, 2 000+ студентов. Первая диагностика — бесплатно.',
      cta: 'Написать в WhatsApp',
      ctaNote: 'Ответим в течение 15 минут. Без звонков и спама.',
      whatsappMessage: 'Здравствуйте! Хочу записаться на бесплатную диагностику SAT.',
      stats: [
        { value: '2 000+', label: 'студентов за 5 лет' },
        { value: '1550+', label: 'SAT у преподавателей' },
        { value: '1-на-1', label: 'все занятия' },
      ],
    },
    steps: {
      label: 'Как это работает',
      title: 'Три шага до результата',
      text: 'Без общих групп и лишних тем.',
      items: [
        {
          index: '01',
          meta: '40 минут',
          title: 'Диагностика',
          text: 'Определяем текущий балл и три точки роста.',
        },
        {
          index: '02',
          meta: '8 недель',
          title: 'Подготовка',
          text: '24 урока один на один и 5 симуляций Bluebook.',
        },
        {
          index: '03',
          meta: 'Экзамен',
          title: 'Стратегия',
          text: 'Тайминг, разбор ошибок и регистрация на SAT.',
        },
      ],
    },
    results: {
      title: 'Рост на 170–250 баллов',
      text: 'За 1–2 месяца занятий один на один.',
      cases: [
        {
          label: 'Ученик 11 класса',
          before: 1290,
          after: 1540,
          admitted: 'NU, Computer Science · грант',
        },
        {
          label: 'Ученица 11 класса',
          before: 1360,
          after: 1550,
          admitted: 'NYU Abu Dhabi · полный грант',
        },
        {
          label: 'Ученик 10 класса',
          before: 1210,
          after: 1470,
          admitted: 'Грантовый балл NU в 10 классе',
        },
      ],
      benchmarksTitle: 'Баллы для вузов и грантов',
      benchmarksText: 'Ориентиры 2026/2027.',
      benchmarkMinLabel: 'Порог',
      benchmarkGrantLabel: 'Грант',
      destinations: [
        { id: 'nu', name: 'Nazarbayev University', min: 1350, grant: 1470, start: '10–11 класс' },
        { id: 'usa', name: 'США и NYUAD', min: 1480, grant: 1540, start: '9–10 класс' },
        { id: 'europe', name: 'Европа', min: 1380, grant: 1480, start: '10–11 класс' },
        { id: 'asia', name: 'Азия', min: 1450, grant: 1530, start: '10 класс' },
      ],
    },
    faq: {
      label: 'FAQ',
      title: 'Частые вопросы',
      text: 'Коротко о формате и результате.',
      items: [
        {
          q: 'Почему только один на один?',
          a: 'В группе сильные скучают, слабые не успевают. Программа строится под ученика.',
        },
        {
          q: 'Сколько нужно заниматься?',
          a: 'Обычно 2 месяца: 24 урока и 5 симуляций. Если дедлайн близко — 1 месяц.',
        },
        {
          q: 'Что если результата не будет?',
          a: 'После диагностики честно скажем, нужен ли курс. Без навязывания.',
        },
        {
          q: 'Как проходит диагностика?',
          a: '40 минут онлайн: тест, разбор ошибок и план на 8 недель.',
        },
      ],
      ctaTitle: 'Начните с бесплатной диагностики',
      ctaText: '40 минут онлайн. Покажем текущий балл и план.',
      cta: 'Написать в WhatsApp',
    },
    footer: {
      tagline: 'Подготовка к Digital SAT один на один для 9–11 классов.',
      note: 'Онлайн по всему Казахстану.',
      contactLabel: 'Связь',
      whatsappLabel: 'Написать в WhatsApp',
      schedule: 'Ежедневно 09:00–21:00',
    },
  },
  kz: {
    nav: {
      how: 'Қалай жұмыс істейді',
      results: 'Нәтижелер',
      faq: 'FAQ',
      cta: 'WhatsApp',
    },
    hero: {
      eyebrow: 'Digital SAT · 9–11 сынып · онлайн',
      headline: 'SAT 1500+.',
      headlineAccent: 'Бір-бірден.',
      subheadline:
        '8 аптада 9–11 сынып оқушыларын 1550+ оқытушылармен Digital SAT-қа дайындаймыз. 5 жыл тәжірибе, 2 000+ студент. Алғашқы диагностика — тегін.',
      cta: 'WhatsApp-қа жазу',
      ctaNote: '15 минут ішінде жауап береміз. Қоңырау мен спам жоқ.',
      whatsappMessage: 'Сәлеметсіз бе! SAT тегін диагностикасына жазылғысы келеді.',
      stats: [
        { value: '2 000+', label: '5 жылдағы студенттер' },
        { value: '1550+', label: 'оқытушылардың SAT' },
        { value: '1-де-1', label: 'барлық сабақ' },
      ],
    },
    steps: {
      label: 'Қалай жұмыс істейді',
      title: 'Нәтижеге үш қадам',
      text: 'Топтар мен артық тақырыптар жоқ.',
      items: [
        {
          index: '01',
          meta: '40 минут',
          title: 'Диагностика',
          text: 'Ағымдағы ұпайды және үш өсу нүктесін анықтаймыз.',
        },
        {
          index: '02',
          meta: '8 апта',
          title: 'Дайындық',
          text: '24 жеке сабақ және 5 Bluebook симуляциясы.',
        },
        {
          index: '03',
          meta: 'Емтихан',
          title: 'Стратегия',
          text: 'Тайминг, қате талдау және SAT-қа тіркелу.',
        },
      ],
    },
    results: {
      title: '170–250 ұпай өсім',
      text: '1–2 айда бір-бірден сабақтармен.',
      cases: [
        {
          label: '11 сынып оқушысы',
          before: 1290,
          after: 1540,
          admitted: 'NU, Computer Science · грант',
        },
        {
          label: '11 сынып оқушысы',
          before: 1360,
          after: 1550,
          admitted: 'NYU Abu Dhabi · толық грант',
        },
        {
          label: '10 сынып оқушысы',
          before: 1210,
          after: 1470,
          admitted: '10 сыныпта NU гранттық ұпайы',
        },
      ],
      benchmarksTitle: 'ЖОО мен грант ұпайлары',
      benchmarksText: '2026/2027 бағдары.',
      benchmarkMinLabel: 'Шек',
      benchmarkGrantLabel: 'Грант',
      destinations: [
        { id: 'nu', name: 'Nazarbayev University', min: 1350, grant: 1470, start: '10–11 сынып' },
        { id: 'usa', name: 'АҚШ және NYUAD', min: 1480, grant: 1540, start: '9–10 сынып' },
        { id: 'europe', name: 'Еуропа', min: 1380, grant: 1480, start: '10–11 сынып' },
        { id: 'asia', name: 'Азия', min: 1450, grant: 1530, start: '10 сынып' },
      ],
    },
    faq: {
      label: 'FAQ',
      title: 'Жиі қойылатын сұрақтар',
      text: 'Формат пен нәтиже туралы қысқаша.',
      items: [
        {
          q: 'Неге тек бір-бірден?',
          a: 'Топта мықтылар зерігеді, әлсіздер үлгермейді. Бағдарлама оқушыға бейімделеді.',
        },
        {
          q: 'Қанша уақыт керек?',
          a: 'Әдетте 2 ай: 24 сабақ және 5 симуляция. Дедлайн жақын болса — 1 ай.',
        },
        {
          q: 'Нәтиже болмаса ше?',
          a: 'Диагностикадан кейін курс керек пе, шынымен айтамыз. Күштеусіз.',
        },
        {
          q: 'Диагностика қалай өтеді?',
          a: '40 минут онлайн: тест, қате талдау және 8 апталық жоспар.',
        },
      ],
      ctaTitle: 'Тегін диагностикадан бастаңыз',
      ctaText: '40 минут онлайн. Ағымдағы ұпай мен жоспарды көрсетеміз.',
      cta: 'WhatsApp-қа жазу',
    },
    footer: {
      tagline: '9–11 сыныптарға Digital SAT-қа бір-бірден дайындық.',
      note: 'Қазақстан бойынша онлайн.',
      contactLabel: 'Байланыс',
      whatsappLabel: 'WhatsApp-қа жазу',
      schedule: 'Күн сайын 09:00–21:00',
    },
  },
};
