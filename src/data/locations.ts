import { CityLocation } from '../types';

export const CITY_LOCATIONS: CityLocation[] = [
  {
    id: 'loc_home',
    name: 'خانه و پنت‌هاوس شما',
    category: 'home',
    description: 'محل استراحت، ریکاوری انرژی کامل، تغییر لباس و دکوراسیون، دعوت معشوق به خلوت دونفره.',
    icon: 'Home',
    bgGradient: 'from-slate-900 via-indigo-950 to-slate-900',
    imageTheme: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80',
    availableCharacters: [],
    possibleActivities: [
      {
        id: 'act_sleep',
        name: 'خواب و استراحت عمیق (پر کردن کامل انرژی)',
        energyCost: 0,
        moneyCost: 0,
        timeConsumed: true,
        rewardDescription: 'انرژی ۱۰۰٪ شارژ شده و زمان به بخش بعدی روز منتقل می‌شود.'
      },
      {
        id: 'act_wardrobe',
        name: 'آراستن ظاهر و پرو لباس در کمد اختصاصی',
        energyCost: 5,
        moneyCost: 0,
        timeConsumed: false,
        rewardDescription: 'افزایش جذابیت فردی و استایل برای قرارهای عاشقانه.'
      },
      {
        id: 'act_host_date',
        name: 'دعوت به یک شام رمانتیک دست‌پخت خودتان در خانه',
        energyCost: 30,
        moneyCost: 150000,
        timeConsumed: true,
        rewardDescription: 'افزایش شدید صمیمیت و اعتماد پارتنر رمانتیک شما.'
      }
    ]
  },
  {
    id: 'loc_cafe',
    name: 'کافه نئون «آوای باران»',
    category: 'romance',
    description: 'کافه‌ای دنج و شیک با نورهای ملایم، موسیقی آرامش‌بخش و قهوه‌های تخصصی در قلب شهر.',
    icon: 'Coffee',
    bgGradient: 'from-amber-950 via-stone-900 to-amber-950',
    imageTheme: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80',
    availableCharacters: ['sara', 'parinaz', 'niloofar'],
    possibleActivities: [
      {
        id: 'act_drink_coffee',
        name: 'نوشیدن لاته زعفرانی مخصوص و کیک شکلاتی',
        energyCost: -25, // Restores energy
        moneyCost: 120000,
        timeConsumed: true,
        rewardDescription: '۲۵ واحد انرژی احیا می‌شود و استرس روزمره از بین می‌رود.'
      },
      {
        id: 'act_barista_job',
        name: 'کار نیمه‌وقت به عنوان باریستای حرفه‌ای',
        energyCost: 35,
        moneyCost: 0,
        moneyEarned: 450000,
        timeConsumed: true,
        rewardDescription: 'کسب ۴۵۰,۰۰۰ تومان درآمد و افزایش جذابیت کلامی.'
      }
    ]
  },
  {
    id: 'loc_boutique',
    name: 'بوتیک لوکس و مدرن «رویال»',
    category: 'shopping',
    description: 'جدیدترین کالکشن‌های مد جهانی، کت و شلوارهای دست‌دوز، عطرهای فرانسوی و هدایای گران‌قیمت.',
    icon: 'ShoppingBag',
    bgGradient: 'from-fuchsia-950 via-slate-900 to-purple-950',
    imageTheme: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80',
    availableCharacters: ['delaram'],
    possibleActivities: [
      {
        id: 'act_shop_clothes',
        name: 'خرید لباس و اکسسوری‌های مردانه لوکس',
        energyCost: 10,
        moneyCost: 0,
        timeConsumed: false,
        rewardDescription: 'خرید کت‌وشلوار، ساعت و عطر برای جذابیت بیشتر.'
      },
      {
        id: 'act_buy_gifts',
        name: 'تهیه جعبه کادوهای رمانتیک و جواهرات',
        energyCost: 10,
        moneyCost: 0,
        timeConsumed: false,
        rewardDescription: 'خرید هدیه برای سوپرایز کردن پارتنر در قرارها.'
      }
    ]
  },
  {
    id: 'loc_rooftop_restaurant',
    name: 'رستوران روف‌تاپ «ستارگان شب»',
    category: 'romance',
    description: 'رستورانی مجلل بر فراز برج با منظره چشم‌نواز پانورامای شهر، شمع‌های رمانتیک و ویولن زنده.',
    icon: 'Utensils',
    bgGradient: 'from-rose-950 via-slate-900 to-amber-950',
    imageTheme: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
    availableCharacters: ['sara', 'delaram', 'parinaz'],
    possibleActivities: [
      {
        id: 'act_candlelight_dinner',
        name: 'صرف شام رمانتیک دونفره زیر نور شمع و ستارگان',
        energyCost: 20,
        moneyCost: 650000,
        timeConsumed: true,
        rewardDescription: 'لحظه‌ای فراموش‌نشدنی با صمیمیت و افزایش شدید علاقه.'
      },
      {
        id: 'act_vip_tasting',
        name: 'تست منوی سرآشپز بین‌المللی همراه با موسیقی زنده',
        energyCost: 15,
        moneyCost: 400000,
        timeConsumed: true,
        rewardDescription: 'افزایش کاریزما و شیک‌پوشی شما.'
      }
    ]
  },
  {
    id: 'loc_tech_hub',
    name: 'مرکز فناوری و برج تجارت دیجیتال',
    category: 'work',
    description: 'هاب استارتاپ‌ها، شرکت‌های هوش مصنوعی و سرمایه‌گذاری پربازده برای کسب درآمدهای بالا.',
    icon: 'Briefcase',
    bgGradient: 'from-blue-950 via-slate-900 to-cyan-950',
    imageTheme: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
    availableCharacters: ['niloofar'],
    possibleActivities: [
      {
        id: 'act_freelance_code',
        name: 'پروژه فریلنسری توسعه نرم‌افزار و هوش مصنوعی',
        energyCost: 35,
        moneyCost: 0,
        moneyEarned: 850000,
        timeConsumed: true,
        rewardDescription: 'دریافت ۸۵۰,۰۰۰ تومان و ارتقای ضریب هوشی (+۵).'
      },
      {
        id: 'act_invest_stock',
        name: 'تحلیل داده‌های مالی و سرمایه‌گذاری در بورس',
        energyCost: 25,
        moneyCost: 0,
        moneyEarned: 1200000,
        timeConsumed: true,
        rewardDescription: 'دریافت سود ۱,۲۰۰,۰۰۰ تومان با بازدهی عالی.'
      }
    ]
  },
  {
    id: 'loc_art_gallery',
    name: 'گالری هنر مدرن و موزه معماری',
    category: 'leisure',
    description: 'نمایشگاه تابلوهای نقاشی امپرسیونیست، مجسمه‌های مفهومی و طراحی‌های مینیمال معاصر.',
    icon: 'Palette',
    bgGradient: 'from-emerald-950 via-slate-900 to-teal-950',
    imageTheme: 'https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=800&q=80',
    availableCharacters: ['sara', 'parinaz'],
    possibleActivities: [
      {
        id: 'act_tour_exhibition',
        name: 'بازدید از شاهکارهای نقاشی و گفتگو درباره زیبایی‌شناسی',
        energyCost: 15,
        moneyCost: 90000,
        timeConsumed: true,
        rewardDescription: 'افزایش احساس لطافت فکری و هنرشناسی پارتنر شما.'
      }
    ]
  },
  {
    id: 'loc_piano_lounge',
    name: 'سالن کنسرت و پیانو بار «سمفونی دل»',
    category: 'romance',
    description: 'محلی سرشار از نغمه‌های زنده پیانوی کلاسیک، فضایی رویایی برای همنشینی عاشقانه.',
    icon: 'Music',
    bgGradient: 'from-purple-950 via-slate-900 to-emerald-950',
    imageTheme: 'https://images.unsplash.com/photo-1520523839898-50712825e3a7?auto=format&fit=crop&w=800&q=80',
    availableCharacters: ['parinaz'],
    possibleActivities: [
      {
        id: 'act_listen_piano',
        name: 'گوش سپردن به بداهه‌نوازی پیانو زیر نور شمع',
        energyCost: 15,
        moneyCost: 200000,
        timeConsumed: true,
        rewardDescription: 'آرامش روحی بی‌نظیر و هماهنگی احساسی عمیق.'
      }
    ]
  },
  {
    id: 'loc_skyline_park',
    name: 'بام شهر و پارک ساحلی مهتاب',
    category: 'romance',
    description: 'چشم‌انداز پانورامای چراغ‌های شهر، وزش نسیم خنک شبانه و فضایی رمانتیک برای قدم زدن و گرفتن دست‌ها.',
    icon: 'Sparkles',
    bgGradient: 'from-indigo-950 via-slate-900 to-rose-950',
    imageTheme: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=800&q=80',
    availableCharacters: ['sara', 'delaram', 'niloofar', 'parinaz', 'raha'],
    possibleActivities: [
      {
        id: 'act_night_walk',
        name: 'پیاده‌روی رمانتیک زیر نور مهتاب و ستاره‌ها',
        energyCost: 20,
        moneyCost: 0,
        timeConsumed: true,
        rewardDescription: 'بهترین موقعیت برای مکالمات دلنشین و ابراز احساسات قلبی.'
      }
    ]
  },
  {
    id: 'loc_cinema',
    name: 'سینمای VIP و مجتمع تفریحی پردیس',
    category: 'leisure',
    description: 'سالن‌های نمایش اختصاصی با مبل‌های دونفره راحت، سیستم صوتی دالبی اتموس و بازی‌های آرکید.',
    icon: 'Film',
    bgGradient: 'from-red-950 via-slate-900 to-indigo-950',
    imageTheme: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80',
    availableCharacters: ['niloofar', 'raha', 'delaram'],
    possibleActivities: [
      {
        id: 'act_watch_movie',
        name: 'تماشای فیلم رمانتیک-هیجانی در سالن اختصاصی VIP',
        energyCost: 20,
        moneyCost: 300000,
        timeConsumed: true,
        rewardDescription: 'فرصتی عالی برای نزدیکی و در آغوش گرفتن پارتنر.'
      }
    ]
  },
  {
    id: 'loc_gym',
    name: 'باشگاه بدنسازی و فیتنس «المپیک مدرن»',
    category: 'work',
    description: 'مجهزترین تجهیزات ورزشی، استخر سرپوشیده و بار نوشیدنی‌های پروتئینی ارگانیک.',
    icon: 'Activity',
    bgGradient: 'from-orange-950 via-slate-900 to-stone-900',
    imageTheme: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80',
    availableCharacters: ['raha'],
    possibleActivities: [
      {
        id: 'act_workout',
        name: 'تمرین فشرده تناسب اندام و کار با وزنه',
        energyCost: 35,
        moneyCost: 80000,
        timeConsumed: true,
        rewardDescription: 'افزایش چشمگیر سطح فیتنس (+۸) و جذابیت اندام.'
      }
    ]
  }
];
