import { StoryEvent } from '../types';

export const STORY_EVENTS: StoryEvent[] = [
  // --- PROLOGUE: THE FIRST ENCOUNTER ---
  {
    id: 'prologue_intro',
    title: 'آغاز فصل نو: شب‌های درخشان پایتخت',
    characterId: 'sara',
    requiredAffection: 0,
    requiredLevel: 1,
    dialogueSteps: [
      {
        speaker: 'راوی',
        text: 'باران ملایم بهاری خیابان‌های سنگ‌فرش را صیقل داده و بازتاب نورهای نئونی ارغوانی و کهربایی، شهر را شبیه به یک تابلوی نقاشی مدرن کرده است.',
        locationBg: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=1200&q=80',
        cinematicEffect: 'fade'
      },
      {
        speaker: 'راوی',
        text: 'شما در کافه «آوای باران» پشت یک میز چوبی کنار پنجره بزرگ نشسته‌اید و عطر دانه‌های تازه برشته‌شده قهوه فضا را پر کرده است.',
        locationBg: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=80'
      },
      {
        speaker: 'سارا رضایی',
        speakerId: 'sara',
        text: 'ببخشید آقا... صندلی روبه‌رویی آزاده؟ تمام کافه پر شده و من باید طرح معماری یک مجتمع فرهنگی رو تا امشب بازبینی کنم.',
        mood: 'happy'
      },
      {
        speaker: 'شما',
        text: 'یک لحظه نگاهتان در چشمان گیرا و باهوش او گره می‌خورد. لبخند ملایم و وقار در چهره‌اش آرامش خاصی به همراه دارد.',
        choices: [
          {
            text: '«خواهش می‌کنم، حتماً بفرمایید بنشینید. هم‌صحبتی با یک مهندس معمار هنرمند افتخار منه.»',
            affectionChange: 15,
            trustChange: 10,
            responseDialogue: 'سارا لبخند جذابی می‌زند: «خیلی ممنونم از لطف و ادب شما. راستش فکر نمی‌کردم از روی رول‌های کاغذ متوجه شغلم بشید!»',
            responseMood: 'blush'
          },
          {
            text: '«بله البته، بفرمایید. قهوه این کافه فوق‌العاده‌ست، می‌تونم یک لاته گرم مهمونتون کنم؟»',
            affectionChange: 20,
            trustChange: 15,
            moneyCost: 120000,
            responseDialogue: 'چشمان سارا برقی از شگفتی می‌زند: «چقدر شما خوش‌برخورد و مهربان هستید! لاته گرم تو این هوای بارونی عالی‌ترین انتخابه.»',
            responseMood: 'love',
            grantItem: 'gift_dark_chocolate'
          },
          {
            text: '«بفرمایید، فقط امیدوارم صدای کیبورد لپ‌تاپم مزاحم تمرکزتون نشه.»',
            affectionChange: 8,
            trustChange: 10,
            responseDialogue: '«نه اصلاً! صدای زندگی و کار تو کافه خودش بهترین الهام‌بخشه.»',
            responseMood: 'happy'
          }
        ]
      },
      {
        speaker: 'سارا رضایی',
        speakerId: 'sara',
        text: 'من سارا هستم. طراح معماری و دکوراسیون. حس می‌کنم انرژی و سلیقه شما توی این شلوغی شهر خیلی خاص و متمایزه...',
        mood: 'blush'
      },
      {
        speaker: 'راوی',
        text: 'گفتگوی دلنشین شما ساعت‌ها ادامه پیدا می‌کند. سارا شماره تلفن خود را با خطی خوش روی یک دستمال کاغذی معطر می‌نویسد و با لبخندی گرم به شما می‌سپارد.',
        cinematicEffect: 'heart',
        unlockCG: 'cg_sara_cafe_meeting'
      }
    ],
    onCompleteReward: {
      charisma: 10,
      money: 200000,
      affection: 15,
      unlockCG: 'cg_sara_cafe_meeting',
      unlockMilestone: 'دیدار اول با سارا در کافه'
    }
  },

  // --- SARA: ROOFTOP SKYLINE CONFESSION ---
  {
    id: 'sara_rooftop_date',
    title: 'اعتراف زیر نور ماه در بام شهر',
    characterId: 'sara',
    requiredAffection: 45,
    requiredLevel: 2,
    requiredLocation: 'loc_skyline_park',
    dialogueSteps: [
      {
        speaker: 'راوی',
        text: 'بر فراز بام شهر، نسیم ملایم شبانه موهای سارا را نوازش می‌کند. چراغ‌های دوردست شهر مانند اقیانوسی از الماس می‌درخشند.',
        locationBg: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1200&q=80'
      },
      {
        speaker: 'سارا رضایی',
        speakerId: 'sara',
        text: 'می‌دونی... من تمام عمرم ساختمون‌ها و سازه‌های زیبا طراحی کردم، اما هیچ فضایی به اندازه بودن کنار تو برام آرامش‌بخش و امن نبوده.',
        mood: 'thoughtful'
      },
      {
        speaker: 'شما',
        text: 'او دستش را روی لبه نرده سنگی گذاشته و از گوشه چشم با نگاهی پر از احساس به شما خیره شده است.',
        choices: [
          {
            text: 'آرام دست ظریفش را در دست می‌گیرید و انگشتانتان را در انگشتانش قفل می‌کنید.',
            affectionChange: 25,
            trustChange: 20,
            responseDialogue: 'سارا غرق در شرم و شادمانی دست شما را محکم‌تر می‌فشارد و به آرامی به شانه شما تکیه می‌دهد: «ضربان قلبم داره بالا می‌ره...»',
            responseMood: 'blush',
            unlockCG: 'cg_sara_holding_hands'
          },
          {
            text: '«زیبایی شهر باشکوهه، اما در برابر درخشش چشم‌های تو هیچ حرفی برای گفتن نداره.»',
            affectionChange: 22,
            trustChange: 15,
            responseDialogue: '«تو همیشه بلدی چطور قشنگ‌ترین کلمات دنیا رو تقدیم قلبم کنی...»',
            responseMood: 'love'
          }
        ]
      },
      {
        speaker: 'سارا رضایی',
        speakerId: 'sara',
        text: 'قول بده هیچ‌وقت این حس ناب بینمون تغییر نکنه. من می‌خوام آینده‌ام رو کنار تو بسازم.',
        mood: 'love',
        cinematicEffect: 'heart'
      }
    ],
    onCompleteReward: {
      charisma: 15,
      affection: 25,
      unlockCG: 'cg_sara_holding_hands',
      unlockMilestone: 'پیوند احساسی با سارا در بام شهر'
    }
  },

  // --- SARA: FIRST KISS AT CANDLELIGHT DINNER ---
  {
    id: 'sara_first_kiss',
    title: 'شام رمانتیک و اولین بوسه عاشقانه',
    characterId: 'sara',
    requiredAffection: 80,
    requiredLevel: 3,
    requiredLocation: 'loc_rooftop_restaurant',
    dialogueSteps: [
      {
        speaker: 'راوی',
        text: 'میز اختصاصی روف‌تاپ با گل‌های سرخ رز و شمع‌های کریستالی تزیین شده است. قطعه رمانتیکی با ویولن در سالن طنین‌انداز است.',
        locationBg: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80'
      },
      {
        speaker: 'سارا رضایی',
        speakerId: 'sara',
        text: 'پیراهن امشبم رو فقط به عشق تو پوشیدم... حس می‌کنم امشب قشنگ‌ترین شب زندگی منه.',
        mood: 'blush'
      },
      {
        speaker: 'شما',
        text: 'به چشمان او که از شوق تر شده نگاه می‌کنید و فاصله را کم می‌کنید...',
        choices: [
          {
            text: 'به چشمانش خیره می‌شوید، گونه‌اش را با سرانگشتان لمس کرده و با لطافت لبانش را می‌بوسید.',
            affectionChange: 35,
            trustChange: 30,
            responseDialogue: 'سارا چشمانش را می‌بندد و با تمام وجود غرق در آغوش و بوسه پر از عشق و مهر شما می‌شود. زمان گویی برای هر دوی شما متوقف شده است.',
            responseMood: 'love',
            unlockCG: 'cg_sara_first_kiss',
            cinematicEffect: 'heart'
          },
          {
            text: 'او را محکم در آغوش می‌کشید و سرش را روی قفسه سینه‌تان نوازش می‌کنید.',
            affectionChange: 28,
            trustChange: 25,
            responseDialogue: '«عطر تنت بهترین پناهگاه منه در این دنیا...»',
            responseMood: 'love'
          }
        ]
      }
    ],
    onCompleteReward: {
      charisma: 25,
      affection: 35,
      unlockCG: 'cg_sara_first_kiss',
      unlockMilestone: 'اولین بوسه عاشقانه با سارا'
    }
  },

  // --- DELARAM: BOUTIQUE CHIC ENCOUNTER ---
  {
    id: 'delaram_intro',
    title: 'جاذبه شیک‌پوشی در بوتیک رویال',
    characterId: 'delaram',
    requiredAffection: 0,
    requiredLevel: 1,
    requiredLocation: 'loc_boutique',
    dialogueSteps: [
      {
        speaker: 'راوی',
        text: 'وارد بوتیک مجلل رویال می‌شوید. زنی با قدی کشیده، پیراهنی با دوخت اختصاصی فاخر و وقاری خیره‌کننده در حال ست کردن یک کت چرم است.',
        locationBg: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80'
      },
      {
        speaker: 'دلارام راد',
        speakerId: 'delaram',
        text: 'امم... عجب استایلی داری! به ندرت پیش میاد آقایی با این پرستیژ و کاریزما وارد این بوتیک بشه. داری دنبال یه استایل خاص می‌گردی؟',
        mood: 'teasing'
      },
      {
        speaker: 'شما',
        text: 'نگاه شوخ و قدرتمند او اعتمادبه‌نفس بالایی را القا می‌کند.',
        choices: [
          {
            text: '«من دنبال یک سلیقه بی‌نقص می‌گشتم، و فکر می‌کنم درست پیداش کردم؛ دقیقاً روبه‌روی من ایستاده.»',
            affectionChange: 22,
            trustChange: 15,
            responseDialogue: 'دلارام خنده طنازانه‌ای سر می‌دهد و با ظرافت موهایش را به پشت گوش می‌زند: «اوه، پس زبون‌باز و باهوش هم هستی! از مردهای با اعتماد‌به‌نفس خوشم میاد.»',
            responseMood: 'teasing'
          },
          {
            text: '«افتخار بزرگیه که بنیان‌گذار این برند شخصاً درباره استایلم نظر بده. عطر فرانسوی امشب شما فوق‌العاده‌ست.»',
            affectionChange: 20,
            trustChange: 18,
            responseDialogue: '«مشخصه که سلیقه‌ات در تشخیص عطرهای نیش بسیار دقیقه! من دلارام هستم.»',
            responseMood: 'happy'
          }
        ]
      },
      {
        speaker: 'دلارام راد',
        speakerId: 'delaram',
        text: 'باید بیشتر همدیگه رو ببینیم. شماره منو سیو کن؛ آخر هفته یه رویداد فشن اختصاصی داریم و من تمایل دارم تو همراهم باشی.',
        mood: 'happy',
        unlockCG: 'cg_delaram_boutique'
      }
    ],
    onCompleteReward: {
      charisma: 15,
      money: 300000,
      affection: 20,
      unlockCG: 'cg_delaram_boutique',
      unlockMilestone: 'آشنایی جذاب با دلارام در بوتیک'
    }
  },

  // --- DELARAM: VIP GALA & ROMANCE IN THE LIMOUSINE ---
  {
    id: 'delaram_gala_romance',
    title: 'شب درخشان گالا و خلوت لیموزین لوکس',
    characterId: 'delaram',
    requiredAffection: 60,
    requiredLevel: 3,
    requiredLocation: 'loc_rooftop_restaurant',
    dialogueSteps: [
      {
        speaker: 'راوی',
        text: 'فلش دوربین عکاسان روی فرش قرمز خاموش شده و شما همراه با دلارام در صندلی چرمی لیموزین مشکی نشسته‌اید در حالی که باران آرام به شیشه‌ها می‌خورد.',
        locationBg: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=80'
      },
      {
        speaker: 'دلارام راد',
        speakerId: 'delaram',
        text: 'امشب همه نگاها روی ما دوتا بود... اما حقیقت اینه که من بین اون همه آدم مشهور فقط به چشم‌های تو نگاه می‌کردم.',
        mood: 'blush'
      },
      {
        speaker: 'شما',
        text: 'دلارام نزدیک‌تر می‌نشیند و گرمای نفس‌هایش روی گونه شما احساس می‌شود.',
        choices: [
          {
            text: 'دستتان را پشت کمرش حلقه می‌کنید و لب‌هایش را با اشتیاق می‌بوسید.',
            affectionChange: 35,
            trustChange: 25,
            responseDialogue: 'دلارام دستانش را دور گردن شما حلقه می‌کند و نجوا می‌کند: «تو تنها کسی هستی که می‌تونه این غرور رو به یک عشق بی‌پایان تبدیل کنه...»',
            responseMood: 'love',
            unlockCG: 'cg_delaram_kiss',
            cinematicEffect: 'heart'
          },
          {
            text: 'جعبه مخمل گردنبند الماس را از جیب کت درآورده و دور گردن زیبایش می‌بندید.',
            affectionChange: 30,
            trustChange: 30,
            responseDialogue: '«خدای من... این زیباترین کادوییه که تو تمام زندگیم گرفتم!»',
            responseMood: 'love'
          }
        ]
      }
    ],
    onCompleteReward: {
      charisma: 30,
      affection: 35,
      unlockCG: 'cg_delaram_kiss',
      unlockMilestone: 'شب رویایی با دلارام'
    }
  },

  // --- NILOOFAR: ARCADE GAMING & MIDNIGHT ROOFTOP ---
  {
    id: 'niloofar_intro',
    title: 'کدنویسی، آرکید و دوئل بازی ویدیویی',
    characterId: 'niloofar',
    requiredAffection: 0,
    requiredLevel: 1,
    requiredLocation: 'loc_tech_hub',
    dialogueSteps: [
      {
        speaker: 'راوی',
        text: 'در بخش استراحت هاب فناوری، دختری پرانرژی با هودی بنفش و هدفون دور گردن در حال کدنویسی یک بازی داستان‌محور است.',
        locationBg: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80'
      },
      {
        speaker: 'نیلوفر آریا',
        speakerId: 'niloofar',
        text: 'هی! تو هم از بچه‌های تکی؟ این باگ مسخره هوش مصنوعی کلافه‌ام کرده... بیا یه دست فایتینگ تو آرکید بزنیم تا مغزم رفرش شه، پایه‌ای؟',
        mood: 'happy'
      },
      {
        speaker: 'شما',
        text: 'انرژی و چهره شیطنت‌آمیز و دوست‌داشتنی او لبخند به لبتان می‌آورد.',
        choices: [
          {
            text: '«حتماً! ولی اگه باختی باید جریمه‌اش رو بدی؛ یک فنجان موکای شکلاتی داغ و گفتگو درباره ایده‌های نابت!»',
            affectionChange: 20,
            trustChange: 15,
            responseDialogue: 'نیلوفر می‌خندد و می‌گوید: «اوه اوه! چالش قبول! ولی خیالت راحت که قراره بدجوری ببریمت!»',
            responseMood: 'teasing'
          },
          {
            text: '«بذار نگاهی به خطوط کد بندازم... فکر کنم راه حل رفع باگ الگوریتم رو بدونم.»',
            affectionChange: 25,
            trustChange: 20,
            responseDialogue: '«وای جدی؟! پسر تو یه پا جادوگری! از این هوش و سرعتت خیلی خوشم اومد!»',
            responseMood: 'love'
          }
        ]
      }
    ],
    onCompleteReward: {
      intellect: 15,
      affection: 20,
      unlockMilestone: 'آشنایی با نیلوفر'
    }
  },

  // --- PARINAZ: PIANO SYMPHONY UNDER CANDLELIGHT ---
  {
    id: 'parinaz_intro',
    title: 'سمفونی احساس بر کلاویه‌های پیانو',
    characterId: 'parinaz',
    requiredAffection: 0,
    requiredLevel: 1,
    requiredLocation: 'loc_piano_lounge',
    dialogueSteps: [
      {
        speaker: 'راوی',
        text: 'نوای دل‌انگیز قطعه Nocturne شوپن در فضای سالن پیانو جاری است. زنی با وقاری مثال‌زدنی و پیراهنی یشمی پشت پیانوی رویال نشسته است.',
        locationBg: 'https://images.unsplash.com/photo-1520523839898-50712825e3a7?auto=format&fit=crop&w=1200&q=80'
      },
      {
        speaker: 'پریناز مهدوی',
        speakerId: 'parinaz',
        text: 'وقتی ساز می‌زنم، حس می‌کنم روحم در جستجوی کسیه که عمق این نت‌ها و سکوت میانشون رو با تمام قلبش درک کنه...',
        mood: 'thoughtful'
      },
      {
        speaker: 'شما',
        text: 'نگاه معصوم و شاعرانه او احساسی ناب در قلبتان بیدار می‌کند.',
        choices: [
          {
            text: '«موسیقی شما فقط یک صدا نیست، داستانی از عاشقی پاک و اصیله. من تا انتهای این سمفونی کنارتان گوش می‌سپارم.»',
            affectionChange: 25,
            trustChange: 20,
            responseDialogue: 'پریناز با خجالتی دلنشین گونه‌هایش گل می‌اندازد: «کلام شما مثل بیتی از شعرهای عاشقانه است... ممنونم از این حس لطیف.»',
            responseMood: 'blush',
            unlockCG: 'cg_parinaz_piano'
          },
          {
            text: 'یک شاخه گل رز سفید به او تقدیم می‌کنید.',
            affectionChange: 25,
            trustChange: 22,
            responseDialogue: '«رز سفید، نماد پاکی و صداقت... این باارزش‌ترین هدیه امشب منه.»',
            responseMood: 'love'
          }
        ]
      }
    ],
    onCompleteReward: {
      charisma: 18,
      affection: 25,
      unlockCG: 'cg_parinaz_piano',
      unlockMilestone: 'دیدار رویایی با پریناز در سالن پیانو'
    }
  },

  // --- RAHA: SUNSET RUN & FITNESS ROMANCE ---
  {
    id: 'raha_intro',
    title: 'تپش قلب و انرژی در پارک ساحلی',
    characterId: 'raha',
    requiredAffection: 0,
    requiredLevel: 1,
    requiredLocation: 'loc_gym',
    dialogueSteps: [
      {
        speaker: 'راوی',
        text: 'در باشگاه مدرن، دختری ورزشکار و باانگیزه با لبخندی پرانرژی در حال آماده کردن اسموتی ارگانیک بعد از تمرین است.',
        locationBg: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80'
      },
      {
        speaker: 'رها شمس',
        speakerId: 'raha',
        text: 'تمرین امروزت فوق‌العاده بود! بدنت خیلی آماده و عضلانیه. بیا یه اسموتی بری-پروتئین مخصوص مهمون من باش تا انرژیت کامل برگرده!',
        mood: 'happy'
      },
      {
        speaker: 'شما',
        text: 'طراوت و شوخ‌طبعی رها انرژی فوق‌العاده‌ای به فضا می‌بخشد.',
        choices: [
          {
            text: '«همراهی با مربی جذابی مثل تو خودش انگیزه ده برابریه! موافقی فردا صبح طلوع آفتاب رو در کوهستان با هم بدویم؟»',
            affectionChange: 25,
            trustChange: 18,
            responseDialogue: 'رها با شیطنت می‌خندد و دستش را جلو می‌آورد: «بزن قدش! عاشق آدم‌های اهل عمل و پرانرژی‌ام!»',
            responseMood: 'love'
          },
          {
            text: '«اسموتی دست‌ساز تو از هر معجونی مقوی‌تره. ممنونم رهای عزیز.»',
            affectionChange: 18,
            trustChange: 15,
            responseDialogue: '«نوش جانت قهرمان! هوای خودتو داشته باش.»',
            responseMood: 'happy'
          }
        ]
      }
    ],
    onCompleteReward: {
      fitness: 15,
      affection: 20,
      unlockMilestone: 'آشنایی پرانرژی با رها'
    }
  }
];
