import React, { useState } from 'react';
import { 
  User, 
  Sparkles, 
  Shirt, 
  Watch, 
  Smile, 
  Save, 
  X, 
  Check,
  Palette
} from 'lucide-react';
import { PlayerStats } from '../types';
import { SHOP_ITEMS } from '../data/shopItems';
import { toPersianDigits } from '../utils/persian';
import { audioManager } from '../utils/audio';

interface CharacterCustomizerProps {
  playerStats: PlayerStats;
  onSaveAvatar: (newStats: Partial<PlayerStats>) => void;
  onClose: () => void;
}

export const CharacterCustomizer: React.FC<CharacterCustomizerProps> = ({
  playerStats,
  onSaveAvatar,
  onClose
}) => {
  const [name, setName] = useState(playerStats.name);
  const [hairStyle, setHairStyle] = useState(playerStats.avatar.hairStyle);
  const [hairColor, setHairColor] = useState(playerStats.avatar.hairColor);
  const [facialHair, setFacialHair] = useState(playerStats.avatar.facialHair);
  const [skinTone, setSkinTone] = useState(playerStats.avatar.skinTone);
  const [outfitId, setOutfitId] = useState(playerStats.avatar.outfitId);
  const [accessoryId, setAccessoryId] = useState(playerStats.avatar.accessoryId);
  const [cologneId, setCologneId] = useState(playerStats.avatar.cologneId);

  const ownedClothes = SHOP_ITEMS.filter(
    item => item.category === 'clothing' && (playerStats.inventory.clothes.includes(item.id) || item.id === 'outfit_smart_casual')
  );

  const ownedAccessories = SHOP_ITEMS.filter(
    item => item.category === 'accessory' && playerStats.inventory.accessories.includes(item.id)
  );

  const hairStyles = [
    { id: 'short_modern', label: 'کوتاه مدرن فید' },
    { id: 'classic_side', label: 'کلاسیک شانه به بغل' },
    { id: 'wavy_messy', label: 'موج‌دار آرتیستیک' },
    { id: 'undercut', label: 'اندرکات فشن' }
  ];

  const hairColors = [
    { id: 'black', label: 'مشکی طبیعی', color: '#1e293b' },
    { id: 'dark_brown', label: 'قهوه‌ای تیره', color: '#451a03' },
    { id: 'chestnut', label: 'بلوطی گرم', color: '#78350f' },
    { id: 'platinum', label: 'پلاتینی خاکستری', color: '#94a3b8' }
  ];

  const facialHairs = [
    { id: 'clean', label: 'اصلاح کامل (تراشیده)' },
    { id: 'stubble', label: 'ته‌ریش جذاب و مردانه' },
    { id: 'full_beard', label: 'ریش پروفسوری مرتب' },
    { id: 'goatee', label: 'ریش بزی کلاسیک' }
  ];

  const skinTones = [
    { id: 'fair', label: 'روشن', color: '#fed7aa' },
    { id: 'medium', label: 'گندمی طبیعی', color: '#fcd34d' },
    { id: 'olive', label: 'برنزه شیک', color: '#f59e0b' },
    { id: 'dark', label: 'سبزه جذاب', color: '#b45309' }
  ];

  const handleSave = () => {
    audioManager.playFanfare();
    onSaveAvatar({
      name: name.trim() || 'آریا',
      avatar: {
        skinTone,
        hairStyle,
        hairColor,
        facialHair,
        outfitId,
        accessoryId,
        cologneId
      }
    });
    onClose();
  };

  return (
    <div id="character-customizer-modal" className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-xl animate-fade-in select-none text-white">
      <div className="relative w-full max-w-3xl bg-black/40 backdrop-blur-2xl border border-white/20 rounded-3xl overflow-hidden shadow-2xl max-h-[92vh] flex flex-col">
        
        {/* Header */}
        <div className="p-4 sm:p-5 bg-white/10 backdrop-blur-md border-b border-white/15 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-pink-500/20 border border-pink-400/40 text-pink-300">
              <User size={22} />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-black text-white">سفارشی‌سازی چهره و استایل شخصیت</h2>
              <p className="text-xs text-white/70">نام، مدل مو، ریش، استایل لباس و اکسسوری‌های مردانه را انتخاب کنید.</p>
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

        {/* Body Content */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-5">
          
          {/* Name Input & Quick Stats Display */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white/8 backdrop-blur-md p-4 rounded-3xl border border-white/15">
            <div>
              <label className="text-xs font-bold text-pink-300 block mb-1.5">نام شخصیت شما:</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="مثلاً: آریا، سام، بردیا..."
                className="w-full bg-black/40 border border-white/20 rounded-2xl px-3 py-2 text-sm text-white focus:outline-none focus:border-pink-400 font-bold"
              />
            </div>

            <div className="flex items-center justify-around text-center">
              <div>
                <span className="text-[10px] text-white/60 block">کاریزما</span>
                <span className="text-sm font-black text-pink-300">{toPersianDigits(playerStats.charisma)}</span>
              </div>
              <div>
                <span className="text-[10px] text-white/60 block">شیک‌پوشی</span>
                <span className="text-sm font-black text-indigo-300">{toPersianDigits(playerStats.fashion)}</span>
              </div>
              <div>
                <span className="text-[10px] text-white/60 block">هوش</span>
                <span className="text-sm font-black text-cyan-300">{toPersianDigits(playerStats.intellect)}</span>
              </div>
              <div>
                <span className="text-[10px] text-white/60 block">فیتنس</span>
                <span className="text-sm font-black text-emerald-300">{toPersianDigits(playerStats.fitness)}</span>
              </div>
            </div>
          </div>

          {/* Hair Style */}
          <div>
            <label className="text-xs font-bold text-white/90 block mb-2">مدل مو:</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {hairStyles.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    audioManager.playClick();
                    setHairStyle(item.id);
                  }}
                  className={`p-2.5 rounded-2xl border text-xs font-medium transition-all backdrop-blur-sm ${
                    hairStyle === item.id
                      ? 'bg-pink-500/40 border-pink-400 text-white font-bold shadow-md'
                      : 'bg-white/8 border-white/15 text-white/70 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Hair Color */}
          <div>
            <label className="text-xs font-bold text-white/90 block mb-2">رنگ مو:</label>
            <div className="flex items-center gap-3">
              {hairColors.map((color) => (
                <button
                  key={color.id}
                  onClick={() => {
                    audioManager.playClick();
                    setHairColor(color.id);
                  }}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-2xl border text-xs font-medium transition-all backdrop-blur-sm ${
                    hairColor === color.id
                      ? 'bg-pink-500/40 border-pink-400 text-white font-bold'
                      : 'bg-white/8 border-white/15 text-white/70 hover:text-white'
                  }`}
                >
                  <span className="w-3.5 h-3.5 rounded-full border border-white/40" style={{ backgroundColor: color.color }} />
                  <span>{color.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Facial Hair */}
          <div>
            <label className="text-xs font-bold text-white/90 block mb-2">ریش و ظاهر صورت:</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {facialHairs.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    audioManager.playClick();
                    setFacialHair(item.id);
                  }}
                  className={`p-2.5 rounded-2xl border text-xs font-medium transition-all backdrop-blur-sm ${
                    facialHair === item.id
                      ? 'bg-pink-500/40 border-pink-400 text-white font-bold shadow-md'
                      : 'bg-white/8 border-white/15 text-white/70 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Clothing Outfits */}
          <div>
            <label className="text-xs font-bold text-white/90 block mb-2">کت و شلوار / استایل لباس بر تن:</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {ownedClothes.map((cloth) => (
                <button
                  key={cloth.id}
                  onClick={() => {
                    audioManager.playClick();
                    setOutfitId(cloth.id);
                  }}
                  className={`p-3 rounded-2xl border text-right transition-all flex items-center justify-between backdrop-blur-sm ${
                    outfitId === cloth.id
                      ? 'bg-pink-500/40 border-pink-400 text-white font-bold'
                      : 'bg-white/8 border-white/15 text-white/70 hover:border-white/30'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Shirt size={16} className="text-indigo-300" />
                    <span className="text-xs">{cloth.name}</span>
                  </div>
                  {outfitId === cloth.id && <Check size={16} className="text-pink-300" />}
                </button>
              ))}
            </div>
          </div>

          {/* Accessories */}
          {ownedAccessories.length > 0 && (
            <div>
              <label className="text-xs font-bold text-white/90 block mb-2">ساعت مچی و ادکلن فعال:</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {ownedAccessories.map((acc) => (
                  <button
                    key={acc.id}
                    onClick={() => {
                      audioManager.playClick();
                      setAccessoryId(acc.id);
                    }}
                    className={`p-3 rounded-2xl border text-right transition-all flex items-center justify-between backdrop-blur-sm ${
                      accessoryId === acc.id
                        ? 'bg-amber-500/40 border-amber-400 text-white font-bold'
                        : 'bg-white/8 border-white/15 text-white/70 hover:border-white/30'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <Watch size={16} className="text-amber-300" />
                      <span className="text-xs">{acc.name}</span>
                    </div>
                    {accessoryId === acc.id && <Check size={16} className="text-amber-300" />}
                  </button>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Footer Save */}
        <div className="p-4 bg-white/5 border-t border-white/15 flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="py-2.5 px-5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-bold transition-colors"
          >
            انصراف
          </button>

          <button
            onClick={handleSave}
            className="py-2.5 px-6 rounded-2xl bg-pink-500/40 hover:bg-pink-500/60 border border-pink-400/50 text-white text-xs font-bold flex items-center gap-2 shadow-lg transition-transform hover:scale-105"
          >
            <Save size={16} />
            <span>ذخیره تغییرات استایل</span>
          </button>
        </div>

      </div>
    </div>
  );
};
