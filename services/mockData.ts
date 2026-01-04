import { User, ImagePost } from '../types';

// Seed data
const SEED_USERS: User[] = [
  { id: '1', username: 'alex_shots', email: 'alex@example.com', bio: 'Capturing the light.', avatar: 'https://picsum.photos/seed/alex/100/100' },
  { id: '2', username: 'creative_sarah', email: 'sarah@example.com', bio: 'Digital artist & dreamer.', avatar: 'https://picsum.photos/seed/sarah/100/100' },
];

const SEED_IMAGES: ImagePost[] = [
  // alex_shots
  {
    id: '101',
    userId: '1',
    username: 'alex_shots',
    url: 'https://picsum.photos/seed/101/600/800',
    title: 'Mountain Morning',
    description: 'A beautiful sunrise over the peaks.',
    tags: ['nature', 'mountain', 'sunrise'],
    createdAt: Date.now() - 100000
  },
  {
    id: '102',
    userId: '1',
    username: 'alex_shots',
    url: 'https://picsum.photos/seed/102/600/600',
    title: 'Urban Jungle',
    description: 'City lights at night.',
    tags: ['city', 'night', 'lights'],
    createdAt: Date.now() - 200000
  },
  {
    id: '105',
    userId: '1',
    username: 'alex_shots',
    url: 'https://picsum.photos/seed/105/600/800',
    title: 'Forest Path',
    description: 'Lost in the woods.',
    tags: ['nature', 'forest'],
    createdAt: Date.now() - 500000
  },

  // creative_sarah
  {
    id: '103',
    userId: '2',
    username: 'creative_sarah',
    url: 'https://picsum.photos/seed/103/600/900',
    title: 'Abstract Flow',
    description: 'Fluid simulation render.',
    tags: ['abstract', '3d', 'art'],
    createdAt: Date.now() - 300000
  },
  {
    id: '104',
    userId: '2',
    username: 'creative_sarah',
    url: 'https://picsum.photos/seed/104/800/600',
    title: 'Coffee Break',
    description: 'Essential fuel.',
    tags: ['coffee', 'lifestyle'],
    createdAt: Date.now() - 400000
  },
  {
    id: '106',
    userId: '2',
    username: 'creative_sarah',
    url: 'https://picsum.photos/seed/106/700/700',
    title: 'Neon Vibes',
    description: 'Cyberpunk aesthetic.',
    tags: ['neon', 'cyberpunk'],
    createdAt: Date.now() - 600000
  },

  // 🎨 NEW USER: visual_rohan
  {
    id: '107',
    userId: '3',
    username: 'visual_rohan',
    url: 'https://picsum.photos/seed/107/700/900',
    title: 'Silent Road',
    description: 'A quiet road surrounded by trees.',
    tags: ['road', 'nature', 'travel'],
    createdAt: Date.now() - 700000
  },
  {
    id: '108',
    userId: '3',
    username: 'visual_rohan',
    url: 'https://picsum.photos/seed/108/800/600',
    title: 'Golden Hour',
    description: 'Sunset tones over the city skyline.',
    tags: ['sunset', 'city', 'goldenhour'],
    createdAt: Date.now() - 800000
  },
  {
    id: '109',
    userId: '3',
    username: 'visual_rohan',
    url: 'https://picsum.photos/seed/109/600/800',
    title: 'Calm Waters',
    description: 'Reflections on a peaceful lake.',
    tags: ['water', 'reflection', 'calm'],
    createdAt: Date.now() - 900000
  }
];


// LocalStorage Keys
const USERS_KEY = 'creative_showcase_users';
const IMAGES_KEY = 'creative_showcase_images';
const SESSION_KEY = 'creative_showcase_session';

// In-memory fallback
const memoryStore: Record<string, any> = {};

// Helpers
const getStorage = <T>(key: string, seed: T): T => {
  try {
    const stored = localStorage.getItem(key);
    if (!stored) {
      localStorage.setItem(key, JSON.stringify(seed));
      return seed;
    }
    return JSON.parse(stored);
  } catch (e) {
    if (memoryStore[key] === undefined) {
      memoryStore[key] = seed;
    }
    return memoryStore[key];
  }
};

const setStorage = <T>(key: string, data: T) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    memoryStore[key] = data;
  }
};

const removeStorage = (key: string) => {
  try {
    localStorage.removeItem(key);
  } catch (e) {
    delete memoryStore[key];
  }
};

// API Methods
export const MockAPI = {
  getUsers: (): User[] => getStorage(USERS_KEY, SEED_USERS),
  
  getUserByUsername: (username: string): User | undefined => {
    const users = getStorage(USERS_KEY, SEED_USERS);
    return users.find(u => u.username === username);
  },

  createUser: (user: User): boolean => {
    const users = getStorage(USERS_KEY, SEED_USERS);
    const normalizedEmail = user.email.toLowerCase();
    
    if (users.find(u => u.username === user.username || u.email.toLowerCase() === normalizedEmail)) {
      return false; 
    }
    
    const userToSave = { ...user, email: normalizedEmail };
    users.push(userToSave);
    setStorage(USERS_KEY, users);
    return true;
  },

  getAllImages: (): ImagePost[] => {
    const images = getStorage(IMAGES_KEY, SEED_IMAGES);
    return [...images].sort(() => Math.random() - 0.5);
  },

  getUserImages: (username: string): ImagePost[] => {
    const images = getStorage(IMAGES_KEY, SEED_IMAGES);
    return images
      .filter(img => img.username === username)
      .sort((a, b) => b.createdAt - a.createdAt);
  },

  uploadImage: (image: ImagePost): void => {
    const images = getStorage(IMAGES_KEY, SEED_IMAGES);
    images.unshift(image);
    setStorage(IMAGES_KEY, images);
  },

  // ✅ DELETE IMAGE (ADDED)
  deleteImage: (id: string): void => {
    const images = getStorage(IMAGES_KEY, SEED_IMAGES);
    const updated = images.filter(img => img.id !== id);
    setStorage(IMAGES_KEY, updated);
  },

  login: (email: string): User | null => {
    const users = getStorage(USERS_KEY, SEED_USERS);
    const normalizedInput = email.toLowerCase().trim();
    const user = users.find(u => u.email.toLowerCase() === normalizedInput);
    if (user) {
      try {
        localStorage.setItem(SESSION_KEY, JSON.stringify(user));
      } catch (e) {
        memoryStore[SESSION_KEY] = user;
      }
      return user;
    }
    return null;
  },

  logout: () => {
    removeStorage(SESSION_KEY);
  },

  getCurrentUser: (): User | null => {
    try {
      const stored = localStorage.getItem(SESSION_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch (e) {
      return memoryStore[SESSION_KEY] || null;
    }
  }
};
