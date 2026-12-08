export interface GameUnitStatus {
  unitInstanceId: string;
  name: string;
  role: string;
  totalModels: number;
  modelsLost: number;
  woundsLost: number;
  maxWounds: number;
  isSlain: boolean;
  isPinned: boolean;
  isShaken: boolean;
  isImmobilized: boolean;
  isWeaponDestroyed: boolean;
  painTokensAllocated: number;
  customNotes?: string;
}

export interface PlayerGameState {
  name: string;
  armyListId?: string;
  faction: string;
  primaryScore: number;
  secondaryScores: Record<string, number>;
  selectedSecondaries: string[];
  commandPoints?: number;
  painTokenBank: number; // for Dark Eldar Power from Pain
  units: GameUnitStatus[];
}

export interface GameState {
  id: string;
  title: string;
  battlePackId: string;
  missionId: string;
  round: number; // 1 to 5
  activePlayerIndex: number; // 0 or 1
  phase: 'Movement' | 'Shooting' | 'Charge' | 'Combat' | 'End';
  nightFightingActive: boolean;
  nightFightingPhase: 'Dawn' | 'Day' | 'Dusk';
  activeWeather?: {
    roll: number;
    name: string;
    description: string;
  };
  players: [PlayerGameState, PlayerGameState];
  combatLog: Array<{
    id: string;
    timestamp: number;
    round: number;
    phase: string;
    message: string;
  }>;
}
