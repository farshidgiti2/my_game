import React from 'react';
import { 
  Trophy, 
  Sparkles, 
  CheckCircle2, 
  Gift, 
  Heart, 
  Briefcase, 
  Calendar, 
  X,
  Zap,
  DollarSign
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Mission } from '../types';
import { formatMoney, toPersianDigits } from '../utils/persian';
import { audioManager } from '../utils/audio';

interface MissionsModalProps {
  missions: Mission[];
  onClaimReward: (missionId: string) => void;
  onClose: () => void;
}

export const MissionsModal: React.FC<MissionsModalProps> = ({
  missions,
  onClaimReward,
  onClose
}) => {
  const getCategoryBadge = (cat: string) => {
    switch (cat) {
      case 'daily':
        return { label: 'مأموریت روزانه', bg: 'bg-indigo-950/80 text-indigo-300 border-indigo-500/40' };
      case 'romance':
        return { label: 'دستاورد عاشقی', bg: 'bg-rose-950/80 text-rose-300 border-rose-500/40' };
      case 'career':
        return { label: 'شغل و موفقیت', bg: 'bg-amber-950/80 text-amber-300 border-amber-500/40' };
      default:
        return { label: 'چالش', bg: 'bg-slate-800 text-slate-300 border-slate-700' };
    }
  };

  return (
    <div id="missions-modal-container" className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-xl animate-fade-in select-none text-white">
      <div className="relative w-full max-w-2xl bg-black/40 backdrop-blur-2xl border border-white/20 rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="p-4 sm:p-5 bg-white/10 backdrop-blur-md border-b border-white/15 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-amber-400/20 border border-amber-300/40 text-amber-300">
              <Trophy size={22} />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-black text-white">مأموریت‌ها و دستاوردهای روزانه</h2>
              <p className="text-xs text-white/70">با انجام فعالیت‌ها پاداش نقدی و افزایش جذابیت دریافت کنید.</p>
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

        {/* Missions List */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-3 flex-1">
          {missions.map((m) => {
            const badge = getCategoryBadge(m.category);

            return (
              <div
                key={m.id}
                className={`p-4 rounded-3xl border backdrop-blur-md transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                  m.isClaimed
                    ? 'bg-white/5 border-white/10 opacity-60'
                    : m.isCompleted
                      ? 'bg-white/15 border-amber-400/50 shadow-md'
                      : 'bg-white/8 border-white/15 hover:border-white/25'
                }`}
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border backdrop-blur-sm ${badge.bg}`}>
                      {badge.label}
                    </span>
                    <h3 className="text-sm font-bold text-white">{m.title}</h3>
                  </div>

                  <p className="text-xs text-white/70 leading-relaxed mt-1">{m.description}</p>

                  <div className="flex items-center gap-3 mt-2 text-[11px] font-bold">
                    <span className="text-amber-300 flex items-center gap-1">
                      <span>پاداش: {formatMoney(m.rewardMoney)}</span>
                    </span>
                    <span className="text-pink-300 flex items-center gap-1">
                      <Sparkles size={12} />
                      <span>+{toPersianDigits(m.rewardCharisma)} کاریزما</span>
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-end">
                  {m.isClaimed ? (
                    <span className="flex items-center gap-1 text-xs font-bold text-white/60 bg-white/5 px-3 py-1.5 rounded-xl border border-white/10">
                      <CheckCircle2 size={14} />
                      <span>دریافت شده</span>
                    </span>
                  ) : m.isCompleted ? (
                    <button
                      onClick={() => {
                        audioManager.playFanfare();
                        confetti({
                          particleCount: 60,
                          spread: 60,
                          origin: { y: 0.6 }
                        });
                        onClaimReward(m.id);
                      }}
                      className="bg-amber-400/90 hover:bg-amber-400 border border-amber-300 text-black font-black text-xs py-2 px-4 rounded-xl shadow-lg transition-transform hover:scale-105 flex items-center gap-1.5"
                    >
                      <Gift size={14} />
                      <span>دریافت جایزه</span>
                    </button>
                  ) : (
                    <span className="text-xs text-white/60 font-medium bg-white/5 px-3 py-1.5 rounded-xl border border-white/10">
                      در حال انجام...
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
};
