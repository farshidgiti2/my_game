import React, { useState } from 'react';
import { 
  ShoppingBag, 
  Shirt, 
  Watch, 
  Home, 
  Gift, 
  Heart, 
  Sparkles, 
  X, 
  Check, 
  Zap, 
  DollarSign,
  Award
} from 'lucide-react';
import { PlayerStats, ShopItem } from '../types';
import { SHOP_ITEMS } from '../data/shopItems';
import { formatMoney, toPersianDigits } from '../utils/persian';
import { audioManager } from '../utils/audio';

interface ShopModalProps {
  playerStats: PlayerStats;
  onBuyItem: (item: ShopItem) => void;
  onClose: () => void;
}

export const ShopModal: React.FC<ShopModalProps> = ({
  playerStats,
  onBuyItem,
  onClose
}) => {
  const [activeCategory, setActiveCategory] = useState<'clothing' | 'accessory' | 'furniture' | 'gift'>('clothing');

  const filteredItems = SHOP_ITEMS.filter(item => item.category === activeCategory);

  const isItemOwned = (item: ShopItem): boolean => {
    if (item.category === 'clothing') {
      return playerStats.inventory.clothes.includes(item.id);
    }
    if (item.category === 'accessory') {
      return playerStats.inventory.accessories.includes(item.id);
    }
    if (item.category === 'furniture') {
      return playerStats.inventory.furniture.includes(item.id);
    }
    return false;
  };

  const getOwnedGiftCount = (itemId: string): number => {
    return playerStats.inventory.gifts[itemId] || 0;
  };

  const categories = [
    { id: 'clothing' as const, label: 'لباس و استایل مردانه', icon: Shirt, color: 'text-indigo-400' },
    { id: 'accessory' as const, label: 'ساعت، عطر و اکسسوری', icon: Watch, color: 'text-amber-400' },
    { id: 'furniture' as const, label: 'مبلمان و دکوراسیون خانه', icon: Home, color: 'text-emerald-400' },
    { id: 'gift' as const, label: 'هدایای رمانتیک و جواهرات', icon: Gift, color: 'text-rose-400' }
  ];

  return (
    <div id="shop-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-xl animate-fade-in select-none text-white">
      <div className="relative w-full max-w-4xl bg-black/40 backdrop-blur-2xl border border-white/20 rounded-3xl overflow-hidden shadow-2xl max-h-[92vh] flex flex-col">
        
        {/* Shop Modal Header */}
        <div className="p-4 sm:p-6 bg-white/10 backdrop-blur-md border-b border-white/15 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-pink-500/25 border border-pink-400/40 text-pink-200">
              <ShoppingBag size={22} />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-black text-white">مرکز خرید و بوتیک مدرن پایتخت</h2>
              <p className="text-xs text-white/70">استایل خود را ارتقا دهید، دکوراسیون خانه را تجهیز کنید و برای قرارهای عاشقانه هدیه بخرید.</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Player Wallet */}
            <div className="bg-white/10 border border-amber-400/40 px-3.5 py-1.5 rounded-2xl backdrop-blur-md text-right">
              <span className="text-[10px] text-white/70 block">موجودی شما:</span>
              <span className="text-xs sm:text-sm font-black text-amber-300">{formatMoney(playerStats.money)}</span>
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
        </div>

        {/* Category Tabs */}
        <div className="p-3 bg-white/5 border-b border-white/10 flex items-center gap-2 overflow-x-auto">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.id;

            return (
              <button
                key={cat.id}
                onClick={() => {
                  audioManager.playClick();
                  setActiveCategory(cat.id);
                }}
                className={`flex items-center gap-2 py-2 px-3.5 rounded-2xl text-xs font-bold whitespace-nowrap transition-all backdrop-blur-md ${
                  isActive
                    ? 'bg-pink-500/40 border border-pink-400/60 text-white shadow-md'
                    : 'bg-white/8 border border-white/15 text-white/70 hover:text-white hover:bg-white/12'
                }`}
              >
                <Icon size={16} className={isActive ? 'text-white' : cat.color} />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Items Grid */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
          {filteredItems.map((item) => {
            const owned = isItemOwned(item);
            const giftCount = item.category === 'gift' ? getOwnedGiftCount(item.id) : 0;
            const canAfford = playerStats.money >= item.price;

            return (
              <div
                key={item.id}
                className={`p-4 rounded-3xl border backdrop-blur-md transition-all flex flex-col justify-between shadow-lg ${
                  owned 
                    ? 'bg-white/5 border-emerald-400/30'
                    : 'bg-white/8 border-white/15 hover:border-white/30 hover:bg-white/12'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2.5 rounded-2xl bg-white/10 border border-white/15 text-amber-300 backdrop-blur-sm">
                        <Sparkles size={17} />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-white">{item.name}</h3>
                        <span className="text-xs font-bold text-amber-300">{formatMoney(item.price)}</span>
                      </div>
                    </div>

                    {owned ? (
                      <span className="flex items-center gap-1 text-[10px] text-emerald-300 font-bold bg-emerald-500/20 px-2 py-1 rounded-xl border border-emerald-400/40 backdrop-blur-sm">
                        <Check size={11} />
                        <span>خریداری شده</span>
                      </span>
                    ) : giftCount > 0 ? (
                      <span className="text-[10px] text-pink-200 font-bold bg-pink-500/25 px-2 py-1 rounded-xl border border-pink-400/40 backdrop-blur-sm">
                        {toPersianDigits(giftCount)} عدد در کوله
                      </span>
                    ) : null}
                  </div>

                  <p className="text-xs text-white/70 leading-relaxed mt-1">{item.description}</p>

                  {/* Buffs preview */}
                  {item.buffs && (
                    <div className="flex flex-wrap gap-2 mt-3 text-[10px] font-bold">
                      {item.buffs.charisma && (
                        <span className="text-pink-200 bg-pink-500/20 px-2 py-0.5 rounded-lg border border-pink-400/30">
                          +{toPersianDigits(item.buffs.charisma)} کاریزما
                        </span>
                      )}
                      {item.buffs.fashion && (
                        <span className="text-indigo-200 bg-indigo-500/20 px-2 py-0.5 rounded-lg border border-indigo-400/30">
                          +{toPersianDigits(item.buffs.fashion)} شیک‌پوشی
                        </span>
                      )}
                      {item.buffs.intellect && (
                        <span className="text-cyan-200 bg-cyan-500/20 px-2 py-0.5 rounded-lg border border-cyan-400/30">
                          +{toPersianDigits(item.buffs.intellect)} هوش
                        </span>
                      )}
                    </div>
                  )}
                </div>

                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
                  <span className="text-[11px] text-white/60">
                    {item.category === 'gift' ? 'قابلیت اهدای مجدد در قرارها' : 'مالکیت دائمی'}
                  </span>

                  <button
                    disabled={owned || !canAfford}
                    onClick={() => {
                      audioManager.playCoinSound();
                      onBuyItem(item);
                    }}
                    className={`py-2 px-4 rounded-xl text-xs font-bold transition-all backdrop-blur-sm ${
                      owned
                        ? 'bg-white/5 border border-white/10 text-white/40 cursor-not-allowed'
                        : canAfford
                          ? 'bg-pink-500/40 hover:bg-pink-500/60 border border-pink-400/50 text-white shadow-md hover:scale-105'
                          : 'bg-white/5 border border-white/10 text-white/40 cursor-not-allowed'
                    }`}
                  >
                    {owned ? 'مالک هستید' : 'خرید محصول'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
};
