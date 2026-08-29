import React, { useState } from 'react';
import { 
  Building2, 
  Coffee, 
  ShoppingBag, 
  Utensils, 
  Briefcase, 
  Palette, 
  Music, 
  Sparkles, 
  Film, 
  Activity, 
  Home, 
  Heart, 
  Clock, 
  Zap, 
  DollarSign, 
  ArrowLeft,
  Calendar
} from 'lucide-react';
import { CityLocation, PlayerStats, RomanticCharacter } from '../types';
import { CITY_LOCATIONS } from '../data/locations';
import { formatMoney, toPersianDigits } from '../utils/persian';
import { audioManager } from '../utils/audio';

interface CityMapProps {
  playerStats: PlayerStats;
  characters: RomanticCharacter[];
  onPerformActivity: (locationId: string, activityId: string) => void;
  onInitiateDate: (characterId: string, locationId: string) => void;
  onSelectCharacter: (characterId: string) => void;
  onOpenApartment: () => void;
  onOpenShop: () => void;
}

export const CityMap: React.FC<CityMapProps> = ({
  playerStats,
  characters,
  onPerformActivity,
  onInitiateDate,
  onSelectCharacter,
  onOpenApartment,
  onOpenShop
}) => {
  const [selectedLocation, setSelectedLocation] = useState<CityLocation | null>(null);

  const getLocationIcon = (iconName: string) => {
    switch (iconName) {
      case 'Home': return <Home size={22} className="text-amber-400" />;
      case 'Coffee': return <Coffee size={22} className="text-amber-500" />;
      case 'ShoppingBag': return <ShoppingBag size={22} className="text-fuchsia-400" />;
      case 'Utensils': return <Utensils size={22} className="text-rose-400" />;
      case 'Briefcase': return <Briefcase size={22} className="text-cyan-400" />;
      case 'Palette': return <Palette size={22} className="text-emerald-400" />;
      case 'Music': return <Music size={22} className="text-purple-400" />;
      case 'Sparkles': return <Sparkles size={22} className="text-pink-400" />;
      case 'Film': return <Film size={22} className="text-red-400" />;
      case 'Activity': return <Activity size={22} className="text-orange-400" />;
      default: return <Building2 size={22} className="text-indigo-400" />;
    }
  };

  const getPresentCharacters = (location: CityLocation) => {
    return characters.filter(c => location.availableCharacters.includes(c.id));
  };

  return (
    <div id="city-map-container" className="min-h-[calc(100vh-120px)] pb-24 pt-4 px-3 sm:px-6 max-w-7xl mx-auto">
      
      {/* City Hero Banner & Atmosphere */}
      <div className="relative rounded-3xl overflow-hidden mb-6 border border-white/15 shadow-2xl bg-black/35 backdrop-blur-xl p-5 sm:p-7">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.15),transparent_70%)] pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-pink-300 text-xs sm:text-sm font-bold mb-1">
              <Sparkles size={16} />
              <span>پایتخت مدرن • شب‌های پرماجرا</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              گشت‌وگذار و ماجراجویی در شهر
            </h1>
            <p className="text-xs sm:text-sm text-white/80 mt-1 max-w-xl leading-relaxed">
              مکان مورد نظرتان را انتخاب کنید؛ کار کنید، استراحت کنید، به خرید بروید یا پارتنر دلخواهتان را به یک قرار رمانتیک فراموش‌نشدنی دعوت کنید.
            </p>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            <button
              onClick={() => {
                audioManager.playClick();
                onOpenShop();
              }}
              className="flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs sm:text-sm py-2.5 px-4 rounded-2xl backdrop-blur-md shadow-lg transition-all hover:scale-[1.02]"
            >
              <ShoppingBag size={17} className="text-pink-300" />
              <span>فروشگاه و بوتیک مد</span>
            </button>

            <button
              onClick={() => {
                audioManager.playClick();
                onOpenApartment();
              }}
              className="flex items-center gap-2 bg-pink-500/35 hover:bg-pink-500/50 border border-pink-400/40 text-white font-bold text-xs sm:text-sm py-2.5 px-4 rounded-2xl backdrop-blur-md shadow-lg shadow-pink-500/20 transition-all hover:scale-[1.02]"
            >
              <Home size={17} className="text-pink-200" />
              <span>خانه و پنت‌هاوس</span>
            </button>
          </div>
        </div>
      </div>

      {/* Grid of Locations */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {CITY_LOCATIONS.map((loc) => {
          const presentChars = getPresentCharacters(loc);

          return (
            <div
              key={loc.id}
              id={`loc-card-${loc.id}`}
              onClick={() => {
                audioManager.playFootsteps();
                setSelectedLocation(loc);
              }}
              className="group relative rounded-3xl overflow-hidden border border-white/15 bg-white/8 hover:bg-white/12 backdrop-blur-md hover:border-white/30 transition-all duration-300 cursor-pointer shadow-xl hover:shadow-2xl flex flex-col"
            >
              {/* Background Cover Image with dynamic gradient overlay */}
              <div className="relative h-36 sm:h-40 w-full overflow-hidden">
                <img
                  src={loc.imageTheme}
                  alt={loc.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-[0.7] group-hover:brightness-[0.85]"
                />
                <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent`} />
                
                {/* Location Icon Badge */}
                <div className="absolute top-3 right-3 p-2.5 rounded-2xl bg-black/40 backdrop-blur-md border border-white/20 shadow-md">
                  {getLocationIcon(loc.icon)}
                </div>

                {/* Characters Present Avatars */}
                {presentChars.length > 0 && (
                  <div className="absolute bottom-3 right-3 flex items-center -space-x-2 space-x-reverse bg-black/50 backdrop-blur-md py-1 px-3 rounded-full border border-pink-400/40">
                    <span className="text-[10px] text-pink-300 font-bold ml-1.5 flex items-center gap-1">
                      <Heart size={10} className="fill-pink-400 text-pink-400" />
                      <span>حاضر در محل:</span>
                    </span>
                    {presentChars.map(char => (
                      <img
                        key={char.id}
                        src={char.avatarUrl}
                        alt={char.name}
                        referrerPolicy="no-referrer"
                        className="w-6 h-6 rounded-full object-cover ring-2 ring-pink-400"
                        title={char.name}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Card Body */}
              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-pink-300 transition-colors flex items-center justify-between">
                    <span>{loc.name}</span>
                    <span className="text-xs font-normal text-white/60 group-hover:translate-x-[-4px] transition-transform">
                      مشاهده ←
                    </span>
                  </h3>
                  <p className="text-xs text-white/70 mt-1.5 line-clamp-2 leading-relaxed">
                    {loc.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-white/70">
                  <span className="flex items-center gap-1 text-indigo-300">
                    <Clock size={13} />
                    <span>{loc.possibleActivities.length} فعالیت دردسترس</span>
                  </span>
                  <span className="text-pink-300 font-medium group-hover:underline">
                    انتخاب و ورود به مکان
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Location Detail & Action Modal */}
      {selectedLocation && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/75 backdrop-blur-xl animate-fade-in">
          <div className="relative w-full max-w-2xl bg-black/40 backdrop-blur-2xl border border-white/20 rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col text-white">
            
            {/* Modal Header with Image */}
            <div className="relative h-44 sm:h-52 w-full">
              <img 
                src={selectedLocation.imageTheme} 
                alt={selectedLocation.name} 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover brightness-[0.6]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
              
              <button
                onClick={() => {
                  audioManager.playClick();
                  setSelectedLocation(null);
                }}
                className="absolute top-4 left-4 p-2 rounded-full bg-white/10 hover:bg-white/25 border border-white/20 text-white backdrop-blur-md transition-colors"
              >
                <ArrowLeft size={18} />
              </button>

              <div className="absolute bottom-4 right-4 left-4">
                <div className="flex items-center gap-2 mb-1">
                  {getLocationIcon(selectedLocation.icon)}
                  <h2 className="text-xl sm:text-2xl font-black text-white">{selectedLocation.name}</h2>
                </div>
                <p className="text-xs sm:text-sm text-white/80">{selectedLocation.description}</p>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-4 sm:p-6 overflow-y-auto space-y-6 flex-1">
              
              {/* Present Characters / Dating Section */}
              {getPresentCharacters(selectedLocation).length > 0 && (
                <div>
                  <h3 className="text-sm font-bold text-pink-300 flex items-center gap-1.5 mb-3">
                    <Heart size={16} className="fill-pink-400 text-pink-400" />
                    <span>شخصیت‌های حاضر در این مکان (قرار و گفتگو):</span>
                  </h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {getPresentCharacters(selectedLocation).map(char => (
                      <div 
                        key={char.id}
                        className="flex items-center justify-between p-3 rounded-2xl bg-white/8 border border-white/15 hover:border-pink-400/50 backdrop-blur-md transition-all shadow-md"
                      >
                        <div 
                          className="flex items-center gap-3 cursor-pointer"
                          onClick={() => {
                            audioManager.playClick();
                            onSelectCharacter(char.id);
                          }}
                        >
                          <img 
                            src={char.avatarUrl} 
                            alt={char.name} 
                            referrerPolicy="no-referrer"
                            className="w-12 h-12 rounded-full object-cover ring-2 ring-pink-400/80"
                          />
                          <div>
                            <h4 className="text-sm font-bold text-white">{char.name}</h4>
                            <p className="text-[11px] text-pink-300 font-medium">سطح علاقه: {toPersianDigits(char.affection)}%</p>
                          </div>
                        </div>

                        <button
                          onClick={() => {
                            audioManager.playHeartSound();
                            onInitiateDate(char.id, selectedLocation.id);
                            setSelectedLocation(null);
                          }}
                          className="bg-pink-500/40 hover:bg-pink-500/60 border border-pink-400/50 text-white text-xs font-bold py-2 px-3 rounded-xl shadow-md backdrop-blur-sm transition-transform hover:scale-105 flex items-center gap-1"
                        >
                          <Heart size={13} className="fill-white" />
                          <span>قرار رمانتیک</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Activities Section */}
              <div>
                <h3 className="text-sm font-bold text-white/90 flex items-center gap-1.5 mb-3">
                  <Activity size={16} className="text-indigo-400" />
                  <span>فعالیت‌های انفرادی و کسب درآمد/استراحت:</span>
                </h3>

                <div className="space-y-2.5">
                  {selectedLocation.possibleActivities.map(act => {
                    const hasEnoughEnergy = playerStats.energy >= act.energyCost;
                    const hasEnoughMoney = playerStats.money >= act.moneyCost;
                    const canDo = hasEnoughEnergy && hasEnoughMoney;

                    return (
                      <div
                        key={act.id}
                        className={`p-3.5 rounded-2xl border backdrop-blur-md transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                          canDo ? 'bg-white/8 border-white/15 hover:bg-white/12 hover:border-white/25 shadow-sm' : 'bg-white/5 border-white/5 opacity-50'
                        }`}
                      >
                        <div className="flex-1">
                          <h4 className="text-sm font-bold text-white">{act.name}</h4>
                          <p className="text-xs text-white/70 mt-1">{act.rewardDescription}</p>
                          
                          <div className="flex items-center gap-3 mt-2 text-[11px]">
                            {act.energyCost > 0 ? (
                              <span className="flex items-center gap-1 text-emerald-400">
                                <Zap size={12} />
                                <span>مصرف انرژی: {toPersianDigits(act.energyCost)}%</span>
                              </span>
                            ) : act.energyCost < 0 ? (
                              <span className="flex items-center gap-1 text-teal-300 font-bold">
                                <Zap size={12} />
                                <span>بازیابی انرژی: +{toPersianDigits(Math.abs(act.energyCost))}%</span>
                              </span>
                            ) : null}

                            {act.moneyCost > 0 && (
                              <span className="flex items-center gap-1 text-yellow-400">
                                <DollarSign size={12} />
                                <span>هزینه: {formatMoney(act.moneyCost)}</span>
                              </span>
                            )}

                            {act.moneyEarned && (
                              <span className="flex items-center gap-1 text-emerald-300 font-bold">
                                <span>درآمد: +{formatMoney(act.moneyEarned)}</span>
                              </span>
                            )}
                          </div>
                        </div>

                        <button
                          disabled={!canDo}
                          onClick={() => {
                            if (act.moneyEarned) {
                              audioManager.playCoinSound();
                            } else {
                              audioManager.playClick();
                            }
                            onPerformActivity(selectedLocation.id, act.id);
                            setSelectedLocation(null);
                          }}
                          className={`py-2 px-4 rounded-xl text-xs font-bold transition-all backdrop-blur-sm ${
                            canDo 
                              ? 'bg-white/10 hover:bg-white/20 border border-white/20 text-white shadow-md' 
                              : 'bg-white/5 border border-white/5 text-white/40 cursor-not-allowed'
                          }`}
                        >
                          انجام فعالیت
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
};
