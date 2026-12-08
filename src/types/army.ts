import { UnitDataSheet, UnitOption, WarlordTrait, RiteOfWar } from './rules';

export interface SelectedUnitOption {
  optionId: string;
  name: string;
  cost: number;
  count: number;
  type?: 'add_model' | 'exchange_weapon' | 'purchase_wargear' | 'upgrade_character' | 'custom' | 'psychic_power' | 'machine_rite' | 'prayer';
}

export interface ArmyUnit {
  id: string; // unique instance ID
  unitDefId: string; // references UnitDataSheet.id
  customName?: string;
  role: string;
  detachmentId: string; // 'primary' | 'allied'
  modelsCount: number;
  selectedOptions: SelectedUnitOption[];
  isWarlord?: boolean;
  warlordTrait?: string;
  secondaryWarlordTrait?: string;
  relic?: string;
  totalPoints: number;
}

export interface ArmyDetachment {
  id: string; // 'primary' | 'allied'
  type: 'Crusade Detachment' | 'Allied Detachment';
  faction: string;
  allegiance?: string;
  riteOfWarId?: string;
  units: ArmyUnit[];
}

export interface ArmyList {
  id: string;
  name: string;
  pointsLimit: number;
  primaryFaction: string;
  battlePackId?: string;
  primaryAllegiance?: string;
  primaryRiteOfWarId?: string;
  detachments: ArmyDetachment[];
  notes?: string;
  createdAt: number;
  updatedAt: number;
}

export const FORCE_ORG_ROLE_ORDER: Record<string, number> = {
  'HQ': 1,
  'Troops': 2,
  'Elite': 3,
  'Fast Attack': 4,
  'Heavy Support': 5,
  'Flyer': 6,
  'Fortification': 7,
  'Lord of War': 8,
  'Dedicated Transport': 9,
};

export const sortArmyUnitsByRole = <T extends { role: string; isWarlord?: boolean; name?: string }>(units: T[]): T[] => {
  return [...units].sort((a, b) => {
    const orderA = FORCE_ORG_ROLE_ORDER[a.role] ?? 99;
    const orderB = FORCE_ORG_ROLE_ORDER[b.role] ?? 99;
    if (orderA !== orderB) return orderA - orderB;
    if (a.isWarlord && !b.isWarlord) return -1;
    if (!a.isWarlord && b.isWarlord) return 1;
    return units.indexOf(a) - units.indexOf(b);
  });
};
