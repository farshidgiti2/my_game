import React, { useState } from 'react';
import { 
  Heart, 
  Sparkles, 
  Gift, 
  Coffee, 
  Utensils, 
  Smile, 
  Award, 
  X, 
  Volume2, 
  ChevronLeft,
  Flame,
  CheckCircle2
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { RomanticCharacter, ShopItem } from '../types';
import { formatMoney, getMoodPersian, toPersianDigits } from '../utils/persian';
import { audioManager } from '../utils/audio';

interface DateSceneProps {
  character: RomanticCharacter;
  locationName: string;
  locationBg: string;
  playerInventoryGifts: { [itemId: string]: number };
  shopGifts: ShopItem[];
  onCompleteDate: (affectionGained: number, trustGained: number, giftUsedId?: string) => void;
  onClose: () => void;
}

export const DateScene: React.FC<DateSceneProps> = ({
  character,
  locationName,
  locationBg,
  playerInventoryGifts,
  shopGifts,
  onCompleteDate,
  onClose
}) => {
  const [dateStep, setDateStep] = useState(1);
  const [dateScore, setDateScore] = useState(25); // Affection buildup
  const [currentMood, setCurrentMood] = useState(character.currentMood);
  const [reactionText, setReactionText] = useState<string>(
    `«خیلی خوشحالم که امشب به این قرار اومدیم، ${character.name} با نگاهی پر از اشتیاق رو به شما لبخند می‌زند.»`
  );
  const [selectedGiftId, setSelectedGiftId] = useState<string | null>(null);
  const [isFinished, setIsFinished] = useState(false);

  const availableGifts = shopGifts.filter(g => (playerInventoryGifts[g.id] || 0) > 0);

  const handleAction = (
    type: 'talk' | 'hold_hand' | 'compliment' | 'order' | 'hug' | 'kiss',
    affectionBonus: number,
    text: string,
    mood: any
  ) => {
    audioManager.playDateChoice();
    setTimeout(() => audioManager.playHeartSound(), 80);
    setDateScore(prev => prev + affectionBonus);
    setCurrentMood(mood);
    setReactionText(text);

    if (dateStep >= 4) {
      finishDate(affectionBonus);
    } else {
      setDateStep(prev => prev + 1);
    }
  };

  const handleGiveGift = (gift: ShopItem) => {
    const isFavorite = character.favoriteGifts.includes(gift.id);
    if (isFavorite) {
      audioManager.playGiftDelight();
    } else {
      audioManager.playHeartSound();
    }
    const bonus = isFavorite ? 35 : 20;

    setDateScore(prev => prev + bonus);
    setCurrentMood('love');
    setSelectedGiftId(gift.id);
    setReactionText(
      isFavorite 
        ? `«خدای من! ${character.name} با چشمان درخشان کادو (${gift.name}) را در آغوش می‌کشد: چطور فهمیدی عاشق این هدیه‌ام؟! تو فوق‌العاده‌ای!»`
        : `«${character.name} با خوشحالی کادو را باز می‌کند: ممنونم از این همه توجه و لطف زیبات!»`
    );

    if (dateStep >= 4) {
      finishDate(bonus, gift.id);
    } else {
      setDateStep(prev => prev + 1);
    }
  };

  const finishDate = (finalBonus = 0, giftId?: string) => {
    setIsFinished(true);
    audioManager.playFanfare();
    confetti({
      particleCount: 100,
      spread: 80,
      origin: { y: 0.5 }
    });
  };

  return (
    <div id="date-simulator-modal" className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/85 backdrop-blur-xl select-none animate-fade-in text-white safe-top safe-bottom safe-left safe-right">
      
      {/* Date Window Container */}
      <div className="relative w-full max-w-4xl h-[92vh] max-h-[820px] rounded-3xl overflow-hidden shadow-2xl border border-white/20 bg-black/40 backdrop-blur-2xl flex flex-col justify-between">
        
        {/* Background Image Layer */}
        <div className="absolute inset-0 z-0">
          <img
            src={locationBg}
            alt="Date background"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover brightness-[0.4] scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-black/60" />
        </div>

        {/* Top Status & Date Progress Bar */}
        <div className="relative z-20 p-3 sm:p-5 flex items-center justify-between border-b border-white/15 bg-white/10 backdrop-blur-md">
          <div className="flex items-center gap-2.5">
            <img
              src={character.avatarUrl}
              alt={character.name}
              referrerPolicy="no-referrer"
              className="w-11 h-11 rounded-full object-cover ring-2 ring-pink-400"
            />
            <div>
              <h2 className="text-sm sm:text-base font-bold text-white flex items-center gap-1.5">
                <span>قرار ملاقات با {character.name}</span>
                <Heart size={15} className="fill-pink-400 text-pink-400" />
              </h2>
              <span className="text-[11px] text-white/70">{locationName}</span>
            </div>
          </div>

          {/* Romantic Date Meter */}
          <div className="flex items-center gap-2">
            <div className="flex flex-col items-end">
              <span className="text-[10px] text-pink-200 font-bold">شوق و صمیمیت:</span>
              <div className="flex items-center gap-1.5">
                <Flame size={14} className="text-pink-400 fill-pink-400 animate-bounce" />
                <span className="text-xs sm:text-sm font-black text-white">{toPersianDigits(dateScore)} امتیاز</span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 active:scale-95 text-white/80 hover:text-white border border-white/15 transition-colors mr-2 min-h-[40px] min-w-[40px] flex items-center justify-center"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Center: Character Visual & Expression Showcase */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-end pb-3 pointer-events-none">
          {/* Reaction Mood Tag */}
          <div className="mb-2 bg-black/40 backdrop-blur-xl border border-pink-400/50 py-1 px-4 rounded-full shadow-xl flex items-center gap-2 animate-bounce">
            <span className="text-base">{getMoodPersian(currentMood).emoji}</span>
            <span className="text-xs text-pink-200 font-bold">{getMoodPersian(currentMood).label}</span>
          </div>

          {/* Portrait of Date */}
          <div className="relative w-52 sm:w-64 md:w-72 h-64 sm:h-80 rounded-t-3xl overflow-hidden shadow-2xl border-t border-x border-white/20 bg-gradient-to-b from-white/10 to-black/60">
            <img
              src={character.avatarUrl}
              alt={character.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top filter contrast-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
          </div>
        </div>

        {/* Bottom Reaction & Action Selector */}
        <div className="relative z-20 p-3 sm:p-5 bg-black/50 backdrop-blur-2xl border-t border-white/15">
          
          {/* Reaction Text from Date */}
          <div className="mb-3 p-3.5 rounded-2xl bg-white/10 border border-white/15 text-xs sm:text-sm text-white leading-relaxed min-h-[50px] flex items-center backdrop-blur-md">
            <p className="italic">{reactionText}</p>
          </div>

          {/* Date Summary / Completion Screen */}
          {isFinished ? (
            <div className="text-center p-3 space-y-3 animate-fade-in">
              <div className="inline-flex p-3 rounded-full bg-pink-500/20 text-pink-300 border border-pink-400/40 mb-1">
                <CheckCircle2 size={32} className="text-pink-300" />
              </div>
              <h3 className="text-lg font-black text-white">قرار ملاقات با موفقیت و صمیمیت کامل به پایان رسید!</h3>
              <p className="text-xs text-pink-200">
                میزان علاقه به اندازه +{toPersianDigits(dateScore)} درصد و اعتماد به اندازه +{toPersianDigits(Math.round(dateScore * 0.7))} درصد ارتقا یافت.
              </p>
              
              <button
                onClick={() => onCompleteDate(dateScore, Math.round(dateScore * 0.7), selectedGiftId || undefined)}
                className="bg-pink-500/40 hover:bg-pink-500/60 border border-pink-400/50 text-white font-bold text-xs sm:text-sm py-2.5 px-6 rounded-2xl shadow-lg backdrop-blur-md transition-transform hover:scale-105"
              >
                ثبت خاطره و دریافت پاداش
              </button>
            </div>
          ) : (
            <div className="space-y-2 pb-safe">
              <div className="flex items-center justify-between text-xs text-white/70 mb-1">
                <span className="font-bold text-pink-300">گام {toPersianDigits(dateStep)} از ۴ • انتخاب اقدام رمانتیک:</span>
                <span>امتیاز صمیمیت فعلی: {toPersianDigits(dateScore)}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {/* 1. Deep Conversation */}
                <button
                  onClick={() => handleAction(
                    'talk',
                    15,
                    `«${character.name} با دقت به کلمات شما گوش می‌دهد: دیدگاه تو نسبت به زندگی واقعاً عمیق و ستودنیه... از صحبت باهات سیر نمی‌شم.»`,
                    'thoughtful'
                  )}
                  className="p-3 rounded-2xl bg-white/8 hover:bg-white/15 active:scale-95 border border-white/15 hover:border-pink-400/50 text-right text-xs text-white transition-all backdrop-blur-md flex items-center justify-between group shadow-sm min-h-[48px]"
                >
                  <span className="flex items-center gap-2">
                    <Coffee size={16} className="text-amber-300" />
                    <span>گفتگو درباره آرزوها و احساسات درونی</span>
                  </span>
                  <span className="text-[10px] text-pink-300 font-bold bg-pink-500/20 px-1.5 py-0.5 rounded-md border border-pink-400/30">+۱۵</span>
                </button>

                {/* 2. Compliment */}
                <button
                  onClick={() => handleAction(
                    'compliment',
                    18,
                    `«${character.name} از شدت خجالت و ذوق سرخ می‌شود و لبخند می‌زند: ممنونم... تو هم امشب فوق‌العاده جذاب و شیک شدی.»`,
                    'blush'
                  )}
                  className="p-3 rounded-2xl bg-white/8 hover:bg-white/15 active:scale-95 border border-white/15 hover:border-pink-400/50 text-right text-xs text-white transition-all backdrop-blur-md flex items-center justify-between group shadow-sm min-h-[48px]"
                >
                  <span className="flex items-center gap-2">
                    <Sparkles size={16} className="text-pink-300" />
                    <span>تعریف از استایل شیک و زیبایی خیره‌کننده‌اش</span>
                  </span>
                  <span className="text-[10px] text-pink-300 font-bold bg-pink-500/20 px-1.5 py-0.5 rounded-md border border-pink-400/30">+۱۸</span>
                </button>

                {/* 3. Hold Hands */}
                <button
                  onClick={() => handleAction(
                    'hold_hand',
                    22,
                    `«به آرامی دستش را روی میز لمس می‌کنید. ${character.name} با کمال میل انگشتانش را در دست شما قفل کرده و لبخندی سرشار از آرامش می‌زند.»`,
                    'love'
                  )}
                  className="p-3 rounded-2xl bg-white/8 hover:bg-white/15 active:scale-95 border border-white/15 hover:border-pink-400/50 text-right text-xs text-white transition-all backdrop-blur-md flex items-center justify-between group shadow-sm min-h-[48px]"
                >
                  <span className="flex items-center gap-2">
                    <Heart size={16} className="text-pink-400 fill-pink-400" />
                    <span>گرفتن دست‌ها و فشردن سرانگشتان با لطافت</span>
                  </span>
                  <span className="text-[10px] text-pink-300 font-bold bg-pink-500/20 px-1.5 py-0.5 rounded-md border border-pink-400/30">+۲۲</span>
                </button>

                {/* 4. Order Special Treat */}
                <button
                  onClick={() => handleAction(
                    'order',
                    14,
                    `«سفارش دسر فرانسوی و نوشیدنی خاص فضای قرار را دلپذیرتر می‌کند. ${character.name} با لذت طعم آن را می‌چشد: عجب انتخابی!»`,
                    'happy'
                  )}
                  className="p-3 rounded-2xl bg-white/8 hover:bg-white/15 active:scale-95 border border-white/15 hover:border-pink-400/50 text-right text-xs text-white transition-all backdrop-blur-md flex items-center justify-between group shadow-sm min-h-[48px]"
                >
                  <span className="flex items-center gap-2">
                    <Utensils size={16} className="text-emerald-300" />
                    <span>سفارش دسر ویژه و نوشیدنی رمانتیک</span>
                  </span>
                  <span className="text-[10px] text-pink-300 font-bold bg-pink-500/20 px-1.5 py-0.5 rounded-md border border-pink-400/30">+۱۴</span>
                </button>
              </div>

              {/* Gift Giving Section */}
              {availableGifts.length > 0 && (
                <div className="pt-2 border-t border-white/10">
                  <span className="text-[11px] font-bold text-pink-200 flex items-center gap-1 mb-1.5">
                    <Gift size={13} />
                    <span>اهدای کادوی غافلگیرکننده از کوله‌پشتی:</span>
                  </span>

                  <div className="flex items-center gap-2 overflow-x-auto pb-1">
                    {availableGifts.map(gift => (
                      <button
                        key={gift.id}
                        onClick={() => handleGiveGift(gift)}
                        className="px-3.5 py-2 rounded-xl bg-pink-500/20 hover:bg-pink-500/40 active:scale-95 border border-pink-400/40 text-pink-100 text-xs font-medium flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-transform backdrop-blur-sm min-h-[40px]"
                      >
                        <Gift size={14} className="text-pink-300" />
                        <span>{gift.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

        </div>

      </div>

    </div>
  );
};
