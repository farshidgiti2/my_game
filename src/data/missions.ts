import { Mission } from '../types';

export const INITIAL_MISSIONS: Mission[] = [
  {
    id: 'mis_daily_coffee',
    title: 'نوشیدن قهوه صبحگاهی در کافه',
    description: 'به کافه «آوای باران» بروید و یک فنجان قهوه بنوشید تا روزتان پرانرژی آغاز شود.',
    rewardMoney: 150000,
    rewardCharisma: 5,
    isCompleted: false,
    isClaimed: false,
    progress: 0,
    target: 1,
    category: 'daily'
  },
  {
    id: 'mis_work_project',
    title: 'کسب درآمد و انجام پروژه کاری',
    description: 'در مرکز فناوری یا کافه یک پروژه فریلنسری یا شیفت کاری انجام دهید.',
    rewardMoney: 300000,
    rewardCharisma: 8,
    isCompleted: false,
    isClaimed: false,
    progress: 0,
    target: 1,
    category: 'career'
  },
  {
    id: 'mis_buy_gift',
    title: 'خرید یک هدیه شایسته برای معشوق',
    description: 'از بوتیک لوکس یا فروشگاه هدیه‌ای مانند گل رز، شکلات یا عطر تهیه کنید.',
    rewardMoney: 200000,
    rewardCharisma: 10,
    isCompleted: false,
    isClaimed: false,
    progress: 0,
    target: 1,
    category: 'romance'
  },
  {
    id: 'mis_first_date',
    title: 'برگزاری اولین قرار ملاقات عاشقانه',
    description: 'با یکی از شخصیت‌های جذاب به یک قرار رمانتیک در رستوران، پارک یا کافه بروید.',
    rewardMoney: 500000,
    rewardCharisma: 15,
    isCompleted: false,
    isClaimed: false,
    progress: 0,
    target: 1,
    category: 'romance'
  },
  {
    id: 'mis_upgrade_apartment',
    title: 'ارتقای دکوراسیون خانه یا پنت‌هاوس',
    description: 'یک وسیله دکوراسیون جدید (مثل تخت رویال یا سیستم صوتی) برای خانه بخرید.',
    rewardMoney: 800000,
    rewardCharisma: 20,
    isCompleted: false,
    isClaimed: false,
    progress: 0,
    target: 1,
    category: 'daily'
  },
  {
    id: 'mis_reach_level3',
    title: 'رسیدن به سطح احساس دوطرفه (Level 3)',
    description: 'میزان علاقه و اعتماد یکی از کاراکترها را به سطح ۳ (کراش دوطرفه و رمانس) برسانید.',
    rewardMoney: 1500000,
    rewardCharisma: 30,
    isCompleted: false,
    isClaimed: false,
    progress: 0,
    target: 1,
    category: 'romance'
  }
];
