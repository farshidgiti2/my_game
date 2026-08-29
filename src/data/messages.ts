import { ChatThread, SocialPost } from '../types';

export const INITIAL_CHAT_THREADS: { [characterId: string]: ChatThread } = {
  sara: {
    characterId: 'sara',
    unreadCount: 1,
    messages: [
      {
        id: 'msg_sara_1',
        senderId: 'sara',
        senderName: 'سارا رضایی',
        text: 'سلام! ممنونم بابت قهوه و گفتگوی امشب در کافه... راستش هنوز طعم اون حس آرامش تو ذهنم مونده ☕✨',
        time: '۲۱:۴۵',
        isRead: false,
        replyOptions: [
          {
            text: '«دیدن لبخند زیبای تو تمام خستگی امروزم رو از بین برد، سارای عزیز.»',
            affectionBonus: 8,
            responseText: 'وای چقدر لطیف... فردا عصر اگر وقت داشتی بریم گالری هنر؟ دلم می‌خواد نظرت رو درباره چند تا طرح معماری بپرسم 🤍'
          },
          {
            text: '«خوشحالم که بهت خوش گذشت! دفعه بعد شام در روف‌تاپ مهمون من باش.»',
            affectionBonus: 10,
            responseText: 'با کمال میل! یک شام رمانتیک با منظره شهر عالی‌ترین قراره 🥰'
          }
        ]
      }
    ]
  },
  delaram: {
    characterId: 'delaram',
    unreadCount: 1,
    messages: [
      {
        id: 'msg_delaram_1',
        senderId: 'delaram',
        senderName: 'دلارام راد',
        text: 'سلام جذاب! کت و شلواری که امروز پرو کردی واقعاً برازنده‌ت بود... نظرت چیه آخر هفته با هم بریم رستوران روف‌تاپ؟ 🍷✨',
        time: '۲۲:۱۰',
        isRead: false,
        replyOptions: [
          {
            text: '«همراهی با بانوی اول دنیای مد افتخاریه که نمی‌شه رد کرد. با کمال میل!»',
            affectionBonus: 10,
            responseText: 'عالیه! پس رزرو میز VIP با من... مطمئنم همه نگاها به ما خیره می‌شه 💋'
          },
          {
            text: '«اگر تو در کنارم باشی، هر جایی باشکوه خواهد بود، دلارام جان.»',
            affectionBonus: 12,
            responseText: 'چقدر کلماتت قدرتمند و تاثیرگذاره... منتظر اون شبم ❤️'
          }
        ]
      }
    ]
  },
  niloofar: {
    characterId: 'niloofar',
    unreadCount: 0,
    messages: [
      {
        id: 'msg_niloofar_1',
        senderId: 'niloofar',
        senderName: 'نیلوفر آریا',
        text: 'سلام گیک دوست‌داشتنی! 🎮 اون قطعه کدی که پیشنهاد دادی بالاخره کار کرد! یه تشکر ویژه و یه دست فایتینگ بدهکارتم!',
        time: '۱۹:۳۰',
        isRead: true,
        replyOptions: [
          {
            text: '«ایول! جایزه‌ام چی شد؟ یه پیتزای دونفره و تماشای انیمه؟»',
            affectionBonus: 10,
            responseText: 'پایه‌ام شدید! جمعه شب سفارش می‌دم بیایم دیسکورد یا پیش هم بازی کنیم 🍕🕹️'
          }
        ]
      }
    ]
  },
  parinaz: {
    characterId: 'parinaz',
    unreadCount: 0,
    messages: [
      {
        id: 'msg_parinaz_1',
        senderId: 'parinaz',
        senderName: 'پریناز مهدوی',
        text: 'سلام مهربان... بعد از اینکه از سالن رفتی، قطعه‌ای با یاد نگاه پرمهرت بداهه‌نوازی کردم 🎹🌸',
        time: '۲۳:۱۵',
        isRead: true,
        replyOptions: [
          {
            text: '«کاش اونجا بودم تا نوای سرانگشتانت رو روی کلاویه‌ها تماشا می‌کردم، پریناز عزیزم.»',
            affectionBonus: 12,
            responseText: 'به زودی اختصاصی فقط برای تو می‌نوازم... شبت پرستاره و پر از آرامش 🌙'
          }
        ]
      }
    ]
  },
  raha: {
    characterId: 'raha',
    unreadCount: 0,
    messages: [
      {
        id: 'msg_raha_1',
        senderId: 'raha',
        senderName: 'رها شمس',
        text: 'سلام پهلوون! فردا صبح برنامه کوه‌نوردی و دویدن در هوای خنک توچال رو داریم، جا نزنی‌ها! 🏃‍♀️🔥',
        time: '۲۰:۰۰',
        isRead: true,
        replyOptions: [
          {
            text: '«کنار تو تا قله هم می‌دوم رهای پرانرژی! فلاسک قهوه گرم با من.»',
            affectionBonus: 10,
            responseText: 'آفرین به این انگیزه! پس ساعت ۶ صبح در ایستگاه یک می‌بینمت 🌄🧡'
          }
        ]
      }
    ]
  }
};

export const INITIAL_POSTS: SocialPost[] = [
  {
    id: 'post_sara_1',
    characterId: 'sara',
    authorName: 'سارا رضایی',
    authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    timeAgo: '۲ ساعت پیش',
    imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
    caption: 'وقتی معماری مدرن با نور ملایم پاییز ترکیب می‌شه، آرامش جاری می‌شه در فضا... گاهی یک فنجان قهوه و یک همراه بافرهنگ تمام چیزیه که برای ساختن یک روز خوب لازمه ☕🤍',
    likes: 342,
    isLikedByPlayer: false,
    comments: [
      { author: 'دلارام راد', text: 'طراحی روف‌تاپت بی‌نظیره سارا جون!' },
      { author: 'پریناز مهدوی', text: 'چقدر عکس دلنشین و سرشار از حسه 🌸' }
    ]
  },
  {
    id: 'post_delaram_1',
    characterId: 'delaram',
    authorName: 'دلارام راد',
    authorAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80',
    timeAgo: '۴ ساعت پیش',
    imageUrl: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80',
    caption: 'درخشش در سکوت شب! آماده‌سازی برای افتتاحیه کالکشن جدید پاییزه برند رویال 💎✨ به نظر شما کت چرم جذاب‌تره یا استایل مخمل مشکی؟',
    likes: 890,
    isLikedByPlayer: false,
    comments: [
      { author: 'سارا رضایی', text: 'رنگ مشکی و طلا همیشه شاهانه است 😍' }
    ]
  },
  {
    id: 'post_niloofar_1',
    characterId: 'niloofar',
    authorName: 'نیلوفر آریا',
    authorAvatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=300&q=80',
    timeAgo: '۶ ساعت پیش',
    imageUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80',
    caption: 'ساعت ۳ نصف شب، نور کیبورد RGB و کدهایی که بالاخره کامپایل شدن! 🎉 کی حاضره فردا سر قهوه با من مورتال کمبت بازی کنه؟! 👾🕹️',
    likes: 512,
    isLikedByPlayer: false,
    comments: [
      { author: 'رها شمس', text: 'من میام ولی باید جریمه‌اش رو اسموتی بخوری! 😂' }
    ]
  }
];
