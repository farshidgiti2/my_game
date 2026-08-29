import React, { useState } from 'react';
import { 
  Settings, 
  Volume2, 
  VolumeX, 
  BookOpen, 
  Sparkles, 
  RotateCcw, 
  X, 
  Heart, 
  Music,
  Sliders,
  Bell,
  Smartphone,
  Share2,
  PlusSquare,
  ShieldAlert,
  Coffee,
  Home,
  MessageSquare,
  Flame,
  Coins
} from 'lucide-react';
import { audioManager, BgmTrack } from '../utils/audio';

interface SettingsModalProps {
  isMuted: boolean;
  onToggleMute: () => void;
  onResetGame: () => void;
  onClose: () => void;
}

const toPersianDigits = (n: number | string): string => {
  const farsiDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return n.toString().replace(/\d/g, (x) => farsiDigits[parseInt(x, 10)]);
};

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isMuted,
  onToggleMute,
  onResetGame,
  onClose
}) => {
  const [musicVol, setMusicVol] = useState(() => Math.round(audioManager.getMusicVolume() * 100));
  const [sfxVol, setSfxVol] = useState(() => Math.round(audioManager.getSfxVolume() * 100));
  const [currentTrack, setCurrentTrack] = useState<BgmTrack>(() => audioManager.getCurrentTrack());
  const [confirmReset, setConfirmReset] = useState(false);

  const handleMusicChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value, 10);
    setMusicVol(val);
    audioManager.setMusicVolume(val / 100);
  };

  const handleSfxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value, 10);
    setSfxVol(val);
    audioManager.setSfxVolume(val / 100);
    audioManager.playClick();
  };

  const handleTrackChange = (track: BgmTrack) => {
    setCurrentTrack(track);
    audioManager.switchTrack(track, 600);
  };

  const TRACKS: { id: BgmTrack; name: string; desc: string; icon: React.ReactNode }[] = [
    { id: 'city', name: 'کافه و شهر تهران', desc: 'موسیقی ملایم جاز و الکتریک پیانو', icon: <Coffee size={14} className="text-amber-300" /> },
    { id: 'apartment', name: 'خانه و آرامش', desc: 'پیانو و پد آکوستیک بسیار آرامش‌بخش', icon: <Home size={14} className="text-cyan-300" /> },
    { id: 'date', name: 'قرار عاشقانه', desc: 'آکوردها و نغمه‌های رمانتیک و صمیمی', icon: <Flame size={14} className="text-pink-400" /> },
    { id: 'story', name: 'داستان و خاطرات', desc: 'تم روایی احساسی و سینمایی', icon: <Sparkles size={14} className="text-purple-300" /> },
    { id: 'phone', name: 'شبانه و گفتگو', desc: 'لو-فای آرام برای پیام و تماس', icon: <MessageSquare size={14} className="text-emerald-300" /> }
  ];

  return (
    <div id="settings-modal" className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-xl animate-fade-in select-none text-white safe-top safe-bottom safe-left safe-right">
      <div className="relative w-full max-w-xl bg-black/50 backdrop-blur-2xl border border-white/20 rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="p-4 sm:p-5 bg-white/10 backdrop-blur-md border-b border-white/15 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-white/10 border border-white/15 text-white">
              <Settings size={22} />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-black text-white">تنظیمات صدا و سیستم بازی</h2>
              <p className="text-xs text-white/70">مدیریت موسیقی پس‌زمینه، افکت‌های صوتی و نصب روی گوشی</p>
            </div>
          </div>

          <button
            onClick={() => {
              audioManager.playClick();
              onClose();
            }}
            className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 active:scale-95 border border-white/15 text-white transition-all min-h-[44px] min-w-[44px] flex items-center justify-center"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body Content */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 flex-1">
          
          {/* Audio Engine Master Controls */}
          <div className="p-4 rounded-3xl bg-white/8 backdrop-blur-md border border-white/15 space-y-4 shadow-md">
            <div className="flex items-center justify-between pb-2 border-b border-white/10">
              <div className="flex items-center gap-2">
                <Music size={18} className="text-pink-400" />
                <span className="text-sm font-bold text-white">سیستم صوتی و موسیقی بازی</span>
              </div>

              <button
                onClick={() => {
                  audioManager.playClick();
                  onToggleMute();
                }}
                className={`py-2 px-3.5 rounded-2xl text-xs font-bold transition-all backdrop-blur-sm flex items-center gap-1.5 min-h-[44px] active:scale-95 ${
                  isMuted ? 'bg-rose-500/30 border border-rose-400/50 text-rose-200' : 'bg-emerald-500/30 border border-emerald-400/50 text-emerald-200'
                }`}
              >
                {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                <span>{isMuted ? 'صدا کاملاً قطع است' : 'صدا فعال است'}</span>
              </button>
            </div>

            {/* Music Volume Slider */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-white/80 flex items-center gap-1.5">
                  <Music size={14} className="text-pink-300" />
                  <span>میزان بلندی موسیقی پس‌زمینه (BGM):</span>
                </span>
                <span className="font-bold text-pink-300">{toPersianDigits(musicVol)}٪</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={musicVol}
                onChange={handleMusicChange}
                disabled={isMuted}
                className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer accent-pink-400 disabled:opacity-40"
              />
            </div>

            {/* Sound Effects Volume Slider */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-white/80 flex items-center gap-1.5">
                  <Bell size={14} className="text-cyan-300" />
                  <span>میزان بلندی جلوه‌های صوتی (SFX):</span>
                </span>
                <span className="font-bold text-cyan-300">{toPersianDigits(sfxVol)}٪</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={sfxVol}
                onChange={handleSfxChange}
                disabled={isMuted}
                className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer accent-cyan-400 disabled:opacity-40"
              />
            </div>

            {/* Live SFX Tester Buttons */}
            <div className="pt-2 border-t border-white/10">
              <span className="text-[11px] text-white/60 block mb-2">آزمایش جلوه‌های صوتی (کلیک برای تست):</span>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => audioManager.playHeartSound()}
                  className="px-2.5 py-1.5 rounded-xl bg-pink-500/20 hover:bg-pink-500/35 border border-pink-400/30 text-pink-200 text-[11px] font-medium flex items-center gap-1 active:scale-95 transition-transform"
                >
                  <Heart size={12} className="fill-pink-400 text-pink-400" />
                  <span>علاقه و عشق</span>
                </button>

                <button
                  type="button"
                  onClick={() => audioManager.playCoinSound()}
                  className="px-2.5 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/35 border border-amber-400/30 text-amber-200 text-[11px] font-medium flex items-center gap-1 active:scale-95 transition-transform"
                >
                  <Coins size={12} className="text-amber-300" />
                  <span>سکه و خرید</span>
                </button>

                <button
                  type="button"
                  onClick={() => audioManager.playMessageSound()}
                  className="px-2.5 py-1.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/35 border border-emerald-400/30 text-emerald-200 text-[11px] font-medium flex items-center gap-1 active:scale-95 transition-transform"
                >
                  <MessageSquare size={12} className="text-emerald-300" />
                  <span>نوتیفیکیشن پیام</span>
                </button>

                <button
                  type="button"
                  onClick={() => audioManager.playFanfare()}
                  className="px-2.5 py-1.5 rounded-xl bg-purple-500/20 hover:bg-purple-500/35 border border-purple-400/30 text-purple-200 text-[11px] font-medium flex items-center gap-1 active:scale-95 transition-transform"
                >
                  <Sparkles size={12} className="text-purple-300" />
                  <span>پیروزی و پاداش</span>
                </button>
              </div>
            </div>

            {/* BGM Track Selector */}
            <div className="pt-2 border-t border-white/10">
              <span className="text-[11px] text-white/70 font-semibold block mb-2">انتخاب و تغییر دستی موسیقی در حال پخش:</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {TRACKS.map(t => (
                  <button
                    key={t.id}
                    onClick={() => handleTrackChange(t.id)}
                    className={`p-2.5 rounded-2xl border text-right transition-all flex items-start gap-2.5 backdrop-blur-sm active:scale-95 ${
                      currentTrack === t.id && !isMuted
                        ? 'bg-pink-500/30 border-pink-400/60 shadow-md ring-1 ring-pink-400/40'
                        : 'bg-white/5 border-white/10 hover:bg-white/15'
                    }`}
                  >
                    <div className="p-1.5 rounded-xl bg-black/40 mt-0.5">{t.icon}</div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-bold text-white flex items-center justify-between">
                        <span>{t.name}</span>
                        {currentTrack === t.id && !isMuted && (
                          <span className="text-[10px] text-pink-300 font-bold bg-pink-500/40 px-1.5 py-0.2 rounded-md">فعال</span>
                        )}
                      </div>
                      <p className="text-[10px] text-white/60 truncate mt-0.5">{t.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* iOS Direct Installation Guide */}
          <div className="p-4 rounded-3xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 backdrop-blur-md border border-indigo-400/30 space-y-3 shadow-lg">
            <div className="flex items-center gap-2 text-cyan-300 font-bold text-sm">
              <Smartphone size={18} />
              <span>راهنمای نصب مستقیم روی آیفون (iOS):</span>
            </div>
            
            <p className="text-xs text-white/85 leading-relaxed">
              این بازی برای کاربری فول‌استک روی سیستم‌عامل iOS و گوشی‌های آیفون بهینه‌سازی شده است و بدون نیاز به اپ‌استور می‌توانید آن را به عنوان یک برنامه نیتیو نصب کنید:
            </p>

            <div className="space-y-2 text-xs text-white/80 bg-black/30 p-3 rounded-2xl border border-white/10">
              <div className="flex items-start gap-2">
                <span className="bg-indigo-500/40 text-cyan-200 w-5 h-5 rounded-full flex items-center justify-center font-bold text-[11px] shrink-0 mt-0.5">۱</span>
                <span>در مرورگر سافاری (Safari) آیفون دکمه <strong>اشتراک‌گذاری (Share Icon <Share2 size={12} className="inline mx-0.5 text-cyan-300" />)</strong> را در پایین صفحه لمس کنید.</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="bg-indigo-500/40 text-cyan-200 w-5 h-5 rounded-full flex items-center justify-center font-bold text-[11px] shrink-0 mt-0.5">۲</span>
                <span>گزینه <strong>Add to Home Screen (افزودن به صفحه اصلی <PlusSquare size={12} className="inline mx-0.5 text-cyan-300" />)</strong> را انتخاب کرده و سپس روی <strong>Add</strong> بزنید.</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="bg-indigo-500/40 text-cyan-200 w-5 h-5 rounded-full flex items-center justify-center font-bold text-[11px] shrink-0 mt-0.5">۳</span>
                <span>آیکون بازی در کنار سایر اپلیکیشن‌های شما قرار گرفته و با تمام قابلیت‌های تمام‌صفحه و آفلاین و صداهای رمانتیک اجرا می‌شود.</span>
              </div>
            </div>
          </div>

          {/* Guide & Tips */}
          <div className="p-4 rounded-3xl bg-white/8 backdrop-blur-md border border-white/15 space-y-3 shadow-md">
            <h3 className="text-sm font-bold text-amber-300 flex items-center gap-2">
              <BookOpen size={16} />
              <span>نکات طلایی برای پیشرفت در بازی:</span>
            </h3>

            <ul className="text-xs text-white/80 space-y-2 leading-relaxed list-disc list-inside">
              <li><strong>مدیریت انرژی:</strong> کار کردن و قرارها انرژی مصرف می‌کنند. هر شب با مراجعه به خانه استراحت کنید تا انرژیتان ۱۰۰٪ شارژ شود.</li>
              <li><strong>سلیقه هدیه‌ها:</strong> هر دختر سلیقه منحصربه‌فردی دارد (مثلاً سارا شال حریر و عطر فرانسوی دوست دارد، نیلوفر کنسول گیمینگ و گجت). هدیه مورد علاقه باعث جهش شدید در میزان علاقه می‌شود.</li>
              <li><strong>پیام‌ها و تماس‌ها:</strong> گوشی خود را چک کنید و با انتخاب پاسخ‌های باوقار و محبت‌آمیز، حس اعتماد و کراش دوطرفه بسازید.</li>
              <li><strong>خرید لباس و ارتقای خانه:</strong> استایل شیک و پنت‌هاوس لوکس ضریب کاریزما و جذابیت شما را بالا می‌برد.</li>
            </ul>
          </div>

          {/* Reset Game Section */}
          <div className="p-4 rounded-3xl bg-rose-500/10 backdrop-blur-md border border-rose-400/30 shadow-md">
            <h4 className="text-xs font-bold text-rose-300 mb-1 flex items-center gap-1.5">
              <ShieldAlert size={14} />
              <span>شروع مجدد و ریست داستان</span>
            </h4>
            <p className="text-[11px] text-white/70 mb-3">
              با ریست کردن، پیشرفت ذخیره‌شده فعلی به روز اول و وضعیت اولیه بازمی‌گردد.
            </p>

            {confirmReset ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    onResetGame();
                    setConfirmReset(false);
                    onClose();
                  }}
                  className="py-2 px-4 bg-rose-500/80 hover:bg-rose-500 text-white rounded-2xl text-xs font-bold backdrop-blur-sm active:scale-95 min-h-[44px]"
                >
                  بله، بازی از نو شروع شود
                </button>
                <button
                  onClick={() => setConfirmReset(false)}
                  className="py-2 px-3.5 bg-white/10 text-white/80 rounded-2xl text-xs backdrop-blur-sm active:scale-95 min-h-[44px]"
                >
                  انصراف
                </button>
              </div>
            ) : (
              <button
                onClick={() => setConfirmReset(true)}
                className="py-2 px-3.5 bg-white/10 hover:bg-rose-500/30 border border-white/15 text-white/70 hover:text-rose-200 rounded-2xl text-xs flex items-center gap-1.5 transition-colors backdrop-blur-sm active:scale-95 min-h-[44px]"
              >
                <RotateCcw size={14} />
                <span>شروع دوباره بازی از اول</span>
              </button>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
