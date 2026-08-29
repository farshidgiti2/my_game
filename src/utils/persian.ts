import { TimeOfDay } from '../types';

export const toPersianDigits = (num: number | string): string => {
  const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return String(num).replace(/[0-9]/g, (w) => persianDigits[+w]);
};

export const formatMoney = (amount: number): string => {
  const formatted = amount.toLocaleString('en-US');
  return `${toPersianDigits(formatted)} تومان`;
};

export const getTimeOfDayLabel = (time: TimeOfDay): { label: string; icon: string; color: string; bg: string } => {
  switch (time) {
    case 'morning':
      return {
        label: 'صبح دل‌انگیز',
        icon: '🌅',
        color: 'text-amber-300',
        bg: 'from-amber-500/20 to-orange-500/10'
      };
    case 'afternoon':
      return {
        label: 'ظهر پرجنب‌وجوش',
        icon: '☀️',
        color: 'text-yellow-400',
        bg: 'from-yellow-500/20 to-amber-500/10'
      };
    case 'evening':
      return {
        label: 'غروب رمانتیک',
        icon: '🌆',
        color: 'text-rose-400',
        bg: 'from-rose-500/20 to-purple-500/10'
      };
    case 'night':
      return {
        label: 'شب پرستاره و آرام',
        icon: '🌙',
        color: 'text-indigo-300',
        bg: 'from-indigo-900/30 to-purple-950/30'
      };
  }
};

export const getRelationshipLevelTitle = (level: number): { title: string; color: string; badgeBg: string } => {
  switch (level) {
    case 1:
      return { title: 'آشنای ساده', color: 'text-slate-300', badgeBg: 'bg-slate-800/80 border-slate-700 text-slate-300' };
    case 2:
      return { title: 'دوست صمیمی', color: 'text-emerald-400', badgeBg: 'bg-emerald-950/80 border-emerald-700/60 text-emerald-300' };
    case 3:
      return { title: 'احساس دوطرفه و کراش', color: 'text-pink-400', badgeBg: 'bg-pink-950/80 border-pink-700/60 text-pink-300' };
    case 4:
      return { title: 'پارتنر و رابطه عاشقانه', color: 'text-rose-400', badgeBg: 'bg-rose-950/80 border-rose-600/70 text-rose-300' };
    case 5:
      return { title: 'عشق ابدی و پیوند قلب‌ها', color: 'text-amber-300', badgeBg: 'bg-amber-950/90 border-amber-500/80 text-amber-300 shadow-lg shadow-amber-500/20' };
    default:
      return { title: 'ناشناس', color: 'text-slate-400', badgeBg: 'bg-slate-800 text-slate-400' };
  }
};

export const getMoodPersian = (mood: string): { label: string; emoji: string } => {
  switch (mood) {
    case 'happy':
      return { label: 'خوشحال و پرانرژی', emoji: '😊' };
    case 'blush':
      return { label: 'خجالت‌زده و سرخ', emoji: '😳' };
    case 'love':
      return { label: 'عاشق و دلباخته', emoji: '🥰' };
    case 'surprised':
      return { label: 'متعجب و شگفت‌زده', emoji: '😮' };
    case 'teasing':
      return { label: 'شیطنت‌آمیز و پرطنز', emoji: '😉' };
    case 'thoughtful':
      return { label: 'در فکر عمیق', emoji: '🤔' };
    case 'upset':
      return { label: 'کمی دلخور', emoji: '🥺' };
    default:
      return { label: 'آرام', emoji: '😌' };
  }
};
