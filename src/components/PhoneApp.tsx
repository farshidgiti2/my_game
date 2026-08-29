import React, { useState } from 'react';
import { 
  Smartphone, 
  MessageSquare, 
  PhoneCall, 
  Camera, 
  Image as ImageIcon, 
  Heart, 
  Send, 
  ArrowRight, 
  X, 
  PhoneOff, 
  Mic, 
  Volume2, 
  Check, 
  Sparkles, 
  Share2, 
  ThumbsUp, 
  MessageCircle,
  Clock
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { ChatMessage, ChatThread, RomanticCharacter, SocialPost } from '../types';
import { formatMoney, toPersianDigits } from '../utils/persian';
import { audioManager } from '../utils/audio';

interface PhoneAppProps {
  characters: RomanticCharacter[];
  chatThreads: { [characterId: string]: ChatThread };
  posts: SocialPost[];
  unlockedCGs: string[];
  onSendMessageReply: (characterId: string, messageId: string, replyIndex: number) => void;
  onLikePost: (postId: string) => void;
  onAddComment: (postId: string, commentText: string) => void;
  onClose: () => void;
}

type PhoneSubApp = 'home' | 'messages' | 'calls' | 'social' | 'gallery';

export const PhoneApp: React.FC<PhoneAppProps> = ({
  characters,
  chatThreads,
  posts,
  unlockedCGs,
  onSendMessageReply,
  onLikePost,
  onAddComment,
  onClose
}) => {
  const [activeApp, setActiveApp] = useState<PhoneSubApp>('messages');
  const [selectedChatCharId, setSelectedChatCharId] = useState<string | null>(null);
  const [activeCallChar, setActiveCallChar] = useState<RomanticCharacter | null>(null);
  const [callDuration, setCallDuration] = useState(0);
  const [commentInput, setCommentInput] = useState<{ [postId: string]: string }>({});
  const [selectedCGViewer, setSelectedCGViewer] = useState<string | null>(null);

  // Gallery of CG memories
  const ALL_CGS = [
    {
      id: 'cg_sara_cafe_meeting',
      title: 'دیدار اول با سارا در کافه باران',
      character: 'سارا رضایی',
      url: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80',
      description: 'آغاز آشنایی در یک روز بارانی با عطر قهوه تازه.'
    },
    {
      id: 'cg_sara_holding_hands',
      title: 'گرفتن دست‌ها در بام شهر',
      character: 'سارا رضایی',
      url: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=800&q=80',
      description: 'تپش قلب و نگاه عاشقانه زیر نور ستاره‌های پایتخت.'
    },
    {
      id: 'cg_sara_first_kiss',
      title: 'اولین بوسه در روف‌تاپ ستاره‌ها',
      character: 'سارا رضایی',
      url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
      description: 'شام رمانتیک و لمس پرمهر لبان معشوق.'
    },
    {
      id: 'cg_delaram_boutique',
      title: 'دیدار با دلارام در بوتیک لوکس',
      character: 'دلارام راد',
      url: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80',
      description: 'شکوه و استایل بی‌نظیر مدلینگ در فروشگاه رویال.'
    },
    {
      id: 'cg_delaram_kiss',
      title: 'شب درخشان گالا با دلارام',
      character: 'دلارام راد',
      url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80',
      description: 'خلوت عاشقانه در لیموزین و پیوند احساسی عمیق.'
    },
    {
      id: 'cg_parinaz_piano',
      title: 'سمفونی عشق با پریناز',
      character: 'پریناز مهدوی',
      url: 'https://images.unsplash.com/photo-1520523839898-50712825e3a7?auto=format&fit=crop&w=800&q=80',
      description: 'نغمه‌های آرامش‌بخش پیانو زیر نور شمع‌های سالن موسیقی.'
    }
  ];

  const totalUnreadMessages: number = (Object.values(chatThreads) as ChatThread[]).reduce((acc: number, t: ChatThread) => acc + (t.unreadCount || 0), 0);

  const startVoiceCall = (char: RomanticCharacter) => {
    audioManager.playPhoneRing();
    setActiveCallChar(char);
    setCallDuration(0);
  };

  const endVoiceCall = () => {
    audioManager.playClick();
    setActiveCallChar(null);
  };

  return (
    <div id="phone-modal-container" className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/80 backdrop-blur-xl animate-fade-in select-none text-white">
      
      {/* Smartphone Hardware Frame Mockup */}
      <div className="relative w-full max-w-sm sm:max-w-md h-[90vh] max-h-[780px] bg-black/60 backdrop-blur-2xl rounded-[44px] border-[5px] border-white/20 shadow-[0_0_50px_rgba(0,0,0,0.8)] flex flex-col overflow-hidden ring-1 ring-white/30">
        
        {/* Top Speaker & Dynamic Island / Camera Notch */}
        <div className="relative z-30 bg-black/40 backdrop-blur-md pt-2.5 pb-1.5 px-6 flex items-center justify-between text-[11px] text-white/70 border-b border-white/10">
          <span className="font-bold">۲۲:۴۵</span>
          <div className="w-24 h-5 bg-black rounded-full mx-auto flex items-center justify-center border border-white/15 shadow-inner">
            <div className="w-2.5 h-2.5 rounded-full bg-slate-850" />
          </div>
          <div className="flex items-center gap-1.5 text-[10px] font-semibold">
            <span>5G</span>
            <span>۹۸٪</span>
          </div>
        </div>

        {/* Dynamic App Content Body */}
        <div className="flex-1 bg-black/30 overflow-y-auto flex flex-col justify-between">
          
          {/* --- MESSAGES APP --- */}
          {activeApp === 'messages' && (
            <div className="flex-1 flex flex-col h-full">
              
              {/* If no chat is selected: Show chat list */}
              {!selectedChatCharId ? (
                <div className="p-4 flex-1 overflow-y-auto">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-black text-white flex items-center gap-2">
                      <MessageSquare size={20} className="text-pink-300" />
                      <span>پیام‌رسان عشقی</span>
                    </h2>
                    <span className="text-xs text-pink-200 font-bold bg-pink-500/30 border border-pink-400/40 px-2.5 py-0.5 rounded-full">
                      {toPersianDigits(characters.length)} گفتگو
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {characters.map(char => {
                      const thread = chatThreads[char.id];
                      const lastMsg = thread?.messages[thread.messages.length - 1];

                      return (
                        <div
                          key={char.id}
                          onClick={() => {
                            audioManager.playClick();
                            setSelectedChatCharId(char.id);
                          }}
                          className="flex items-center gap-3 p-3 rounded-3xl bg-white/8 hover:bg-white/15 active:scale-95 border border-white/15 hover:border-pink-400/50 transition-all cursor-pointer shadow-sm group backdrop-blur-sm min-h-[64px]"
                        >
                          <div className="relative">
                            <img
                              src={char.avatarUrl}
                              alt={char.name}
                              referrerPolicy="no-referrer"
                              className="w-12 h-12 rounded-full object-cover ring-2 ring-pink-400/50 group-hover:scale-105 transition-transform"
                            />
                            <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-400 rounded-full border-2 border-black" />
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between mb-1">
                              <h3 className="text-sm font-bold text-white group-hover:text-pink-200 truncate">{char.name}</h3>
                              <span className="text-[10px] text-slate-500">{lastMsg?.time || 'امروز'}</span>
                            </div>
                            <p className="text-xs text-slate-400 truncate leading-relaxed">
                              {lastMsg?.text || 'هنوز پیامی ارسال نشده است...'}
                            </p>
                          </div>

                          {thread && thread.unreadCount > 0 && (
                            <span className="w-5 h-5 rounded-full bg-rose-600 text-white text-[10px] font-black flex items-center justify-center shadow-sm">
                              {toPersianDigits(thread.unreadCount)}
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                /* Active Chat Conversation Screen */
                (() => {
                  const char = characters.find(c => c.id === selectedChatCharId);
                  const thread = chatThreads[selectedChatCharId];

                  if (!char || !thread) return null;

                  return (
                    <div className="flex flex-col h-full bg-slate-950">
                      {/* Chat Header */}
                      <div className="p-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <button
                            onClick={() => {
                              audioManager.playClick();
                              setSelectedChatCharId(null);
                            }}
                            className="p-1 rounded-lg text-slate-400 hover:text-white"
                          >
                            <ArrowRight size={18} />
                          </button>
                          <img
                            src={char.avatarUrl}
                            alt={char.name}
                            referrerPolicy="no-referrer"
                            className="w-9 h-9 rounded-full object-cover ring-2 ring-rose-500/50"
                          />
                          <div>
                            <h3 className="text-xs sm:text-sm font-bold text-white">{char.name}</h3>
                            <span className="text-[10px] text-emerald-400 font-medium">آنلاین • پاسخگو</span>
                          </div>
                        </div>

                        <button
                          onClick={() => startVoiceCall(char)}
                          className="p-2 rounded-full bg-rose-950/80 hover:bg-rose-900 border border-rose-500/50 text-rose-300 transition-colors"
                          title="برقراری تماس تلفنی"
                        >
                          <PhoneCall size={16} />
                        </button>
                      </div>

                      {/* Chat Message Stream */}
                      <div className="flex-1 p-3.5 overflow-y-auto space-y-3">
                        {thread.messages.map((msg) => {
                          const isMe = msg.senderId === 'player';

                          return (
                            <div
                              key={msg.id}
                              className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
                            >
                              <div
                                className={`max-w-[85%] p-3 rounded-2xl text-xs sm:text-sm leading-relaxed shadow-md ${
                                  isMe
                                    ? 'bg-gradient-to-r from-rose-600 to-pink-600 text-white rounded-bl-sm'
                                    : 'bg-slate-850 text-slate-100 border border-slate-700/80 rounded-br-sm'
                                }`}
                              >
                                <p>{msg.text}</p>
                                
                                {msg.photoUrl && (
                                  <div className="mt-2 rounded-xl overflow-hidden">
                                    <img 
                                      src={msg.photoUrl} 
                                      alt="Photo sent" 
                                      referrerPolicy="no-referrer"
                                      className="w-full h-36 object-cover"
                                    />
                                  </div>
                                )}

                                <div className={`flex items-center justify-end gap-1 mt-1 text-[10px] ${isMe ? 'text-rose-200' : 'text-slate-500'}`}>
                                  <span>{msg.time}</span>
                                  {isMe && <Check size={11} />}
                                </div>
                              </div>

                              {/* Interactive Choice Reply Options */}
                              {!isMe && msg.replyOptions && !msg.chosenReply && (
                                <div className="mt-2.5 space-y-1.5 w-full max-w-[90%]">
                                  <span className="text-[10px] font-bold text-rose-400 block mr-1">انتخاب پاسخ عاشقانه:</span>
                                  {msg.replyOptions.map((opt, optIdx) => (
                                    <button
                                      key={optIdx}
                                      onClick={() => {
                                        audioManager.playMessageSound();
                                        onSendMessageReply(char.id, msg.id, optIdx);
                                      }}
                                      className="w-full text-right p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-rose-500/40 hover:border-rose-500 text-[11px] text-slate-200 hover:text-white transition-all shadow-sm flex items-center justify-between"
                                    >
                                      <span>{opt.text}</span>
                                      <span className="text-[10px] text-rose-400 font-bold">+{toPersianDigits(opt.affectionBonus)} علاقه</span>
                                    </button>
                                  ))}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>

                    </div>
                  );
                })()
              )}

            </div>
          )}

          {/* --- LOVEGRAM SOCIAL MEDIA FEED --- */}
          {activeApp === 'social' && (
            <div className="flex-1 p-3.5 overflow-y-auto space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <h2 className="text-base font-black text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-rose-400 flex items-center gap-1.5">
                  <Camera size={18} className="text-fuchsia-400" />
                  <span>لاوگرام • LoveGram</span>
                </h2>
                <span className="text-[10px] text-slate-400 font-medium">پست‌های اخیر</span>
              </div>

              {posts.map(post => (
                <div key={post.id} className="rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden shadow-lg">
                  {/* Post Header */}
                  <div className="p-3 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={post.authorAvatar}
                        alt={post.authorName}
                        referrerPolicy="no-referrer"
                        className="w-9 h-9 rounded-full object-cover ring-2 ring-fuchsia-500/40"
                      />
                      <div>
                        <h4 className="text-xs font-bold text-white">{post.authorName}</h4>
                        <span className="text-[10px] text-slate-500">{post.timeAgo}</span>
                      </div>
                    </div>
                  </div>

                  {/* Post Photo */}
                  {post.imageUrl && (
                    <div className="w-full h-52 overflow-hidden bg-slate-900">
                      <img
                        src={post.imageUrl}
                        alt="Post media"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  )}

                  {/* Post Actions & Caption */}
                  <div className="p-3">
                    <div className="flex items-center gap-3 mb-2">
                      <button
                        onClick={() => {
                          audioManager.playHeartSound();
                          onLikePost(post.id);
                        }}
                        className={`flex items-center gap-1.5 text-xs font-bold transition-transform hover:scale-110 ${
                          post.isLikedByPlayer ? 'text-rose-500' : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        <Heart size={18} className={post.isLikedByPlayer ? 'fill-rose-500' : ''} />
                        <span>{toPersianDigits(post.likes)}</span>
                      </button>

                      <span className="flex items-center gap-1 text-xs text-slate-400">
                        <MessageCircle size={17} />
                        <span>{toPersianDigits(post.comments.length)}</span>
                      </span>
                    </div>

                    <p className="text-xs text-slate-200 leading-relaxed">
                      <span className="font-bold text-white ml-1.5">{post.authorName}:</span>
                      {post.caption}
                    </p>

                    {/* Comments */}
                    {post.comments.length > 0 && (
                      <div className="mt-2.5 pt-2 border-t border-slate-850 space-y-1">
                        {post.comments.map((c, i) => (
                          <div key={i} className="text-[11px] text-slate-300">
                            <span className="font-bold text-slate-400 ml-1">{c.author}:</span>
                            <span>{c.text}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Add Comment Input */}
                    <div className="mt-2.5 flex items-center gap-2 pt-2 border-t border-slate-850">
                      <input
                        type="text"
                        placeholder="ارسال نظر زیبا..."
                        value={commentInput[post.id] || ''}
                        onChange={(e) => setCommentInput({ ...commentInput, [post.id]: e.target.value })}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && commentInput[post.id]?.trim()) {
                            audioManager.playClick();
                            onAddComment(post.id, commentInput[post.id]);
                            setCommentInput({ ...commentInput, [post.id]: '' });
                          }
                        }}
                        className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-2.5 py-1 text-xs text-white focus:outline-none focus:border-fuchsia-500"
                      />
                      <button
                        onClick={() => {
                          if (commentInput[post.id]?.trim()) {
                            audioManager.playClick();
                            onAddComment(post.id, commentInput[post.id]);
                            setCommentInput({ ...commentInput, [post.id]: '' });
                          }
                        }}
                        className="p-1.5 bg-fuchsia-600 hover:bg-fuchsia-500 rounded-xl text-white text-xs"
                      >
                        <Send size={13} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* --- GALLERY & MEMORIES APP --- */}
          {activeApp === 'gallery' && (
            <div className="flex-1 p-3.5 overflow-y-auto">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-3">
                <h2 className="text-base font-black text-white flex items-center gap-2">
                  <ImageIcon size={18} className="text-amber-400" />
                  <span>آلبوم خاطرات و تصاویر عاشقی (CG)</span>
                </h2>
                <span className="text-[11px] text-amber-300 font-bold">
                  {toPersianDigits(unlockedCGs.length)} از {toPersianDigits(ALL_CGS.length)}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {ALL_CGS.map(cg => {
                  const isUnlocked = unlockedCGs.includes(cg.id);

                  return (
                    <div
                      key={cg.id}
                      onClick={() => {
                        if (isUnlocked) {
                          audioManager.playClick();
                          setSelectedCGViewer(cg.url);
                        }
                      }}
                      className={`relative rounded-2xl overflow-hidden border transition-all ${
                        isUnlocked
                          ? 'border-amber-500/50 cursor-pointer hover:scale-105 shadow-md shadow-amber-950/40'
                          : 'border-slate-800 bg-slate-950 opacity-60'
                      }`}
                    >
                      <div className="h-28 w-full bg-slate-900 flex items-center justify-center">
                        {isUnlocked ? (
                          <img
                            src={cg.url}
                            alt={cg.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="flex flex-col items-center gap-1 text-slate-500">
                            <Sparkles size={20} />
                            <span className="text-[10px]">قفل شده</span>
                          </div>
                        )}
                      </div>

                      <div className="p-2 bg-slate-950 text-right">
                        <h4 className="text-[11px] font-bold text-white truncate">{cg.title}</h4>
                        <span className="text-[9px] text-rose-300 block">{cg.character}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

        </div>

        {/* Bottom Phone Dock Navigation */}
        <div className="bg-black/50 backdrop-blur-xl border-t border-white/15 px-4 py-2 flex items-center justify-around z-30">
          <button
            onClick={() => {
              audioManager.playClick();
              setActiveApp('messages');
              setSelectedChatCharId(null);
            }}
            className={`flex flex-col items-center p-2 rounded-2xl transition-all min-h-[44px] active:scale-95 ${
              activeApp === 'messages' ? 'bg-pink-500/30 text-pink-300 font-bold border border-pink-400/40' : 'text-white/60 hover:text-white'
            }`}
          >
            <div className="relative">
              <MessageSquare size={18} />
              {totalUnreadMessages > 0 && (
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-pink-500 rounded-full" />
              )}
            </div>
            <span className="text-[9px] mt-1">پیام‌ها</span>
          </button>

          <button
            onClick={() => {
              audioManager.playClick();
              setActiveApp('social');
            }}
            className={`flex flex-col items-center p-2 rounded-2xl transition-all min-h-[44px] active:scale-95 ${
              activeApp === 'social' ? 'bg-purple-500/30 text-purple-300 font-bold border border-purple-400/40' : 'text-white/60 hover:text-white'
            }`}
          >
            <Camera size={18} />
            <span className="text-[9px] mt-1">سوشال</span>
          </button>

          <button
            onClick={() => {
              audioManager.playClick();
              setActiveApp('gallery');
            }}
            className={`flex flex-col items-center p-2 rounded-2xl transition-all min-h-[44px] active:scale-95 ${
              activeApp === 'gallery' ? 'bg-amber-500/30 text-amber-300 font-bold border border-amber-400/40' : 'text-white/60 hover:text-white'
            }`}
          >
            <ImageIcon size={18} />
            <span className="text-[9px] mt-1">خاطرات</span>
          </button>

          {/* Close Phone Button */}
          <button
            onClick={() => {
              audioManager.playClick();
              onClose();
            }}
            className="flex flex-col items-center p-2 rounded-2xl text-pink-300 hover:bg-white/10 active:scale-95 min-h-[44px]"
          >
            <X size={18} />
            <span className="text-[9px] mt-1">بستن</span>
          </button>
        </div>

        {/* Active Phone Call Screen Overlay */}
        {activeCallChar && (
          <div className="absolute inset-0 z-50 bg-black/90 backdrop-blur-2xl flex flex-col items-center justify-between p-6 animate-fade-in text-white">
            <div className="text-center pt-8">
              <span className="text-xs text-pink-300 font-medium">تماس صوتی رمانتیک...</span>
              <h2 className="text-xl font-bold text-white mt-1">{activeCallChar.name}</h2>
              <span className="text-xs text-white/70 mt-1 block">در حال گفتگو • {activeCallChar.occupation}</span>
            </div>

            {/* Pulsing Avatar */}
            <div className="relative">
              <div className="w-32 h-32 rounded-full overflow-hidden ring-4 ring-pink-400 shadow-2xl animate-pulse">
                <img
                  src={activeCallChar.avatarUrl}
                  alt={activeCallChar.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-2 -right-2 p-2 rounded-full bg-pink-500 text-white shadow-lg">
                <Heart size={16} className="fill-white animate-ping" />
              </div>
            </div>

            {/* Romantic In-Call Quote */}
            <div className="p-4 rounded-3xl bg-white/10 border border-white/20 text-center max-w-xs backdrop-blur-md">
              <p className="text-xs text-white/90 leading-relaxed italic">
                «صدای گرمت تمام خستگی روزم رو از بین برد... خیلی خوشحالم که بهم زنگ زدی، مهربان.»
              </p>
            </div>

            {/* Call Controls */}
            <div className="flex items-center gap-6 pb-8">
              <button
                onClick={endVoiceCall}
                className="w-14 h-14 rounded-full bg-rose-600 hover:bg-rose-500 text-white flex items-center justify-center shadow-lg shadow-rose-600/40 transition-transform active:scale-95"
              >
                <PhoneOff size={22} />
              </button>
            </div>
          </div>
        )}

      </div>

      {/* Fullscreen CG Image Lightbox */}
      {selectedCGViewer && (
        <div 
          onClick={() => setSelectedCGViewer(null)}
          className="fixed inset-0 z-60 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer"
        >
          <div className="relative max-w-3xl max-h-[85vh] rounded-3xl overflow-hidden shadow-2xl border border-rose-500/50">
            <img 
              src={selectedCGViewer} 
              alt="Unlocked Romantic Moment" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      )}

    </div>
  );
};
