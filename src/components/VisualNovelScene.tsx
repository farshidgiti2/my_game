import React, { useState, useEffect } from 'react';
import { 
  Heart, 
  Sparkles, 
  ChevronLeft, 
  MessageSquare, 
  Play, 
  Pause, 
  FastForward, 
  History, 
  X,
  Award,
  Volume2
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { StoryEvent, DialogueChoice, DialogueStep, RomanticCharacter } from '../types';
import { getMoodPersian, toPersianDigits } from '../utils/persian';
import { audioManager } from '../utils/audio';

interface VisualNovelSceneProps {
  event: StoryEvent;
  character?: RomanticCharacter;
  onChoiceSelected: (choice: DialogueChoice) => void;
  onCompleteScene: () => void;
  onClose: () => void;
}

export const VisualNovelScene: React.FC<VisualNovelSceneProps> = ({
  event,
  character,
  onChoiceSelected,
  onCompleteScene,
  onClose
}) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const [autoPlay, setAutoPlay] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [historyLog, setHistoryLog] = useState<{ speaker: string; text: string }[]>([]);
  const [activeChoiceFeedback, setActiveChoiceFeedback] = useState<{
    text: string;
    affectionChange?: number;
    trustChange?: number;
  } | null>(null);

  const step = event.dialogueSteps[currentStepIndex];

  // Text typing effect
  useEffect(() => {
    if (!step) return;

    let index = 0;
    const fullText = activeChoiceFeedback ? activeChoiceFeedback.text : step.text;
    setDisplayedText('');
    setIsTyping(true);

    const timer = setInterval(() => {
      if (index < fullText.length) {
        setDisplayedText(fullText.slice(0, index + 1));
        index++;
      } else {
        setIsTyping(false);
        clearInterval(timer);
      }
    }, 22);

    return () => clearInterval(timer);
  }, [currentStepIndex, activeChoiceFeedback, step]);

  // Log history
  useEffect(() => {
    if (step) {
      setHistoryLog(prev => [...prev, { speaker: step.speaker, text: step.text }]);
    }
  }, [currentStepIndex, step]);

  // Handle step click / advance
  const handleAdvance = () => {
    if (isTyping) {
      // Instantly finish typing
      const fullText = activeChoiceFeedback ? activeChoiceFeedback.text : step.text;
      setDisplayedText(fullText);
      setIsTyping(false);
      return;
    }

    if (activeChoiceFeedback) {
      setActiveChoiceFeedback(null);
      if (currentStepIndex < event.dialogueSteps.length - 1) {
        setCurrentStepIndex(prev => prev + 1);
      } else {
        triggerCompletion();
      }
      return;
    }

    if (step.choices && step.choices.length > 0) {
      // Must pick a choice
      return;
    }

    if (currentStepIndex < event.dialogueSteps.length - 1) {
      audioManager.playClick();
      setCurrentStepIndex(prev => prev + 1);
    } else {
      triggerCompletion();
    }
  };

  const triggerCompletion = () => {
    audioManager.playFanfare();
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
    onCompleteScene();
  };

  const handlePickChoice = (choice: DialogueChoice) => {
    if (choice.affectionChange && choice.affectionChange > 0) {
      audioManager.playHeartSound();
    } else {
      audioManager.playClick();
    }

    onChoiceSelected(choice);

    if (choice.responseDialogue) {
      setActiveChoiceFeedback({
        text: choice.responseDialogue,
        affectionChange: choice.affectionChange,
        trustChange: choice.trustChange
      });
    } else if (currentStepIndex < event.dialogueSteps.length - 1) {
      setCurrentStepIndex(prev => prev + 1);
    } else {
      triggerCompletion();
    }
  };

  if (!step) return null;

  const bgImage = step.locationBg || 'https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=1200&q=80';
  const speakerName = step.speaker;
  const isNarrator = speakerName === 'راوی';
  const isPlayer = speakerName === 'شما';
  const moodInfo = getMoodPersian(step.mood || character?.currentMood || 'happy');

  return (
    <div id="visual-novel-modal" className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-xl select-none text-white safe-top safe-bottom safe-left safe-right">
      
      {/* Background Cinematic Stage */}
      <div className="relative w-full h-full max-w-5xl max-h-[100dvh] sm:max-h-[92vh] sm:rounded-3xl overflow-hidden shadow-2xl border-0 sm:border border-white/20 flex flex-col justify-between bg-black/40 backdrop-blur-2xl">
        
        {/* Background Image Layer */}
        <div className="absolute inset-0 z-0">
          <img
            src={bgImage}
            alt="Scene background"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover brightness-[0.4] scale-105 transition-all duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-black/60" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.1),transparent_70%)] pointer-events-none" />
        </div>

        {/* Top Control Bar */}
        <div className="relative z-20 flex items-center justify-between p-3 sm:p-5 pt-safe">
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md py-2 px-4 rounded-full border border-white/20 shadow-sm min-h-[44px]">
            <Sparkles size={15} className="text-pink-300" />
            <span className="text-xs sm:text-sm font-bold text-white truncate max-w-[180px] sm:max-w-md">{event.title}</span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              onClick={() => setShowHistory(!showHistory)}
              className="p-2.5 sm:px-3 rounded-2xl bg-white/10 hover:bg-white/20 active:scale-95 text-white border border-white/20 text-xs flex items-center gap-1.5 transition-all backdrop-blur-md shadow-sm min-h-[44px] min-w-[44px] justify-center"
              title="تاریخچه مکالمات"
            >
              <History size={15} />
              <span className="hidden sm:inline">تاریخچه</span>
            </button>

            <button
              onClick={() => setAutoPlay(!autoPlay)}
              className={`p-2.5 sm:px-3 rounded-2xl border text-xs flex items-center gap-1.5 transition-all backdrop-blur-md shadow-sm min-h-[44px] min-w-[44px] justify-center active:scale-95 ${
                autoPlay ? 'bg-pink-500/40 border-pink-400/50 text-white' : 'bg-white/10 border-white/20 text-white hover:bg-white/20'
              }`}
              title="پخش خودکار"
            >
              {autoPlay ? <Pause size={15} /> : <Play size={15} />}
              <span className="hidden sm:inline">اتوماتیک</span>
            </button>

            <button
              onClick={onClose}
              className="p-2.5 rounded-2xl bg-white/10 hover:bg-white/20 active:scale-95 text-white border border-white/20 transition-all backdrop-blur-md shadow-sm min-h-[44px] min-w-[44px] flex items-center justify-center"
              title="خروج از صحنه"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Center Character Portrait Showcase */}
        {!isNarrator && character && (
          <div className="relative z-10 flex-1 flex items-end justify-center pb-2 pointer-events-none">
            <div className="relative flex flex-col items-center animate-fade-in">
              
              {/* Mood Reaction Bubble */}
              <div className="mb-2 bg-black/40 backdrop-blur-xl border border-pink-400/50 py-1 px-3.5 rounded-full shadow-lg flex items-center gap-1.5 animate-bounce">
                <span className="text-sm">{moodInfo.emoji}</span>
                <span className="text-xs text-pink-200 font-bold">{moodInfo.label}</span>
              </div>

              {/* High Quality Portrait Image */}
              <div className="relative w-48 sm:w-64 md:w-72 h-64 sm:h-80 md:h-96 rounded-t-3xl overflow-hidden shadow-2xl border-t border-x border-white/20 bg-gradient-to-b from-white/10 to-black/60">
                <img
                  src={character.avatarUrl}
                  alt={character.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top filter contrast-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
              </div>
            </div>
          </div>
        )}

        {/* Bottom Dialogue Box & Choices Area */}
        <div className="relative z-20 p-3 sm:p-6 pb-safe max-w-4xl mx-auto w-full mb-2">
          
          {/* Choices Popup Area */}
          {step.choices && step.choices.length > 0 && !activeChoiceFeedback && (
            <div className="mb-3 space-y-2.5 animate-slide-up max-h-[38vh] overflow-y-auto pr-1">
              <div className="text-xs font-bold text-pink-200 mb-1 flex items-center gap-1.5">
                <Heart size={13} className="fill-pink-400 text-pink-400" />
                <span>پاسخ یا واکنش خود را انتخاب کنید:</span>
              </div>
              
              {step.choices.map((choice, idx) => (
                <button
                  key={idx}
                  onClick={() => handlePickChoice(choice)}
                  className="w-full text-right p-3.5 sm:p-4 rounded-2xl bg-black/60 hover:bg-white/15 active:scale-98 border border-white/20 hover:border-pink-400/60 text-white text-xs sm:text-sm font-medium shadow-2xl backdrop-blur-xl transition-all flex items-center justify-between gap-3 group min-h-[48px]"
                >
                  <span className="leading-relaxed group-hover:text-pink-200 flex-1">{choice.text}</span>
                  
                  <div className="flex items-center gap-2 shrink-0">
                    {choice.affectionChange && choice.affectionChange > 0 && (
                      <span className="flex items-center gap-1 bg-pink-500/30 border border-pink-400/50 text-pink-200 text-[11px] font-bold px-2 py-0.5 rounded-lg shadow-sm">
                        <Heart size={11} className="fill-pink-400 text-pink-400" />
                        <span>+{toPersianDigits(choice.affectionChange)} علاقه</span>
                      </span>
                    )}

                    {choice.trustChange && choice.trustChange > 0 && (
                      <span className="flex items-center gap-1 bg-blue-500/30 border border-blue-400/50 text-cyan-200 text-[11px] font-bold px-2 py-0.5 rounded-lg shadow-sm">
                        <span>+{toPersianDigits(choice.trustChange)} اعتماد</span>
                      </span>
                    )}

                    <ChevronLeft size={16} className="text-white/60 group-hover:text-pink-300 group-hover:translate-x-[-3px] transition-transform" />
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* Dialogue Speech Box */}
          <div
            onClick={handleAdvance}
            className="relative rounded-3xl bg-black/60 backdrop-blur-2xl border border-white/20 p-4 sm:p-7 cursor-pointer shadow-2xl hover:border-white/35 active:scale-99 transition-all"
          >
            {/* Speaker Name Tag */}
            <div className="absolute -top-3.5 right-6 px-4 py-1 rounded-full text-xs font-bold shadow-lg border flex items-center gap-2 bg-pink-500/30 border-pink-400/50 text-pink-200 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-pink-400 animate-ping" />
              <span>{speakerName}</span>
            </div>

            {/* Main Dialogue Text */}
            <div className="min-h-[60px] sm:min-h-[85px] flex flex-col justify-between pt-1">
              <p className="text-xs sm:text-base text-white leading-relaxed sm:leading-loose tracking-wide font-normal">
                {displayedText}
                {isTyping && <span className="inline-block w-1.5 h-4 bg-pink-400 ml-1 animate-pulse" />}
              </p>

              {/* Progress & Next Indicator */}
              <div className="flex items-center justify-between text-[11px] text-white/60 pt-2 border-t border-white/10 mt-2 sm:mt-3">
                <span className="text-white/50">
                  بخش {toPersianDigits(currentStepIndex + 1)} از {toPersianDigits(event.dialogueSteps.length)}
                </span>
                <span className="text-pink-300 font-bold flex items-center gap-1 animate-pulse">
                  <span>برای ادامه لمس کنید</span>
                  <ChevronLeft size={14} />
                </span>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Backlog / History Modal */}
      {showHistory && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xl">
          <div className="bg-black/40 backdrop-blur-2xl border border-white/20 rounded-3xl p-5 max-w-lg w-full max-h-[80vh] flex flex-col shadow-2xl text-white">
            <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <History size={18} className="text-pink-300" />
                <span>تاریخچه گفتگوهای این صحنه</span>
              </h3>
              <button
                onClick={() => setShowHistory(false)}
                className="p-1.5 rounded-full bg-white/10 text-white/70 hover:text-white border border-white/15"
              >
                <X size={16} />
              </button>
            </div>

            <div className="overflow-y-auto space-y-3.5 flex-1 pr-1">
              {historyLog.map((item, idx) => (
                <div key={idx} className="p-3 rounded-2xl bg-white/8 border border-white/10 text-xs backdrop-blur-md">
                  <span className="font-bold text-pink-300 block mb-1">{item.speaker}:</span>
                  <p className="text-white/85 leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
