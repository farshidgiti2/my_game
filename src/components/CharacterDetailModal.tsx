import React from 'react';
import { 
  Heart, 
  Sparkles, 
  Gift, 
  MessageSquare, 
  PhoneCall, 
  ShieldCheck, 
  Star, 
  Award, 
  X, 
  Calendar, 
  Smile,
  Compass,
  Zap
} from 'lucide-react';
import { RomanticCharacter, ShopItem } from '../types';
import { getRelationshipLevelTitle, toPersianDigits } from '../utils/persian';
import { audioManager } from '../utils/audio';

interface CharacterDetailModalProps {
  character: RomanticCharacter;
  shopGifts: ShopItem[];
  playerInventoryGifts: { [itemId: string]: number };
  onStartChat: (charId: string) => void;
  onInitiateDate: (charId: string) => void;
  onGiveDirectGift: (charId: string, giftId: string) => void;
  onClose: () => void;
}

export const CharacterDetailModal: React.FC<CharacterDetailModalProps> = ({
  character,
  shopGifts,
  playerInventoryGifts,
  onStartChat,
  onInitiateDate,
  onGiveDirectGift,
  onClose
}) => {
  const levelInfo = getRelationshipLevelTitle(character.relationshipLevel);
  const availableGifts = shopGifts.filter(g => (playerInventoryGifts[g.id] || 0) > 0);

  return (
    <div id="character-detail-modal" className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-xl animate-fade-in select-none text-white">
      
      <div className="relative w-full max-w-2xl bg-black/40 backdrop-blur-2xl border border-white/20 rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col">
        
        {/* Top Portrait & Header */}
        <div className={`relative h-56 sm:h-64 w-full bg-gradient-to-t ${character.portraitBackground} p-4 sm:p-6 flex flex-col justify-between overflow-hidden`}>
          <div className="absolute inset-0 bg-radial from-transparent to-black/80" />

          {/* Close button */}
          <button
            onClick={() => {
              audioManager.playClick();
              onClose();
            }}
            className="relative z-10 self-start p-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white backdrop-blur-md transition-colors"
          >
            <X size={18} />
          </button>

          {/* Character Main Header Info */}
          <div className="relative z-10 flex items-end gap-4">
            <img
              src={character.avatarUrl}
              alt={character.name}
              referrerPolicy="no-referrer"
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover ring-4 ring-pink-400/80 shadow-2xl shrink-0"
            />
            
            <div className="flex-1">
              <div className="flex items-center gap-2 flex-wrap mb-1">
                <h2 className="text-xl sm:text-2xl font-black text-white">{character.name}</h2>
                <span className="text-xs bg-black/40 backdrop-blur-md text-pink-200 font-bold px-2.5 py-0.5 rounded-full border border-pink-400/40">
                  {toPersianDigits(character.age)} ساله
                </span>
                <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full border backdrop-blur-md ${levelInfo.badgeBg}`}>
                  {levelInfo.title}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-white/90 font-medium">{character.occupation}</p>
              <p className="text-[11px] text-pink-200/90 mt-0.5">{character.voiceTone}</p>
            </div>
          </div>
        </div>

        {/* Scrollable Body Info */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 flex-1">
          
          {/* Meters: Affection, Trust, Jealousy */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-3xl bg-white/8 backdrop-blur-md border border-white/15">
            {/* Affection Bar */}
            <div>
              <div className="flex items-center justify-between text-xs font-bold mb-1.5">
                <span className="text-pink-300 flex items-center gap-1">
                  <Heart size={14} className="fill-pink-400 text-pink-400" />
                  <span>میزان علاقه و دلدادگی</span>
                </span>
                <span className="text-white">{toPersianDigits(character.affection)}٪</span>
              </div>
              <div className="h-2.5 w-full bg-white/10 rounded-full overflow-hidden border border-white/10">
                <div 
                  className="h-full bg-gradient-to-r from-pink-500 to-rose-400 rounded-full transition-all duration-500 shadow-sm shadow-pink-500/40"
                  style={{ width: `${Math.min(100, Math.max(0, character.affection))}%` }}
                />
              </div>
            </div>

            {/* Trust Bar */}
            <div>
              <div className="flex items-center justify-between text-xs font-bold mb-1.5">
                <span className="text-teal-300 flex items-center gap-1">
                  <ShieldCheck size={14} />
                  <span>سطح اعتماد و امنیت قلبی</span>
                </span>
                <span className="text-white">{toPersianDigits(character.trust)}٪</span>
              </div>
              <div className="h-2.5 w-full bg-white/10 rounded-full overflow-hidden border border-white/10">
                <div 
                  className="h-full bg-gradient-to-r from-teal-400 to-emerald-400 rounded-full transition-all duration-500 shadow-sm shadow-teal-500/40"
                  style={{ width: `${Math.min(100, Math.max(0, character.trust))}%` }}
                />
              </div>
            </div>
          </div>

          {/* Personality & Bio */}
          <div>
            <h3 className="text-sm font-bold text-white/90 mb-2 flex items-center gap-1.5">
              <Sparkles size={15} className="text-pink-300" />
              <span>درباره و بیوگرافی:</span>
            </h3>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed bg-white/8 backdrop-blur-md p-4 rounded-3xl border border-white/15">
              {character.bio}
            </p>
          </div>

          {/* Style & Interests */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-4 rounded-3xl bg-white/8 backdrop-blur-md border border-white/15">
              <h4 className="text-xs font-bold text-pink-300 mb-2">استایل و پوشش:</h4>
              <p className="text-xs text-white/80 leading-relaxed">{character.styleDescription}</p>
            </div>

            <div className="p-4 rounded-3xl bg-white/8 backdrop-blur-md border border-white/15">
              <h4 className="text-xs font-bold text-indigo-300 mb-2">علایق و سرگرمی‌ها:</h4>
              <div className="flex flex-wrap gap-1.5">
                {character.interests.map((interest, i) => (
                  <span key={i} className="text-[11px] bg-white/10 text-white/90 px-2.5 py-1 rounded-xl border border-white/15">
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Unlocked Moments Log */}
          {character.unlockedMoments.length > 0 && (
            <div>
              <h3 className="text-sm font-bold text-amber-300 mb-2 flex items-center gap-1.5">
                <Award size={15} />
                <span>خاطرات ثبت‌شده دونفره:</span>
              </h3>
              <div className="space-y-1.5">
                {character.unlockedMoments.map((moment, idx) => (
                  <div key={idx} className="p-3 rounded-2xl bg-white/8 backdrop-blur-md border border-white/15 text-xs text-amber-200 flex items-center gap-2">
                    <Star size={13} className="text-amber-400 fill-amber-400" />
                    <span>{moment}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Direct Gift Giving Section */}
          {availableGifts.length > 0 && (
            <div>
              <h3 className="text-sm font-bold text-pink-300 mb-2 flex items-center gap-1.5">
                <Gift size={15} />
                <span>ارسال کادو مستقیم از کوله‌پشتی:</span>
              </h3>
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {availableGifts.map(gift => (
                  <button
                    key={gift.id}
                    onClick={() => {
                      audioManager.playHeartSound();
                      onGiveDirectGift(character.id, gift.id);
                    }}
                    className="p-2.5 rounded-2xl bg-white/8 hover:bg-white/15 border border-white/15 hover:border-pink-400/60 text-xs text-white flex items-center gap-2 whitespace-nowrap transition-transform hover:scale-105 backdrop-blur-sm"
                  >
                    <Gift size={14} className="text-pink-300" />
                    <span>{gift.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Bottom Actions Footer */}
        <div className="p-4 bg-white/10 backdrop-blur-md border-t border-white/15 flex items-center justify-between gap-3">
          <button
            onClick={() => {
              audioManager.playClick();
              onStartChat(character.id);
              onClose();
            }}
            className="flex-1 py-2.5 px-4 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold flex items-center justify-center gap-2 backdrop-blur-md transition-colors"
          >
            <MessageSquare size={16} className="text-cyan-300" />
            <span>ارسال پیام در گوشی</span>
          </button>

          <button
            onClick={() => {
              audioManager.playHeartSound();
              onInitiateDate(character.id);
              onClose();
            }}
            className="flex-1 py-2.5 px-4 rounded-2xl bg-pink-500/40 hover:bg-pink-500/60 border border-pink-400/50 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-lg backdrop-blur-md transition-transform hover:scale-[1.02]"
          >
            <Heart size={16} className="fill-white" />
            <span>دعوت به قرار ملاقات</span>
          </button>
        </div>

      </div>

    </div>
  );
};
