export type TimeOfDay = 'morning' | 'afternoon' | 'evening' | 'night';

export interface PlayerStats {
  name: string;
  money: number;
  energy: number;
  maxEnergy: number;
  charisma: number;
  intellect: number;
  fashion: number;
  fitness: number;
  day: number;
  timeOfDay: TimeOfDay;
  apartmentTier: 'studio' | 'loft' | 'luxury_penthouse';
  avatar: {
    skinTone: string;
    hairStyle: string;
    hairColor: string;
    facialHair: string;
    outfitId: string;
    accessoryId: string;
    cologneId: string;
  };
  inventory: {
    clothes: string[];
    accessories: string[];
    furniture: string[];
    gifts: { [itemId: string]: number };
  };
  unlockedCGs: string[];
  completedDatesCount: number;
  unlockedEndings: string[];
}

export type CharacterMood = 'happy' | 'blush' | 'love' | 'surprised' | 'teasing' | 'thoughtful' | 'upset';

export interface RomanticCharacter {
  id: string;
  name: string;
  englishName: string;
  age: number; // Must be 18+
  occupation: string;
  personality: string;
  styleDescription: string;
  bio: string;
  interests: string[];
  favoriteGifts: string[];
  dislikedGifts: string[];
  favoriteLocations: string[];
  voiceTone: string;
  avatarUrl: string;
  portraitBackground: string;
  themeColor: string;
  accentColor: string;
  relationshipLevel: number; // 1 to 5
  affection: number; // 0 to 100
  trust: number; // 0 to 100
  jealousy: number; // 0 to 100
  isMet: boolean;
  isDating: boolean;
  isEngaged: boolean;
  unlockedMoments: string[];
  lastDateDay?: number;
  currentMood: CharacterMood;
  currentOutfit: string;
}

export interface DialogueChoice {
  text: string;
  affectionChange?: number;
  trustChange?: number;
  jealousyChange?: number;
  moneyCost?: number;
  energyCost?: number;
  requiredStat?: {
    stat: 'charisma' | 'intellect' | 'fashion' | 'fitness';
    minValue: number;
  };
  nextDialogueIndex?: number;
  nextSceneId?: string;
  responseDialogue?: string;
  responseMood?: CharacterMood;
  grantItem?: string;
  unlockCG?: string;
  cinematicEffect?: 'shake' | 'flash' | 'heart' | 'fade';
}

export interface DialogueStep {
  speaker: string; // Character name or 'شما' (You) or 'راوی' (Narrator)
  speakerId?: string;
  text: string;
  mood?: CharacterMood;
  locationBg?: string;
  choices?: DialogueChoice[];
  sfx?: string;
  cgImage?: string;
  unlockCG?: string;
  cinematicEffect?: 'shake' | 'flash' | 'heart' | 'fade';
}

export interface StoryEvent {
  id: string;
  title: string;
  characterId: string;
  requiredAffection: number;
  requiredLevel: number;
  requiredLocation?: string;
  requiredTimeOfDay?: TimeOfDay;
  dialogueSteps: DialogueStep[];
  onCompleteReward?: {
    money?: number;
    charisma?: number;
    intellect?: number;
    fitness?: number;
    fashion?: number;
    affection?: number;
    unlockCG?: string;
    unlockMilestone?: string;
  };
}

export interface ChatMessage {
  id: string;
  senderId: string; // 'player' or character id
  senderName: string;
  text: string;
  time: string;
  photoUrl?: string;
  isAudio?: boolean;
  audioDuration?: string;
  isRead: boolean;
  replyOptions?: {
    text: string;
    affectionBonus: number;
    responseText: string;
  }[];
  chosenReply?: string;
}

export interface ChatThread {
  characterId: string;
  messages: ChatMessage[];
  unreadCount: number;
  isTyping?: boolean;
}

export interface SocialPost {
  id: string;
  characterId: string;
  authorName: string;
  authorAvatar: string;
  timeAgo: string;
  imageUrl?: string;
  caption: string;
  likes: number;
  isLikedByPlayer: boolean;
  comments: {
    author: string;
    text: string;
  }[];
}

export interface ShopItem {
  id: string;
  name: string;
  category: 'clothing' | 'accessory' | 'furniture' | 'gift';
  price: number;
  description: string;
  icon: string;
  buffs?: {
    charisma?: number;
    intellect?: number;
    fashion?: number;
    fitness?: number;
    energyRestore?: number;
  };
  targetHeroine?: string; // For gifts
}

export interface CityLocation {
  id: string;
  name: string;
  category: 'romance' | 'work' | 'shopping' | 'leisure' | 'home';
  description: string;
  icon: string;
  bgGradient: string;
  imageTheme: string;
  availableCharacters: string[];
  possibleActivities: {
    id: string;
    name: string;
    energyCost: number;
    moneyCost: number;
    moneyEarned?: number;
    timeConsumed: boolean;
    rewardDescription: string;
  }[];
}

export interface Mission {
  id: string;
  title: string;
  description: string;
  rewardMoney: number;
  rewardCharisma: number;
  isCompleted: boolean;
  isClaimed: boolean;
  progress: number;
  target: number;
  category: 'daily' | 'romance' | 'career';
}

export interface SaveSlot {
  id: number;
  timestamp: string;
  saveName: string;
  playerStats: PlayerStats;
  characters: RomanticCharacter[];
  chatThreads: { [characterId: string]: ChatThread };
  missions: Mission[];
  completedEvents: string[];
  posts: SocialPost[];
}
