import React, { useState } from 'react';
import { 
  Home, 
  Bed, 
  Sun, 
  Music, 
  Coffee, 
  Sparkles, 
  Moon, 
  Users, 
  Heart, 
  Zap, 
  Shirt, 
  Award,
  Flame,
  Check
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { PlayerStats, RomanticCharacter, ShopItem } from '../types';
import { formatMoney, toPersianDigits } from '../utils/persian';
import { audioManager } from '../utils/audio';

interface ApartmentViewProps {
  playerStats: PlayerStats;
  characters: RomanticCharacter[];
  furnitureItems: ShopItem[];
  onSleepAndAdvanceTime: () => void;
  onUpgradeApartment: (tier: 'loft' | 'luxury_penthouse', cost: number) => void;
  onInvitePartnerOver: (characterId: string, activityType: 'dinner' | 'movie' | 'cuddle') => void;
  onOpenCustomizer: () => void;
  onOpenShop: () => void;
}

export const ApartmentView: React.FC<ApartmentViewProps> = ({
  playerStats,
  characters,
  furnitureItems,
  onSleepAndAdvanceTime,
  onUpgradeApartment,
  onInvitePartnerOver,
  onOpenCustomizer,
  onOpenShop
}) => {
  const [selectedInviteCharId, setSelectedInviteCharId] = useState<string | null>(null);
  const [inviteActivity, setInviteActivity] = useState<'dinner' | 'movie' | 'cuddle'>('dinner');

  const datingPartners = characters.filter(c => c.affection >= 30);

  const getApartmentDetails = () => {
    switch (playerStats.apartmentTier) {
      case 'studio':
        return {
          title: 'سوئیت مدرن مرکز شهر',
          bgImage: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
          description: 'سوئیتی دنج و صمیمی با پنجره‌های بزرگ رو به خیابان‌های نورانی شهر.',
          nextTier: 'loft' as const,
          upgradeCost: 5000000,
          upgradeTitle: 'ارتقا به لافت دوبلکس مدرن'
        };
      case 'loft':
        return {
          title: 'لافت دوبلکس معماری مدرن',
          bgImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
          description: 'فضایی بسیار باز، سقف‌های بلند بتنی، نورپردازی خطی و دیزاین مینیمال اروپایی.',
          nextTier: 'luxury_penthouse' as const,
          upgradeCost: 15000000,
          upgradeTitle: 'ارتقا به پنت‌هاوس لوکس روف‌تاپ'
        };
      case 'luxury_penthouse':
        return {
          title: 'پنت‌هاوس مجلل آسمان با روف‌گاردن و جکوزی',
          bgImage: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
          description: 'اوج شکوه، منظره ۳۶۰ درجه کلان‌شهر، بالکن بزرگ شیشه‌ای و نهایت پرستیژ و راحتی.',
          nextTier: null,
          upgradeCost: 0,
          upgradeTitle: 'بالاترین سطح اقامتگاه'
        };
    }
  };

  const currentApt = getApartmentDetails();
  const ownedFurniture = furnitureItems.filter(f => playerStats.inventory.furniture.includes(f.id));

  return (
    <div id="apartment-view-container" className="min-h-[calc(100vh-120px)] pb-24 pt-4 px-3 sm:px-6 max-w-7xl mx-auto space-y-6 text-white">
      
      {/* Apartment Header Stage */}
      <div className="relative rounded-3xl overflow-hidden border border-white/20 shadow-2xl h-64 sm:h-80 flex flex-col justify-between p-5 sm:p-7 bg-black/40 backdrop-blur-2xl">
        <img
          src={currentApt.bgImage}
          alt={currentApt.title}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover brightness-[0.45] contrast-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/30" />

        {/* Top Badges */}
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md py-1.5 px-4 rounded-full border border-white/20 shadow-lg">
            <Home size={16} className="text-pink-300" />
            <span className="text-xs font-bold text-white">{currentApt.title}</span>
          </div>

          <button
            onClick={() => {
              audioManager.playClick();
              onOpenCustomizer();
            }}
            className="flex items-center gap-1.5 bg-white/10 hover:bg-white/20 backdrop-blur-md py-1.5 px-4 rounded-full border border-white/20 text-xs font-bold text-white transition-all shadow-md"
          >
            <Shirt size={15} className="text-pink-300" />
            <span>کمد لباس و استایل</span>
          </button>
        </div>

        {/* Bottom Banner Actions */}
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-xl">
            <h1 className="text-2xl sm:text-3xl font-black text-white">{currentApt.title}</h1>
            <p className="text-xs sm:text-sm text-white/80 mt-1 leading-relaxed">{currentApt.description}</p>
          </div>

          {/* Sleep & Rest Primary Action */}
          <button
            id="btn-sleep-home"
            onClick={() => {
              audioManager.playSleepRest();
              onSleepAndAdvanceTime();
            }}
            className="flex items-center justify-center gap-2 bg-pink-500/35 hover:bg-pink-500/50 border border-pink-400/40 text-white font-black text-xs sm:text-sm py-3 px-6 rounded-2xl shadow-xl shadow-pink-500/20 backdrop-blur-md transition-all hover:scale-105"
          >
            <Moon size={18} className="text-pink-200" />
            <span>خواب و ریکاوری انرژی (۱۰۰٪)</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Furniture Decor & Invite Partner */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Installed Furniture & Room Upgrades */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <Sparkles size={18} className="text-pink-300" />
              <span>وسایل، دکوراسیون و امکانات رفاهی خانه:</span>
            </h2>

            <button
              onClick={() => {
                audioManager.playClick();
                onOpenShop();
              }}
              className="text-xs font-bold text-pink-300 hover:text-pink-200 hover:underline"
            >
              خرید مبلمان جدید از فروشگاه ←
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {furnitureItems.map((furn) => {
              const isOwned = playerStats.inventory.furniture.includes(furn.id);

              return (
                <div
                  key={furn.id}
                  className={`p-4 rounded-3xl border backdrop-blur-md transition-all ${
                    isOwned
                      ? 'bg-white/10 border-white/20 shadow-md'
                      : 'bg-white/5 border-white/5 opacity-50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="p-2 rounded-2xl bg-white/10 text-pink-300 border border-white/15">
                        <Sparkles size={16} />
                      </div>
                      <h4 className="text-xs sm:text-sm font-bold text-white">{furn.name}</h4>
                    </div>
                    {isOwned ? (
                      <span className="flex items-center gap-1 text-[10px] text-emerald-300 font-bold bg-emerald-500/20 px-2 py-0.5 rounded-lg border border-emerald-400/40">
                        <Check size={11} />
                        <span>نصب شده</span>
                      </span>
                    ) : (
                      <span className="text-[10px] text-white/50">موجود در فروشگاه</span>
                    )}
                  </div>
                  <p className="text-xs text-white/70 leading-relaxed">{furn.description}</p>
                </div>
              );
            })}
          </div>

          {/* Upgrade Tier Banner */}
          {currentApt.nextTier && (
            <div className="p-5 rounded-3xl bg-white/10 backdrop-blur-xl border border-amber-400/40 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
              <div>
                <h3 className="text-sm sm:text-base font-bold text-white">{currentApt.upgradeTitle}</h3>
                <p className="text-xs text-white/80 mt-0.5">
                  ارتقا باعث افزایش فضا و جذابیت دعوت معشوق به پنت‌هاوس می‌شود.
                </p>
                <span className="text-xs font-bold text-amber-300 mt-1 block">
                  هزینه ارتقا: {formatMoney(currentApt.upgradeCost)}
                </span>
              </div>

              <button
                disabled={playerStats.money < currentApt.upgradeCost}
                onClick={() => {
                  audioManager.playFanfare();
                  onUpgradeApartment(currentApt.nextTier!, currentApt.upgradeCost);
                }}
                className={`py-2.5 px-5 rounded-2xl text-xs font-bold transition-all shrink-0 backdrop-blur-md ${
                  playerStats.money >= currentApt.upgradeCost
                    ? 'bg-amber-400/80 hover:bg-amber-400 border border-amber-300/80 text-black font-black shadow-lg shadow-amber-500/20 hover:scale-105'
                    : 'bg-white/5 border border-white/10 text-white/40 cursor-not-allowed'
                }`}
              >
                ارتقای خانه
              </button>
            </div>
          )}
        </div>

        {/* Right Col: Invite Partner Over for Cozy Home Date */}
        <div className="p-5 rounded-3xl bg-black/40 backdrop-blur-2xl border border-white/20 shadow-2xl space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-pink-300 text-sm font-bold mb-1">
              <Heart size={18} className="fill-pink-400 text-pink-400" />
              <span>دعوت معشوق به خانه (خلوت دونفره)</span>
            </div>
            <p className="text-xs text-white/75 leading-relaxed">
              پارتنرتان را برای یک شب آرامش‌بخش، شام دست‌پخت خودتان یا تماشای فیلم در بالکن دعوت کنید.
            </p>

            {/* Select Character */}
            <div className="mt-4 space-y-2">
              <label className="text-xs font-bold text-white/80 block">انتخاب همراه:</label>
              {datingPartners.length === 0 ? (
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-center text-xs text-white/60">
                  برای دعوت به خانه، ابتدا با یکی از دختران شهر حداقل به سطح علاقه ۳۰٪ برسید.
                </div>
              ) : (
                <div className="space-y-2">
                  {datingPartners.map(c => (
                    <button
                      key={c.id}
                      onClick={() => {
                        audioManager.playClick();
                        setSelectedInviteCharId(c.id);
                      }}
                      className={`w-full p-3 rounded-2xl border flex items-center justify-between text-xs transition-all backdrop-blur-md ${
                        selectedInviteCharId === c.id
                          ? 'bg-pink-500/35 border-pink-400/60 text-white font-bold'
                          : 'bg-white/8 border-white/15 text-white/80 hover:bg-white/12'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <img
                          src={c.avatarUrl}
                          alt={c.name}
                          referrerPolicy="no-referrer"
                          className="w-8 h-8 rounded-full object-cover ring-2 ring-pink-400"
                        />
                        <span>{c.name}</span>
                      </div>
                      <span className="text-[11px] text-pink-200">علاقه: {toPersianDigits(c.affection)}%</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Activity Type Selector */}
            {selectedInviteCharId && (
              <div className="mt-4 space-y-2">
                <label className="text-xs font-bold text-white/80 block">برنامه شب دونفره:</label>
                <div className="grid grid-cols-3 gap-1.5 text-[11px]">
                  <button
                    onClick={() => setInviteActivity('dinner')}
                    className={`py-2 px-1 rounded-xl border font-bold transition-all backdrop-blur-sm ${
                      inviteActivity === 'dinner' ? 'bg-pink-500/40 border-pink-400/60 text-white' : 'bg-white/8 border-white/15 text-white/70 hover:text-white'
                    }`}
                  >
                    شام رمانتیک
                  </button>
                  <button
                    onClick={() => setInviteActivity('movie')}
                    className={`py-2 px-1 rounded-xl border font-bold transition-all backdrop-blur-sm ${
                      inviteActivity === 'movie' ? 'bg-pink-500/40 border-pink-400/60 text-white' : 'bg-white/8 border-white/15 text-white/70 hover:text-white'
                    }`}
                  >
                    تماشای فیلم
                  </button>
                  <button
                    onClick={() => setInviteActivity('cuddle')}
                    className={`py-2 px-1 rounded-xl border font-bold transition-all backdrop-blur-sm ${
                      inviteActivity === 'cuddle' ? 'bg-pink-500/40 border-pink-400/60 text-white' : 'bg-white/8 border-white/15 text-white/70 hover:text-white'
                    }`}
                  >
                    خلوت در بالکن
                  </button>
                </div>
              </div>
            )}
          </div>

          <button
            disabled={!selectedInviteCharId || playerStats.energy < 25}
            onClick={() => {
              if (selectedInviteCharId) {
                audioManager.playHeartSound();
                onInvitePartnerOver(selectedInviteCharId, inviteActivity);
              }
            }}
            className={`w-full py-3 rounded-2xl font-bold text-xs sm:text-sm transition-all shadow-lg backdrop-blur-md ${
              selectedInviteCharId && playerStats.energy >= 25
                ? 'bg-pink-500/40 hover:bg-pink-500/60 border border-pink-400/50 text-white shadow-pink-500/20 hover:scale-[1.02]'
                : 'bg-white/5 border border-white/10 text-white/40 cursor-not-allowed'
            }`}
          >
            آغاز شب رمانتیک در خانه (مصرف ۲۵٪ انرژی)
          </button>
        </div>

      </div>

    </div>
  );
};
