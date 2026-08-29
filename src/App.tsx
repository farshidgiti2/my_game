import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { 
  PlayerStats, 
  RomanticCharacter, 
  ChatThread, 
  SocialPost, 
  Mission, 
  SaveSlot, 
  StoryEvent, 
  ShopItem, 
  DialogueChoice,
  TimeOfDay 
} from './types';
import { INITIAL_CHARACTERS } from './data/characters';
import { STORY_EVENTS } from './data/storyEvents';
import { CITY_LOCATIONS } from './data/locations';
import { SHOP_ITEMS } from './data/shopItems';
import { INITIAL_CHAT_THREADS, INITIAL_POSTS } from './data/messages';
import { INITIAL_MISSIONS } from './data/missions';
import { audioManager } from './utils/audio';

import { Navigation } from './components/Navigation';
import { CityMap } from './components/CityMap';
import { RomanceTab } from './components/RomanceTab';
import { ApartmentView } from './components/ApartmentView';
import { VisualNovelScene } from './components/VisualNovelScene';
import { DateScene } from './components/DateScene';
import { PhoneApp } from './components/PhoneApp';
import { CharacterDetailModal } from './components/CharacterDetailModal';
import { ShopModal } from './components/ShopModal';
import { CharacterCustomizer } from './components/CharacterCustomizer';
import { MissionsModal } from './components/MissionsModal';
import { SaveLoadModal } from './components/SaveLoadModal';
import { EndingView } from './components/EndingView';
import { SettingsModal } from './components/SettingsModal';

const STORAGE_KEY = 'tehran_modern_romance_save_v1';

