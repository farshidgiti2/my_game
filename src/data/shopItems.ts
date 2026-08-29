import { ShopItem } from '../types';

export const SHOP_ITEMS: ShopItem[] = [
  // --- CLOTHING ---
  {
    id: 'outfit_smart_casual',
    name: 'ست پیراهن آکسفورد و شلوار کتان شیک',
    category: 'clothing',
    price: 650000,
    description: 'استایلی مرتب، صمیمی و جذاب مناسب برای کافه‌گردی و اولین قرارهای عاشقانه.',
    icon: 'Shirt',
    buffs: { charisma: 5, fashion: 6 }
  },
  {
    id: 'outfit_luxury_suit',
    name: 'کت‌وشلوار دوخت سفارشی ایتالیایی مشکی',
    category: 'clothing',
    price: 3200000,
    description: 'نهایت وقار، قدرت و کاریزما. نگاه همه به خصوص پارتنرتان را در رستوران‌های مجلل به شما خیره می‌کند.',
    icon: 'Briefcase',
    buffs: { charisma: 15, fashion: 18 }
  },
  {
    id: 'outfit_street_chic',
    name: 'ست هودی اورسایز بنفش نئونی و جین زاپ‌دار',
    category: 'clothing',
    price: 850000,
    description: 'استایل خیابانی مدرن و مدرن برای قرارهای پرهیجان در شهربازی و گیم‌کلوب با نیلوفر.',
    icon: 'Sparkles',
    buffs: { charisma: 6, fashion: 8 }
  },
  {
    id: 'outfit_leather_jacket',
    name: 'کاپشن چرم طبیعی مشکی کلاسیک',
    category: 'clothing',
    price: 2100000,
    description: 'استایلی با اعتماد‌به‌نفس، جسور و مردانه که قلب دلارام و رها را به تپش می‌اندازد.',
    icon: 'Shield',
    buffs: { charisma: 12, fashion: 14 }
  },
  {
    id: 'outfit_cozy_knit',
    name: 'پلیور بافت کرم کشمیری و شال‌گردن پشمی',
    category: 'clothing',
    price: 950000,
    description: 'استایلی بسیار گرم، صمیمی و رمانتیک برای قدم زدن در شب‌های پاییزی با سارا و پریناز.',
    icon: 'Heart',
    buffs: { charisma: 8, fashion: 10 }
  },

  // --- ACCESSORIES & COLOGNES ---
  {
    id: 'acc_gold_watch',
    name: 'ساعت مچی کرنوگراف قاب طلایی لوکس',
    category: 'accessory',
    price: 2800000,
    description: 'نمادی از دقت و موفقیت مالی. درخشش آن روی مچ دست در رستوران جلب توجه می‌کند.',
    icon: 'Watch',
    buffs: { charisma: 10, fashion: 12 }
  },
  {
    id: 'acc_sunglasses',
    name: 'عینک آفتابی کلاسیک دودی فریم تیتانیوم',
    category: 'accessory',
    price: 750000,
    description: 'نگاه شما را مرموز و جذاب جلوه می‌دهد.',
    icon: 'Glasses',
    buffs: { charisma: 6, fashion: 7 }
  },
  {
    id: 'acc_cologne_bleu',
    name: 'ادکلن نیش رایحه چوب صندل و ترنج تلخ',
    category: 'accessory',
    price: 1850000,
    description: 'رایحه‌ای مسحورکننده که در هنگام در آغوش کشیدن پارتنر، در خاطر او ماندگار می‌شود.',
    icon: 'Sparkles',
    buffs: { charisma: 14, fashion: 8 }
  },
  {
    id: 'acc_silver_chain',
    name: 'گردنبند زنجیر نقره ایتالیایی ظریف',
    category: 'accessory',
    price: 600000,
    description: 'اکسسوری مدرن و شیک برای هماهنگی با تیشرت و استایل کژوال.',
    icon: 'Circle',
    buffs: { charisma: 5, fashion: 5 }
  },

  // --- APARTMENT FURNITURE ---
  {
    id: 'furn_king_bed',
    name: 'تخت‌خواب دونفره کینگ سایز رویال با روتختی ابریشم',
    category: 'furniture',
    price: 4500000,
    description: 'خوابی فوق‌العاده راحت؛ ریکاوری انرژی شما را به حداکثر می‌رساند و خانه را باشکوه می‌کند.',
    icon: 'Bed',
    buffs: { energyRestore: 100, charisma: 8 }
  },
  {
    id: 'furn_ambient_lights',
    name: 'پکیج نورپردازی هوشمند نئونی رمانتیک با کنترل رنگ',
    category: 'furniture',
    price: 1200000,
    description: 'تنظیم فضای اتاق با نور ملایم ارغوانی یا شمعی برای شب‌های رویایی دونفره.',
    icon: 'Sun',
    buffs: { charisma: 10, fashion: 5 }
  },
  {
    id: 'furn_hifi_audio',
    name: 'سیستم صوتی های‌فای استودیویی و گرامافون وینتیج',
    category: 'furniture',
    price: 2500000,
    description: 'پخش موسیقی ملایم جاز و پیانو هنگام پذیرایی از مهمان عزیزتان.',
    icon: 'Music',
    buffs: { intellect: 5, charisma: 8 }
  },
  {
    id: 'furn_espresso_bar',
    name: 'بار نوشیدنی و اسپرسوساز صنعتی تمام اتوماتیک',
    category: 'furniture',
    price: 3400000,
    description: 'تهیه قهوه‌های باریستایی بی‌نظیر برای صبح‌های دل‌انگیز با پارتنرتان.',
    icon: 'Coffee',
    buffs: { energyRestore: 50, intellect: 8 }
  },
  {
    id: 'furn_balcony_jacuzzi',
    name: 'جکوزی اختصاصی بالکن با منظره چراغ‌های شهر',
    category: 'furniture',
    price: 8500000,
    description: 'لوکس‌ترین المان پنت‌هاوس برای خلق لحظاتی رویایی و فراموش‌نشدنی.',
    icon: 'Sparkles',
    buffs: { charisma: 25, fashion: 20 }
  },

  // --- ROMANTIC GIFTS ---
  {
    id: 'gift_rose_bouquet',
    name: 'دسته گل رز هلندی سرخ ۹۹ شاخه با ربان مخمل',
    category: 'gift',
    price: 950000,
    description: 'بیانگر عشقی آتشین و رمانتیک؛ پریناز و سارا عاشق این هدیه کلاسیک هستند.',
    icon: 'Heart',
    targetHeroine: 'all'
  },
  {
    id: 'gift_luxury_perfume',
    name: 'ادکلن فرانسوی زنانه با عصاره رز و وانیل',
    category: 'gift',
    price: 2200000,
    description: 'عطری فوق‌العاده خاص و گران‌قیمت؛ دلارام و سارا از بوی آن شگفت‌زده می‌شوند.',
    icon: 'Sparkles',
    targetHeroine: 'delaram'
  },
  {
    id: 'gift_diamond_necklace',
    name: 'گردنبند طلا با آویز قلب الماس اصل',
    category: 'gift',
    price: 6500000,
    description: 'هدیه‌ای شاهانه و فوق‌العاده باارزش؛ اعتماد و عشق پارتنر را به اوج می‌رساند.',
    icon: 'Award',
    targetHeroine: 'all'
  },
  {
    id: 'gift_dark_chocolate',
    name: 'جعبه شکلات‌های دست‌ساز تلخ بلژیکی پریمیوم',
    category: 'gift',
    price: 450000,
    description: 'هدیه‌ای شیرین و پر از انرژی برای قرارهای کافه‌ای و بعد از ظهرها.',
    icon: 'Gift',
    targetHeroine: 'all'
  },
  {
    id: 'gift_silk_scarf',
    name: 'شال ابریشم طبیعی طراحی دست‌دوز اسلیمی',
    category: 'gift',
    price: 1100000,
    description: 'هدیه‌ای فاخر و اصیل که پریناز و سارا آن را با اشتیاق به سر می‌کنند.',
    icon: 'Sparkles',
    targetHeroine: 'sara'
  },
  {
    id: 'gift_gaming_console',
    name: 'کنسول پرتابل بازی جدید با دو دسته سفارشی',
    category: 'gift',
    price: 3800000,
    description: 'بهترین سوپرایز برای نیلوفر؛ او را از خوشحالی به پرواز درمی‌آورد!',
    icon: 'Gamepad2',
    targetHeroine: 'niloofar'
  },
  {
    id: 'gift_custom_headset',
    name: 'هدفون بی‌سیم نویزکنسلینگ استودیویی با صدای فضایی',
    category: 'gift',
    price: 2600000,
    description: 'ایده‌آل برای گوش دادن به آهنگ در باشگاه با رها یا کار با نیلوفر.',
    icon: 'Headphones',
    targetHeroine: 'raha'
  },
  {
    id: 'gift_classical_music_cd',
    name: 'مجموعه کلکسیونی صفحه‌های گرامافون ارکستر سمفونیک وین',
    category: 'gift',
    price: 850000,
    description: 'هدیه‌ای رویایی و خاص برای پیانیست نازنین، پریناز.',
    icon: 'Music',
    targetHeroine: 'parinaz'
  }
];
