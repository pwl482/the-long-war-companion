import defaultCoreRules from '../data/coreRules.json';
import defaultBattlePacks from '../data/battlePacks.json';
import { getDefaultCodices } from '../utils/codexResolver';
import { RuleSection, BattlePack, CodexData } from '../types/rules';
import { ArmyList } from '../types/army';
import { GameState } from '../types/game';

const STORAGE_KEYS = {
  CORE_RULES: 'tlw_core_rules_v5',
  BATTLE_PACKS: 'tlw_battle_packs_v5',
  CODICES: 'tlw_codices_v5',
  ARMY_LISTS: 'tlw_army_lists_v5',
  GAME_STATE: 'tlw_game_state_v5',
};

// Safe JSON loader
function loadFromStorage<T>(key: string, defaultValue: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return defaultValue;
    return JSON.parse(raw) as T;
  } catch (e) {
    console.error(`Error loading ${key} from localStorage:`, e);
    return defaultValue;
  }
}

function saveToStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error(`Error saving ${key} to localStorage:`, e);
  }
}

export const StorageService = {
  // Rules
  getCoreRules(): RuleSection[] {
    return loadFromStorage<RuleSection[]>(STORAGE_KEYS.CORE_RULES, defaultCoreRules as unknown as RuleSection[]);
  },
  saveCoreRules(rules: RuleSection[]): void {
    saveToStorage(STORAGE_KEYS.CORE_RULES, rules);
  },

  getBattlePacks(): BattlePack[] {
    const loaded = loadFromStorage<BattlePack[]>(STORAGE_KEYS.BATTLE_PACKS, defaultBattlePacks as unknown as BattlePack[]);
    const merged = [...loaded];
    (defaultBattlePacks as unknown as BattlePack[]).forEach((def) => {
      const existingIdx = merged.findIndex((p) => p.id === def.id || p.name === def.name);
      if (existingIdx === -1) {
        merged.push(def);
      } else {
        merged[existingIdx] = def;
      }
    });
    return merged;
  },
  saveBattlePacks(packs: BattlePack[]): void {
    saveToStorage(STORAGE_KEYS.BATTLE_PACKS, packs);
  },

  getCodices(): CodexData[] {
    const defaultCodices = getDefaultCodices();
    const loaded = loadFromStorage<CodexData[]>(STORAGE_KEYS.CODICES, defaultCodices);
    const defaultIds = new Set(defaultCodices.map((d) => d.id));
    const defaultFactions = new Set(defaultCodices.map((d) => d.faction));
    const customCodices = loaded.filter(
      (c) => !defaultIds.has(c.id) && !defaultFactions.has(c.faction)
    );
    return [...defaultCodices, ...customCodices];
  },
  saveCodices(codices: CodexData[]): void {
    saveToStorage(STORAGE_KEYS.CODICES, codices);
  },

  resetRulesToDefault(): { coreRules: RuleSection[]; battlePacks: BattlePack[]; codices: CodexData[] } {
    const core = defaultCoreRules as unknown as RuleSection[];
    const bp = defaultBattlePacks as unknown as BattlePack[];
    const codex = getDefaultCodices();
    saveToStorage(STORAGE_KEYS.CORE_RULES, core);
    saveToStorage(STORAGE_KEYS.BATTLE_PACKS, bp);
    saveToStorage(STORAGE_KEYS.CODICES, codex);
    return { coreRules: core, battlePacks: bp, codices: codex };
  },

  // Army lists
  getArmyLists(): ArmyList[] {
    return loadFromStorage<ArmyList[]>(STORAGE_KEYS.ARMY_LISTS, []);
  },
  saveArmyLists(lists: ArmyList[]): void {
    saveToStorage(STORAGE_KEYS.ARMY_LISTS, lists);
  },
  saveArmyList(army: ArmyList): void {
    const lists = this.getArmyLists();
    const idx = lists.findIndex((a) => a.id === army.id);
    if (idx >= 0) {
      lists[idx] = { ...army, updatedAt: Date.now() };
    } else {
      lists.push({ ...army, createdAt: Date.now(), updatedAt: Date.now() });
    }
    this.saveArmyLists(lists);
  },
  deleteArmyList(id: string): void {
    const lists = this.getArmyLists().filter((a) => a.id !== id);
    this.saveArmyLists(lists);
  },

  // Active Game State
  getGameState(): GameState | null {
    return loadFromStorage<GameState | null>(STORAGE_KEYS.GAME_STATE, null);
  },
  saveGameState(state: GameState | null): void {
    saveToStorage(STORAGE_KEYS.GAME_STATE, state);
  },

  // Export / Import helpers
  exportJSON(filename: string, data: unknown): void {
    const jsonStr = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  },

  async readJSONFile(file: File): Promise<any> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const parsed = JSON.parse(e.target?.result as string);
          resolve(parsed);
        } catch (err) {
          reject(new Error('Invalid JSON format in file.'));
        }
      };
      reader.onerror = () => reject(new Error('Failed to read file.'));
      reader.readAsText(file);
    });
  },
};
