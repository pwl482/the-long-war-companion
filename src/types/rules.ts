export interface StatLine {
  M?: string;
  WS?: number;
  BS?: number;
  S?: number;
  T?: number;
  W?: number;
  A?: number;
  I?: number;
  Ld?: number;
  Sv?: string;
  Inv?: string;
  Front?: number;
  Side?: number;
  Rear?: number;
  Capacity?: number;
}

export interface WeaponProfile {
  name: string;
  type: string;
  range: string;
  strength: string | number;
  ap: string | number;
  rules?: string[];
  description?: string;
}

export interface UnitOption {
  id: string;
  name: string;
  cost: number;
  type?:
    | 'add_model'
    | 'exchange_weapon'
    | 'purchase_wargear'
    | 'upgrade_character'
    | 'custom'
    | 'psychic_power'
    | 'machine_rite'
    | 'prayer';
  maxCount?: number;
  quotaGroup?: string;
  quotaMax?: number;
  quotaPerModels?: number;
  quotaAllowance?: number;
  minSquadSize?: number;
  targetModel?: string;
  isPerModelCost?: boolean;
  addsModels?: number;
}

export interface UnitModelLayout {
  name: string;
  count: number;
  maxCount?: number;
  isLeader?: boolean;
  canAddMore?: boolean;
  cost?: number;
  statsKey?: string;
  wargear: string[];
  specialRules?: string[];
}

export interface UnitDataSheet {
  id: string;
  name: string;
  role: 'HQ' | 'Troops' | 'Elite' | 'Fast Attack' | 'Heavy Support' | 'Flyer' | 'Fortification' | 'Lord of War' | 'Dedicated Transport';
  points: number;
  unitType: string;
  modelsCount: number;
  maxModelsCount?: number;
  perModelCost?: number;
  modelLayouts?: UnitModelLayout[];
  stats: Record<string, StatLine>;
  defaultWargear: string[];
  specialRules: string[];
  options: UnitOption[];
  keywords: string[];
  transportCapacity?: number;
  lore?: string;
  isUnique?: boolean;
  limitPerDetachment?: number;
  limitPerArmy?: number;
  isAlliedOnly?: boolean;
  presetWarlordTrait?: string;
  cannotBeWarlord?: boolean;
  mandatoryWarlordIfIncluded?: boolean;
  subfactionCategory?: string;
  allowedWarlordTraitCategories?: string[];
  requiredRiteOfWarId?: string;
}

export interface RiteOfWar {
  id: string;
  name: string;
  lore: string;
  restrictions: string[];
  benefits: string[];
  specialUnits?: string[];
}

export interface WarlordTrait {
  id: string;
  category: string;
  name: string;
  lore: string;
  effect: string;
  isPresetOnly?: boolean;
  allowedSubfactions?: string[];
}

export interface CodexData {
  id: string;
  name: string;
  version: string;
  faction: string;
  description?: string;
  lore?: string;
  allegiances: string[];
  armySpecialRules: Array<{ name: string; description: string; detail?: string }>;
  wargear: Array<{ name: string; description: string; category: string }>;
  armours: Array<{ name: string; description: string; save: string }>;
  relics: Array<{ name: string; cost: number; description: string; weapon?: WeaponProfile }>;
  weapons: Record<string, WeaponProfile[]>;
  warlordTraits: WarlordTrait[];
  ritesOfWar: RiteOfWar[];
  psychicPowers?: Array<{ name: string; cost: number; description: string; discipline?: string; warpCharge?: number }>;
  machineRites?: Array<{ name: string; cost: number; description: string }>;
  prayers?: Array<{ name: string; cost: number; description: string }>;
  units: UnitDataSheet[];
}

export interface UnitFilterCondition {
  unitIds?: string[];
  excludeUnitIds?: string[];
  roles?: Array<UnitDataSheet['role']>;
  unitTypeIncludes?: string[];
  specialRulesIncludes?: string[];
  keywordsIncludes?: string[];
  isCharacter?: boolean;
  isNonVehicle?: boolean;
  defaultWargearIncludes?: string[];
  optionsNameIncludes?: string[];
  modelsCountMin?: number;
}

