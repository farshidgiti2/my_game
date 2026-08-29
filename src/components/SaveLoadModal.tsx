import React, { useState } from 'react';
import { 
  Save, 
  FolderOpen, 
  Trash2, 
  Download, 
  Upload, 
  Clock, 
  X, 
  Check, 
  AlertCircle,
  Sparkles
} from 'lucide-react';
import { SaveSlot } from '../types';
import { formatMoney, toPersianDigits } from '../utils/persian';
import { audioManager } from '../utils/audio';

interface SaveLoadModalProps {
  slots: SaveSlot[];
  onSaveToSlot: (slotId: number) => void;
  onLoadFromSlot: (slot: SaveSlot) => void;
  onDeleteSlot: (slotId: number) => void;
  onExportSave: () => void;
  onImportSave: (jsonText: string) => void;
  onClose: () => void;
}

export const SaveLoadModal: React.FC<SaveLoadModalProps> = ({
  slots,
  onSaveToSlot,
  onLoadFromSlot,
  onDeleteSlot,
  onExportSave,
  onImportSave,
  onClose
}) => {
  const [activeTab, setActiveTab] = useState<'save' | 'load'>('save');
  const [importText, setImportText] = useState('');
  const [showImportArea, setShowImportArea] = useState(false);

  const slotIds = [1, 2, 3, 4, 5];

  return (
    <div id="save-load-modal" className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-xl animate-fade-in select-none text-white">
      <div className="relative w-full max-w-2xl bg-black/40 backdrop-blur-2xl border border-white/20 rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="p-4 sm:p-5 bg-white/10 backdrop-blur-md border-b border-white/15 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-pink-500/20 border border-pink-400/40 text-pink-200">
              <Save size={22} />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-black text-white">مدیریت ذخیره و بارگذاری بازی</h2>
              <p className="text-xs text-white/70">پیشرفت داستانی، دارایی‌ها و روابط عاشقی خود را ذخیره یا لود کنید.</p>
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

        {/* Tab Switcher: Save vs Load */}
        <div className="p-3 bg-white/5 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                audioManager.playClick();
                setActiveTab('save');
              }}
              className={`py-2 px-4 rounded-2xl text-xs font-bold transition-all backdrop-blur-md flex items-center gap-1.5 ${
                activeTab === 'save'
                  ? 'bg-pink-500/40 border border-pink-400/60 text-white shadow-md'
                  : 'bg-white/8 border border-white/15 text-white/70 hover:text-white'
              }`}
            >
              <Save size={14} />
              <span>ذخیره در اسلات</span>
            </button>

            <button
              onClick={() => {
                audioManager.playClick();
                setActiveTab('load');
              }}
              className={`py-2 px-4 rounded-2xl text-xs font-bold transition-all backdrop-blur-md flex items-center gap-1.5 ${
                activeTab === 'load'
                  ? 'bg-indigo-500/40 border border-indigo-400/60 text-white shadow-md'
                  : 'bg-white/8 border border-white/15 text-white/70 hover:text-white'
              }`}
            >
              <FolderOpen size={14} />
              <span>بارگذاری (Load)</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onExportSave}
              className="py-1.5 px-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs flex items-center gap-1 border border-white/15 transition-colors"
              title="خروجی فایل پشتیبان"
            >
              <Download size={13} />
              <span className="hidden sm:inline">بک‌آپ</span>
            </button>

            <button
              onClick={() => setShowImportArea(!showImportArea)}
              className="py-1.5 px-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs flex items-center gap-1 border border-white/15 transition-colors"
              title="وارد کردن فایل ذخیره"
            >
              <Upload size={13} />
              <span className="hidden sm:inline">ایمپورت</span>
            </button>
          </div>
        </div>

        {/* Import Box */}
        {showImportArea && (
          <div className="p-4 bg-white/5 border-b border-white/10 space-y-2">
            <label className="text-xs font-bold text-white/80 block">متن JSON فایل ذخیره را وارد کنید:</label>
            <textarea
              rows={2}
              value={importText}
              onChange={(e) => setImportText(e.target.value)}
              placeholder="Paste JSON save state here..."
              className="w-full bg-black/40 border border-white/20 rounded-2xl p-2.5 text-xs text-white focus:outline-none focus:border-pink-400"
            />
            <button
              onClick={() => {
                if (importText.trim()) {
                  onImportSave(importText);
                  setShowImportArea(false);
                  setImportText('');
                }
              }}
              className="py-1.5 px-4 rounded-xl bg-emerald-500/40 hover:bg-emerald-500/60 border border-emerald-400/50 text-white text-xs font-bold"
            >
              اعمال فایل ذخیره
            </button>
          </div>
        )}

        {/* Slots List */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-3 flex-1">
          {slotIds.map((id) => {
            const slot = slots.find(s => s.id === id);

            return (
              <div
                key={id}
                className="p-4 rounded-3xl bg-white/8 backdrop-blur-md border border-white/15 flex items-center justify-between gap-3 hover:border-white/30 transition-all shadow-md"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center font-bold text-white">
                    {toPersianDigits(id)}
                  </div>

                  <div>
                    {slot ? (
                      <>
                        <h4 className="text-sm font-bold text-white">{slot.saveName}</h4>
                        <div className="flex items-center gap-3 text-[11px] text-white/70 mt-0.5">
                          <span className="flex items-center gap-1">
                            <Clock size={11} />
                            <span>{slot.timestamp}</span>
                          </span>
                          <span className="text-amber-300">{formatMoney(slot.playerStats.money)}</span>
                          <span className="text-pink-300">روز {toPersianDigits(slot.playerStats.day)}</span>
                        </div>
                      </>
                    ) : (
                      <span className="text-xs text-white/50 font-medium">اسلات خالی (آماده برای ذخیره)</span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {activeTab === 'save' ? (
                    <button
                      onClick={() => {
                        audioManager.playFanfare();
                        onSaveToSlot(id);
                      }}
                      className="py-2 px-4 rounded-xl bg-pink-500/40 hover:bg-pink-500/60 border border-pink-400/50 text-white text-xs font-bold transition-all shadow-md backdrop-blur-sm"
                    >
                      {slot ? 'بازنویسی (Save)' : 'ذخیره جدید'}
                    </button>
                  ) : (
                    <button
                      disabled={!slot}
                      onClick={() => {
                        if (slot) {
                          audioManager.playFanfare();
                          onLoadFromSlot(slot);
                        }
                      }}
                      className={`py-2 px-4 rounded-xl text-xs font-bold transition-all backdrop-blur-sm ${
                        slot
                          ? 'bg-indigo-500/40 hover:bg-indigo-500/60 border border-indigo-400/50 text-white shadow-md'
                          : 'bg-white/5 border border-white/10 text-white/30 cursor-not-allowed'
                      }`}
                    >
                      بارگذاری بازی
                    </button>
                  )}

                  {slot && (
                    <button
                      onClick={() => {
                        audioManager.playClick();
                        onDeleteSlot(id);
                      }}
                      className="p-2 rounded-xl bg-white/10 hover:bg-rose-500/30 text-white/70 hover:text-white border border-white/15 transition-colors"
                      title="حذف این اسلات"
                    >
                      <Trash2 size={15} />
                    </button>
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