export default function App() {
  // --- PLAYER STATS STATE ---
  const [playerStats, setPlayerStats] = useState<PlayerStats>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.playerStats) return parsed.playerStats;
      } catch (e) {
        console.error(e);
      }
    }
    return {
      name: 'آریا رادمنش',
      money: 1850000,
      energy: 100,
      maxEnergy: 100,
      charisma: 35,
      intellect: 25,
      fashion: 30,
      fitness: 25,
      day: 1,
      timeOfDay: 'morning',
      apartmentTier: 'studio',
      avatar: {
        skinTone: 'medium',
        hairStyle: 'short_modern',
        hairColor: 'black',
        facialHair: 'stubble',
        outfitId: 'outfit_smart_casual',
        accessoryId: 'acc_gold_watch',
        cologneId: 'acc_cologne_bleu'
      },
      inventory: {
        clothes: ['outfit_smart_casual'],
        accessories: ['acc_gold_watch'],
        furniture: ['furn_ambient_lights'],
        gifts: { gift_rose_bouquet: 1, gift_dark_chocolate: 1 }
      },
      unlockedCGs: ['cg_sara_cafe_meeting'],
      completedDatesCount: 0,
      unlockedEndings: []
    };
  });

  // --- CHARACTERS STATE ---
  const [characters, setCharacters] = useState<RomanticCharacter[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.characters) return parsed.characters;
      } catch (e) {
        console.error(e);
      }
    }
    return INITIAL_CHARACTERS;
  });

  // --- CHAT THREADS STATE ---
  const [chatThreads, setChatThreads] = useState<{ [charId: string]: ChatThread }>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.chatThreads) return parsed.chatThreads;
      } catch (e) {
        console.error(e);
      }
    }
    return INITIAL_CHAT_THREADS;
  });

  // --- SOCIAL POSTS STATE ---
  const [posts, setPosts] = useState<SocialPost[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.posts) return parsed.posts;
      } catch (e) {
        console.error(e);
      }
    }
    return INITIAL_POSTS;
  });

  // --- MISSIONS STATE ---
  const [missions, setMissions] = useState<Mission[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.missions) return parsed.missions;
      } catch (e) {
        console.error(e);
      }
    }
    return INITIAL_MISSIONS;
  });

  // --- COMPLETED STORY EVENTS ---
  const [completedEvents, setCompletedEvents] = useState<string[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.completedEvents) return parsed.completedEvents;
      } catch (e) {
        console.error(e);
      }
    }
    return [];
  });

  // --- SAVE SLOTS ---
  const [saveSlots, setSaveSlots] = useState<SaveSlot[]>(() => {
    const saved = localStorage.getItem('tehran_romance_slots_v1');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return [];
  });

  // --- UI NAVIGATION & MODALS ---
  const [activeTab, setActiveTab] = useState<string>('city');
  const [activeStoryEvent, setActiveStoryEvent] = useState<StoryEvent | null>(null);
  const [activeDateInfo, setActiveDateInfo] = useState<{
    character: RomanticCharacter;
    locationName: string;
    locationBg: string;
  } | null>(null);
  const [selectedDetailCharId, setSelectedDetailCharId] = useState<string | null>(null);
  const [isPhoneOpen, setIsPhoneOpen] = useState(false);
  const [isShopOpen, setIsShopOpen] = useState(false);
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false);
  const [isMissionsOpen, setIsMissionsOpen] = useState(false);
  const [isSaveLoadOpen, setIsSaveLoadOpen] = useState(false);
  const [isEndingsOpen, setIsEndingsOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(() => audioManager.getMuted());

  // Orchestrate dynamic BGM tracks based on active scene / modal
  useEffect(() => {
    if (activeStoryEvent) {
      audioManager.switchTrack('story');
    } else if (activeDateInfo) {
      audioManager.switchTrack('date');
    } else if (isPhoneOpen) {
      audioManager.switchTrack('phone');
    } else if (activeTab === 'apartment') {
      audioManager.switchTrack('apartment');
    } else {
      audioManager.switchTrack('city');
    }
  }, [activeStoryEvent, activeDateInfo, isPhoneOpen, activeTab]);

  // Auto-Save Effect
  useEffect(() => {
    const stateToSave = {
      playerStats,
      characters,
      chatThreads,
      posts,
      missions,
      completedEvents
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stateToSave));
  }, [playerStats, characters, chatThreads, posts, missions, completedEvents]);

  // Initial prologue trigger if fresh game
  useEffect(() => {
    if (completedEvents.length === 0 && playerStats.day === 1) {
      const prologue = STORY_EVENTS.find(e => e.id === 'prologue_intro');
      if (prologue) {
        setActiveStoryEvent(prologue);
      }
    }
  }, []);

  // Time advancement logic
  const advanceTimeOfDay = (restoreFullEnergy = false) => {
    const order: TimeOfDay[] = ['morning', 'afternoon', 'evening', 'night'];
    const currentIndex = order.indexOf(playerStats.timeOfDay);
    const nextIndex = (currentIndex + 1) % order.length;
    const nextTime = order[nextIndex];
    const isNewDay = nextIndex === 0;

    setPlayerStats(prev => ({
      ...prev,
      timeOfDay: nextTime,
      day: isNewDay ? prev.day + 1 : prev.day,
      energy: restoreFullEnergy ? prev.maxEnergy : Math.max(10, prev.energy)
    }));

    if (isNewDay) {
      // Refresh daily missions
      setMissions(prev => prev.map(m => m.category === 'daily' ? { ...m, isCompleted: false, isClaimed: false, progress: 0 } : m));
    }
  };

  // Perform city activity
  const handlePerformActivity = (locationId: string, activityId: string) => {
    const loc = CITY_LOCATIONS.find(l => l.id === locationId);
    if (!loc) return;
    const act = loc.possibleActivities.find(a => a.id === activityId);
    if (!act) return;

    if (playerStats.energy < act.energyCost && act.energyCost > 0) return;
    if (playerStats.money < act.moneyCost) return;

    setPlayerStats(prev => {
      let newEnergy = prev.energy - act.energyCost;
      if (act.energyCost < 0) {
        newEnergy = Math.min(prev.maxEnergy, prev.energy + Math.abs(act.energyCost));
      }
      return {
        ...prev,
        energy: Math.max(0, Math.min(prev.maxEnergy, newEnergy)),
        money: prev.money - act.moneyCost + (act.moneyEarned || 0)
      };
    });

    if (act.timeConsumed) {
      advanceTimeOfDay();
    }

    // Check mission progress
    if (locationId === 'loc_cafe' && activityId === 'act_drink_coffee') {
      completeMission('mis_daily_coffee');
    } else if (act.moneyEarned && act.moneyEarned > 0) {
      completeMission('mis_work_project');
    }
  };

  // Date Initiation
  const handleInitiateDate = (characterId: string, locationId?: string) => {
    const char = characters.find(c => c.id === characterId);
    if (!char) return;

    const targetLoc = locationId 
      ? CITY_LOCATIONS.find(l => l.id === locationId) 
      : CITY_LOCATIONS.find(l => l.id === char.favoriteLocations[0]) || CITY_LOCATIONS[1];

    setActiveDateInfo({
      character: char,
      locationName: targetLoc?.name || 'کافه رمانتیک',
      locationBg: targetLoc?.imageTheme || 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80'
    });
  };

  // Complete Date
  const handleCompleteDate = (affectionGained: number, trustGained: number, giftUsedId?: string) => {
    if (!activeDateInfo) return;
    const charId = activeDateInfo.character.id;

    setCharacters(prev => prev.map(c => {
      if (c.id === charId) {
        const newAffection = Math.min(100, c.affection + affectionGained);
        const newTrust = Math.min(100, c.trust + trustGained);
        let newLevel = c.relationshipLevel;
        if (newAffection >= 80) newLevel = 4;
        else if (newAffection >= 50) newLevel = 3;
        else if (newAffection >= 25) newLevel = 2;

        return {
          ...c,
          affection: newAffection,
          trust: newTrust,
          relationshipLevel: newLevel,
          currentMood: 'love',
          isDating: newLevel >= 3
        };
      }
      return c;
    }));

    setPlayerStats(prev => {
      const newInventoryGifts = { ...prev.inventory.gifts };
      if (giftUsedId && newInventoryGifts[giftUsedId] > 0) {
        newInventoryGifts[giftUsedId] -= 1;
      }
      return {
        ...prev,
        completedDatesCount: prev.completedDatesCount + 1,
        charisma: prev.charisma + 5,
        energy: Math.max(0, prev.energy - 20),
        inventory: {
          ...prev.inventory,
          gifts: newInventoryGifts
        }
      };
    });

    completeMission('mis_first_date');
    setActiveDateInfo(null);
    advanceTimeOfDay();
  };

  // Complete Story Event
  const handleCompleteStoryEvent = () => {
    if (!activeStoryEvent) return;

    setCompletedEvents(prev => [...prev, activeStoryEvent.id]);

    if (activeStoryEvent.onCompleteReward) {
      const rew = activeStoryEvent.onCompleteReward;
      setPlayerStats(prev => ({
        ...prev,
        money: prev.money + (rew.money || 0),
        charisma: prev.charisma + (rew.charisma || 0),
        unlockedCGs: rew.unlockCG && !prev.unlockedCGs.includes(rew.unlockCG) 
          ? [...prev.unlockedCGs, rew.unlockCG] 
          : prev.unlockedCGs
      }));

      if (rew.affection) {
        setCharacters(prev => prev.map(c => {
          if (c.id === activeStoryEvent.characterId) {
            const newAff = Math.min(100, c.affection + rew.affection!);
            return {
              ...c,
              affection: newAff,
              unlockedMoments: rew.unlockMilestone ? [...c.unlockedMoments, rew.unlockMilestone] : c.unlockedMoments
            };
          }
          return c;
        }));
      }
    }

    setActiveStoryEvent(null);
  };

  // Choice selected in Visual Novel
  const handleChoiceSelected = (choice: DialogueChoice) => {
    if (!activeStoryEvent) return;

    if (choice.affectionChange || choice.trustChange) {
      setCharacters(prev => prev.map(c => {
        if (c.id === activeStoryEvent.characterId) {
          return {
            ...c,
            affection: Math.min(100, Math.max(0, c.affection + (choice.affectionChange || 0))),
            trust: Math.min(100, Math.max(0, c.trust + (choice.trustChange || 0))),
            currentMood: choice.responseMood || c.currentMood
          };
        }
        return c;
      }));
    }

    if (choice.moneyCost) {
      setPlayerStats(prev => ({ ...prev, money: Math.max(0, prev.money - choice.moneyCost!) }));
    }

    if (choice.unlockCG) {
      setPlayerStats(prev => ({
        ...prev,
        unlockedCGs: prev.unlockedCGs.includes(choice.unlockCG!) ? prev.unlockedCGs : [...prev.unlockedCGs, choice.unlockCG!]
      }));
    }
  };

  // Buy Shop Item
  const handleBuyShopItem = (item: ShopItem) => {
    if (playerStats.money < item.price) return;

    setPlayerStats(prev => {
      const newInventory = { ...prev.inventory };
      if (item.category === 'clothing') {
        newInventory.clothes = [...newInventory.clothes, item.id];
      } else if (item.category === 'accessory') {
        newInventory.accessories = [...newInventory.accessories, item.id];
      } else if (item.category === 'furniture') {
        newInventory.furniture = [...newInventory.furniture, item.id];
      } else if (item.category === 'gift') {
        newInventory.gifts = {
          ...newInventory.gifts,
          [item.id]: (newInventory.gifts[item.id] || 0) + 1
        };
      }

      return {
        ...prev,
        money: prev.money - item.price,
        charisma: prev.charisma + (item.buffs?.charisma || 0),
        fashion: prev.fashion + (item.buffs?.fashion || 0),
        intellect: prev.intellect + (item.buffs?.intellect || 0),
        inventory: newInventory
      };
    });

    if (item.category === 'gift') {
      completeMission('mis_buy_gift');
    } else if (item.category === 'furniture') {
      completeMission('mis_upgrade_apartment');
    }
  };

  // Direct Gift Giving from dossier
  const handleGiveDirectGift = (charId: string, giftId: string) => {
    const gift = SHOP_ITEMS.find(i => i.id === giftId);
    if (!gift) return;

    setPlayerStats(prev => {
      const gifts = { ...prev.inventory.gifts };
      if (gifts[giftId] > 0) {
        gifts[giftId] -= 1;
      }
      return {
        ...prev,
        inventory: { ...prev.inventory, gifts }
      };
    });

    const char = characters.find(c => c.id === charId);
    const isFavorite = char?.favoriteGifts.includes(giftId);
    const bonus = isFavorite ? 30 : 18;

    setCharacters(prev => prev.map(c => {
      if (c.id === charId) {
        return {
          ...c,
          affection: Math.min(100, c.affection + bonus),
          trust: Math.min(100, c.trust + 10),
          currentMood: 'love'
        };
      }
      return c;
    }));
  };

  // Phone Message Choice Reply
  const handleSendMessageReply = (characterId: string, messageId: string, replyIndex: number) => {
    const thread = chatThreads[characterId];
    if (!thread) return;
    const msg = thread.messages.find(m => m.id === messageId);
    if (!msg || !msg.replyOptions) return;
    const option = msg.replyOptions[replyIndex];
    if (!option) return;

    // Add player reply and character response
    const playerMsg = {
      id: `reply_${Date.now()}`,
      senderId: 'player',
      senderName: playerStats.name,
      text: option.text,
      time: 'هم‌اکنون',
      isRead: true
    };

    const charRespMsg = {
      id: `resp_${Date.now() + 1}`,
      senderId: characterId,
      senderName: characters.find(c => c.id === characterId)?.name || 'همراه',
      text: option.responseText,
      time: 'هم‌اکنون',
      isRead: true
    };

    setChatThreads(prev => ({
      ...prev,
      [characterId]: {
        ...prev[characterId],
        unreadCount: 0,
        messages: prev[characterId].messages.map(m => m.id === messageId ? { ...m, chosenReply: option.text } : m).concat([playerMsg, charRespMsg])
      }
    }));

    setCharacters(prev => prev.map(c => {
      if (c.id === characterId) {
        return {
          ...c,
          affection: Math.min(100, c.affection + option.affectionBonus)
        };
      }
      return c;
    }));
  };

  // Like Social Post
  const handleLikePost = (postId: string) => {
    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        return {
          ...p,
          likes: p.isLikedByPlayer ? p.likes - 1 : p.likes + 1,
          isLikedByPlayer: !p.isLikedByPlayer
        };
      }
      return p;
    }));
  };

  // Add Comment to Post
  const handleAddComment = (postId: string, text: string) => {
    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        return {
          ...p,
          comments: [...p.comments, { author: playerStats.name, text }]
        };
      }
      return p;
    }));
  };

  // Invite Partner over to Apartment
  const handleInvitePartnerOver = (characterId: string, activityType: 'dinner' | 'movie' | 'cuddle') => {
    const char = characters.find(c => c.id === characterId);
    if (!char) return;

    audioManager.playHeartSound();
    confetti({
      particleCount: 90,
      spread: 70,
      origin: { y: 0.6 }
    });

    setCharacters(prev => prev.map(c => {
      if (c.id === characterId) {
        return {
          ...c,
          affection: Math.min(100, c.affection + 25),
          trust: Math.min(100, c.trust + 20),
          currentMood: 'love',
          unlockedMoments: [...c.unlockedMoments, `شب رویایی دونفره در پنت‌هاوس (${activityType === 'dinner' ? 'شام رمانتیک' : activityType === 'movie' ? 'فیلم دونفره' : 'خلوت بالکن'})`]
        };
      }
      return c;
    }));

    setPlayerStats(prev => ({
      ...prev,
      energy: Math.max(0, prev.energy - 25),
      charisma: prev.charisma + 8
    }));

    advanceTimeOfDay();
  };

  // Upgrade Apartment
  const handleUpgradeApartment = (tier: 'loft' | 'luxury_penthouse', cost: number) => {
    if (playerStats.money < cost) return;
    setPlayerStats(prev => ({
      ...prev,
      apartmentTier: tier,
      money: prev.money - cost,
      charisma: prev.charisma + 25
    }));
  };

  // Missions helper
  const completeMission = (missionId: string) => {
    setMissions(prev => prev.map(m => m.id === missionId ? { ...m, isCompleted: true, progress: m.target } : m));
  };

  const handleClaimMissionReward = (missionId: string) => {
    const mis = missions.find(m => m.id === missionId);
    if (!mis || mis.isClaimed || !mis.isCompleted) return;

    setPlayerStats(prev => ({
      ...prev,
      money: prev.money + mis.rewardMoney,
      charisma: prev.charisma + mis.rewardCharisma
    }));

    setMissions(prev => prev.map(m => m.id === missionId ? { ...m, isClaimed: true } : m));
  };

  // Save / Load Slots
  const handleSaveToSlot = (slotId: number) => {
    const newSlot: SaveSlot = {
      id: slotId,
      timestamp: new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' }),
      saveName: `ذخیره اسلات ${slotId} • روز ${playerStats.day}`,
      playerStats,
      characters,
      chatThreads,
      missions,
      completedEvents,
      posts
    };

    const updated = saveSlots.filter(s => s.id !== slotId).concat([newSlot]);
    setSaveSlots(updated);
    localStorage.setItem('tehran_romance_slots_v1', JSON.stringify(updated));
  };

  const handleLoadFromSlot = (slot: SaveSlot) => {
    setPlayerStats(slot.playerStats);
    setCharacters(slot.characters);
    setChatThreads(slot.chatThreads);
    setMissions(slot.missions);
    setCompletedEvents(slot.completedEvents);
    setPosts(slot.posts);
    setIsSaveLoadOpen(false);
  };

  const handleDeleteSlot = (slotId: number) => {
    const updated = saveSlots.filter(s => s.id !== slotId);
    setSaveSlots(updated);
    localStorage.setItem('tehran_romance_slots_v1', JSON.stringify(updated));
  };

  const handleExportSave = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify({
      playerStats,
      characters,
      chatThreads,
      missions,
      completedEvents,
      posts
    }));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `romance_game_backup_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleImportSave = (jsonText: string) => {
    try {
      const parsed = JSON.parse(jsonText);
      if (parsed.playerStats) setPlayerStats(parsed.playerStats);
      if (parsed.characters) setCharacters(parsed.characters);
      if (parsed.chatThreads) setChatThreads(parsed.chatThreads);
      if (parsed.missions) setMissions(parsed.missions);
      if (parsed.completedEvents) setCompletedEvents(parsed.completedEvents);
      if (parsed.posts) setPosts(parsed.posts);
      setIsSaveLoadOpen(false);
      audioManager.playFanfare();
    } catch (e) {
      alert('خطا در بارگذاری فایل ذخیره.');
    }
  };

  // Reset Game
  const handleResetGame = () => {
    localStorage.removeItem(STORAGE_KEY);
    window.location.reload();
  };

  // Unread messages count
  const unreadMessagesCount = (Object.values(chatThreads) as ChatThread[]).reduce((acc, t) => acc + (t.unreadCount || 0), 0);
  const unclaimedMissionsCount = missions.filter(m => m.isCompleted && !m.isClaimed).length;

  // Available story events ready to trigger
  const availableStoryEvents = STORY_EVENTS.filter(e => {
    if (completedEvents.includes(e.id)) return false;
    const char = characters.find(c => c.id === e.characterId);
    if (!char) return false;
    return char.affection >= e.requiredAffection && char.relationshipLevel >= e.requiredLevel;
  });

  const selectedDossierCharacter = characters.find(c => c.id === selectedDetailCharId);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-950 to-pink-950 text-white font-['Vazirmatn',sans-serif] selection:bg-pink-500 selection:text-white relative overflow-x-hidden">
      {/* Ambient background light effects */}
      <div className="fixed inset-0 opacity-30 bg-[radial-gradient(circle_at_50%_20%,rgba(255,255,255,0.12),transparent_65%)] pointer-events-none z-0" />
      <div className="fixed inset-0 opacity-20 bg-[radial-gradient(circle_at_85%_75%,rgba(236,72,153,0.2),transparent_60%)] pointer-events-none z-0" />
      
      <div className="relative z-10">
        {/* Top Navigation & Status Bar */}
        <Navigation
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        playerStats={playerStats}
        unreadMessagesCount={unreadMessagesCount}
        unclaimedMissionsCount={unclaimedMissionsCount}
        onOpenPhone={() => setIsPhoneOpen(true)}
        onOpenSaveLoad={() => setIsSaveLoadOpen(true)}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onOpenCustomizer={() => setIsCustomizerOpen(true)}
        isMuted={isMuted}
        onToggleMute={() => {
          const next = !isMuted;
          setIsMuted(next);
          audioManager.setMuted(next);
        }}
      />

      {/* Main Viewport Content based on activeTab */}
      <main className="transition-all duration-300">
        {activeTab === 'city' && (
          <CityMap
            playerStats={playerStats}
            characters={characters}
            onPerformActivity={handlePerformActivity}
            onInitiateDate={handleInitiateDate}
            onSelectCharacter={(charId) => setSelectedDetailCharId(charId)}
            onOpenApartment={() => setActiveTab('apartment')}
            onOpenShop={() => setIsShopOpen(true)}
          />
        )}

        {activeTab === 'apartment' && (
          <ApartmentView
            playerStats={playerStats}
            characters={characters}
            furnitureItems={SHOP_ITEMS.filter(i => i.category === 'furniture')}
            onSleepAndAdvanceTime={() => advanceTimeOfDay(true)}
            onUpgradeApartment={handleUpgradeApartment}
            onInvitePartnerOver={handleInvitePartnerOver}
            onOpenCustomizer={() => setIsCustomizerOpen(true)}
            onOpenShop={() => setIsShopOpen(true)}
          />
        )}

        {activeTab === 'romance' && (
          <RomanceTab
            characters={characters}
            availableEvents={availableStoryEvents}
            onSelectCharacter={(charId) => setSelectedDetailCharId(charId)}
            onStartStoryEvent={(evt) => setActiveStoryEvent(evt)}
            onInitiateDate={handleInitiateDate}
            onOpenPhoneChat={(charId) => {
              setIsPhoneOpen(true);
            }}
            onOpenEndings={() => setIsEndingsOpen(true)}
          />
        )}

        {activeTab === 'shop' && (
          <div className="pt-4">
            <ShopModal
              playerStats={playerStats}
              onBuyItem={handleBuyShopItem}
              onClose={() => setActiveTab('city')}
            />
          </div>
        )}

        {activeTab === 'missions' && (
          <div className="pt-4">
            <MissionsModal
              missions={missions}
              onClaimReward={handleClaimMissionReward}
              onClose={() => setActiveTab('city')}
            />
          </div>
        )}
      </main>

      {/* --- MODALS & FULLSCREEN OVERLAYS --- */}

      {/* Visual Novel Story Reader */}
      {activeStoryEvent && (
        <VisualNovelScene
          event={activeStoryEvent}
          character={characters.find(c => c.id === activeStoryEvent.characterId)}
          onChoiceSelected={handleChoiceSelected}
          onCompleteScene={handleCompleteStoryEvent}
          onClose={() => setActiveStoryEvent(null)}
        />
      )}

      {/* Date Simulator Modal */}
      {activeDateInfo && (
        <DateScene
          character={activeDateInfo.character}
          locationName={activeDateInfo.locationName}
          locationBg={activeDateInfo.locationBg}
          playerInventoryGifts={playerStats.inventory.gifts}
          shopGifts={SHOP_ITEMS.filter(i => i.category === 'gift')}
          onCompleteDate={handleCompleteDate}
          onClose={() => setActiveDateInfo(null)}
        />
      )}

      {/* Character Dossier Modal */}
      {selectedDossierCharacter && (
        <CharacterDetailModal
          character={selectedDossierCharacter}
          shopGifts={SHOP_ITEMS.filter(i => i.category === 'gift')}
          playerInventoryGifts={playerStats.inventory.gifts}
          onStartChat={(charId) => {
            setSelectedDetailCharId(null);
            setIsPhoneOpen(true);
          }}
          onInitiateDate={(charId) => {
            setSelectedDetailCharId(null);
            handleInitiateDate(charId);
          }}
          onGiveDirectGift={handleGiveDirectGift}
          onClose={() => setSelectedDetailCharId(null)}
        />
      )}

      {/* Smartphone Modal */}
      {isPhoneOpen && (
        <PhoneApp
          characters={characters}
          chatThreads={chatThreads}
          posts={posts}
          unlockedCGs={playerStats.unlockedCGs}
          onSendMessageReply={handleSendMessageReply}
          onLikePost={handleLikePost}
          onAddComment={handleAddComment}
          onClose={() => setIsPhoneOpen(false)}
        />
      )}

      {/* Shop Modal */}
      {isShopOpen && (
        <ShopModal
          playerStats={playerStats}
          onBuyItem={handleBuyShopItem}
          onClose={() => setIsShopOpen(false)}
        />
      )}

      {/* Character Customizer */}
      {isCustomizerOpen && (
        <CharacterCustomizer
          playerStats={playerStats}
          onSaveAvatar={(newAvatar) => setPlayerStats(prev => ({ ...prev, ...newAvatar }))}
          onClose={() => setIsCustomizerOpen(false)}
        />
      )}

      {/* Missions Modal */}
      {isMissionsOpen && (
        <MissionsModal
          missions={missions}
          onClaimReward={handleClaimMissionReward}
          onClose={() => setIsMissionsOpen(false)}
        />
      )}

      {/* Save / Load Modal */}
      {isSaveLoadOpen && (
        <SaveLoadModal
          slots={saveSlots}
          onSaveToSlot={handleSaveToSlot}
          onLoadFromSlot={handleLoadFromSlot}
          onDeleteSlot={handleDeleteSlot}
          onExportSave={handleExportSave}
          onImportSave={handleImportSave}
          onClose={() => setIsSaveLoadOpen(false)}
        />
      )}

      {/* Endings Gallery Modal */}
      {isEndingsOpen && (
        <EndingView
          unlockedEndings={playerStats.unlockedEndings}
          characters={characters}
          onTriggerEnding={(endingId) => {
            setPlayerStats(prev => ({
              ...prev,
              unlockedEndings: prev.unlockedEndings.includes(endingId) ? prev.unlockedEndings : [...prev.unlockedEndings, endingId]
            }));
          }}
          onResetGame={handleResetGame}
          onClose={() => setIsEndingsOpen(false)}
        />
      )}

      {/* Settings Modal */}
      {isSettingsOpen && (
        <SettingsModal
          isMuted={isMuted}
          onToggleMute={() => {
            const next = !isMuted;
            setIsMuted(next);
            audioManager.setMuted(next);
          }}
          onResetGame={handleResetGame}
          onClose={() => setIsSettingsOpen(false)}
        />
      )}

      </div>
    </div>
  );
}
