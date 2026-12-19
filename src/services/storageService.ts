import { INITIAL_CATEGORIES, INITIAL_PRODUCTS, INITIAL_SETTINGS } from '../data/initialData';
import { Category, Product, StoreSettings } from '../types/catalog';

const KEYS = {
  categories: 'darlene_joias_categories_v2',
  products: 'darlene_joias_products_v1',
  settings: 'darlene_joias_settings_v1',
} as const;

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignora erros de cota ou modo privado
  }
}

export const storageService = {
  getCategories: (): Category[] => readStorage(KEYS.categories, INITIAL_CATEGORIES),
  saveCategories: (categories: Category[]): void => writeStorage(KEYS.categories, categories),

  getProducts: (): Product[] => {
    const items = readStorage(KEYS.products, INITIAL_PRODUCTS);
    return items.map((item) => ({
      ...item,
      featured: item.featured ?? true,
    }));
  },
  saveProducts: (products: Product[]): void => writeStorage(KEYS.products, products),

  getSettings: (): StoreSettings => {
    const stored = readStorage(KEYS.settings, INITIAL_SETTINGS);
    const limit = stored.homeLimit ?? INITIAL_SETTINGS.homeLimit;
    const evenLimit = limit % 2 === 0 && limit >= 2 ? limit : 6;
    return {
      ...INITIAL_SETTINGS,
      ...stored,
      homeLimit: evenLimit,
    };
  },
  saveSettings: (settings: StoreSettings): void => writeStorage(KEYS.settings, settings),
};
