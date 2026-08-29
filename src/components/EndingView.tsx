import React from 'react';
import { 
  Award, 
  Heart, 
  Sparkles, 
  Star, 
  X, 
  Crown, 
  CheckCircle2, 
  RotateCcw 
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { RomanticCharacter } from '../types';
import { toPersianDigits } from '../utils/persian';
import { audioManager } from '../utils/audio';

interface EndingViewProps {
  unlockedEndings: string[];
  characters: RomanticCharacter[];
  onTriggerEnding: (endingId: string) => void;
  onResetGame: () => void;
  onClose: () => void;
}

export const EndingView: React.FC<EndingViewProps> = ({
  unlockedEndings,
  characters,
  onTriggerEnding,
  onResetGame,
  onClose
}) => {
  const ALL_ENDINGS = [
    {
      id: 'ending_sara',
      title: 'پایان سارا: معماری یک عشق جاودان',
      characterId: 'sara',
      heroineName: 'سارا رضایی',
      bgImage: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
      synopsis: 'شما و سارا پنت‌هاوس اختصاصی مشترکتان را با الهام از مدرن‌ترین سازه‌های جهان طراحی کردید. یک شرکت معماری مشترک تأسیس کرده و هر غروب روی روف‌تاپ زیر نور شمع به آینده پرامید خود لبخند می‌زنید.',
      requiredAffection: 80
    },
    {
      id: 'ending_delaram',
      title: 'پایان دلارام: درخشش بر فرش قرمز زندگی',
      characterId: 'delaram',
      heroineName: 'دلارام راد',
      bgImage: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80',
      synopsis: 'شما در کنار سوپرمدل اول شهر به نماد برازندگی، قدرت و وفاداری تبدیل شدید. فشن‌شوهای بین‌المللی با حضور زوج پرنفوذ شما افتتاح می‌شود و دلارام تمام افتخاراتش را به عشق شما تقدیم کرده است.',
      requiredAffection: 80
    },
    {
      id: 'ending_niloofar',
      title: 'پایان نیلوفر: کدهای قلبی و استودیوی رویایی',
      characterId: 'niloofar',
      heroineName: 'نیلوفر آریا',
      bgImage: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80',
      synopsis: 'استودیوی بازی‌سازی مستقل شما و نیلوفر برنده جایزه بهترین بازی سال شد! زندگی شما پر از هیجان آرکید، پیتزاهای دونفره، شوخی‌های دوستانه و عشقی سرشار از خنده و درک متقابل است.',
      requiredAffection: 80
    },
    {
      id: 'ending_parinaz',
      title: 'پایان پریناز: سمفونی ابدی دو قلب عاشق',
      characterId: 'parinaz',
      heroineName: 'پریناز مهدوی',
      bgImage: 'https://images.unsplash.com/photo-1520523839898-50712825e3a7?auto=format&fit=crop&w=800&q=80',
      synopsis: 'کنسرت‌های پیانوی بزرگ پریناز با تک‌نوازی قطعه‌ای که به شما تقدیم شده طنین‌انداز است. آرامش خانه شما با نوای پیانو و عطر گل‌های سرخ هلندی عجین شده و عشقی شاعرانه و بی‌همتا رقم خورده است.',
      requiredAffection: 80
    },
    {
      id: 'ending_raha',
      title: 'پایان رها: قله‌های خوشبختی در امتداد طلوع',
      characterId: 'raha',
      heroineName: 'رها شمس',
      bgImage: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80',
      synopsis: 'زنجیره کافه‌های سلامت و کلوب‌های ماجراجویی شما و رها به محبوب‌ترین برند شهر تبدیل شد. سفرهای هیجان‌انگیز به دل طبیعت و زندگی پر از سلامتی، ورزش و نشاط بی‌انتها نصیبتان شده است.',
      requiredAffection: 80
    }
  ];

  return (
    <div id="endings-modal" className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-xl animate-fade-in select-none text-white">
      <div className="relative w-full max-w-4xl bg-black/40 backdrop-blur-2xl border border-white/20 rounded-3xl overflow-hidden shadow-2xl max-h-[92vh] flex flex-col">
        
        {/* Header */}
        <div className="p-4 sm:p-6 bg-white/10 backdrop-blur-md border-b border-white/15 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-amber-400/20 border border-amber-300/40 text-amber-300">
              <Crown size={24} />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-black text-white">تالار سرنوشت و پایان‌های داستانی</h2>
              <p className="text-xs text-white/70">با عمیق‌تر کردن رابطه با هر شخصیت به پایان اختصاصی و آینده مشترک با او برسید.</p>
            </div>
          </div>

          <button
            onClick={() => {
              audioManager.playClick();
              onClose();
            }}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Endings Grid */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-4 flex-1">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ALL_ENDINGS.map((ending) => {
              const char = characters.find(c => c.id === ending.characterId);
              const currentAffection = char?.affection || 0;
              const isEligible = currentAffection >= ending.requiredAffection;
              const isUnlocked = unlockedEndings.includes(ending.id);

              return (
                <div
                  key={ending.id}
                  className={`rounded-3xl border overflow-hidden transition-all flex flex-col justify-between backdrop-blur-md ${
                    isUnlocked
                      ? 'bg-white/15 border-amber-400/50 shadow-xl'
                      : isEligible
                        ? 'bg-white/10 border-pink-400/50 shadow-lg'
                        : 'bg-white/5 border-white/10 opacity-60'
                  }`}
                >
                  <div className="relative h-36 w-full overflow-hidden">
                    <img
                      src={ending.bgImage}
                      alt={ending.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover brightness-[0.6]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    
                    {char && (
                      <div className="absolute bottom-3 right-3 flex items-center gap-2 bg-black/40 backdrop-blur-md py-1 px-3 rounded-full border border-pink-400/50">
                        <img
                          src={char.avatarUrl}
                          alt={char.name}
                          referrerPolicy="no-referrer"
                          className="w-6 h-6 rounded-full object-cover ring-1 ring-pink-400"
                        />
                        <span className="text-xs font-bold text-white">{char.name}</span>
                      </div>
                    )}
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-sm font-bold text-white mb-1">{ending.title}</h3>
                      <p className="text-xs text-white/75 leading-relaxed">{ending.synopsis}</p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
                      <span className="text-[11px] text-pink-300 font-bold">
                        میزان علاقه فعلی: {toPersianDigits(currentAffection)}% (نیاز به {toPersianDigits(ending.requiredAffection)}%)
                      </span>

                      {isUnlocked ? (
                        <span className="flex items-center gap-1 text-xs font-bold text-amber-300 bg-amber-400/20 px-3 py-1 rounded-xl border border-amber-300/40 backdrop-blur-sm">
                          <CheckCircle2 size={13} />
                          <span>تکمیل شده</span>
                        </span>
                      ) : (
                        <button
                          disabled={!isEligible}
                          onClick={() => {
                            audioManager.playFanfare();
                            confetti({
                              particleCount: 120,
                              spread: 90,
                              origin: { y: 0.5 }
                            });
                            onTriggerEnding(ending.id);
                          }}
                          className={`py-1.5 px-4 rounded-xl text-xs font-bold transition-all backdrop-blur-sm ${
                            isEligible
                              ? 'bg-pink-500/40 hover:bg-pink-500/60 border border-pink-400/50 text-white shadow-md hover:scale-105'
                              : 'bg-white/5 border border-white/10 text-white/30 cursor-not-allowed'
                          }`}
                        >
                          {isEligible ? 'رسیدن به این پایان' : 'قفل است'}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
};
