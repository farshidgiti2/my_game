import React from 'react';
import { 
  Building2, 
  Home, 
  Heart, 
  Smartphone, 
  ShoppingBag, 
  Trophy, 
  Volume2, 
  VolumeX, 
  Save, 
  Settings, 
  Sparkles, 
  Zap, 
  User
} from 'lucide-react';
import { PlayerStats, TimeOfDay } from '../types';
import { formatMoney, getTimeOfDayLabel, toPersianDigits } from '../utils/persian';
import { audioManager } from '../utils/audio';

interface NavigationProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  playerStats: PlayerStats;
  unreadMessagesCount: number;
  unclaimedMissionsCount: number;
  onOpenPhone: () => void;
  onOpenSaveLoad: () => void;
  onOpenSettings: () => void;
  onOpenCustomizer: () => void;
  isMuted: boolean;
  onToggleMute: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({
  activeTab,
  setActiveTab,
  playerStats,
  unreadMessagesCount,
  unclaimedMissionsCount,
  onOpenPhone,
  onOpenSaveLoad,
  onOpenSettings,
  onOpenCustomizer,
  isMuted,
  onToggleMute
}) => {
  const timeInfo = getTimeOfDayLabel(playerStats.timeOfDay);

  const navItems = [
    { id: 'city', label: 'نقشه شهر', icon: Building2, color: 'text-indigo-400' },
    { id: 'apartment', label: 'خانه و کمد', icon: Home, color: 'text-amber-400' },
    { id: 'romance', label: 'روابط و قرارها', icon: Heart, color: 'text-rose-400', badge: undefined },
    { id: 'phone', label: 'گوشی هوشمند', icon: Smartphone, color: 'text-cyan-400', badge: unreadMessagesCount },
    { id: 'shop', label: 'مرکز خرید', icon: ShoppingBag, color: 'text-purple-400' },
    { id: 'missions', label: 'مأموریت‌ها', icon: Trophy, color: 'text-yellow-400', badge: unclaimedMissionsCount }
  ];

  return (
    <>
      {/* Top Header / Status Bar */}
      <header id="top-status-bar" className="sticky top-0 z-40 bg-black/40 backdrop-blur-2xl border-b border-white/10 px-3 sm:px-6 pt-[max(0.5rem,env(safe-area-inset-top))] pb-2.5 shadow-lg shadow-black/20">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          
          {/* Left: Player Profile & Quick Customizer Button */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              id="btn-player-avatar"
              onClick={() => {
                audioManager.playClick();
                onOpenCustomizer();
              }}
              className="flex items-center gap-2 bg-white/10 hover:bg-white/20 active:scale-95 border border-white/20 rounded-full py-1 px-2.5 sm:px-4 transition-all shadow-sm backdrop-blur-md group min-h-[44px]"
              title="تغییر ظاهر و استایل شخصیت"
            >
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-tr from-pink-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold ring-2 ring-pink-400/50 group-hover:scale-105 transition-transform">
                <User size={16} />
              </div>
              <div className="text-right">
                <span className="text-xs sm:text-sm font-bold text-white block leading-tight">{playerStats.name}</span>
                <span className="text-[10px] text-pink-300 font-medium">کاریزما: {toPersianDigits(playerStats.charisma)}</span>
              </div>
            </button>

            {/* Time & Day Badge */}
            <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border border-white/20 bg-white/10 backdrop-blur-md shadow-sm min-h-[40px]`}>
              <span>{timeInfo.icon}</span>
              <span className={`hidden sm:inline ${timeInfo.color} font-semibold`}>{timeInfo.label}</span>
              <span className="text-white/90 font-bold">روز {toPersianDigits(playerStats.day)}</span>
            </div>
          </div>

          {/* Center: Money & Energy */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Money */}
            <div id="status-money" className="flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-3 py-1.5 rounded-full shadow-sm min-h-[40px]">
              <span className="text-xs sm:text-sm text-white/70">پول:</span>
              <span className="text-xs sm:text-sm font-black text-yellow-400 text-glow-gold tracking-wide">
                {formatMoney(playerStats.money)}
              </span>
            </div>

            {/* Energy Bar */}
            <div id="status-energy" className="flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-3 py-1.5 rounded-full shadow-sm min-h-[40px]">
              <span className="text-xs sm:text-sm text-white/70 hidden sm:inline">انرژی:</span>
              <Zap size={14} className="text-emerald-400 fill-emerald-400 sm:hidden" />
              <div className="w-14 sm:w-24 bg-black/40 rounded-full h-2 overflow-hidden border border-white/15">
                <div 
                  className="h-full bg-gradient-to-r from-emerald-400 to-teal-300 transition-all duration-300 rounded-full"
                  style={{ width: `${Math.min(100, Math.max(0, (playerStats.energy / playerStats.maxEnergy) * 100))}%` }}
                />
              </div>
              <span className="text-[10px] sm:text-xs font-bold text-emerald-300">
                {toPersianDigits(playerStats.energy)}%
              </span>
            </div>
          </div>

          {/* Right: Sound, Save, Settings */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              id="btn-toggle-sound"
              onClick={() => {
                audioManager.playClick();
                onToggleMute();
              }}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 active:scale-95 text-white/90 hover:text-white border border-white/20 flex items-center justify-center transition-all backdrop-blur-md shadow-sm"
              title={isMuted ? 'فعال کردن صدا' : 'قطع صدا'}
            >
              {isMuted ? <VolumeX size={17} className="text-pink-400" /> : <Volume2 size={17} className="text-emerald-400" />}
            </button>

            <button
              id="btn-open-save"
              onClick={() => {
                audioManager.playClick();
                onOpenSaveLoad();
              }}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 active:scale-95 text-white/90 hover:text-white border border-white/20 flex items-center justify-center transition-all backdrop-blur-md shadow-sm"
              title="ذخیره و بارگذاری بازی"
            >
              <Save size={17} />
            </button>

            <button
              id="btn-open-settings"
              onClick={() => {
                audioManager.playClick();
                onOpenSettings();
              }}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 active:scale-95 text-white/90 hover:text-white border border-white/20 flex items-center justify-center transition-all backdrop-blur-md shadow-sm"
              title="تنظیمات و راهنما"
            >
              <Settings size={17} />
            </button>
          </div>

        </div>
      </header>

      {/* Bottom Mobile Navigation Bar */}
      <nav id="bottom-navigation-bar" className="fixed bottom-0 left-0 right-0 z-40 bg-black/40 backdrop-blur-2xl border-t border-white/15 px-2 pt-2 pb-[max(0.6rem,env(safe-area-inset-bottom))] shadow-2xl">
        <div className="max-w-md mx-auto grid grid-cols-6 gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                id={`nav-tab-${item.id}`}
                onClick={() => {
                  audioManager.playClick();
                  if (item.id === 'phone') {
                    onOpenPhone();
                  } else {
                    setActiveTab(item.id);
                  }
                }}
                className={`relative flex flex-col items-center justify-center py-2 px-0.5 rounded-2xl transition-all duration-200 backdrop-blur-sm min-h-[48px] active:scale-95 ${
                  isActive 
                    ? 'bg-pink-500/35 text-pink-200 font-bold border border-pink-400/50 shadow-lg shadow-pink-500/20 scale-[1.02]' 
                    : 'text-white/70 hover:text-white hover:bg-white/10 border border-transparent'
                }`}
              >
                <div className="relative">
                  <Icon size={19} className={isActive ? 'text-pink-300 scale-110' : item.color} />
                  {item.badge !== undefined && item.badge > 0 && (
                    <span className="absolute -top-1.5 -right-2 bg-pink-500 text-white text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center animate-pulse shadow-md border border-white/40">
                      {toPersianDigits(item.badge)}
                    </span>
                  )}
                </div>
                <span className="text-[9.5px] sm:text-[10px] mt-1 tracking-tight truncate w-full text-center">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};