export interface GlobalUnitPatch {
  when?: UnitFilterCondition;
  addKeywords?: string[];
  removeKeywords?: string[];
  addSpecialRules?: string[];
  removeSpecialRules?: string[];
  addWargear?: string[];
  removeWargear?: string[];
  addOptions?: UnitOption[];
  removeOptionIds?: string[];
  removeOptionPatterns?: string[];
  replaceOptionCostByPattern?: Array<{ pattern: string; cost: number }>;
}

export interface UnitSheetOverride {
  baseUnitId: string;
  sourceCodexId?: string;
  idOverride?: string;
  nameOverride?: string;
  roleOverride?: UnitDataSheet['role'];
  pointsOverride?: number;
  perModelCostOverride?: number;
  limitPerDetachmentOverride?: number;
  limitPerArmyOverride?: number;
  addKeywords?: string[];
  removeKeywords?: string[];
  addSpecialRules?: string[];
  removeSpecialRules?: string[];
  addWargear?: string[];
  removeWargear?: string[];
  addOptions?: UnitOption[];
  removeOptionIds?: string[];
  removeOptionPatterns?: string[];
  modifyOptions?: Array<{ id: string; name?: string; cost?: number; maxCount?: number }>;
}

export interface CodexSupplementData {
  id: string;
  name: string;
  version: string;
  faction: string;
  unitIdPrefix: string;
  baseCodexId: string;
  description?: string;
  lore?: string;
  allegiances: string[];
  replacePlaceholderFactionName?: string;
  baseUnitIds: string[];
  inheritBaseWeapons?: boolean;
  inheritBaseWargear?: boolean;
  inheritBaseArmours?: boolean;
  inheritBaseRelics?: boolean;
  inheritBaseWarlordTraits?: boolean;
  inheritBaseRitesOfWarIds?: string[];
  inheritBasePsychicPowers?: boolean | string[];
  inheritBaseMachineRites?: boolean;
  inheritBasePrayers?: boolean;
  armySpecialRules: Array<{ name: string; description: string; detail?: string }>;
  removeGlobalMarkOptions?: Array<'khorne' | 'nurgle' | 'slaanesh' | 'tzeentch' | 'undivided' | 'all'>;
  stripBasePsychicPowersOnUnits?: boolean;
  globalUnitPatches?: GlobalUnitPatch[];
  unitOverrides?: UnitSheetOverride[];
  addedWargear?: Array<{ name: string; description: string; category: string }>;
  addedArmours?: Array<{ name: string; description: string; save: string }>;
  relics: Array<{ name: string; cost: number; description: string; weapon?: WeaponProfile }>;
  addedWeapons?: Record<string, WeaponProfile[]>;
  warlordTraits: WarlordTrait[];
  ritesOfWar: RiteOfWar[];
  addedPsychicPowers?: Array<{ name: string; cost: number; description: string; discipline?: string; warpCharge?: number }>;
  addedMachineRites?: Array<{ name: string; cost: number; description: string }>;
  addedPrayers?: Array<{ name: string; cost: number; description: string }>;
  units: UnitDataSheet[];
}

export interface RuleSection {
  id: string;
  code: string;
  title: string;
  category: 'core' | 'movement' | 'shooting' | 'charges' | 'combat' | 'vehicles' | 'terrain' | 'usr' | 'weapon_usr' | 'unit_types' | 'organization';
  content: string;
  subsections?: Array<{ code: string; title: string; content: string }>;
  tags?: string[];
}

export interface Mission {
  id: string;
  number: number;
  name: string;
  fluff: string;
  attackerDefender: string;
  deployment: string;
  victoryConditions: string[];
  specialRules: string[];
  layoutDescription: string;
}

export interface BattlePack {
  id: string;
  name: string;
  version: string;
  pointsTiers: Array<{ size: string; points: number; notes?: string }>;
  forceOrg?: Record<string, Record<string, { min: number; max: number; label: string; compulsory: number }>>;
  missionSpecialRules?: Array<{ name: string; rules: string }>;
  weatherTable?: Array<{ roll: number | string; name: string; description: string }>;
  environmentalEffects?: Array<{ roll: number | string; name: string; description: string }>;
  secondaryObjectives?: Array<{ name: string; description: string }>;
  fixedSecondaries?: boolean;
  secondarySelectionMode?: 'self' | 'opponent' | 'fixed' | 'none';
  variableObjectives?: Array<{ roll: string | number; name: string; condition: string }>;
  missions: Mission[];
  description?: string;
  notes?: string;
}
