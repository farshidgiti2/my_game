import React from 'react';
import { 
  Heart, 
  Sparkles, 
  MessageSquare, 
  Calendar, 
  Award, 
  ShieldCheck, 
  Flame, 
  Crown,
  ChevronLeft
} from 'lucide-react';
import { RomanticCharacter, StoryEvent } from '../types';
import { getMoodPersian, getRelationshipLevelTitle, toPersianDigits } from '../utils/persian';
import { audioManager } from '../utils/audio';

interface RomanceTabProps {
  characters: RomanticCharacter[];
  availableEvents: StoryEvent[];
  onSelectCharacter: (characterId: string) => void;
  onStartStoryEvent: (event: StoryEvent) => void;
  onInitiateDate: (characterId: string) => void;
  onOpenPhoneChat: (characterId: string) => void;
  onOpenEndings: () => void;
}

export const RomanceTab: React.FC<RomanceTabProps> = ({
  characters,
  availableEvents,
  onSelectCharacter,
  onStartStoryEvent,
  onInitiateDate,
  onOpenPhoneChat,
  onOpenEndings
}) => {
  return (
    <div id="romance-tab-container" className="min-h-[calc(100vh-120px)] pb-24 pt-4 px-3 sm:px-6 max-w-7xl mx-auto space-y-6 select-none text-white">
      
      {/* Romance Hero Banner */}
      <div className="relative rounded-3xl overflow-hidden border border-white/20 shadow-2xl bg-white/10 backdrop-blur-xl p-5 sm:p-7">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-pink-300 text-xs sm:text-sm font-bold mb-1">
              <Heart size={16} className="fill-pink-400 text-pink-400" />
              <span>قلب‌ها و احساسات • روابط عاشقانه</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white">شخصیت‌های جذاب و مسیرهای عاشقی</h1>
            <p className="text-xs sm:text-sm text-white/80 mt-1 max-w-xl leading-relaxed">
              با دختران شهر صحبت کنید، به قرار رمانتیک بروید، اعتماد و علاقه متقابل ایجاد کنید و به پایان‌های اختصاصی داستانی برسید.
            </p>
          </div>

          <button
            onClick={() => {
              audioManager.playFanfare();
              onOpenEndings();
            }}
            className="flex items-center gap-2 bg-pink-500/35 hover:bg-pink-500/50 border border-pink-400/50 text-white font-black text-xs sm:text-sm py-2.5 px-4 rounded-2xl shadow-lg backdrop-blur-md transition-transform hover:scale-105"
          >
            <Crown size={18} className="text-amber-300" />
            <span>تالار پایان‌های داستانی</span>
          </button>
        </div>
      </div>

      {/* Available Story Events Carousel/List if any */}
      {availableEvents.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-pink-300 font-bold text-sm">
            <Sparkles size={16} />
            <span>رویدادهای داستانی آماده برای اجرا:</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {availableEvents.map(evt => {
              const char = characters.find(c => c.id === evt.characterId);

              return (
                <div
                  key={evt.id}
                  className="p-4 rounded-3xl bg-white/10 backdrop-blur-md border border-pink-400/40 shadow-lg flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3">
                    {char && (
                      <img
                        src={char.avatarUrl}
                        alt={char.name}
                        referrerPolicy="no-referrer"
                        className="w-12 h-12 rounded-full object-cover ring-2 ring-pink-400"
                      />
                    )}
                    <div>
                      <h3 className="text-sm font-bold text-white">{evt.title}</h3>
                      <span className="text-xs text-pink-200">با حضور {char?.name}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      audioManager.playHeartSound();
                      onStartStoryEvent(evt);
                    }}
                    className="bg-pink-500/40 hover:bg-pink-500/60 border border-pink-400/50 text-white font-bold text-xs py-2 px-3.5 rounded-xl shadow-md transition-transform hover:scale-105 whitespace-nowrap backdrop-blur-sm"
                  >
                    آغاز داستان
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Heroines Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {characters.map((char) => {
          const levelInfo = getRelationshipLevelTitle(char.relationshipLevel);
          const moodInfo = getMoodPersian(char.currentMood);

          return (
            <div
              key={char.id}
              className="rounded-3xl bg-black/35 backdrop-blur-xl border border-white/15 hover:border-white/30 shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between group"
            >
              {/* Card Image & Header */}
              <div className="relative h-48 w-full overflow-hidden">
                <img
                  src={char.avatarUrl}
                  alt={char.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-[0.75] contrast-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

                {/* Mood Tag */}
                <div className="absolute top-3 right-3 bg-black/40 backdrop-blur-md border border-white/20 py-1 px-3 rounded-full text-[11px] font-bold text-pink-200 flex items-center gap-1.5 shadow-md">
                  <span>{moodInfo.emoji}</span>
                  <span>{moodInfo.label}</span>
                </div>

                {/* Age & Level */}
                <div className="absolute bottom-3 right-3 left-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-black text-white drop-shadow-md">{char.name}</span>
                    <span className="text-[10px] bg-black/40 backdrop-blur-md text-pink-200 font-bold px-2.5 py-0.5 rounded-full border border-pink-400/40">
                      {toPersianDigits(char.age)} سال
                    </span>
                  </div>
                  <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border backdrop-blur-md ${levelInfo.badgeBg}`}>
                    {levelInfo.title}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-4 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <span className="text-xs font-semibold text-pink-200/90 block mb-1.5">{char.occupation}</span>
                  <p className="text-xs text-white/70 line-clamp-2 leading-relaxed">{char.personality}</p>
                </div>

                {/* Meters */}
                <div className="space-y-2 bg-white/8 backdrop-blur-sm p-3 rounded-2xl border border-white/10">
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-bold mb-1">
                      <span className="text-pink-300 flex items-center gap-1">
                        <Heart size={12} className="fill-pink-400 text-pink-400" />
                        <span>میزان علاقه:</span>
                      </span>
                      <span className="text-white">{toPersianDigits(char.affection)}٪</span>
                    </div>
                    <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden border border-white/10">
                      <div 
                        className="h-full bg-gradient-to-r from-pink-500 to-rose-400 rounded-full transition-all duration-300"
                        style={{ width: `${Math.min(100, Math.max(0, char.affection))}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-[11px] font-bold mb-1">
                      <span className="text-teal-300 flex items-center gap-1">
                        <ShieldCheck size={12} />
                        <span>سطح اعتماد:</span>
                      </span>
                      <span className="text-white">{toPersianDigits(char.trust)}٪</span>
                    </div>
                    <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden border border-white/10">
                      <div 
                        className="h-full bg-gradient-to-r from-teal-400 to-emerald-400 rounded-full transition-all duration-300"
                        style={{ width: `${Math.min(100, Math.max(0, char.trust))}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Card Action Buttons */}
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10">
                  <button
                    onClick={() => {
                      audioManager.playClick();
                      onSelectCharacter(char.id);
                    }}
                    className="py-2 px-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-bold text-white transition-colors text-center backdrop-blur-sm"
                  >
                    پروفایل و بیوگرافی
                  </button>

                  <button
                    onClick={() => {
                      audioManager.playHeartSound();
                      onInitiateDate(char.id);
                    }}
                    className="py-2 px-3 rounded-xl bg-pink-500/40 hover:bg-pink-500/60 border border-pink-400/50 text-xs font-bold text-white shadow-md transition-transform hover:scale-105 flex items-center justify-center gap-1 backdrop-blur-sm"
                  >
                    <Heart size={13} className="fill-white" />
                    <span>قرار ملاقات</span>
                  </button>
                </div>

              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
