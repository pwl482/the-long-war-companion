import React, { useState, useMemo, useEffect } from 'react';
import { 
  Plus, 
  Trash2, 
  Copy, 
  Download, 
  Upload, 
  Shield, 
  Crown, 
  AlertTriangle, 
  BookOpen, 
  Zap, 
  Info,
  X,
  Swords,
  ChevronRight,
  Sparkles,
  Edit3,
  Check,
  FileText
} from 'lucide-react';
import { CodexData, BattlePack, RuleSection, UnitDataSheet, WeaponProfile } from '../types/rules';
import { ArmyList, ArmyDetachment, ArmyUnit, SelectedUnitOption, FORCE_ORG_ROLE_ORDER, sortArmyUnitsByRole } from '../types/army';
import { StorageService } from '../services/storage';
import { RuleBadge } from './RuleBadge';
import { exportArmyListToPDF } from '../services/pdfExportService';
import { RuleGlossaryService, extractAcquiredItem } from '../services/ruleGlossary';
import { 
  getEffectiveModelsCount,
  getUnitWargearWithCounts, 
  formatWargearSummary, 
  getOptionMaxCount,
  getOptionGroupInfo,
  CalculatedWargearItem 
} from '../utils/wargearCalculator';

interface ArmyBuilderTabProps {
  codices: CodexData[];
  battlePacks: BattlePack[];
  coreRules: RuleSection[];
  onOpenRulesReference?: () => void;
  onLoadIntoGameTracker?: (army: ArmyList) => void;
}

export const ArmyBuilderTab: React.FC<ArmyBuilderTabProps> = ({
  codices,
  battlePacks,
  coreRules,
  onOpenRulesReference,
  onLoadIntoGameTracker,
}) => {
  const [armyLists, setArmyLists] = useState<ArmyList[]>(() => StorageService.getArmyLists());
  const [selectedListId, setSelectedListId] = useState<string | null>(() => {
    const lists = StorageService.getArmyLists();
    return lists.length > 0 ? lists[0].id : null;
  });

  const [showAddUnitModal, setShowAddUnitModal] = useState(false);
  const [customizingUnitId, setCustomizingUnitId] = useState<string | null>(null);
  const [targetDetachmentId, setTargetDetachmentId] = useState<'primary' | 'allied'>('primary');
  const [modalCodexId, setModalCodexId] = useState<string>('');
  const [showArmyRulesModal, setShowArmyRulesModal] = useState(false);
  const [unitSearchQuery, setUnitSearchQuery] = useState('');
  const [selectedRoleFilter, setSelectedRoleFilter] = useState<string>('all');

  const defaultPack = battlePacks[0];
  const activeArmy = armyLists.find((a) => a.id === selectedListId) || null;
  const activeCodex = codices.find((c) => c.faction === activeArmy?.primaryFaction) || codices[0];
  const targetDetachment = activeArmy?.detachments.find((d) => d.id === targetDetachmentId);
  const detachmentCodex = codices.find((c) => c.faction === targetDetachment?.faction) || activeCodex;
  const modalActiveCodex = codices.find((c) => c.id === modalCodexId) || detachmentCodex;

  // Active battle pack selection
  const activeBattlePack = useMemo(() => {
    if (!activeArmy) return battlePacks[0] || null;
    return battlePacks.find((bp) => bp.id === (activeArmy.battlePackId || 'bp-crusade')) || battlePacks[0] || null;
  }, [activeArmy, battlePacks]);

  // Helper to extract forceOrg schema for a detachment
  const getDetachmentForceOrgSchema = (detId: string, bp: BattlePack | null) => {
    if (!bp || !bp.forceOrg) return null;
    if (detId === 'allied') {
      return bp.forceOrg['allied'] || null;
    }
    const primaryKey = Object.keys(bp.forceOrg).find((k) => k !== 'allied') || Object.keys(bp.forceOrg)[0];
    return bp.forceOrg[primaryKey] || null;
  };

  const allCodexUnits = useMemo(() => codices.flatMap((c) => c.units), [codices]);
  const allCodexRelics = useMemo(() => codices.flatMap((c) => c.relics), [codices]);
  const findUnitDef = (unitDefId: string) => allCodexUnits.find((d) => d.id === unitDefId) || activeCodex.units.find((d) => d.id === unitDefId);
  const findRelic = (relicName: string) => allCodexRelics.find((r) => r.name === relicName);

  // Checks whether a unit has the Support Squad rule (grounded in codex rules and active Rite of War / Allegiance overrides)
  const checkUnitHasSupportSquad = (
    u: ArmyUnit,
    def: UnitDataSheet,
    primaryRiteId?: string
  ): boolean => {
    const nameLower = def.name.toLowerCase();

    // Base CSM Allegiance exceptions for Cult Marines
    if (activeArmy?.primaryFaction === 'Chaos Space Marines') {
      const alg = (activeArmy.primaryAllegiance || '').toLowerCase();
      if (alg === 'world eaters' && nameLower.includes('khorne berzerker')) return false;
      if (alg === 'death guard' && nameLower.includes('plague marine')) return false;
      if (alg === 'thousand sons' && nameLower.includes('rubric marine')) return false;
      if (alg === "emperor's children" && nameLower.includes('noise marine')) return false;
    }

    // Check if any active Rite of War explicitly ignores Support Squad for this unit
    if (primaryRiteId === 'row-canoptek-guardians') {
      if (def.id.includes('cryptek') || nameLower.includes('cryptek')) {
        return false;
      }
    }
    if (primaryRiteId === 'row-kroot-hunting-pack' || primaryRiteId === 'row-kroot-pack') {
      if (def.keywords?.some((k) => k.toLowerCase() === 'kroot') || nameLower.includes('kroot')) {
        return false;
      }
    }
    if (primaryRiteId === 'row-vespid-swarm') {
      if (def.keywords?.some((k) => k.toLowerCase() === 'vespid') || nameLower.includes('vespid')) {
        return false;
      }
    }

    // Check if any active Rite of War explicitly grants Support Squad to this unit
    if (primaryRiteId === 'row-prophets-of-flesh' && nameLower.includes('grotesque')) {
      return true;
    }
    if (primaryRiteId === 'row-iron-warriors' && nameLower.includes('venom crawler')) {
      return true;
    }
    if (primaryRiteId === 'row-iw-olympic-grand-company' && nameLower.includes('legionnaire')) {
      return true;
    }
    if (
      primaryRiteId === 'row-iw-obliterator-cult' &&
      (nameLower.includes('obliterator') || nameLower.includes('mutilator'))
    ) {
      return true;
    }
    if (primaryRiteId === 'row-dg-harbingers-of-nurgle' && nameLower.includes('pox walker')) {
      return true;
    }
    if (primaryRiteId === 'row-ts-sorcerer-coven' && nameLower.includes('sorcerer disciple')) {
      return true;
    }
    if (primaryRiteId === 'row-we-butcher-horde' && nameLower.includes('red butcher')) {
      return true;
    }
    if (
      primaryRiteId === 'row-al-coils-of-the-hydra' &&
      !def.id.startsWith('unit-al-') &&
      !def.keywords?.some((k) => k.toLowerCase() === 'alpha legion')
    ) {
      return true;
    }

    // Base datasheet special rules
    return (
      def.specialRules?.some((r) => {
        const clean = r.toLowerCase().replace(/s$/, '').trim();
        return clean === 'support squad' || clean.includes('support squad');
      }) ?? false
    );
  };

  // Calculate slot usage and limits for a detachment, enforcing that Support Squads cannot satisfy compulsory slots
  const getDetachmentSlotStatuses = (det: ArmyDetachment, bp: BattlePack | null) => {
    const schema = getDetachmentForceOrgSchema(det.id, bp);
    if (!schema) return [];

    const rolesToCheck = ['HQ', 'Troops', 'Elite', 'Fast Attack', 'Heavy Support', 'Flyer', 'Fortification', 'Lord of War'];
    return rolesToCheck.map((role) => {
      const slotDef = schema[role] || { min: 0, max: 0, compulsory: 0, label: role };
      const roleUnits = det.units.filter((u) => u.role === role);
      const count = roleUnits.length;

      const supportSquadUnits: ArmyUnit[] = [];
      const validCompulsoryUnits: ArmyUnit[] = [];

      roleUnits.forEach((u) => {
        const def = findUnitDef(u.unitDefId);
        if (def && checkUnitHasSupportSquad(u, def, activeArmy?.primaryRiteOfWarId)) {
          supportSquadUnits.push(u);
        } else {
          validCompulsoryUnits.push(u);
        }
      });

      const validCompulsoryCount = validCompulsoryUnits.length;
      const compulsory = slotDef.compulsory;
      const deficit = Math.max(0, compulsory - validCompulsoryCount);
      const hasSupportSquadViolation = compulsory > 0 && deficit > 0 && supportSquadUnits.length > 0;
      const mandatorySupportUnits = hasSupportSquadViolation
        ? supportSquadUnits.slice(0, deficit)
        : [];

      return {
        role,
        count,
        min: slotDef.min,
        max: slotDef.max,
        compulsory,
        label: slotDef.label || role,
        isExceeded: count > slotDef.max,
        isUnderMin: count < compulsory || (compulsory > 0 && validCompulsoryCount < compulsory),
        validCompulsoryCount,
        supportSquadCount: supportSquadUnits.length,
        hasSupportSquadViolation,
        mandatorySupportUnits,
      };
    });
  };

  // Exceeded force org slots across all detachments
  const exceededSlotWarnings = useMemo(() => {
    if (!activeArmy || !activeBattlePack) return [];
    const list: { detId: string; detName: string; role: string; count: number; max: number }[] = [];
    activeArmy.detachments.forEach((det) => {
      const statuses = getDetachmentSlotStatuses(det, activeBattlePack);
      statuses.forEach((s) => {
        if (s.isExceeded) {
          list.push({
            detId: det.id,
            detName: det.type || (det.id === 'primary' ? 'Primary Detachment' : 'Allied Detachment'),
            role: s.label,
            count: s.count,
            max: s.max,
          });
        }
      });
    });
    return list;
  }, [activeArmy, activeBattlePack, allCodexUnits]);

  // Set of unit IDs that are illegal Support Squad units occupying mandatory slots
  const mandatorySupportUnitIds = useMemo(() => {
    if (!activeArmy || !activeBattlePack) return new Set<string>();
    const ids = new Set<string>();
    activeArmy.detachments.forEach((det) => {
      const statuses = getDetachmentSlotStatuses(det, activeBattlePack);
      statuses.forEach((s) => {
        if (s.mandatorySupportUnits) {
          s.mandatorySupportUnits.forEach((u) => ids.add(u.id));
        }
      });
    });
    return ids;
  }, [activeArmy, activeBattlePack, allCodexUnits]);

  // Currently customized unit for the second layer screen
  const customizingUnit = useMemo(() => {
    if (!activeArmy || !customizingUnitId) return null;
    for (const det of activeArmy.detachments) {
      const found = det.units.find((u) => u.id === customizingUnitId);
      if (found) return { unit: found, detachment: det };
    }
    return null;
  }, [activeArmy, customizingUnitId]);

  const updateArmy = (updated: ArmyList) => {
    const nextLists = armyLists.map((l) => (l.id === updated.id ? updated : l));
    setArmyLists(nextLists);
    StorageService.saveArmyList(updated);
  };

  // Auto-sanitize allegiance for factions without allegiances (e.g. Dark Eldar)
  useEffect(() => {
    if (activeArmy && activeCodex && (!activeCodex.allegiances || activeCodex.allegiances.length === 0)) {
      if (activeArmy.primaryAllegiance || activeArmy.detachments.some((d) => d.allegiance)) {
        const cleanedDetachments = activeArmy.detachments.map((d) => {
          const detCodex = codices.find((c) => c.faction === d.faction) || activeCodex;
          if (!detCodex.allegiances || detCodex.allegiances.length === 0) {
            return { ...d, allegiance: '' };
          }
          return d;
        });
        updateArmy({
          ...activeArmy,
          primaryAllegiance: '',
          detachments: cleanedDetachments,
        });
      }
    }
  }, [activeArmy?.id, activeArmy?.primaryFaction, activeCodex]);

  const createNewArmy = (chosenFaction?: string) => {
    const codex = (chosenFaction ? codices.find((c) => c.faction === chosenFaction) : null) || activeCodex || codices[0];
    const fLower = (codex.faction || '').toLowerCase();
    let defaultName = 'New Strike Force';
    if (fLower.includes('necron')) defaultName = 'New Necron Dynasty Decurion';
    else if (fLower.includes('space marine') || fLower.includes('csm')) defaultName = 'New Chaos Warband';
    else if (fLower.includes('daemon')) defaultName = 'New Daemonic Incursion Host';
    else if (fLower.includes('renegade')) defaultName = 'New Traitor Rebel Host';
    else if (fLower.includes('tyranid')) defaultName = 'New Hive Fleet Swarm';
    else if (fLower.includes('tau') || fLower.includes('t\'au')) defaultName = 'New Hunter Cadre';
    else if (fLower.includes('eldar') || fLower.includes('drukhari')) defaultName = 'New Realspace Strike Force';

    const defaultAllegiance = (codex.allegiances && codex.allegiances.length > 0) ? codex.allegiances[0] : '';

    const newArmy: ArmyList = {
      id: `army-${Date.now()}`,
      name: defaultName,
      pointsLimit: 1500,
      battlePackId: defaultPack?.id || 'bp-crusade',
      primaryFaction: codex.faction,
      primaryAllegiance: defaultAllegiance,
      detachments: [
        {
          id: 'primary',
          type: 'Crusade Detachment',
          faction: codex.faction,
          allegiance: defaultAllegiance,
          units: [],
        },
      ],
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    const next = [newArmy, ...armyLists];
    setArmyLists(next);
    setSelectedListId(newArmy.id);
    StorageService.saveArmyList(newArmy);
  };

  const deleteArmy = (id: string) => {
    const next = armyLists.filter((a) => a.id !== id);
    setArmyLists(next);
    StorageService.deleteArmyList(id);
    setSelectedListId(next.length > 0 ? next[0].id : null);
  };

  const cloneArmy = (army: ArmyList) => {
    const cloned: ArmyList = {
      ...army,
      id: `army-${Date.now()}`,
      name: `${army.name} (Copy)`,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    const next = [cloned, ...armyLists];
    setArmyLists(next);
    setSelectedListId(cloned.id);
    StorageService.saveArmyList(cloned);
  };

  // Add unit to detachment
  const handleAddUnit = (unitDef: UnitDataSheet) => {
    if (!activeArmy) return;

    // Check if unit has preset Warlord trait or mandatory warlord
    const isPrimaryDet = targetDetachmentId === 'primary';
    const isCharacter = unitDef.specialRules.includes('Character');
    const existingWarlords = activeArmy.detachments.flatMap((d) => d.units.filter((u) => u.isWarlord));
    const shouldBeWarlord = isPrimaryDet && isCharacter && (unitDef.mandatoryWarlordIfIncluded || existingWarlords.length === 0);

    const newUnit: ArmyUnit = {
      id: `u-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      unitDefId: unitDef.id,
      customName: unitDef.name,
      role: unitDef.role,
      detachmentId: targetDetachmentId,
      modelsCount: unitDef.modelsCount,
      selectedOptions: [],
      isWarlord: shouldBeWarlord && !unitDef.cannotBeWarlord,
      warlordTrait: shouldBeWarlord && unitDef.presetWarlordTrait ? unitDef.presetWarlordTrait : undefined,
      totalPoints: unitDef.points,
    };

    const nextDetachments = activeArmy.detachments.map((det) => {
      if (det.id === targetDetachmentId) {
        return {
          ...det,
          units: sortArmyUnitsByRole([...det.units, newUnit]),
        };
      }
      return det;
    });

    updateArmy({ ...activeArmy, detachments: nextDetachments });
    // Keep Add Unit modal open to allow quickly adding multiple units
  };

  // Remove unit
  const handleRemoveUnit = (unitId: string) => {
    if (!activeArmy) return;
    if (customizingUnitId === unitId) {
      setCustomizingUnitId(null);
    }
    const nextDetachments = activeArmy.detachments.map((det) => ({
      ...det,
      units: det.units.filter((u) => u.id !== unitId),
    }));
    updateArmy({ ...activeArmy, detachments: nextDetachments });
  };

  const computeUpgradeCost = (
    unitDef: UnitDataSheet,
    selectedOptions: SelectedUnitOption[],
    effectiveModelsCount: number
  ): number => {
    return selectedOptions.reduce((acc, curr) => {
      const optDef = unitDef.options?.find((dOpt) => dOpt.id === curr.optionId);
      if (optDef?.isPerModelCost) {
        return acc + curr.cost * effectiveModelsCount;
      }
      return acc + curr.cost * (curr.count || 1);
    }, 0);
  };

  const recalculateUnitPoints = (
    unitDef: UnitDataSheet,
    modelsCount: number,
    selectedOptions: SelectedUnitOption[],
    relicName?: string,
    isWarlord?: boolean,
    secondaryWarlordTrait?: string
  ): number => {
    const baseCost = unitDef.points || 0;
    const perModelCost =
      unitDef.perModelCost ||
      (unitDef.modelsCount > 0 ? Math.round(unitDef.points / unitDef.modelsCount) : 0);
    const extraModelsCost = Math.max(0, modelsCount - unitDef.modelsCount) * perModelCost;
    const effectiveCount = getEffectiveModelsCount(unitDef, modelsCount, selectedOptions);
    const upgradeCost = computeUpgradeCost(unitDef, selectedOptions, effectiveCount);
    const relicCost = relicName ? findRelic(relicName)?.cost || 0 : 0;
    const secondaryTraitCost = isWarlord && secondaryWarlordTrait ? 15 : 0;
    return baseCost + extraModelsCost + upgradeCost + relicCost + secondaryTraitCost;
  };

  // Update squad model count (variable additions)
  const handleUpdateModelsCount = (unitId: string, newCount: number) => {
    if (!activeArmy) return;

    const nextDetachments = activeArmy.detachments.map((det) => ({
      ...det,
      units: det.units.map((u) => {
        if (u.id !== unitId) return u;
        const unitDef = findUnitDef(u.unitDefId);
        if (!unitDef) return u;

        const minModels = unitDef.modelsCount;
        let maxModels = unitDef.maxModelsCount || minModels;
        if (activeArmy.primaryRiteOfWarId === 'row-black-heart' && unitDef.id === 'unit-kabalites') {
          maxModels = 20;
        }
        if (activeArmy.primaryRiteOfWarId === 'row-cult-of-strife' && unitDef.id === 'unit-bloodbrides') {
          maxModels = 20;
        }

        const clampedCount = Math.max(minModels, Math.min(maxModels, newCount));
        const effectiveCount = getEffectiveModelsCount(unitDef, clampedCount, u.selectedOptions);

        // Cap any options whose max count depends on unit size
        const adjustedOptions = u.selectedOptions
          .map((o) => {
            const optDef = unitDef.options?.find((dOpt) => dOpt.id === o.optionId);
            if (!optDef) return o;
            const maxForSize = getOptionMaxCount(optDef, unitDef, effectiveCount);
            return { ...o, count: Math.min(o.count || 1, maxForSize) };
          })
          .filter((o) => (o.count || 1) > 0);

        return {
          ...u,
          modelsCount: clampedCount,
          selectedOptions: adjustedOptions,
          totalPoints: recalculateUnitPoints(
            unitDef,
            clampedCount,
            adjustedOptions,
            u.relic,
            u.isWarlord,
            u.secondaryWarlordTrait
          ),
        };
      }),
    }));

    updateArmy({ ...activeArmy, detachments: nextDetachments });
  };

  // Set unit option count (supports repeatable quota pools & mutually exclusive replacements)
  const handleSetOptionCount = (unitId: string, option: any, newCount: number) => {
    if (!activeArmy) return;

    const nextDetachments = activeArmy.detachments.map((det) => ({
      ...det,
      units: det.units.map((u) => {
        if (u.id !== unitId) return u;
        const unitDef = findUnitDef(u.unitDefId);
        if (!unitDef) return u;

        const currentEffectiveCount = getEffectiveModelsCount(unitDef, u.modelsCount, u.selectedOptions);
        const groupInfo = getOptionGroupInfo(option, unitDef, currentEffectiveCount);
        let nextOptions: SelectedUnitOption[];

        if (newCount <= 0) {
          nextOptions = u.selectedOptions.filter((o) => o.optionId !== option.id);
        } else if (groupInfo.type === 'exclusive') {
          // Mutually exclusive replacement: deselect any other option in this exact group
          const otherOptions = u.selectedOptions.filter((o) => {
            if (o.optionId === option.id) return false;
            const oDef = unitDef.options?.find((d) => d.id === o.optionId);
            if (!oDef) return true;
            const otherGroup = getOptionGroupInfo(oDef, unitDef, currentEffectiveCount);
            return otherGroup.groupId !== groupInfo.groupId;
          });
          nextOptions = [
            ...otherOptions,
            { optionId: option.id, name: option.name, cost: option.cost, count: 1 },
          ];
        } else if (groupInfo.type === 'quota') {
          // Shared quota pool (e.g. 1 in 4, 1 in 9, 1 in 3): sum cannot exceed group maxCount
          const otherInGroupCount = u.selectedOptions
            .filter((o) => {
              if (o.optionId === option.id) return false;
              const oDef = unitDef.options?.find((d) => d.id === o.optionId);
              if (!oDef) return false;
              return getOptionGroupInfo(oDef, unitDef, currentEffectiveCount).groupId === groupInfo.groupId;
            })
            .reduce((sum, o) => sum + (o.count || 1), 0);

          const allowedForThis = Math.max(0, groupInfo.maxCount - otherInGroupCount);
          const perOptionCap = option.maxCount !== undefined && option.maxCount > 0 ? Math.min(allowedForThis, option.maxCount) : allowedForThis;
          const clampedCount = Math.min(newCount, perOptionCap);

          if (clampedCount <= 0) {
            nextOptions = u.selectedOptions.filter((o) => o.optionId !== option.id);
          } else {
            const exists = u.selectedOptions.find((o) => o.optionId === option.id);
            if (exists) {
              nextOptions = u.selectedOptions.map((o) =>
                o.optionId === option.id ? { ...o, count: clampedCount } : o
              );
            } else {
              nextOptions = [
                ...u.selectedOptions,
                { optionId: option.id, name: option.name, cost: option.cost, count: clampedCount },
              ];
            }
          }
        } else {
          // Standard independent toggle / repeatable
          const clampedCount = Math.min(newCount, groupInfo.maxCount || 1);
          if (clampedCount <= 0) {
            nextOptions = u.selectedOptions.filter((o) => o.optionId !== option.id);
          } else {
            const exists = u.selectedOptions.find((o) => o.optionId === option.id);
            if (exists) {
              nextOptions = u.selectedOptions.map((o) =>
                o.optionId === option.id ? { ...o, count: clampedCount } : o
              );
            } else {
              nextOptions = [
                ...u.selectedOptions,
                { optionId: option.id, name: option.name, cost: option.cost, count: clampedCount },
              ];
            }
          }
        }

        // Re-clamp quotas if an option adding/removing models changed effective model count
        const nextEffectiveCount = getEffectiveModelsCount(unitDef, u.modelsCount, nextOptions);
        if (nextEffectiveCount !== currentEffectiveCount) {
          nextOptions = nextOptions
            .map((o) => {
              const oDef = unitDef.options?.find((dOpt) => dOpt.id === o.optionId);
              if (!oDef || oDef.addsModels) return o;
              const maxForSize = getOptionMaxCount(oDef, unitDef, nextEffectiveCount);
              return { ...o, count: Math.min(o.count || 1, maxForSize) };
            })
            .filter((o) => (o.count || 1) > 0);
        }

        return {
          ...u,
          selectedOptions: nextOptions,
          totalPoints: recalculateUnitPoints(
            unitDef,
            u.modelsCount,
            nextOptions,
            u.relic,
            u.isWarlord,
            u.secondaryWarlordTrait
          ),
        };
      }),
    }));

    updateArmy({ ...activeArmy, detachments: nextDetachments });
  };

  // Toggle unit option / upgrade
  const handleToggleOption = (unitId: string, option: any) => {
    if (!activeArmy) return;
    const allUnits = activeArmy.detachments.flatMap((d) => d.units);
    const u = allUnits.find((unit) => unit.id === unitId);
    if (!u) return;
    const exists = u.selectedOptions.find((o) => o.optionId === option.id);
    if (exists) {
      handleSetOptionCount(unitId, option, 0);
    } else {
      handleSetOptionCount(unitId, option, 1);
    }
  };

  // Set Warlord
  const handleSetWarlord = (unitId: string) => {
    if (!activeArmy) return;
    const nextDetachments = activeArmy.detachments.map((det) => ({
      ...det,
      units: det.units.map((u) => {
        const unitDef = findUnitDef(u.unitDefId);
        if (u.id === unitId) {
          if (unitDef?.cannotBeWarlord) {
            return u;
          }
          const willBeWarlord = !u.isWarlord;
          const nextSecondary = willBeWarlord ? u.secondaryWarlordTrait : undefined;
          return {
            ...u,
            isWarlord: willBeWarlord,
            warlordTrait: willBeWarlord && unitDef?.presetWarlordTrait ? unitDef.presetWarlordTrait : u.warlordTrait,
            secondaryWarlordTrait: nextSecondary,
            totalPoints: unitDef
              ? recalculateUnitPoints(unitDef, u.modelsCount, u.selectedOptions, u.relic, willBeWarlord, nextSecondary)
              : u.totalPoints,
          };
        }
        return {
          ...u,
          isWarlord: false,
          secondaryWarlordTrait: undefined,
          totalPoints: unitDef
            ? recalculateUnitPoints(unitDef, u.modelsCount, u.selectedOptions, u.relic, false, undefined)
            : u.totalPoints,
        };
      }),
    }));
    updateArmy({ ...activeArmy, detachments: nextDetachments });
  };

  // Set Warlord Trait
  const handleSetWarlordTrait = (unitId: string, traitName: string) => {
    if (!activeArmy) return;
    const nextDetachments = activeArmy.detachments.map((det) => ({
      ...det,
      units: det.units.map((u) => (u.id === unitId ? { ...u, warlordTrait: traitName } : u)),
    }));
    updateArmy({ ...activeArmy, detachments: nextDetachments });
  };

  // Set Secondary Warlord Trait (+15 pts, World Eaters)
  const handleSetSecondaryWarlordTrait = (unitId: string, traitName: string) => {
    if (!activeArmy) return;
    const nextDetachments = activeArmy.detachments.map((det) => ({
      ...det,
      units: det.units.map((u) => {
        if (u.id !== unitId) return u;
        const unitDef = findUnitDef(u.unitDefId);
        const nextSecondary = traitName || undefined;
        return {
          ...u,
          secondaryWarlordTrait: nextSecondary,
          totalPoints: unitDef
            ? recalculateUnitPoints(unitDef, u.modelsCount, u.selectedOptions, u.relic, u.isWarlord, nextSecondary)
            : u.totalPoints,
        };
      }),
    }));
    updateArmy({ ...activeArmy, detachments: nextDetachments });
  };

  // Set Relic
  const handleSetRelic = (unitId: string, relicName: string, _relicCost: number) => {
    if (!activeArmy) return;
    const nextDetachments = activeArmy.detachments.map((det) => ({
      ...det,
      units: det.units.map((u) => {
        if (u.id !== unitId) return u;
        const unitDef = findUnitDef(u.unitDefId);
        const nextRelic = relicName || undefined;
        return {
          ...u,
          relic: nextRelic,
          totalPoints: unitDef
            ? recalculateUnitPoints(
                unitDef,
                u.modelsCount,
                u.selectedOptions,
                nextRelic,
                u.isWarlord,
                u.secondaryWarlordTrait
              )
            : u.totalPoints,
        };
      }),
    }));
    updateArmy({ ...activeArmy, detachments: nextDetachments });
  };

  // Add/Remove Allied Detachment
  const handleToggleAlliedDetachment = () => {
    if (!activeArmy) return;
    const hasAllied = activeArmy.detachments.some((d) => d.id === 'allied');
    if (hasAllied) {
      updateArmy({
        ...activeArmy,
        detachments: activeArmy.detachments.filter((d) => d.id !== 'allied'),
      });
    } else {
      updateArmy({
        ...activeArmy,
        detachments: [
          ...activeArmy.detachments,
          {
            id: 'allied',
            type: 'Allied Detachment',
            faction: activeCodex.faction,
            units: [],
          },
        ],
      });
    }
  };

  // Total points calculation
  const totalArmyPoints = useMemo(() => {
    if (!activeArmy) return 0;
    return activeArmy.detachments.reduce(
      (dAcc, d) => dAcc + d.units.reduce((uAcc, u) => uAcc + u.totalPoints, 0),
      0
    );
  }, [activeArmy]);

  // Detachment slot validation & preset Warlord Trait enforcement
  const validationWarnings = useMemo(() => {
    if (!activeArmy) return [];
    const warnings: string[] = [];
    const primaryDet = activeArmy.detachments.find((d) => d.id === 'primary');
    const alliedDet = activeArmy.detachments.find((d) => d.id === 'allied');

    // Warlord check
    const warlords = activeArmy.detachments.flatMap((d) => d.units.filter((u) => u.isWarlord));
    if (warlords.length === 0) {
      warnings.push('Army requires 1 designated Warlord (HQ or Lord of War Character).');
    } else if (warlords.length > 1 && activeArmy.primaryRiteOfWarId !== 'row-realspace-raid') {
      warnings.push('Army may only have 1 Warlord (unless using Real Space Raid Rite of War).');
    }

    // Points limit check
    if (totalArmyPoints > activeArmy.pointsLimit) {
      warnings.push(`Army exceeds points limit (${totalArmyPoints} / ${activeArmy.pointsLimit} pts).`);
    }

    // Dynamic Force Organization validation from active battle pack
    if (activeBattlePack) {
      activeArmy.detachments.forEach((det) => {
        const statuses = getDetachmentSlotStatuses(det, activeBattlePack);
        const detName = det.type || (det.id === 'primary' ? 'Primary Detachment' : 'Allied Detachment');
        statuses.forEach((s) => {
          if (s.isExceeded) {
            warnings.push(
              `Force Org Exceeded: ${detName} has ${s.count} ${s.label} choices (Maximum allowed in ${activeBattlePack.name} is ${s.max}).`
            );
          }
          if (s.compulsory > 0) {
            if (s.count < s.compulsory) {
              warnings.push(
                `${detName} requires at least ${s.compulsory} Compulsory ${s.label} (Currently: ${s.count}).`
              );
            } else if (s.validCompulsoryCount < s.compulsory) {
              warnings.push(
                `${detName} requires at least ${s.compulsory} Compulsory ${s.label}, but only has ${s.validCompulsoryCount} valid non-Support ${s.label} ${s.validCompulsoryCount === 1 ? 'choice' : 'choices'} (units with Support Squad may not satisfy compulsory slots).`
              );
            }

            if (s.hasSupportSquadViolation && s.mandatorySupportUnits.length > 0) {
              s.mandatorySupportUnits.forEach((u) => {
                const def = findUnitDef(u.unitDefId);
                const uName =
                  u.customName && def && u.customName.trim().toLowerCase() !== def.name.trim().toLowerCase()
                    ? `${u.customName} (${def.name})`
                    : def?.name || u.customName || 'Unit';
                warnings.push(
                  `Support Squad: ${uName} in ${detName} cannot be taken as a mandatory ${s.label} choice (units with the Support Squad special rule may not satisfy compulsory Force Organization slots).`
                );
              });
            }
          }
        });
      });
    }

    if (primaryDet) {
      const hqCount = primaryDet.units.filter((u) => u.role === 'HQ').length;
      const lowCount = primaryDet.units.filter((u) => u.role === 'Lord of War').length;

      if (lowCount > 0 && activeArmy.pointsLimit < 2000 && (activeBattlePack?.id === 'bp-crusade' || activeBattlePack?.id === 'bp-war-games')) {
        warnings.push('Lords of War may only be included in Large games (2,000pts and above).');
      }

      // Check dedicated transport limit
      const dtCount = primaryDet.units.filter((u) => u.role === 'Dedicated Transport').length;
      const eligibleSlots = primaryDet.units.filter((u) => u.role === 'Troops' || u.role === 'Elite').length;
      if (dtCount > eligibleSlots) {
        warnings.push(`Dedicated Transports (${dtCount}) exceeds filled Troops/Elite slots (${eligibleSlots}).`);
      }

      // Rite of War specific checks
      if (activeArmy.primaryRiteOfWarId === 'row-realspace-raid') {
        const hasGate = primaryDet.units.some((u) => u.unitDefId === 'unit-webway-gate');
        if (!hasGate) warnings.push('Real Space Raid requires a Webway Gate.');
        if (hqCount < 2) warnings.push('Real Space Raid requires at least 2 different HQ choices.');
      } else if (activeArmy.primaryRiteOfWarId === 'row-black-heart') {
        const hasVect = primaryDet.units.some((u) => u.unitDefId === 'unit-vect');
        const vectWarlord = primaryDet.units.some((u) => u.unitDefId === 'unit-vect' && u.isWarlord);
        if (hasVect && !vectWarlord) {
          warnings.push('Kabal of the Black Heart: If Asdrubael Vect is in your army, he must be your Warlord.');
        }
        const hasArchon = primaryDet.units.some((u) => u.unitDefId === 'unit-archon' || u.unitDefId === 'unit-vect');
        if (!hasArchon) warnings.push('Kabal of the Black Heart requires at least 1 Archon.');
      } else if (activeArmy.primaryRiteOfWarId === 'row-poisoned-tongue') {
        const hasMalys = primaryDet.units.some((u) => u.unitDefId === 'unit-malys');
        const malysWarlord = primaryDet.units.some((u) => u.unitDefId === 'unit-malys' && u.isWarlord);
        if (hasMalys && !malysWarlord) {
          warnings.push('Kabal of the Poisoned Tongue: If Lady Malys is in your army, she must be your Warlord.');
        }
      } else if (activeArmy.primaryRiteOfWarId === 'row-sky-serpents') {
        const hasSliscus = primaryDet.units.some((u) => u.unitDefId === 'unit-sliscus');
        const sliscusWarlord = primaryDet.units.some((u) => u.unitDefId === 'unit-sliscus' && u.isWarlord);
        if (hasSliscus && !sliscusWarlord) {
          warnings.push('Sky Serpent Corsairs: If Duke Sliscus is in your army, he must be your Warlord.');
        }
      } else if (activeArmy.primaryRiteOfWarId === 'row-cult-of-strife') {
        const bloodBrides = primaryDet.units.filter((u) => u.unitDefId === 'unit-bloodbrides').length;
        if (bloodBrides < 2) warnings.push('Cult of Strife requires at least 2 Blood Brides units.');
        const hasLelith = primaryDet.units.some((u) => u.unitDefId === 'unit-lelith');
        const lelithWarlord = primaryDet.units.some((u) => u.unitDefId === 'unit-lelith' && u.isWarlord);
        if (hasLelith && !lelithWarlord) {
          warnings.push('Cult of Strife: If Lelith Hesperax is in your army, she must be your Warlord.');
        }
      } else if (activeArmy.primaryRiteOfWarId === 'row-prophets-of-flesh') {
        const hasUrien = primaryDet.units.some((u) => u.unitDefId === 'unit-urien');
        const urienWarlord = primaryDet.units.some((u) => u.unitDefId === 'unit-urien' && u.isWarlord);
        if (hasUrien && !urienWarlord) {
          warnings.push('The Prophets of Flesh: If Urien Rakarth is in your army, he must be your Warlord.');
        }
      } else if (activeArmy.primaryRiteOfWarId === 'row-hunter-cadre') {
        const fwCount = primaryDet.units.filter((u) => u.unitDefId === 'unit-fire-warriors').length;
        const crisisCount = primaryDet.units.filter((u) => u.unitDefId === 'unit-crisis-suit-team').length;
        const pathfinderCount = primaryDet.units.filter((u) => u.unitDefId === 'unit-pathfinders').length;
        const firebladeCount = primaryDet.units.filter((u) => u.unitDefId === 'unit-cadre-fireblade').length;
        if (fwCount < 1 || crisisCount < 1 || pathfinderCount < 1) {
          warnings.push('Hunter Cadre requires at least 1 Fire Warrior Team, 1 Crisis Suit Team, and 1 Pathfinder Team.');
        }
        const requiredFireblades = Math.floor(fwCount / 3);
        if (requiredFireblades > firebladeCount) {
          warnings.push(`Hunter Cadre requires at least ${requiredFireblades} Cadre Fireblade(s) for ${fwCount} Fire Warrior Teams.`);
        }
        const auxCount = primaryDet.units.filter((u) => {
          const d = findUnitDef(u.unitDefId);
          return d?.keywords?.some((k) => k === 'Kroot' || k === 'Vespid');
        }).length;
        const otherCount = primaryDet.units.length - auxCount;
        if (auxCount > Math.floor(otherCount / 3)) {
          warnings.push(`Hunter Cadre allows at most 1 Auxiliary unit per 3 non-Auxiliary units (${auxCount} / max ${Math.floor(otherCount / 3)}).`);
        }
      } else if (activeArmy.primaryRiteOfWarId === 'row-stealth-cadre') {
        const bannedStealth = ['unit-ethereal', 'unit-aun-va', 'unit-aun-shi', 'unit-riptide-suit', 'unit-rvarna-suit', 'unit-yvahra-suit', 'unit-broadside-suits', 'unit-skyray-gunship', 'unit-hammerhead-gunship', 'unit-stormsurge-suit'];
        primaryDet.units.forEach((u) => {
          const d = findUnitDef(u.unitDefId);
          if (bannedStealth.includes(u.unitDefId) || u.role === 'Fortification') {
            warnings.push(`Stealth Cadre cannot include ${d?.name || u.customName}.`);
          }
        });
        const stealthCount = primaryDet.units.filter((u) => u.unitDefId === 'unit-stealth-suit-team').length;
        if (stealthCount < 2) {
          warnings.push('Stealth Cadre requires at least 2 units of XV25/XV15 Stealth Suit Teams.');
        }
      } else if (activeArmy.primaryRiteOfWarId === 'row-armoured-interdiction-cadre') {
        const hhCount = primaryDet.units.filter((u) => u.unitDefId === 'unit-hammerhead-gunship').length;
        const srCount = primaryDet.units.filter((u) => u.unitDefId === 'unit-skyray-gunship').length;
        if (hhCount < 2) warnings.push('Armoured Interdiction Cadre requires at least 2 Hammerhead Gunship units.');
        if (srCount < 1) warnings.push('Armoured Interdiction Cadre requires at least 1 Skyray Gunship unit.');
        const vehicleCount = primaryDet.units.filter((u) => findUnitDef(u.unitDefId)?.unitType?.toLowerCase().includes('vehicle')).length;
        const infOrSuitCount = primaryDet.units.filter((u) => {
          const ut = findUnitDef(u.unitDefId)?.unitType?.toLowerCase() || '';
          return ut.includes('infantry') || ut.includes('battlesuit');
        }).length;
        if (vehicleCount <= infOrSuitCount) {
          warnings.push(`Armoured Interdiction Cadre requires more Vehicle units (${vehicleCount}) than Infantry/Battlesuit units (${infOrSuitCount}).`);
        }
      } else if (activeArmy.primaryRiteOfWarId === 'row-kroot-hunting-pack') {
        const carnCount = primaryDet.units.filter((u) => u.unitDefId === 'unit-kroot-carnivores').length;
        if (carnCount < 3) warnings.push('Kroot Hunting Pack requires at least 3 units of Kroot Carnivores.');
        primaryDet.units.forEach((u) => {
          const d = findUnitDef(u.unitDefId);
          if (d && !d.keywords?.some((k) => k.toLowerCase() === 'kroot')) {
            warnings.push(`Kroot Hunting Pack can only include Kroot units (${d.name} lacks the Kroot keyword).`);
          }
        });
      } else if (activeArmy.primaryRiteOfWarId === 'row-vespid-swarm') {
        const stingCount = primaryDet.units.filter((u) => u.unitDefId === 'unit-vespid-stingwings').length;
        if (stingCount < 3) warnings.push('Vespid Swarm requires at least 3 units of Vespid Stingwings.');
        primaryDet.units.forEach((u) => {
          const d = findUnitDef(u.unitDefId);
          if (d && !d.keywords?.some((k) => k.toLowerCase() === 'vespid')) {
            warnings.push(`Vespid Swarm can only include Vespid units (${d.name} lacks the Vespid keyword).`);
          }
        });
      } else if (activeArmy.primaryRiteOfWarId === 'row-farsight-enclaves') {
        const bannedFarsight = ['unit-ethereal', 'unit-aun-va', 'unit-aun-shi', 'unit-ghostkeel-suit', 'unit-rvarna-suit', 'unit-yvahra-suit', 'unit-stormsurge-suit', 'unit-taunar-supremacy', 'unit-xv9-hazard-suit'];
        primaryDet.units.forEach((u) => {
          const d = findUnitDef(u.unitDefId);
          if (bannedFarsight.includes(u.unitDefId)) {
            warnings.push(`Farsight Enclaves cannot include ${d?.name || u.customName}.`);
          }
        });
        const crisisCount = primaryDet.units.filter((u) => u.unitDefId === 'unit-crisis-suit-team').length;
        if (crisisCount < 2) {
          warnings.push('Farsight Enclaves requires at least 2 units of XV8 Crisis Suit Teams.');
        }
      } else if (activeArmy.primaryRiteOfWarId === 'row-dg-harbingers-of-nurgle') {
        const hasTyphus = primaryDet.units.some((u) => u.unitDefId === 'unit-dg-typhus');
        const typhusWarlord = primaryDet.units.some((u) => u.unitDefId === 'unit-dg-typhus' && u.isWarlord);
        if (hasTyphus && !typhusWarlord) {
          warnings.push('Harbingers of Nurgle: If Typhus is included in your army, he must be your Warlord.');
        }
        const poxCount = primaryDet.units.filter((u) => findUnitDef(u.unitDefId)?.name.toLowerCase().includes('pox walker')).length;
        if (poxCount < 3) {
          warnings.push(`Harbingers of Nurgle requires at least 3 units of Pox Walkers (Currently: ${poxCount}).`);
        }
        if (primaryDet.units.some((u) => u.unitDefId === 'unit-dg-mortarion')) {
          warnings.push('Harbingers of Nurgle may not include Mortarion, Daemon Primarch of the Death Guard.');
        }
      } else if (activeArmy.primaryRiteOfWarId === 'row-dg-the-ferrymen') {
        const blightlordCount = primaryDet.units.filter((u) => u.unitDefId === 'unit-dg-blightlord-terminators').length;
        if (blightlordCount < 2) {
          warnings.push(`The Ferrymen requires at least 2 Blightlord Terminator units (Currently: ${blightlordCount}).`);
        }
        const hasTermLord = primaryDet.units.some(
          (u) =>
            u.unitDefId === 'unit-dg-chaos-lord' &&
            u.selectedOptions.some((o) => o.name.toLowerCase().includes('terminator armour'))
        );
        if (!hasTermLord) {
          warnings.push('The Ferrymen requires a Chaos Lord equipped with Terminator Armour.');
        }
        const infCount = primaryDet.units.filter((u) => findUnitDef(u.unitDefId)?.unitType.toLowerCase().includes('infantry')).length;
        const vbmCount = primaryDet.units.filter((u) => {
          const ut = findUnitDef(u.unitDefId)?.unitType.toLowerCase() || '';
          return ut.includes('vehicle') || ut.includes('bike') || ut.includes('monster');
        }).length;
        if (vbmCount > infCount) {
          warnings.push(`The Ferrymen may not contain more Vehicles, Bikes, or Monsters (${vbmCount}) than Infantry units (${infCount}).`);
        }
      } else if (activeArmy.primaryRiteOfWarId === 'row-dg-mortarions-chosen') {
        const deathshroudCount = primaryDet.units.filter((u) => u.unitDefId === 'unit-dg-deathshroud-terminators').length;
        const champCount = primaryDet.units.filter((u) => u.unitDefId === 'unit-dg-chaos-champion').length;
        if (deathshroudCount < 1) warnings.push("Mortarion's Chosen requires at least 1 unit of Deathshroud Terminators.");
        if (champCount < 2) warnings.push(`Mortarion's Chosen requires at least 2 Chaos Champions (Currently: ${champCount}).`);
      } else if (activeArmy.primaryRiteOfWarId === 'row-dg-plaguekin-of-nurgle') {
        const daemonUnits = primaryDet.units.filter((u) => findUnitDef(u.unitDefId)?.specialRules.some((r) => r.toLowerCase() === 'daemon')).length;
        const hasDpOrGuo = primaryDet.units.some((u) => {
          const d = findUnitDef(u.unitDefId);
          return u.unitDefId === 'unit-dg-daemon-prince' || d?.name.toLowerCase().includes('great unclean one');
        });
        if (daemonUnits < 1) warnings.push('Plaguekin of Nurgle requires at least 1 unit with the Daemon special rule.');
        if (!hasDpOrGuo) warnings.push('Plaguekin of Nurgle requires at least 1 Daemon Prince or Great Unclean One unit.');
      } else if (activeArmy.primaryRiteOfWarId === 'row-ec-cacaphonic-orchestra') {
        const nmCount = primaryDet.units.filter((u) => u.unitDefId === 'unit-ec-noise-marines').length;
        if (nmCount < 3) warnings.push(`Cacaphonic Orchestra requires at least 3 Noise Marine units (Currently: ${nmCount}).`);
        const hasKakaphonist = primaryDet.units.some(
          (u) =>
            u.unitDefId === 'unit-ec-chaos-lord' &&
            u.selectedOptions.some((o) => o.name.toLowerCase().includes('kakaphonist'))
        );
        if (!hasKakaphonist) warnings.push('Cacaphonic Orchestra requires a Chaos Lord with the Lord Kakaphonist upgrade.');
        if (primaryDet.units.some((u) => u.unitDefId === 'unit-ec-fulgrim')) {
          warnings.push("Cacaphonic Orchestra may not include Fulgrim, Daemon Primarch of the Emperor's Children.");
        }
      } else if (activeArmy.primaryRiteOfWarId === 'row-ec-pleasurekin-of-slaanesh') {
        const daemonUnits = primaryDet.units.filter((u) => findUnitDef(u.unitDefId)?.specialRules.some((r) => r.toLowerCase() === 'daemon')).length;
        const inductiiCount = primaryDet.units.filter((u) => u.unitDefId === 'unit-ec-inductii-squad').length;
        const hasDpOrKos = primaryDet.units.some((u) => {
          const d = findUnitDef(u.unitDefId);
          return u.unitDefId === 'unit-ec-daemon-prince' || d?.name.toLowerCase().includes('keeper of secrets');
        });
        if (daemonUnits < 1) warnings.push('Pleasurekin of Slaanesh requires at least 1 unit with the Daemon special rule.');
        if (inductiiCount < 1) warnings.push('Pleasurekin of Slaanesh requires at least 1 Inductii Squad unit.');
        if (!hasDpOrKos) warnings.push('Pleasurekin of Slaanesh requires either a Daemon Prince or Keeper of Secrets.');
      } else if (activeArmy.primaryRiteOfWarId === 'row-iw-olympic-grand-company') {
        const inductiiCount = primaryDet.units.filter((u) => u.unitDefId === 'unit-iw-inductii-squad').length;
        const lordCount = primaryDet.units.filter((u) => u.unitDefId === 'unit-iw-chaos-lord').length;
        if (inductiiCount < 2) warnings.push(`Olympic Grand Company requires at least 2 Inductii Squad units (Currently: ${inductiiCount}).`);
        if (lordCount < 1) warnings.push('Olympic Grand Company requires at least 1 Chaos Lord.');
      } else if (activeArmy.primaryRiteOfWarId === 'row-iw-obliterator-cult') {
        const oblitCount = primaryDet.units.filter((u) => u.unitDefId === 'unit-iw-obliterators').length;
        const plainChamp = primaryDet.units.some((u) => u.unitDefId === 'unit-iw-chaos-champion' && u.selectedOptions.length === 0);
        const warpSmithChamp = primaryDet.units.some(
          (u) =>
            u.unitDefId === 'unit-iw-chaos-champion' &&
            u.selectedOptions.some((o) => o.name.toLowerCase().includes('warp smith'))
        );
        if (oblitCount < 2) warnings.push(`Obliterator Cult requires at least 2 units of Obliterators (Currently: ${oblitCount}).`);
        if (!plainChamp) warnings.push('Obliterator Cult requires at least 1 Chaos Champion with no upgrades.');
        if (!warpSmithChamp) warnings.push('Obliterator Cult requires 1 Chaos Champion upgraded to be a Warp Smith.');
      } else if (activeArmy.primaryRiteOfWarId === 'row-iw-iron-nexus') {
        const bastionCount = primaryDet.units.filter((u) => findUnitDef(u.unitDefId)?.name.toLowerCase().includes('bastion')).length;
        const redoubtCount = primaryDet.units.filter((u) => findUnitDef(u.unitDefId)?.name.toLowerCase().includes('firestorm redoubt')).length;
        const hasWarsmith = primaryDet.units.some(
          (u) =>
            u.unitDefId === 'unit-iw-chaos-lord' &&
            u.selectedOptions.some((o) => o.optionId === 'opt-iw-lord-warsmith' || o.name.toLowerCase().includes('warsmith'))
        );
        if (bastionCount < 2) warnings.push(`Iron Nexus requires at least 2 Bastion units (Currently: ${bastionCount}).`);
        if (redoubtCount < 1) warnings.push('Iron Nexus requires a Firestorm Redoubt.');
        if (!hasWarsmith) warnings.push('Iron Nexus requires a Chaos Lord with the Warsmith upgrade.');
      } else if (activeArmy.primaryRiteOfWarId === 'row-we-butcher-horde') {
        const zerkCount = primaryDet.units.filter((u) => u.unitDefId === 'unit-we-khorne-berzerkers').length;
        const ebCount = primaryDet.units.filter((u) => u.unitDefId === 'unit-we-eightbound').length;
        if (zerkCount < 1) warnings.push('Butcher Horde requires at least 1 Khorne Berzerkers unit.');
        if (ebCount < 1) warnings.push('Butcher Horde requires at least 1 Eightbound unit.');
        if (alliedDet) warnings.push('Butcher Horde may not include an Allied Detachment.');
        primaryDet.units.forEach((u) => {
          const d = findUnitDef(u.unitDefId);
          if (!d) return;
          const ut = d.unitType.toLowerCase();
          const hasTransport = d.specialRules.some((r) => r.toLowerCase().includes('transport'));
          if (ut.includes('bike') || ut.includes('cavalry') || ut.includes('aircraft') || (ut.includes('vehicle') && !hasTransport)) {
            warnings.push(`Butcher Horde cannot include ${d.name} (${d.unitType} without Transport).`);
          }
        });
      } else if (activeArmy.primaryRiteOfWarId === 'row-we-gorekin-of-khorne') {
        const minDaemons = Math.max(1, Math.floor(activeArmy.pointsLimit / 1000));
        const daemonUnits = primaryDet.units.filter((u) => findUnitDef(u.unitDefId)?.specialRules.some((r) => r.toLowerCase() === 'daemon')).length;
        const hasBtOrDp = primaryDet.units.some((u) => {
          const d = findUnitDef(u.unitDefId);
          return u.unitDefId === 'unit-we-daemon-prince' || d?.name.toLowerCase().includes('bloodthirster');
        });
        const cultistCount = primaryDet.units.filter((u) => findUnitDef(u.unitDefId)?.name.toLowerCase().includes('cultist')).length;
        if (daemonUnits < minDaemons) warnings.push(`Gorekin of Khorne requires at least ${minDaemons} Daemon unit(s) (1 per 1,000 pts).`);
        if (!hasBtOrDp) warnings.push('Gorekin of Khorne requires a Bloodthirster or Daemon Prince unit.');
        if (cultistCount < 1) warnings.push('Gorekin of Khorne requires at least 1 Cultist Mob.');
      } else if (activeArmy.primaryRiteOfWarId === 'row-ts-sorcerer-coven') {
        const rubricCount = primaryDet.units.filter((u) => u.unitDefId === 'unit-ts-rubric-marines').length;
        const lordCount = primaryDet.units.filter((u) => u.unitDefId === 'unit-ts-chaos-lord').length;
        const discCount = primaryDet.units.filter((u) => u.unitDefId === 'unit-ts-sorcerer-disciples').length;
        if (rubricCount < 2) warnings.push(`Sorcerer Coven requires at least 2 Rubric Marines units (Currently: ${rubricCount}).`);
        if (lordCount < 1) warnings.push('Sorcerer Coven requires at least 1 Chaos Lord.');
        if (discCount < 1) warnings.push('Sorcerer Coven requires at least 1 Sorcerer Disciples unit.');
      } else if (activeArmy.primaryRiteOfWarId === 'row-ts-guard-of-the-crimson-king') {
        const scarabCount = primaryDet.units.filter((u) => u.unitDefId === 'unit-ts-scarab-occult-terminators').length;
        if (scarabCount < 2) warnings.push(`Guard of the Crimson King requires at least 2 Scarab Occult Terminators units (Currently: ${scarabCount}).`);
        if (primaryDet.units.some((u) => u.unitDefId === 'unit-ts-ahriman')) {
          warnings.push('Guard of the Crimson King may not include Ahriman.');
        }
        const hasMagnus = primaryDet.units.some((u) => u.unitDefId === 'unit-ts-magnus-the-red');
        const magnusWl = primaryDet.units.some((u) => u.unitDefId === 'unit-ts-magnus-the-red' && u.isWarlord);
        if (hasMagnus && !magnusWl) {
          warnings.push('Guard of the Crimson King: If Magnus the Red is included, he must be your Warlord.');
        }
      } else if (activeArmy.primaryRiteOfWarId === 'row-ts-changekin-of-tzeentch') {
        const daemonUnits = primaryDet.units.filter((u) => findUnitDef(u.unitDefId)?.specialRules.some((r) => r.toLowerCase() === 'daemon')).length;
        const hasLocOrDp = primaryDet.units.some((u) => {
          const d = findUnitDef(u.unitDefId);
          return u.unitDefId === 'unit-ts-daemon-prince' || d?.name.toLowerCase().includes('lord of change');
        });
        const hasCultOrTz = primaryDet.units.some((u) => {
          const d = findUnitDef(u.unitDefId);
          return d && (d.name.toLowerCase().includes('cultist') || d.name.toLowerCase().includes('tzaangor'));
        });
        if (daemonUnits < 1) warnings.push('Changekin of Tzeentch requires at least 1 unit with the Daemon special rule.');
        if (!hasLocOrDp) warnings.push('Changekin of Tzeentch requires a Daemon Prince or Lord of Change.');
        if (!hasCultOrTz) warnings.push('Changekin of Tzeentch requires at least 1 Cultist Mob or Tzaangor unit.');
      } else if (activeArmy.primaryRiteOfWarId === 'row-wb-iconoclast-host') {
        const ashenCount = primaryDet.units.filter((u) => u.unitDefId === 'unit-wb-ashen-circle').length;
        const hasDarkApostle = primaryDet.units.some(
          (u) =>
            u.unitDefId === 'unit-wb-chaos-champion' &&
            u.selectedOptions.some((o) => o.name.toLowerCase().includes('dark apostle'))
        );
        const daemonUnits = primaryDet.units.filter((u) => findUnitDef(u.unitDefId)?.specialRules.some((r) => r.toLowerCase() === 'daemon')).length;
        if (ashenCount < 2) warnings.push(`Iconoclast Host requires at least 2 Ashen Circle units (Currently: ${ashenCount}).`);
        if (!hasDarkApostle) warnings.push('Iconoclast Host requires at least 1 Chaos Champion upgraded to Dark Apostle.');
        if (daemonUnits < 1) warnings.push('Iconoclast Host requires at least 1 unit with the Daemon special rule.');
      } else if (activeArmy.primaryRiteOfWarId === 'row-nl-claw-company') {
        const lordCount = primaryDet.units.filter((u) => u.unitDefId === 'unit-nl-chaos-lord').length;
        if (lordCount < 1) warnings.push("Night Lords 'Claw' Company requires at least 1 Chaos Lord.");
        primaryDet.units.forEach((u) => {
          const d = findUnitDef(u.unitDefId);
          if (!d) return;
          const isChar = d.specialRules.some((r) => /^character$/i.test(r.trim()));
          const isInf = d.unitType.toLowerCase().includes('infantry');
          const eff = getEffectiveModelsCount(d, u.modelsCount, u.selectedOptions);
          if (isInf && !isChar && eff < 10) {
            warnings.push(`Night Lords 'Claw' Company: ${d.name} must contain at least 10 models (Currently: ${eff}).`);
          }
        });
        const infCount = primaryDet.units.filter((u) => findUnitDef(u.unitDefId)?.unitType.toLowerCase().includes('infantry')).length;
        const vehCount = primaryDet.units.filter((u) => findUnitDef(u.unitDefId)?.unitType.toLowerCase().includes('vehicle')).length;
        if (infCount <= vehCount) {
          warnings.push(`Night Lords 'Claw' Company requires more Infantry units (${infCount}) than Vehicle units (${vehCount}).`);
        }
      } else if (activeArmy.primaryRiteOfWarId === 'row-nl-remnants-of-old-nostromo') {
        const hasNobilityLord = primaryDet.units.some(
          (u) =>
            u.unitDefId === 'unit-nl-chaos-lord' &&
            u.selectedOptions.some((o) => o.name.toLowerCase().includes('nostromo nobility'))
        );
        if (!hasNobilityLord) {
          warnings.push('Remnants of Old Nostromo requires at least 1 Chaos Lord upgraded with Nostromo Nobility.');
        }
        const warlordUnit = primaryDet.units.find((u) => u.isWarlord);
        if (warlordUnit && !warlordUnit.selectedOptions.some((o) => o.name.toLowerCase().includes('nostromo nobility'))) {
          warnings.push('Remnants of Old Nostromo: Your Warlord must be upgraded with Nostromo Nobility.');
        }
        primaryDet.units.forEach((u) => {
          const d = findUnitDef(u.unitDefId);
          if (d && (d.isUnique || d.keywords?.includes('Unique'))) {
            warnings.push(`Remnants of Old Nostromo may not include Unique unit: ${d.name}.`);
          }
        });
        const contekarCount = primaryDet.units.filter((u) => u.unitDefId === 'unit-nl-contekar-terminators').length;
        if (contekarCount < 2) {
          warnings.push(`Remnants of Old Nostromo requires at least 2 units of Contekar Terminators (Currently: ${contekarCount}).`);
        }
      } else if (activeArmy.primaryRiteOfWarId === 'row-nl-first-claw') {
        const hasFirstClawLeader = primaryDet.units.some(
          (u) => u.unitDefId === 'unit-nl-vandred-anrathi' || u.unitDefId === 'unit-nl-talos-valcoran'
        );
        if (!hasFirstClawLeader) {
          warnings.push('The First Claw requires either Vandred Anrathi, the Exalted or Talos Valcoran, The Soul Hunter.');
        }
        if (primaryDet.units.some((u) => u.unitDefId === 'unit-nl-krieg-acerbus' || u.unitDefId === 'unit-nl-decimus')) {
          warnings.push('The First Claw may not include Krieg Acerbus or Decimus, Prophet of the 8th Legion.');
        }
        const atraCount = primaryDet.units.filter((u) => u.unitDefId === 'unit-nl-atramentar-terminators').length;
        if (atraCount < 1) {
          warnings.push('The First Claw requires at least 1 unit of Atramentar Terminators.');
        }
      } else if (activeArmy.primaryRiteOfWarId === 'row-al-coils-of-the-hydra') {
        if (primaryDet.units.some((u) => u.unitDefId === 'unit-al-daemon-prince')) {
          warnings.push('Coils of the Hydra may not include a Daemon Prince.');
        }
        if (alliedDet) {
          warnings.push('Coils of the Hydra may not include an Allied Detachment.');
        }
        primaryDet.units.forEach((u) => {
          const d = findUnitDef(u.unitDefId);
          if (!d) return;
          if ((d.isUnique || d.keywords?.includes('Unique')) && !d.keywords?.includes('Alpha Legion')) {
            warnings.push(`Coils of the Hydra may not include non-Alpha Legion Unique unit: ${d.name}.`);
          }
          if (['unit-al-plague-marines', 'unit-al-khorne-berzerkers', 'unit-al-noise-marines', 'unit-al-rubric-marines'].includes(d.id)) {
            warnings.push(`Coils of the Hydra may not include Cult Marines (${d.name}).`);
          }
        });
      }
    }

    // Dynamic Rite of War specific characters validation & unit equipment/allegiance incompatibilities
    const allRosterUnits = activeArmy.detachments.flatMap((d) => d.units);
    const hasErebus = allRosterUnits.some((u) => u.unitDefId === 'unit-wb-high-apostle-erebus');
    const hasKorPhaeron = allRosterUnits.some((u) => u.unitDefId === 'unit-wb-black-cardinal-kor-phaeron');
    if (hasErebus && hasKorPhaeron) {
      warnings.push('Rivals in Faith: High Apostle Erebus and Black Cardinal Kor Phaeron cannot both be included in the same army.');
    }

    activeArmy.detachments.forEach((det) => {
      const detCodex = codices.find((c) => c.faction === det.faction) || activeCodex;

      // Alpha Legion Shadow Operations army composition rule
      if (detCodex.id === 'codex-csm-alpha-legion' && det.units.length > 0) {
        const infCount = det.units.filter((u) => findUnitDef(u.unitDefId)?.unitType.toLowerCase().includes('infantry')).length;
        const vehCount = det.units.filter((u) => findUnitDef(u.unitDefId)?.unitType.toLowerCase().includes('vehicle')).length;
        if (infCount <= vehCount) {
          warnings.push(`Shadow Operations (Alpha Legion): Detachment must contain more Infantry units (${infCount}) than Vehicle units (${vehCount}).`);
        }
      }

      det.units.forEach((u) => {
        const def = detCodex.units.find((du) => du.id === u.unitDefId) || findUnitDef(u.unitDefId);
        if (!def) return;

        if (def.requiredRiteOfWarId) {
          if (activeArmy.primaryRiteOfWarId !== def.requiredRiteOfWarId) {
            const requiredRow = detCodex.ritesOfWar?.find((r) => r.id === def.requiredRiteOfWarId);
            const rowTitle = requiredRow ? requiredRow.name : def.requiredRiteOfWarId;
            warnings.push(
              `${def.name} can only be included in an army using the '${rowTitle}' Rite of War.`
            );
          }
        }

        if (
          det.id === 'primary' &&
          def.mandatoryWarlordIfIncluded &&
          !u.isWarlord &&
          !['unit-vect', 'unit-malys', 'unit-sliscus', 'unit-urien'].includes(def.id)
        ) {
          warnings.push(`${def.name}: If included in your army, this character must be your Warlord.`);
        }

        // Alpha Legion Exodus: Lone Killer
        if (def.id === 'unit-al-exodus' && u.isWarlord) {
          const hasOtherChar = allRosterUnits.some(
            (other) =>
              other.id !== u.id &&
              findUnitDef(other.unitDefId)?.specialRules.some((r) => /^character$/i.test(r.trim()))
          );
          if (hasOtherChar) {
            warnings.push('Exodus (Lone Killer): May not be selected as your Warlord while other Characters are in your army.');
          }
        }

        // Thousand Sons Servants of Fate: All Characters must have the Psyker special rule
        if (detCodex.id === 'codex-csm-thousand-sons') {
          const isChar = def.specialRules.some((r) => /^character$/i.test(r.trim()));
          const hasBasePsyker = def.specialRules.some((r) => /^psyker/i.test(r.trim()));
          const upgradedToPsyker = u.selectedOptions.some((o) =>
            /sorcerer lord|\bsorcerer\b|psyker/i.test(o.name)
          );
          if (isChar && !hasBasePsyker && !upgradedToPsyker) {
            warnings.push(`${def.name} (Servants of Fate): Every Thousand Sons Character must have the Psyker special rule (purchase Sorcerer upgrade).`);
          }
        }

        // Iron Warriors: Castellan Rhino only in Olympic Grand Company; Warsmith cannot take Jump Pack
        if (u.selectedOptions.some((o) => o.optionId === 'opt-iw-rhino-castellan')) {
          if (activeArmy.primaryRiteOfWarId !== 'row-iw-olympic-grand-company') {
            warnings.push(`${def.name}: Castellan Rhino APC upgrade is only available in the 'Olympic Grand Company' Rite of War.`);
          }
        }
        if (u.selectedOptions.some((o) => o.optionId === 'opt-iw-lord-warsmith')) {
          if (u.selectedOptions.some((o) => o.name.toLowerCase().includes('jump pack'))) {
            warnings.push(`${def.name}: A Warsmith may not purchase a Jump Pack.`);
          }
        }

        // Emperor's Children: Combat Drugs (Pleasurekin of Slaanesh only)
        if (u.selectedOptions.some((o) => o.optionId === 'opt-ec-chaos-champion-combat-drugs')) {
          if (activeArmy.primaryRiteOfWarId !== 'row-ec-pleasurekin-of-slaanesh') {
            warnings.push(`${def.name}: Character Combat Drugs upgrade is only available in the 'Pleasurekin of Slaanesh' Rite of War.`);
          }
        }

        // Word Bearers: Legionnaire Priest (1) only in Iconoclast Host
        if (u.selectedOptions.some((o) => o.optionId === 'opt-wb-leg-iconoclast-priest')) {
          if (activeArmy.primaryRiteOfWarId !== 'row-wb-iconoclast-host') {
            warnings.push(`${def.name}: Aspiring Champion Priest (1) upgrade is only available in the 'Iconoclast Host' Rite of War.`);
          }
        }

        // Night Lords: Claw Company / Remnants of Old Nostromo option gates
        if (u.selectedOptions.some((o) => o.optionId.includes('-claw-trophies'))) {
          const eff = getEffectiveModelsCount(def, u.modelsCount, u.selectedOptions);
          if (activeArmy.primaryRiteOfWarId !== 'row-nl-claw-company') {
            warnings.push(`${def.name}: Trophies of Judgement (15pts) for squads requires the "Night Lords 'Claw' Company" Rite of War.`);
          } else if (eff < 10) {
            warnings.push(`${def.name}: Trophies of Judgement under Claw Company requires at least 10 models in the unit.`);
          }
        }
        if (
          u.selectedOptions.some(
            (o) => o.optionId.includes('-remnants-nostromo-nobility') || o.optionId === 'opt-nl-contemptor-remnants-trophies'
          )
        ) {
          if (activeArmy.primaryRiteOfWarId !== 'row-nl-remnants-of-old-nostromo') {
            warnings.push(`${def.name}: Remnants of Old Nostromo upgrade requires the 'Remnants of Old Nostromo' Rite of War.`);
          }
        }

        // Coldstar Battlesuit cannot take Drones
        if (def.id === 'unit-crisis-commander') {
          const hasColdstar = u.selectedOptions.some((o) => o.optionId === 'opt-ch-xv86');
          const hasDrones = u.selectedOptions.some((o) => o.optionId.startsWith('opt-dr-'));
          if (hasColdstar && hasDrones) {
            warnings.push(`${def.name}: XV86 Coldstar Battlesuit cannot purchase Drones.`);
          }
        }

        // Pathfinder Team: Special Drones replace regular Drones ("Instead of purchasing any of the above Drones")
        if (def.id === 'unit-pathfinders') {
          const hasRegDrone = u.selectedOptions.some((o) => ['opt-pf-shield-drone', 'opt-pf-gun-drone', 'opt-pf-marker-drone'].includes(o.optionId));
          const hasSpecDrone = u.selectedOptions.some((o) => ['opt-pf-grav-drone', 'opt-pf-recon-drone', 'opt-pf-pulse-acc-drone'].includes(o.optionId));
          if (hasRegDrone && hasSpecDrone) {
            warnings.push(`${def.name}: Special Drones (Grav-inhibitor, Recon, Pulse Accelerator) may only be taken instead of Gun, Marker, or Shield Drones.`);
          }
        }
      });
    });

    // Ynnari Sect Rite of War unit exclusion validation
    if (activeArmy.primaryRiteOfWarId === 'row-ynnari-sect') {
      activeArmy.detachments.forEach((det) => {
        const detCodex = codices.find((c) => c.faction === det.faction) || activeCodex;
        det.units.forEach((u) => {
          const def = detCodex.units.find((du) => du.id === u.unitDefId);
          if (!def) return;
          if (
            def.keywords.includes('Coven') ||
            ['unit-mandrakes', 'unit-drazhar', 'unit-kheradruakh', 'unit-vect', 'unit-sathonyx', 'unit-sliscus'].includes(def.id)
          ) {
            warnings.push(`${def.name} cannot be included in an army using the Ynnari Sect Rite of War.`);
          }
        });
      });
    }

    if (alliedDet) {
      if (alliedDet.units.some((u) => u.isWarlord)) {
        warnings.push('Allied Detachments may NOT include a Warlord.');
      }
    }

    return warnings;
  }, [activeArmy, totalArmyPoints, activeBattlePack]);

  // Export Army List JSON
  const handleExportArmy = () => {
    if (!activeArmy) return;
    StorageService.exportJSON(`${activeArmy.name.replace(/\s+/g, '_')}_list.json`, activeArmy);
  };

  // Import Army List JSON
  const handleImportArmy = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const data = await StorageService.readJSONFile(file);
      if (data.name && data.detachments) {
        const imported: ArmyList = {
          ...data,
          id: `army-${Date.now()}`,
          name: `${data.name} (Imported)`,
        };
        const next = [imported, ...armyLists];
        setArmyLists(next);
        setSelectedListId(imported.id);
        StorageService.saveArmyList(imported);
      }
    } catch (err: any) {
      console.error(`Error reading army list:`, err);
    }
    e.target.value = '';
  };

  const selectedRiteOfWar = useMemo(() => {
    if (!activeArmy?.primaryRiteOfWarId) return null;
    return activeCodex.ritesOfWar?.find((r) => r.id === activeArmy.primaryRiteOfWarId) || null;
  }, [activeArmy, activeCodex]);

  const getAllegianceDescription = (allegiance: string): string => {
    if (!allegiance || allegiance === 'None' || allegiance === '') return '';
    switch (allegiance.toLowerCase()) {
      case 'sautekh':
        return 'All Necron units change their [Dynasty] keyword to Sautekh and gain Allegiance: Sautekh:\n• Terror of the Storm: Sautekh units gain the Fear (1) special rule and may re-roll Living Metal rolls of 1.\n• The Storm Lords Host: If Imotekh the Storm Lord is in your army, he must be your Warlord. In addition, Sautekh units in your army with the Character special rule must declare a charge if there are any enemy units within charge range at the start of the Charge Phase.';
      case 'szarekhan':
        return 'All Necron units change their [Dynasty] keyword to Szarekhan and gain Allegiance: Szarekhan:\n• Under a Veil of Silence: Szarekhan units gain the Adamantium Will and Indomitable Will (5+) special rules.\n• Dynasty of the Silent King: If your army includes the Silent King, he must be your Warlord. All Szarekhan units in your army have the Hatred (Tyranids) special rule.';
      case 'maynarkl':
      case 'maynarkh':
        return 'All Necron units change their [Dynasty] keyword to Maynarkl and gain Allegiance: Maynarkl:\n• Blood Madness: All Maynarkl units gain the Rage and Frenzy special rules.\n• Curse of the Flayer: Your army must include at least 1 unit of Flayed Ones per 1,000 pts.';
      case 'mephrit':
        return 'All Necron units change their [Dynasty] keyword to Mephrit and gain Allegiance: Mephrit:\n• Unleashed Solar Fury: All Mephrit units increase the range of all Shooting weapons they are equipped with by 6”.\n• Star Destroyers: Your army must include more Heavy Support choices than Fast Attack choices.';
      case 'nepherkh':
        return 'All Necron units change their [Dynasty] keyword to Nepherkh and gain Allegiance: Nepherkh:\n• Skins of Living Gold: Nepherkh units with the Character special rule improve their Armour Save from Reinforced Necrodermis to a 2+ Armour Save (Sv) Characteristic. All other Nepherkh units may re-roll save rolls of 1 against Blast (x) and Spray weapons.\n• The Light of the Stars: Your army must include more Fast Attack choices than Heavy Support choices.';
      case 'nihilakh':
        return 'All Necron units change their [Dynasty] keyword to Nihilakh and gain Allegiance: Nihilakh:\n• Treasures of Opulence: All Nihilakh units with the Character special rule gain the Master-Crafted special rule on all weapons they are equipped with. All other Nihilakh units may re-roll Hit rolls of 1.\n• Arrogant and Proud: Nihilakh units with the Character special rule and their attached unit in your army may not make a Retreat move in the Movement Phase.';
      case 'novokh':
        return 'All Necron units change their [Dynasty] keyword to Novokh and gain Allegiance: Novokh:\n• Martial Heritage: Novokh units gain +1 to their Weapon Skill (WS) Characteristic.\n• Codes of Combat: During deployment, select a single enemy unit with the Character special rule. If the chosen unit is not slain in the Combat Phase by the end of the game, the Necron player loses 1 Victory Point.';
      // Tyranid Hive Fleets
      case 'behemoth':
        return 'Hive Fleet Behemoth: Unstoppable planetary impact swarm.\n• Planetary Assault: Models may re-roll Charge rolls.\n• Crushing Mass: Monster units gain the Furious Charge (1) special rule.';
      case 'kraken':
        return 'Hive Fleet Kraken: Lightning vanguard tendril.\n• Questing Tendrils: Units may Advance and still declare a Charge in the same turn.\n• Hyper-reflexes: Non-Monster units increase their Movement characteristic by +2".';
      case 'leviathan':
        return 'Hive Fleet Leviathan: Vast tendril of coordinated synapse endurance.\n• Synaptic Web: Synapse range is increased to 18".\n• Impervious Swarm: Friendly Tyranid units within Synapse range gain the Feel No Pain (6+) special rule.';
      case 'jormangandr':
        return 'Hive Fleet Jormangandr: Subterranean burrowers and tunnel organisms.\n• Subterranean Ambush: Units always count as gaining Light Cover unless they Advanced or Charged.\n• Pinpoint Emergence: Units with Deep Strike do not scatter.';
      case 'hydra':
        return 'Hive Fleet Hydra: Endless swarm tide.\n• Swarming Millions: In the Combat Phase, models gain +1 to hit against enemy units they outnumber in model count.';
      case 'gorgon':
        return 'Hive Fleet Gorgon: Hyper-toxic bio-plague swarm.\n• Adaptive Toxins: Re-roll wound rolls of 1 with Poison weapons.\n• Lethal Secretions: In combat, unmodified wound rolls of 6 inflict 1 additional hit.';
      case 'kronos':
        return 'Hive Fleet Kronos: Anti-warp artillery organism fleet.\n• Bio-plasmic Barrage: Re-roll ranged hit rolls of 1 if the unit remained stationary.\n• Soul-drain Miasma: Enemy Psykers within 18" suffer Perils of the Warp on any double.';
      // Chaos Space Marines
      case 'black legion':
        return 'Black Legion: Traitor First Founding Legion led by Abaddon the Despoiler.\n• Black Crusaders: Units gain Hatred (Imperium). Deep Striking units gain Linked on equipped Shooting weapons until start of next turn.\n• 10,000 Years of Hatred: Play 1 additional Battle Round vs Imperium armies. If Abaddon is included, he must be Warlord.';
      case 'red corsairs':
        return 'Red Corsairs: Space pirate renegades led by Huron Blackheart.\n• Fast Raiders: Designated units gain Fleet and Outflank.\n• Tyrant\'s Domain: Unlocks Huron Blackheart.';
      case 'creations of bile':
        return 'Creations of Bile: Mutated superhuman warriors engineered by Fabius Bile.\n• Enhanced Flesh: Infantry units gain +1 Strength and +1 Movement.\n• Master Geneticist: Unlocks Fabius Bile and altered acolytes.';
      case 'word bearers':
        return 'Word Bearers: Fanatical heralds of Chaos Undivided.\n• True Believers: +1 to Leadership tests and access to Dark Apostle prayers.\n• Possessed Mastery: Possessed and Daemonkin fight with unholy fervor.';
      case 'iron warriors':
        return 'Iron Warriors: Cold and methodical masters of siege warfare.\n• Bitter Demolishers: Units gain Siege Attackers and Tank Hunters.\n• Cold Iron: Re-roll Pinning and Panic tests.';
      case 'night lords':
        return 'Night Lords: Terror troops striking from darkness.\n• In Midnight Clad: Units gain Fear (1) and Night Vision.\n• Strike from Shadows: Bonus to combat resolution on the charge.';
      case 'alpha legion':
        return 'Alpha Legion: Infiltration, sabotage, and deception.\n• Mutable Tactics: Designated units gain Infiltrate, Scout, or Counter-Attack.\n• False Flags: May disrupt enemy reserves and deployment.';
      case 'world eaters':
        return 'World Eaters: Blood-crazed gladiatorial butchers dedicated to Khorne.\n• Blood for the Blood God: Units gain Furious Charge and Rage.\n• Khornate Fury: Can never fall back voluntarily.';
      case 'death guard':
        return 'Death Guard: Implacable, rotting plague legion of Nurgle.\n• Inexorable Advance: Units gain Relentless and Feel No Pain (5+).\n• Plague Resilience: Immune to Poison weapons.';
      case 'thousand sons':
        return 'Thousand Sons: Arcane sorcerer cabals and rubric automations of Tzeentch.\n• All is Dust: Non-psyker infantry gain 4+ Armour save against small arms and +1 to Invulnerable saves.\n• Cult of Magic: Sorcerers cast additional psychic powers.';
      case 'emperor\'s children':
        return 'Emperor\'s Children: Perfectionist sensory sadists dedicated to Slaanesh.\n• Flawless Prowess: Units gain +1 to Initiative and Sudden Strike.\n• Sonic Devastation: Access to Cacophony and Noise weapon arrays.';
      // Chaos Daemons & Renegades
      case 'daemons undivided':
      case 'chaos undivided':
        return 'Chaos Undivided: Balanced veneration of the Great Pantheon.\n• Unaligned Immaterium: Unites all warp aspects under an undivided mantle.\n• Fearful Presence: Confers Fear (1) and access to diverse psychic disciplines.';
      case 'khorne':
        return 'Khorne Allegiance: Pure martial slaughter and bloodlust.\n• Wrath of the Blood God: Units gain Furious Charge (+1 Attack if already present).\n• Martial Contempt: Psykers are barred from the legion.';
      case 'nurgle':
        return 'Nurgle Allegiance: Decay, resilience, and Father Nurgle\'s plagues.\n• Corpulent Vitality: Units gain Feel No Pain (5+) or Heavy Cover.\n• Toxic Miasma: Access to the Lore of Nurgle.';
      case 'slaanesh':
        return 'Slaanesh Allegiance: Ecstatic speed, sensory torment, and pinpoint cruelty.\n• Quicksilver Grace: Units gain +1 to Initiative and Sudden Strike.\n• Euphoric Torment: Access to the Lore of Slaanesh.';
      case 'tzeentch':
        return 'Tzeentch Allegiance: Sorcery, fate weaving, and mutable warp flames.\n• Weaver of Fates: +1 to Invulnerable saves (max 3+) or 6++ if none.\n• Arcane Might: Psykers re-roll 1 dice on Psychic Tests.';
      default: {
        const glossary = RuleGlossaryService.getEntry(allegiance);
        if (glossary && glossary.summary && !glossary.summary.includes('Rules description available')) {
          return `${glossary.title}: ${glossary.summary}`;
        }
        return `${allegiance}: Sub-faction allegiance defining army rules modifications, tactical doctrines, and warlord traits.`;
      }
    }
  };

  // Gather unique rules & weapons for the active army list summary
  const armyRulesSummary = useMemo(() => {
    if (!activeArmy) return { rules: [], weapons: [], units: [], unitSummaries: [] };
    const ruleSet = new Set<string>();
    const usedWeaponsMap = new Map<string, WeaponProfile>();
    const unitSummaries: Array<{
      unit: ArmyUnit;
      def: UnitDataSheet;
      equippedWeapons: CalculatedWargearItem[];
      rules: string[];
    }> = [];

    activeArmy.detachments.forEach((det) => {
      sortArmyUnitsByRole(det.units).forEach((u) => {
        const def = findUnitDef(u.unitDefId);
        if (def) {
          const unitRules = [...def.specialRules];
          if (u.isWarlord && u.warlordTrait) {
            unitRules.push(`Warlord Trait: ${u.warlordTrait}`);
          }
          if (u.isWarlord && u.secondaryWarlordTrait) {
            unitRules.push(`Secondary Warlord Trait: ${u.secondaryWarlordTrait}`);
          }
          if (u.relic) {
            unitRules.push(`Relic: ${u.relic}`);
          }

          // Build equipped weapons & wargear for this unit instance with counts
          const equippedItems = getUnitWargearWithCounts(
            def,
            u.modelsCount,
            u.selectedOptions,
            u.relic
          );

          equippedItems.forEach((item) => {
            const w = RuleGlossaryService.findWeapon(item.name);
            if (w) {
              usedWeaponsMap.set(w.name, w);
            }
          });

          unitSummaries.push({
            unit: u,
            def,
            equippedWeapons: equippedItems,
            rules: unitRules,
          });

          unitRules.forEach((r) => ruleSet.add(r));
        }
      });
    });

    return {
      rules: Array.from(ruleSet),
      weapons: Array.from(usedWeaponsMap.values()),
      unitSummaries,
    };
  }, [activeArmy, activeCodex, allCodexUnits]);

  return (
    <div className="space-y-6 pb-24">
      {/* Top Bar: Selector, Actions & Roster Manager */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-3.5 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 shadow-md">
        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-cyan-400 shrink-0" />
            <select
              value={selectedListId || ''}
              onChange={(e) => setSelectedListId(e.target.value)}
              className="bg-zinc-950 text-zinc-100 font-bold text-xs py-1.5 px-3 rounded border border-zinc-700 focus:border-cyan-400 focus:outline-none cursor-pointer max-w-[220px] truncate"
            >
              {armyLists.map((list) => (
                <option key={list.id} value={list.id}>
                  {list.name} ({list.pointsLimit} pts)
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={() => createNewArmy()}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 hover:bg-cyan-500/30 text-xs font-semibold transition cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New List</span>
          </button>
        </div>

        {activeArmy && (
          <div className="flex items-center gap-2 flex-wrap text-xs">
            {/* View Army Rules */}
            <button
              onClick={() => setShowArmyRulesModal(true)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 hover:bg-cyan-500/30 font-semibold shadow-[0_0_8px_rgba(0,240,255,0.2)] transition cursor-pointer"
              title="Show all unit profiles, equipped weapons, and rules present in this army"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Full Army Rules Summary</span>
            </button>

            {/* Load into Game Tracker */}
            {onLoadIntoGameTracker && (
              <button
                onClick={() => onLoadIntoGameTracker(activeArmy)}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/50 hover:bg-emerald-500/30 font-semibold shadow-[0_0_8px_rgba(16,185,129,0.2)] transition cursor-pointer"
                title="Send this roster into the live Game Tracker"
              >
                <Zap className="w-3.5 h-3.5" />
                <span>Track Game</span>
              </button>
            )}

            {/* Export Roster PDF */}
            <button
              onClick={() => exportArmyListToPDF(activeArmy, codices, battlePacks)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 hover:bg-cyan-500/30 font-semibold shadow-[0_0_8px_rgba(0,240,255,0.2)] transition cursor-pointer"
              title="Export complete Army Roster PDF (General rules, profiles, wargear, weapons & written out rules)"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Export PDF</span>
            </button>

            <button
              onClick={handleExportArmy}
              className="p-1.5 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 border border-zinc-700 transition cursor-pointer"
              title="Export army list JSON"
            >
              <Download className="w-4 h-4 text-cyan-400" />
            </button>

            <label className="p-1.5 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 border border-zinc-700 transition cursor-pointer">
              <Upload className="w-4 h-4 text-cyan-400" />
              <input
                type="file"
                accept=".json"
                onChange={handleImportArmy}
                className="hidden"
              />
            </label>

            <button
              onClick={() => cloneArmy(activeArmy)}
              className="p-1.5 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 border border-zinc-700 transition cursor-pointer"
              title="Duplicate list"
            >
              <Copy className="w-4 h-4" />
            </button>

            <button
              onClick={() => deleteArmy(activeArmy.id)}
              className="p-1.5 rounded bg-zinc-800 hover:bg-rose-950 text-zinc-400 hover:text-rose-400 border border-zinc-700 transition cursor-pointer"
              title="Delete list"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {!activeArmy ? (
        <div className="text-center py-16 bg-zinc-900 border border-dashed border-zinc-800 rounded-lg p-6">
          <p className="text-zinc-400 text-sm mb-4">No army list selected or created yet.</p>
          <button
            onClick={() => createNewArmy()}
            className="px-4 py-2 rounded bg-cyan-500 text-black font-bold text-xs uppercase tracking-wider shadow-[0_0_12px_rgba(0,240,255,0.4)] cursor-pointer"
          >
            Create Your First Army List
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          {/* List Parameters Card */}
          <div className="bg-zinc-900/95 border border-zinc-800 rounded-lg p-4 space-y-3">
            <div className="flex items-center justify-between pb-3 border-b border-zinc-800 flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={activeArmy.name}
                  onChange={(e) => updateArmy({ ...activeArmy, name: e.target.value })}
                  className="bg-transparent font-extrabold text-base text-zinc-100 hover:border-b hover:border-zinc-700 focus:outline-none focus:border-cyan-400 px-1 py-0.5 rounded transition"
                />
              </div>

              {/* Points readout */}
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <span className="text-[10px] text-zinc-500 uppercase font-mono block">Points Tally</span>
                  <span
                    className={`font-mono text-base font-extrabold ${
                      totalArmyPoints > activeArmy.pointsLimit ? 'text-rose-400' : 'text-cyan-400'
                    }`}
                  >
                    {totalArmyPoints} <span className="text-zinc-500 text-xs font-normal">/ {activeArmy.pointsLimit} pts</span>
                  </span>
                </div>

                <select
                  value={activeArmy.pointsLimit}
                  onChange={(e) => updateArmy({ ...activeArmy, pointsLimit: Number(e.target.value) })}
                  className="bg-zinc-950 text-zinc-300 font-mono text-xs py-1.5 px-2 rounded border border-zinc-700"
                >
                  <option value={1000}>1,000 pts (Small)</option>
                  <option value={1500}>1,500 pts (Average)</option>
                  <option value={2000}>2,000 pts (Large / LoW)</option>
                  <option value={2500}>2,500 pts (Grand Battle)</option>
                  <option value={3000}>3,000 pts (Apocalypse)</option>
                </select>
              </div>
            </div>

            {/* Faction, Allegiance & Rite of War */}
            {/* Battle Pack, Faction, Allegiance & Rite of War */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              <div className="bg-zinc-950 p-2.5 rounded border border-zinc-800">
                <label className="text-[10px] uppercase font-mono text-cyan-400 block mb-1">
                  Battle Pack (Rules &amp; Force Org):
                </label>
                <select
                  value={activeArmy.battlePackId || 'bp-crusade'}
                  onChange={(e) => updateArmy({ ...activeArmy, battlePackId: e.target.value })}
                  className="w-full bg-zinc-900 text-cyan-300 font-semibold p-1.5 rounded border border-zinc-700 focus:border-cyan-400 truncate"
                >
                  {battlePacks.map((bp) => (
                    <option key={bp.id} value={bp.id}>
                      {bp.name} ({bp.version})
                    </option>
                  ))}
                </select>
              </div>

              <div className="bg-zinc-950 p-2.5 rounded border border-zinc-800">
                <label className="text-[10px] uppercase font-mono text-cyan-400 block mb-1">
                  Primary Faction:
                </label>
                <select
                  value={activeArmy.primaryFaction}
                  onChange={(e) => {
                    const newFaction = e.target.value;
                    const newCodex = codices.find((c) => c.faction === newFaction) || codices[0];
                    const nextAllegiance = (newCodex.allegiances && newCodex.allegiances.length > 0) ? newCodex.allegiances[0] : '';
                    const nextDetachments = activeArmy.detachments.map((d) => {
                      if (d.id === 'primary') {
                        return {
                          ...d,
                          faction: newFaction,
                          allegiance: nextAllegiance,
                        };
                      }
                      return d;
                    });
                    updateArmy({
                      ...activeArmy,
                      primaryFaction: newFaction,
                      primaryAllegiance: nextAllegiance,
                      primaryRiteOfWarId: undefined,
                      detachments: nextDetachments,
                    });
                  }}
                  className="w-full bg-zinc-900 text-zinc-200 p-1.5 rounded border border-zinc-700 focus:border-cyan-400"
                >
                  {codices.map((c) => (
                    <option key={c.id} value={c.faction}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="bg-zinc-950 p-2.5 rounded border border-zinc-800">
                <label className="text-[10px] uppercase font-mono text-cyan-400 block mb-1">
                  Primary Allegiance / Dynasty:
                </label>
                {(!activeCodex.allegiances || activeCodex.allegiances.length === 0) ? (
                  <select
                    disabled
                    value=""
                    className="w-full bg-zinc-900/60 text-zinc-500 p-1.5 rounded border border-zinc-800 text-xs italic font-mono cursor-not-allowed"
                  >
                    <option value="">— None (No Allegiance) —</option>
                  </select>
                ) : (
                  <select
                    value={activeArmy.primaryAllegiance || activeCodex.allegiances[0]}
                    onChange={(e) => {
                      const nextAllegiance = e.target.value;
                      const nextDetachments = activeArmy.detachments.map((d) => {
                        if (d.id === 'primary') {
                          return { ...d, allegiance: nextAllegiance };
                        }
                        return d;
                      });
                      updateArmy({ ...activeArmy, primaryAllegiance: nextAllegiance, detachments: nextDetachments });
                    }}
                    className="w-full bg-zinc-900 text-zinc-200 p-1.5 rounded border border-zinc-700 focus:border-cyan-400"
                  >
                    {activeCodex.allegiances.map((alg) => (
                      <option key={alg} value={alg}>
                        {alg}
                      </option>
                    ))}
                  </select>
                )}
              </div>

              <div className="bg-zinc-950 p-2.5 rounded border border-zinc-800">
                <label className="text-[10px] uppercase font-mono text-cyan-400 block mb-1">
                  Rite of War (Optional):
                </label>
                <select
                  value={activeArmy.primaryRiteOfWarId || ''}
                  onChange={(e) => updateArmy({ ...activeArmy, primaryRiteOfWarId: e.target.value || undefined })}
                  className="w-full bg-zinc-900 text-zinc-200 p-1.5 rounded border border-zinc-700 focus:border-cyan-400"
                >
                  <option value="">No Rite of War (Standard Army)</option>
                  {activeCodex.ritesOfWar.map((row, rIdx) => (
                    <option key={row.id || row.name || `row-${rIdx}`} value={row.id || row.name}>
                      {row.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Allegiance Info Pill & Rite of War Description */}
            {(activeCodex.allegiances && activeCodex.allegiances.length > 0 && activeArmy.primaryAllegiance && getAllegianceDescription(activeArmy.primaryAllegiance)) || selectedRiteOfWar ? (
              <div className="bg-zinc-950/70 p-2.5 rounded border border-zinc-800 text-[11px] text-zinc-300 space-y-1.5">
                {activeCodex.allegiances && activeCodex.allegiances.length > 0 && activeArmy.primaryAllegiance && getAllegianceDescription(activeArmy.primaryAllegiance) && (
                  <div className="flex items-start gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                    <div className="whitespace-pre-line leading-relaxed flex-1">
                      <span className="font-bold text-cyan-300 block mb-0.5">
                        {activeArmy.primaryAllegiance} Allegiance Rules:
                      </span>
                      {getAllegianceDescription(activeArmy.primaryAllegiance)}
                    </div>
                  </div>
                )}
                {selectedRiteOfWar && (
                  <div className={`pt-1.5 ${activeCodex.allegiances && activeCodex.allegiances.length > 0 && activeArmy.primaryAllegiance ? 'border-t border-zinc-800/80' : ''} text-[11px] space-y-1`}>
                    <div className="font-bold text-amber-300">{selectedRiteOfWar.name}</div>
                    <div className="text-zinc-400">{selectedRiteOfWar.lore}</div>
                    {selectedRiteOfWar.benefits && selectedRiteOfWar.benefits.length > 0 && (
                      <div className="text-emerald-300">
                        <strong>Benefits: </strong>
                        {selectedRiteOfWar.benefits.join('; ')}
                      </div>
                    )}
                    {selectedRiteOfWar.restrictions && selectedRiteOfWar.restrictions.length > 0 && (
                      <div className="text-rose-300">
                        <strong>Restrictions: </strong>
                        {selectedRiteOfWar.restrictions.join('; ')}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ) : null}

            {/* PROMINENT RED WARNING FOR EXCEEDED FORCE ORG SLOTS */}
            {exceededSlotWarnings.length > 0 && (
              <div className="bg-red-950/90 border-2 border-red-500 p-3.5 rounded-lg space-y-2 shadow-[0_0_15px_rgba(239,68,68,0.35)]">
                <div className="flex items-center gap-2 text-red-200 text-xs font-extrabold uppercase tracking-wider">
                  <AlertTriangle className="w-5 h-5 text-red-400 shrink-0" />
                  <span>Force Organization Limit Exceeded ({exceededSlotWarnings.length})</span>
                </div>
                <div className="space-y-1 pl-7 text-xs text-red-100">
                  {exceededSlotWarnings.map((w, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-400 shrink-0" />
                      <span>
                        <strong>{w.detName}</strong> has <strong className="text-white font-bold">{w.count}</strong> {w.role} choices (Max allowed in <em>{activeBattlePack?.name}</em> is <strong className="text-white font-bold">{w.max}</strong>).
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* General Validation Warnings (if any) */}
            {validationWarnings.length > 0 && (
              <div className="bg-rose-950/40 border border-rose-900/60 p-3 rounded-lg space-y-1">
                <div className="flex items-center gap-2 text-rose-400 text-xs font-bold uppercase tracking-wider">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>Army Validation Warnings ({validationWarnings.length})</span>
                </div>
                <ul className="text-rose-200 text-xs pl-6 list-disc space-y-0.5">
                  {validationWarnings.map((w, idx) => (
                    <li key={idx}>{w}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* DETACHMENTS ACCORDION */}
          {activeArmy.detachments.map((det) => {
            const isAllied = det.id === 'allied';
            const detUnits = sortArmyUnitsByRole(det.units);
            const detPoints = detUnits.reduce((a, b) => a + b.totalPoints, 0);

            return (
              <div
                key={det.id}
                className="bg-zinc-900 border border-zinc-800 rounded-lg overflow-hidden shadow-sm"
              >
                {/* Detachment Header */}
                <div className="p-3 bg-zinc-950 flex items-center justify-between border-b border-zinc-800 flex-wrap gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="w-3 h-3 rounded-full bg-cyan-500 shadow-[0_0_6px_rgba(0,240,255,0.6)]" />
                    <div>
                      <h3 className="font-bold text-sm text-zinc-100 flex items-center gap-2">
                        {det.type}
                        {isAllied ? (
                          <select
                            value={det.faction}
                            onChange={(e) => {
                              const newFaction = e.target.value;
                              const newCodex = codices.find((c) => c.faction === newFaction) || codices[0];
                              const nextDetachments = activeArmy.detachments.map((d) => {
                                if (d.id === 'allied') {
                                  return { ...d, faction: newFaction, allegiance: (newCodex.allegiances && newCodex.allegiances.length > 0) ? newCodex.allegiances[0] : '' };
                                }
                                return d;
                              });
                              updateArmy({ ...activeArmy, detachments: nextDetachments });
                            }}
                            className="bg-zinc-900 text-cyan-300 font-sans text-xs px-2 py-0.5 rounded border border-zinc-700"
                          >
                            {codices.map((c) => (
                              <option key={c.id} value={c.faction}>
                                {c.name}
                              </option>
                            ))}
                          </select>
                        ) : (
                          <span className="text-[11px] font-normal text-zinc-400">
                            ({det.faction})
                          </span>
                        )}
                      </h3>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono font-bold text-cyan-400">
                      {detPoints} pts
                    </span>
                    <button
                      onClick={() => {
                        setTargetDetachmentId(det.id as 'primary' | 'allied');
                        const detCodex = codices.find((c) => c.faction === det.faction) || activeCodex;
                        setModalCodexId(detCodex.id);
                        setShowAddUnitModal(true);
                      }}
                      className="flex items-center gap-1 px-2.5 py-1 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 hover:bg-cyan-500/30 text-xs font-semibold transition cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Unit</span>
                    </button>

                    {isAllied && (
                      <button
                        onClick={handleToggleAlliedDetachment}
                        className="flex items-center gap-1 px-2 py-1 rounded bg-rose-950/40 text-rose-300 border border-rose-900/60 hover:bg-rose-900/60 text-xs transition cursor-pointer"
                        title="Remove Allied Detachment"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove Detachment</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Detachment Force Org Slots Bar */}
                {activeBattlePack && (() => {
                  const statuses = getDetachmentSlotStatuses(det, activeBattlePack);
                  return (
                    <div className="px-3 sm:px-4 py-2 bg-zinc-950/70 border-b border-zinc-800/80 flex flex-wrap gap-1.5 items-center">
                      <span className="text-[10px] uppercase font-mono text-zinc-500 font-semibold mr-1">
                        Slots ({activeBattlePack.name}):
                      </span>
                      {statuses.map((slot) => {
                        if (slot.max === 0 && slot.count === 0) return null;
                        return (
                          <span
                            key={slot.role}
                            className={`px-2 py-0.5 rounded text-[10px] font-mono flex items-center gap-1 border transition ${
                              slot.isExceeded
                                ? 'bg-red-950 border-red-500 text-red-200 font-bold shadow-[0_0_8px_rgba(239,68,68,0.5)]'
                                : slot.hasSupportSquadViolation
                                ? 'bg-amber-950/70 border-amber-500 text-amber-200 font-semibold shadow-[0_0_8px_rgba(245,158,11,0.25)]'
                                : slot.isUnderMin
                                ? 'bg-amber-950/40 border-amber-600/60 text-amber-300'
                                : slot.count > 0
                                ? 'bg-zinc-800/80 border-zinc-700 text-zinc-200'
                                : 'bg-zinc-900/50 border-zinc-800 text-zinc-500'
                            }`}
                            title={`${slot.label}: ${slot.count}/${slot.max} (Compulsory: ${slot.compulsory}${slot.compulsory > 0 ? `, Valid: ${slot.validCompulsoryCount}` : ''})${slot.hasSupportSquadViolation ? ' — Support Squad in mandatory slot!' : ''}`}
                          >
                            <span className="font-semibold">{slot.label}:</span>
                            <span className={slot.isExceeded ? 'text-red-300 font-extrabold' : ''}>
                              {slot.count}/{slot.max}
                            </span>
                            {slot.isExceeded && <AlertTriangle className="w-3 h-3 text-red-400 inline" />}
                            {slot.hasSupportSquadViolation && !slot.isExceeded && (
                              <AlertTriangle className="w-3 h-3 text-amber-400 inline" />
                            )}
                          </span>
                        );
                      })}
                    </div>
                  );
                })()}

                {/* Detachment Units List (First Layer Overview: only Name, Model Count, Cost, Force Org) */}
                {detUnits.length === 0 ? (
                  <div className="p-8 text-center text-zinc-500 text-xs">
                    No units added yet. Click &quot;Add Unit&quot; above to add units to this detachment.
                  </div>
                ) : (
                  <div className="divide-y divide-zinc-800/80">
                    {detUnits.map((u) => {
                      const def = findUnitDef(u.unitDefId);
                      if (!def) return null;
                      const isMandatorySupport = mandatorySupportUnitIds.has(u.id);
                      const hasSupportSquadRule = checkUnitHasSupportSquad(u, def, activeArmy?.primaryRiteOfWarId);

                      return (
                        <div
                          key={u.id}
                          onClick={() => setCustomizingUnitId(u.id)}
                          className="p-2.5 sm:p-3 hover:bg-zinc-800/40 transition cursor-pointer flex items-center justify-between gap-2 sm:gap-3 text-xs group"
                        >
                          <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
                            <RuleBadge name={u.role} variant="role" breakTwoWordRoles={true} />
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                                <strong className="text-zinc-100 text-xs sm:text-sm font-semibold group-hover:text-cyan-300 transition truncate">
                                  {def.name}
                                </strong>
                                {u.isWarlord && (
                                  <span className="text-[9px] sm:text-[10px] font-bold px-1.5 py-0.2 rounded bg-amber-500 text-black shadow-[0_0_8px_rgba(245,158,11,0.5)] flex items-center gap-1 shrink-0 font-mono">
                                    <Crown className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                                    WARLORD
                                  </span>
                                )}
                                {isMandatorySupport && (
                                  <span
                                    className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-red-950/90 text-red-300 border border-red-500/80 shadow-[0_0_8px_rgba(239,68,68,0.3)] flex items-center gap-1 shrink-0 font-mono"
                                    title="Support Squad units cannot satisfy mandatory Force Organization slots"
                                  >
                                    <AlertTriangle className="w-2.5 h-2.5 text-red-400" />
                                    MANDATORY SUPPORT SQUAD
                                  </span>
                                )}
                                {hasSupportSquadRule && !isMandatorySupport && (
                                  <span
                                    className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-zinc-800 text-zinc-400 border border-zinc-700 shrink-0"
                                    title="Support Squad: Allowed in optional slot"
                                  >
                                    Support Squad (Optional)
                                  </span>
                                )}
                              </div>
                              <div className="text-[10px] sm:text-[11px] text-zinc-400 font-mono mt-0.5 truncate">
                                {(() => {
                                  const totalModels = getEffectiveModelsCount(def, u.modelsCount, u.selectedOptions);
                                  return <span>{totalModels} model{totalModels > 1 ? 's' : ''}</span>;
                                })()}
                                {u.selectedOptions.length > 0 && (
                                  <span className="text-cyan-400/80 font-sans">
                                    {' '}• {u.selectedOptions.length} upgrade{u.selectedOptions.length > 1 ? 's' : ''}
                                  </span>
                                )}
                                {u.relic && (
                                  <span className="text-amber-400 font-sans">
                                    {' '}• {u.relic}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0" onClick={(e) => e.stopPropagation()}>
                            <span className="font-mono font-bold text-xs sm:text-sm text-amber-400 whitespace-nowrap">
                              {u.totalPoints} pts
                            </span>
                            <button
                              type="button"
                              onClick={() => setCustomizingUnitId(u.id)}
                              className="px-2 sm:px-2.5 py-1 rounded bg-zinc-800 hover:bg-cyan-500/20 hover:text-cyan-300 text-zinc-300 border border-zinc-700 hover:border-cyan-500/50 text-[11px] sm:text-xs font-semibold transition cursor-pointer flex items-center gap-1"
                              title="Customize unit (profiles, wargear, rules, upgrades)"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                              <span>Edit</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleRemoveUnit(u.id)}
                              className="text-zinc-500 hover:text-rose-400 hover:bg-rose-950/40 p-1 sm:p-1.5 rounded transition cursor-pointer"
                              title="Remove unit from roster"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}

          {/* Allied Detachment Trigger Button */}
          <div className="flex justify-center pt-2">
            <button
              onClick={handleToggleAlliedDetachment}
              className="px-4 py-2 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-semibold border border-zinc-700 transition cursor-pointer"
            >
              {activeArmy.detachments.some((d) => d.id === 'allied')
                ? 'Remove Allied Detachment'
                : '+ Add Allied Detachment'}
            </button>
          </div>
        </div>
      )}

      {/* MODAL: ADD UNIT SELECTOR */}
      {showAddUnitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-3 pb-20 sm:pb-4 sm:p-4 overflow-y-auto">
          <div className="bg-zinc-900 border border-cyan-500/50 rounded-xl w-full max-w-xl max-h-[calc(100dvh-6rem)] sm:max-h-[85vh] flex flex-col shadow-2xl overflow-hidden min-w-0">
            {/* Header */}
            <div className="p-3 sm:p-4 bg-zinc-950 border-b border-zinc-800 flex items-center justify-between gap-2 shrink-0">
              <div className="min-w-0 flex-1 pr-2">
                <h3 className="text-xs sm:text-sm font-bold tracking-wider text-cyan-400 uppercase truncate">
                  Add Unit to {targetDetachmentId === 'primary' ? 'Crusade Detachment' : 'Allied Detachment'}
                </h3>
                <p className="text-[11px] text-zinc-400 truncate mt-0.5">
                  Codex: {modalActiveCodex.name}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAddUnitModal(false)}
                className="text-zinc-400 hover:text-white p-1.5 rounded-lg hover:bg-zinc-800 transition shrink-0 cursor-pointer"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Filter and search */}
            <div className="p-2.5 sm:p-3 bg-zinc-900 border-b border-zinc-800 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 shrink-0">
              <input
                type="text"
                placeholder="Search unit by name..."
                value={unitSearchQuery}
                onChange={(e) => setUnitSearchQuery(e.target.value)}
                className="w-full bg-zinc-950 text-zinc-100 text-xs px-3 py-2 rounded-lg border border-zinc-800 focus:border-cyan-400 focus:outline-none min-w-0"
              />
              <div className="grid grid-cols-2 sm:flex sm:items-center gap-2 shrink-0 w-full sm:w-auto">
                <select
                  value={modalActiveCodex.id}
                  onChange={(e) => setModalCodexId(e.target.value)}
                  className="bg-zinc-950 text-cyan-300 font-semibold text-xs py-2 px-2.5 rounded-lg border border-zinc-800 focus:border-cyan-400 truncate min-w-0"
                >
                  {codices.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
                <select
                  value={selectedRoleFilter}
                  onChange={(e) => setSelectedRoleFilter(e.target.value)}
                  className="bg-zinc-950 text-zinc-300 text-xs py-2 px-2 rounded-lg border border-zinc-800 truncate min-w-0"
                >
                  <option value="all">All Roles</option>
                  <option value="HQ">HQ</option>
                  <option value="Troops">Troops</option>
                  <option value="Elite">Elite</option>
                  <option value="Fast Attack">Fast Attack</option>
                  <option value="Heavy Support">Heavy Support</option>
                  <option value="Dedicated Transport">Dedicated Transport</option>
                  <option value="Flyer">Flyer</option>
                  <option value="Fortification">Fortification</option>
                  <option value="Lord of War">Lord of War</option>
                </select>
              </div>
            </div>

            {/* Units list */}
            <div className="p-2.5 sm:p-3 overflow-y-auto overflow-x-hidden space-y-2 flex-1 min-w-0">
              {modalActiveCodex.units
                .slice()
                .sort((a, b) => {
                  const orderA = FORCE_ORG_ROLE_ORDER[a.role] ?? 99;
                  const orderB = FORCE_ORG_ROLE_ORDER[b.role] ?? 99;
                  if (orderA !== orderB) return orderA - orderB;
                  return a.name.localeCompare(b.name);
                })
                .filter((u) => {
                  if (selectedRoleFilter !== 'all' && u.role !== selectedRoleFilter) return false;
                  if (unitSearchQuery && !u.name.toLowerCase().includes(unitSearchQuery.toLowerCase())) return false;
                  return true;
                })
                .map((unit) => {
                  const inRosterCount = targetDetachment?.units.filter((u) => u.unitDefId === unit.id).length || 0;
                  return (
                    <div
                      key={unit.id}
                      className="w-full min-w-0 p-2.5 sm:p-3 rounded-lg bg-zinc-950 hover:bg-zinc-900 border border-zinc-800 hover:border-cyan-500/40 transition flex items-center justify-between gap-2 overflow-hidden"
                    >
                      <div className="flex-1 min-w-0 pr-1 sm:pr-2">
                        <div className="flex items-center gap-1.5 flex-wrap min-w-0">
                          <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-zinc-900 text-cyan-400 border border-zinc-700/80 shrink-0">
                            {unit.role}
                          </span>
                          <strong className="text-zinc-100 text-xs sm:text-sm font-semibold truncate block max-w-[150px] sm:max-w-none">
                            {unit.name}
                          </strong>
                          {unit.specialRules?.some((r) => r.toLowerCase().includes('support squad')) && (
                            <span
                              className="text-[9px] font-mono font-semibold px-1.5 py-0.2 rounded bg-amber-950/60 text-amber-300 border border-amber-700/60 shrink-0"
                              title="Support Squad: May not be fielded as a compulsory choice in Force Organization"
                            >
                              Support Squad
                            </span>
                          )}
                          {inRosterCount > 0 && (
                            <span className="text-[9px] font-mono font-bold px-1.5 py-0.2 rounded bg-cyan-950 text-cyan-300 border border-cyan-700/60 shrink-0">
                              In Roster: {inRosterCount}
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-zinc-400 mt-0.5 truncate">
                          {unit.unitType} • {unit.modelsCount} model{unit.modelsCount > 1 ? 's' : ''}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                        <span className="font-mono font-bold text-xs sm:text-sm text-amber-400 whitespace-nowrap">
                          {unit.points} pts
                        </span>
                        <button
                          type="button"
                          onClick={() => handleAddUnit(unit)}
                          className="px-3 py-1.5 rounded bg-cyan-500 text-black font-bold text-xs uppercase hover:bg-cyan-400 shadow-[0_0_8px_rgba(0,240,255,0.3)] transition cursor-pointer active:scale-95 shrink-0"
                        >
                          Add
                        </button>
                      </div>
                    </div>
                  );
                })}
            </div>

            {/* Modal Footer */}
            <div className="p-3 bg-zinc-950 border-t border-zinc-800 flex items-center justify-between shrink-0">
              <span className="text-xs text-zinc-400 font-mono">
                Target: <strong className="text-cyan-300">{targetDetachment?.type || 'Crusade Detachment'}</strong>
              </span>
              <button
                type="button"
                onClick={() => setShowAddUnitModal(false)}
                className="px-4 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-100 font-bold text-xs uppercase border border-zinc-600 transition cursor-pointer flex items-center gap-1.5"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Done Adding Units</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SECOND LAYER SCREEN: UNIT CUSTOMIZATION MODAL */}
      {customizingUnit && activeArmy && (() => {
        const { unit: u, detachment: det } = customizingUnit;
        const def = findUnitDef(u.unitDefId);
        if (!def) return null;

        let maxAllowedModels = def.maxModelsCount || def.modelsCount;
        if (activeArmy.primaryRiteOfWarId === 'row-black-heart' && def.id === 'unit-kabalites') {
          maxAllowedModels = 20;
        }
        if (activeArmy.primaryRiteOfWarId === 'row-cult-of-strife' && def.id === 'unit-bloodbrides') {
          maxAllowedModels = 20;
        }
        const isMultiModel = (def.maxModelsCount && def.maxModelsCount > def.modelsCount) || maxAllowedModels > def.modelsCount;
        const perModelCost = def.perModelCost || (def.modelsCount > 0 ? Math.round(def.points / def.modelsCount) : 0);
        const selectableOptions = def.options.filter((opt) => opt.type !== 'add_model');
        const effectiveModelsCount = getEffectiveModelsCount(def, u.modelsCount, u.selectedOptions);
        const isAllied = det.id === 'allied';

        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-3 pb-20 sm:pb-4 sm:p-4 overflow-y-auto">
            <div className="bg-zinc-900 border border-cyan-500/50 rounded-xl w-full max-w-3xl max-h-[calc(100dvh-6rem)] sm:max-h-[88vh] flex flex-col shadow-2xl overflow-hidden min-w-0">
              {/* Header */}
              <div className="p-3.5 sm:p-4 bg-zinc-950 border-b border-zinc-800 flex items-center justify-between gap-3 shrink-0">
                <div className="flex items-center gap-2.5 min-w-0">
                  <RuleBadge name={u.role} variant="role" breakTwoWordRoles={true} />
                  <div className="min-w-0">
                    <h3 className="text-sm sm:text-base font-bold text-zinc-100 truncate">
                      {def.name}
                    </h3>
                    <p className="text-[11px] text-zinc-400 font-mono truncate">
                      {det.type} • {def.unitType}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setCustomizingUnitId(null)}
                  className="text-zinc-400 hover:text-white p-1.5 rounded-lg hover:bg-zinc-800 transition cursor-pointer shrink-0"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable Content */}
              <div className="p-4 overflow-y-auto space-y-4 text-xs flex-1">
                {/* Mandatory Support Squad Warning Alert */}
                {mandatorySupportUnitIds.has(u.id) && (
                  <div className="p-3 rounded-lg bg-red-950/70 border border-red-500/80 text-red-200 text-xs flex items-center gap-2.5 shadow-[0_0_12px_rgba(239,68,68,0.25)]">
                    <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="font-bold text-red-300">Mandatory Support Squad Restriction</div>
                      <div className="text-[11px] text-red-200/90 mt-0.5">
                        This unit has the <strong>Support Squad</strong> special rule and is currently occupying a mandatory {u.role} choice. Units with Support Squad cannot satisfy compulsory Force Organization slots and may only be fielded in optional slots.
                      </div>
                    </div>
                  </div>
                )}

                {/* Squad Size & Warlord Row */}
                <div className="flex flex-wrap items-center justify-between gap-3 bg-zinc-950 p-3 rounded-lg border border-zinc-800">
                  {/* Multi-model variable squad size stepper */}
                  {isMultiModel ? (
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] uppercase font-mono text-zinc-400 font-semibold">Squad Size:</span>
                      <div className="flex items-center gap-1 bg-zinc-900 border border-zinc-700 rounded p-0.5">
                        <button
                          onClick={() => handleUpdateModelsCount(u.id, u.modelsCount - 1)}
                          disabled={u.modelsCount <= def.modelsCount}
                          className="w-6 h-6 rounded bg-zinc-800 hover:bg-zinc-700 disabled:opacity-25 disabled:cursor-not-allowed text-zinc-200 flex items-center justify-center font-bold text-xs cursor-pointer transition"
                          title="Decrease squad models"
                        >
                          -
                        </button>
                        <span className="font-mono font-bold text-cyan-300 text-sm px-2">
                          {u.modelsCount}
                        </span>
                        <button
                          onClick={() => handleUpdateModelsCount(u.id, u.modelsCount + 1)}
                          disabled={u.modelsCount >= maxAllowedModels}
                          className="w-6 h-6 rounded bg-zinc-800 hover:bg-zinc-700 disabled:opacity-25 disabled:cursor-not-allowed text-zinc-200 flex items-center justify-center font-bold text-xs cursor-pointer transition"
                          title="Increase squad models"
                        >
                          +
                        </button>
                      </div>
                      <span className="text-[10px] text-zinc-500 font-mono">
                        (+{perModelCost} pts/ea, min {def.modelsCount}, max {maxAllowedModels})
                      </span>
                    </div>
                  ) : (
                    <div className="text-[11px] font-mono text-zinc-400">
                      Single Model Unit ({u.modelsCount} Model)
                    </div>
                  )}

                  {/* Warlord Selector / Preset Badge */}
                  {def.specialRules.includes('Character') && !isAllied && (
                    <div className="flex items-center gap-2">
                      {def.cannotBeWarlord ? (
                        <span className="text-[10px] uppercase font-mono px-2 py-1 rounded bg-zinc-800 text-zinc-500 border border-zinc-700">
                          Cannot be Warlord
                        </span>
                      ) : (
                        <button
                          onClick={() => handleSetWarlord(u.id)}
                          className={`px-3 py-1 rounded text-xs font-bold uppercase tracking-wider transition cursor-pointer flex items-center gap-1.5 ${
                            u.isWarlord
                              ? 'bg-amber-500 text-black shadow-[0_0_8px_rgba(245,158,11,0.5)]'
                              : 'bg-zinc-800 text-zinc-300 hover:text-zinc-100 hover:bg-zinc-700'
                          }`}
                        >
                          <Crown className="w-3.5 h-3.5" />
                          <span>{u.isWarlord ? 'WARLORD DESIGNATED' : 'Make Warlord'}</span>
                        </button>
                      )}
                      {def.presetWarlordTrait && (
                        <RuleBadge
                          name={def.presetWarlordTrait}
                          variant="rule"
                          label={`Preset Trait: ${def.presetWarlordTrait}`}
                        />
                      )}
                    </div>
                  )}
                </div>

                {/* Warlord Trait Selector (Only if Warlord and NO preset trait) */}
                {u.isWarlord && !def.presetWarlordTrait && (() => {
                  const unitCodex = codices.find((c) => c.units.some((du) => du.id === u.unitDefId)) || activeCodex;
                  const availableTraits = (unitCodex.warlordTraits || []).filter((t) => {
                    // Character-specific preset traits cannot be chosen freely
                    if (t.isPresetOnly) return false;
                    // Ynnari Sect Rite of War restriction
                    if (activeArmy.primaryRiteOfWarId === 'row-ynnari-sect') {
                      return t.category === 'Ynnari';
                    }
                    // Character allowed categories from JSON (e.g. Archon -> Kabal, Succubus -> Wych Cult, Haemonculus -> Coven)
                    if (def.allowedWarlordTraitCategories && def.allowedWarlordTraitCategories.length > 0) {
                      return def.allowedWarlordTraitCategories.includes(t.category);
                    }
                    if (def.subfactionCategory) {
                      return t.category === def.subfactionCategory;
                    }
                    return true;
                  });

                  return (
                    <div className="p-3 bg-amber-950/30 rounded-lg border border-amber-900/50 space-y-1.5">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                          <Crown className="w-3.5 h-3.5" /> Select Free Warlord Trait:
                        </span>
                        {u.warlordTrait && (
                          <RuleBadge name={u.warlordTrait} variant="rule" />
                        )}
                      </div>
                      <select
                        value={unitCodex.warlordTraits.find((t) => t.id === u.warlordTrait || t.name === u.warlordTrait)?.id || u.warlordTrait || ''}
                        onChange={(e) => handleSetWarlordTrait(u.id, e.target.value)}
                        className="w-full bg-zinc-900 text-zinc-100 p-2 rounded border border-zinc-700 font-sans text-xs"
                      >
                        <option value="">-- Choose Warlord Trait --</option>
                        {availableTraits.map((t, tIdx) => (
                          <option key={t.id || `wt-${tIdx}`} value={t.id}>
                            [{t.category}] {t.name}: {t.effect}
                          </option>
                        ))}
                      </select>
                    </div>
                  );
                })()}

                {/* Secondary Warlord Trait (+15 pts) for World Eaters Warlords */}
                {u.isWarlord && (() => {
                  const unitCodex = codices.find((c) => c.units.some((du) => du.id === u.unitDefId)) || activeCodex;
                  if (unitCodex.id !== 'codex-csm-world-eaters') return null;
                  const availableSecondary = (unitCodex.warlordTraits || []).filter((t) => {
                    if (t.isPresetOnly) return false;
                    if (def.presetWarlordTrait && t.name.toLowerCase() === def.presetWarlordTrait.toLowerCase()) return false;
                    if (u.warlordTrait && (t.id === u.warlordTrait || t.name.toLowerCase() === u.warlordTrait.toLowerCase())) return false;
                    return true;
                  });
                  return (
                    <div className="p-3 bg-rose-950/30 rounded-lg border border-rose-900/50 space-y-1.5">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-rose-400 flex items-center gap-1.5">
                          <Crown className="w-3.5 h-3.5" /> Secondary Warlord Trait (+15 pts, World Eaters):
                        </span>
                        {u.secondaryWarlordTrait && (
                          <RuleBadge name={u.secondaryWarlordTrait} variant="rule" />
                        )}
                      </div>
                      <select
                        value={unitCodex.warlordTraits.find((t) => t.id === u.secondaryWarlordTrait || t.name === u.secondaryWarlordTrait)?.id || u.secondaryWarlordTrait || ''}
                        onChange={(e) => handleSetSecondaryWarlordTrait(u.id, e.target.value)}
                        className="w-full bg-zinc-900 text-zinc-100 p-2 rounded border border-zinc-700 font-sans text-xs"
                      >
                        <option value="">-- None (+0 pts) --</option>
                        {availableSecondary.map((t, tIdx) => (
                          <option key={t.id || `swt-${tIdx}`} value={t.id}>
                            [{t.category}] {t.name}: {t.effect} (+15 pts)
                          </option>
                        ))}
                      </select>
                    </div>
                  );
                })()}

                {/* Relic Selector for eligible characters */}
                {def.specialRules.includes('Character') && !def.isUnique && (() => {
                  const unitCodex = codices.find((c) => c.units.some((du) => du.id === u.unitDefId)) || activeCodex;
                  return (
                    <div className="p-3 bg-zinc-950 rounded-lg border border-zinc-800 space-y-1.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400 block">
                        Equip Relic:
                      </span>
                      <select
                        value={u.relic || ''}
                        onChange={(e) => {
                          const relic = unitCodex.relics.find((r) => r.name === e.target.value);
                          handleSetRelic(u.id, e.target.value, relic ? relic.cost : 0);
                        }}
                        className="w-full bg-zinc-900 text-zinc-100 p-2 rounded border border-zinc-700 font-sans text-xs"
                      >
                        <option value="">-- No Relic --</option>
                        {unitCodex.relics.map((r, i) => (
                          <option key={i} value={r.name}>
                            {r.name} (+{r.cost} pts) - {r.description.substring(0, 60)}...
                          </option>
                        ))}
                      </select>
                    </div>
                  );
                })()}

                {/* Statline Quick View */}
                <div className="space-y-1.5">
                  <span className="text-[10px] uppercase font-mono text-zinc-400 font-semibold block">
                    Unit Profiles &amp; Characteristics:
                  </span>
                  <div className="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950 p-2">
                    <table className="w-full text-center font-mono text-xs">
                      <thead className="text-[10px] text-zinc-500 border-b border-zinc-800">
                        <tr>
                          <th className="py-1 px-2 text-left font-sans">Profile</th>
                          <th className="py-1 px-1.5">M</th>
                          <th className="py-1 px-1.5">WS</th>
                          <th className="py-1 px-1.5">BS</th>
                          <th className="py-1 px-1.5">S</th>
                          {Object.values(def.stats)[0]?.T !== undefined ? (
                            <>
                              <th className="py-1 px-1.5">T</th>
                              <th className="py-1 px-1.5">W</th>
                            </>
                          ) : (
                            <>
                              <th className="py-1 px-1.5">FA</th>
                              <th className="py-1 px-1.5">SA</th>
                              <th className="py-1 px-1.5">RA</th>
                            </>
                          )}
                          <th className="py-1 px-1.5">A</th>
                          <th className="py-1 px-1.5">I</th>
                          <th className="py-1 px-1.5">Ld</th>
                          <th className="py-1 px-1.5">Sv</th>
                          <th className="py-1 px-1.5 text-amber-400 font-bold">Inv</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-900 text-zinc-200">
                        {Object.entries(def.stats).map(([mName, st]) => (
                          <tr key={mName}>
                            <td className="text-left font-sans text-cyan-300 font-medium py-1.5 px-2">
                              {mName}
                            </td>
                            <td>{st.M}</td>
                            <td>{st.WS}</td>
                            <td>{st.BS}</td>
                            <td>{st.S}</td>
                            {st.T !== undefined ? (
                              <>
                                <td>{st.T}</td>
                                <td>{st.W}</td>
                              </>
                            ) : (
                              <>
                                <td>{st.Front}</td>
                                <td>{st.Side}</td>
                                <td>{st.Rear}</td>
                              </>
                            )}
                            <td>{st.A}</td>
                            <td>{st.I}</td>
                            <td>{st.Ld}</td>
                            <td>{st.Sv || '-'}</td>
                            <td className="text-amber-400 font-bold">{st.Inv || '-'}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Base Wargear & Rules as interactive badges */}
                <div className="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-2.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[10px] text-zinc-500 font-mono py-0.5 uppercase">Equipped Wargear:</span>
                    {getUnitWargearWithCounts(def, u.modelsCount, u.selectedOptions, u.relic).map((item, i) => (
                      <RuleBadge
                        key={i}
                        name={item.name}
                        count={item.count}
                        variant={item.isUpgrade ? 'upgrade' : 'wargear'}
                      />
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-zinc-900">
                    <span className="text-[10px] text-zinc-500 font-mono py-0.5 uppercase">Special Rules:</span>
                    {def.specialRules.map((rule, i) => (
                      <RuleBadge key={i} name={rule} variant="rule" />
                    ))}
                  </div>
                </div>

                {/* Upgrades Checklist */}
                {selectableOptions.length > 0 && (
                  <div className="space-y-2">
                    <span className="text-[11px] text-zinc-300 font-mono font-bold block uppercase tracking-wider">
                      Available Upgrades &amp; Options:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {selectableOptions.map((opt) => {
                        const groupInfo = getOptionGroupInfo(opt, def, effectiveModelsCount);
                        const selectedOpt = u.selectedOptions.find((o) => o.optionId === opt.id);
                        const isSelected = !!selectedOpt;
                        const currentCount = selectedOpt?.count || (isSelected ? 1 : 0);

                        const otherInGroupCount = u.selectedOptions
                          .filter((o) => {
                            if (o.optionId === opt.id) return false;
                            const oDef = def.options?.find((d) => d.id === o.optionId);
                            if (!oDef) return false;
                            return getOptionGroupInfo(oDef, def, effectiveModelsCount).groupId === groupInfo.groupId;
                          })
                          .reduce((sum, o) => sum + (o.count || 1), 0);

                        const groupTotalCount = currentCount + otherInGroupCount;
                        const remainingQuota = Math.max(0, groupInfo.maxCount - otherInGroupCount);
                        const perOptionCap = opt.maxCount !== undefined && opt.maxCount > 0 ? Math.min(remainingQuota, opt.maxCount) : remainingQuota;
                        const isRepeatable = groupInfo.type === 'quota' || groupInfo.maxCount > 1;
                        const isExclusive = groupInfo.type === 'exclusive';
                        const canIncrease = currentCount < perOptionCap;

                        const isPsychic = opt.type === 'psychic_power' || /^psychic power[:\s]/i.test(opt.name);
                        const isMachineRite = opt.type === 'machine_rite' || /^machine rite[:\s]/i.test(opt.name);
                        const isPrayer = opt.type === 'prayer' || /^prayer[:\s]/i.test(opt.name);

                        const selectedStyle = isPsychic
                          ? 'bg-purple-950/60 text-purple-200 border-purple-500/50 shadow-[0_0_8px_rgba(168,85,247,0.25)]'
                          : isMachineRite
                          ? 'bg-amber-950/60 text-amber-200 border-amber-500/50 shadow-[0_0_8px_rgba(245,158,11,0.25)]'
                          : isPrayer
                          ? 'bg-yellow-950/60 text-yellow-200 border-yellow-500/50 shadow-[0_0_8px_rgba(234,179,8,0.25)]'
                          : 'bg-cyan-950/60 text-cyan-200 border-cyan-500/50 shadow-[0_0_8px_rgba(0,240,255,0.2)]';

                        return (
                          <div
                            key={opt.id}
                            onClick={() => {
                              if (isExclusive || (!isRepeatable && groupInfo.maxCount === 1)) {
                                handleToggleOption(u.id, opt);
                              } else if (currentCount === 0 && canIncrease) {
                                handleSetOptionCount(u.id, opt, 1);
                              }
                            }}
                            className={`flex items-center justify-between p-2 rounded-lg text-xs border text-left transition select-none ${
                              isRepeatable ? '' : 'cursor-pointer active:scale-[0.99]'
                            } ${
                              isSelected
                                ? selectedStyle
                                : !canIncrease && currentCount === 0
                                ? 'bg-zinc-950/50 text-zinc-600 border-zinc-900 opacity-60'
                                : 'bg-zinc-950 text-zinc-400 border-zinc-800 hover:border-zinc-700'
                            }`}
                            title={
                              isExclusive
                                ? `Mutually exclusive replacement (${groupInfo.title})`
                                : isRepeatable
                                ? `${groupInfo.title} • Current group total: ${groupTotalCount}/${groupInfo.maxCount}`
                                : opt.name
                            }
                          >
                            <div className="flex items-center gap-2 truncate pr-1 flex-1 min-w-0">
                              <RuleBadge name={opt.name} variant="upgrade" triggerIconOnly={true} />
                              <div className="truncate flex flex-col min-w-0">
                                <div className="flex items-center gap-1.5 truncate">
                                  {isPsychic && (
                                    <span className="text-[9px] uppercase font-mono font-bold px-1.5 py-0.2 rounded bg-purple-900/70 text-purple-300 border border-purple-500/40 shrink-0">
                                      Psychic
                                    </span>
                                  )}
                                  {isMachineRite && (
                                    <span className="text-[9px] uppercase font-mono font-bold px-1.5 py-0.2 rounded bg-amber-900/70 text-amber-300 border border-amber-500/40 shrink-0">
                                      Machine Rite
                                    </span>
                                  )}
                                  {isPrayer && (
                                    <span className="text-[9px] uppercase font-mono font-bold px-1.5 py-0.2 rounded bg-yellow-900/70 text-yellow-300 border border-yellow-500/40 shrink-0">
                                      Prayer
                                    </span>
                                  )}
                                  <span className="truncate font-medium">{opt.name}</span>
                                </div>
                                {isExclusive && (
                                  <span className="text-[9px] text-amber-500/90 font-mono tracking-tight font-semibold">
                                    ↳ {groupInfo.title}
                                  </span>
                                )}
                                {isRepeatable && (
                                  <span className="text-[9px] text-zinc-500 font-mono tracking-tight">
                                    Group quota: {groupTotalCount}/{groupInfo.maxCount}
                                  </span>
                                )}
                              </div>
                            </div>

                            {isRepeatable ? (
                              <div className="flex items-center gap-1.5 shrink-0 ml-1.5">
                                <div className="flex items-center bg-zinc-900 border border-zinc-700/80 rounded overflow-hidden">
                                  <button
                                    type="button"
                                    disabled={currentCount <= 0}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleSetOptionCount(u.id, opt, Math.max(0, currentCount - 1));
                                    }}
                                    className="px-2 py-0.5 text-zinc-300 hover:text-white hover:bg-zinc-800 disabled:opacity-20 disabled:hover:bg-transparent cursor-pointer font-bold text-xs"
                                    title="Decrease quantity"
                                  >
                                    -
                                  </button>
                                  <span
                                    className={`px-2 py-0.5 font-mono text-[11px] font-bold min-w-[28px] text-center ${
                                      currentCount > 0 ? 'text-amber-400 bg-amber-950/50' : 'text-zinc-500'
                                    }`}
                                  >
                                    {currentCount}
                                  </span>
                                  <button
                                    type="button"
                                    disabled={!canIncrease}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      if (canIncrease) {
                                        handleSetOptionCount(u.id, opt, currentCount + 1);
                                      }
                                    }}
                                    className="px-2 py-0.5 text-zinc-300 hover:text-white hover:bg-zinc-800 disabled:opacity-20 disabled:hover:bg-transparent cursor-pointer font-bold text-xs"
                                    title={canIncrease ? 'Increase quantity' : 'Group limit reached'}
                                  >
                                    +
                                  </button>
                                </div>
                                <span className="font-mono text-xs font-bold text-amber-400 shrink-0 min-w-[36px] text-right">
                                  +{opt.isPerModelCost ? `${opt.cost * effectiveModelsCount}pts (${opt.cost}/m)` : `${opt.cost * (currentCount > 0 ? currentCount : 1)}pts`}
                                </span>
                              </div>
                            ) : (
                              <div className="flex items-center gap-2 shrink-0">
                                {isExclusive && isSelected && (
                                  <span className="px-1.5 py-0.5 rounded bg-cyan-900/60 border border-cyan-600/50 text-cyan-300 font-mono text-[9px] uppercase font-bold">
                                    Equipped
                                  </span>
                                )}
                                <span className="font-mono text-xs font-bold text-amber-400 shrink-0">
                                  {opt.isPerModelCost
                                    ? `+${opt.cost}pts/m (+${opt.cost * effectiveModelsCount}pts)`
                                    : `+${opt.cost}pts`}
                                </span>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="p-3 sm:p-3.5 bg-zinc-950 border-t border-zinc-800 flex items-center justify-between gap-3 shrink-0">
                <div className="text-xs text-zinc-300 font-mono">
                  Unit Cost: <strong className="text-amber-400 text-sm sm:text-base">{u.totalPoints} pts</strong>
                </div>
                <button
                  type="button"
                  onClick={() => setCustomizingUnitId(null)}
                  className="px-4 py-2 rounded-lg bg-cyan-500 text-black font-bold text-xs uppercase hover:bg-cyan-400 shadow-[0_0_10px_rgba(0,240,255,0.3)] transition cursor-pointer flex items-center gap-1.5 active:scale-95 shrink-0"
                >
                  <Check className="w-4 h-4" />
                  <span>Done Customizing</span>
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      {/* MODAL: COMBINED ARMY RULES & UNIT PROFILES SUMMARY */}
      {showArmyRulesModal && activeArmy && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-3 pb-20 sm:pb-4 sm:p-4 overflow-y-auto">
          <div className="bg-zinc-900 border border-cyan-500/50 rounded-lg w-full max-w-4xl max-h-[calc(100dvh-6rem)] sm:max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
            <div className="p-4 bg-zinc-950 border-b border-zinc-800 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold tracking-wider text-cyan-400 uppercase flex items-center gap-2">
                  <BookOpen className="w-4 h-4" /> Full Army Rules &amp; Profiles Summary: {activeArmy.name}
                </h3>
                <p className="text-[11px] text-zinc-400">
                  Unit datasheets, weapons, and rules for this exact roster. Tap any rule or weapon badge to inspect!
                </p>
              </div>
              <button
                onClick={() => setShowArmyRulesModal(false)}
                className="text-zinc-400 hover:text-white p-1"
              >
                ✕
              </button>
            </div>

            <div className="p-4 overflow-y-auto space-y-6 text-xs">
              {/* 1. ARMY SPECIAL RULES */}
              <div className="bg-zinc-950 border border-cyan-500/40 rounded-lg p-3.5 space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-zinc-800">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(0,240,255,0.7)]" />
                    <h4 className="font-bold text-xs uppercase tracking-wider text-cyan-300">
                      Army Rules — {activeCodex.name} ({activeCodex.faction})
                    </h4>
                  </div>
                  <span className="text-[10px] font-mono text-zinc-400">Core Faction Rules</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {activeCodex.armySpecialRules?.map((rule, rIdx) => (
                    <div key={rIdx} className="bg-zinc-900/80 rounded border border-zinc-800 p-2.5 space-y-1">
                      <strong className="text-xs text-cyan-300 block font-sans">{rule.name}</strong>
                      <p className="text-[11px] text-zinc-300 whitespace-pre-line leading-relaxed font-sans">
                        {rule.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 2. PRIMARY ALLEGIANCE & RITE OF WAR */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {/* Primary Allegiance */}
                <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-3.5 space-y-2">
                  <div className="flex items-center gap-2 pb-1.5 border-b border-zinc-800">
                    <span className="text-[9px] uppercase font-mono font-bold px-1.5 py-0.5 rounded bg-zinc-800 text-cyan-400 border border-zinc-700">
                      Allegiance
                    </span>
                    <h4 className="font-bold text-xs text-zinc-100">{activeArmy.primaryAllegiance || 'None'}</h4>
                  </div>
                  <p className="text-[11px] text-zinc-300 leading-relaxed font-sans whitespace-pre-line">
                    {activeArmy.primaryAllegiance
                      ? getAllegianceDescription(activeArmy.primaryAllegiance)
                      : 'This faction does not use Allegiance rules.'}
                  </p>
                </div>

                {/* Rite of War */}
                <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-3.5 space-y-2">
                  <div className="flex items-center gap-2 pb-1.5 border-b border-zinc-800">
                    <span className="text-[9px] uppercase font-mono font-bold px-1.5 py-0.5 rounded bg-amber-950 text-amber-400 border border-amber-800">
                      Rite of War
                    </span>
                    <h4 className="font-bold text-xs text-zinc-100">
                      {selectedRiteOfWar ? selectedRiteOfWar.name : 'Standard Army (No Rite of War)'}
                    </h4>
                  </div>
                  {selectedRiteOfWar ? (
                    <div className="space-y-2 text-[11px] text-zinc-300">
                      <p className="italic text-zinc-400 font-sans">{selectedRiteOfWar.lore}</p>
                      {selectedRiteOfWar.restrictions.length > 0 && (
                        <div className="space-y-0.5">
                          <span className="text-[10px] font-mono text-rose-400 font-bold uppercase block">Restrictions:</span>
                          <ul className="list-disc pl-4 space-y-0.5 text-zinc-300">
                            {selectedRiteOfWar.restrictions.map((res, i) => (
                              <li key={i}>{res}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {selectedRiteOfWar.benefits.length > 0 && (
                        <div className="space-y-0.5">
                          <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase block">Benefits:</span>
                          <ul className="list-disc pl-4 space-y-0.5 text-zinc-300">
                            {selectedRiteOfWar.benefits.map((ben, i) => (
                              <li key={i}>{ben}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  ) : (
                    <p className="text-[11px] text-zinc-400 font-sans">
                      No specific Rite of War selected. Operates under standard Crusade Detachment force organization rules without custom restrictions or benefits.
                    </p>
                  )}
                </div>
              </div>

              {/* UNIT PROFILES & EQUIPPED WEAPONS LISTING */}
              <div className="space-y-3">
                <h4 className="font-bold text-cyan-300 uppercase tracking-wider text-xs border-b border-zinc-800 pb-1 flex items-center gap-2">
                  <Shield className="w-4 h-4" /> Army Roster Unit Profiles &amp; Equipment
                </h4>
                <div className="space-y-3">
                  {armyRulesSummary.unitSummaries.map(({ unit, def, equippedWeapons, rules }, idx) => (
                    <div
                      key={idx}
                      className="bg-zinc-950 border border-zinc-800/80 rounded-lg p-3 space-y-2 hover:border-zinc-700 transition"
                    >
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <div className="flex items-center gap-2">
                          <RuleBadge name={unit.role} variant="role" />
                          <strong className="text-sm text-zinc-100">{def.name}</strong>
                          {unit.isWarlord && (
                            <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-amber-500 text-black">
                              WARLORD
                            </span>
                          )}
                          {(unit.warlordTrait || def.presetWarlordTrait) && (
                            <RuleBadge
                              name={unit.warlordTrait || def.presetWarlordTrait!}
                              variant="rule"
                              label={`Trait: ${unit.warlordTrait || def.presetWarlordTrait}`}
                            />
                          )}
                        </div>
                        <span className="font-mono text-xs text-amber-400 font-bold">
                          {unit.totalPoints} pts
                        </span>
                      </div>

                      {/* Statlines */}
                      <div className="overflow-x-auto rounded border border-zinc-900 bg-zinc-900/60 p-1">
                        <table className="w-full text-center font-mono text-[11px]">
                          <thead className="text-[9px] text-zinc-400 border-b border-zinc-800">
                            <tr>
                              <th className="py-0.5 px-1.5 text-left font-sans">Model</th>
                              <th className="py-0.5 px-1">M</th>
                              <th className="py-0.5 px-1">WS</th>
                              <th className="py-0.5 px-1">BS</th>
                              <th className="py-0.5 px-1">S</th>
                              {Object.values(def.stats)[0]?.T !== undefined ? (
                                <>
                                  <th className="py-0.5 px-1">T</th>
                                  <th className="py-0.5 px-1">W</th>
                                </>
                              ) : (
                                <>
                                  <th className="py-0.5 px-1">FA</th>
                                  <th className="py-0.5 px-1">SA</th>
                                  <th className="py-0.5 px-1">RA</th>
                                </>
                              )}
                              <th className="py-0.5 px-1">A</th>
                              <th className="py-0.5 px-1">I</th>
                              <th className="py-0.5 px-1">Ld</th>
                              <th className="py-0.5 px-1">Sv</th>
                              <th className="py-0.5 px-1 text-amber-400">Inv</th>
                            </tr>
                          </thead>
                          <tbody className="text-zinc-200">
                            {Object.entries(def.stats).map(([mName, st]) => (
                              <tr key={mName}>
                                <td className="text-left font-sans text-cyan-300 py-0.5 px-1.5">{mName}</td>
                                <td>{st.M}</td>
                                <td>{st.WS}</td>
                                <td>{st.BS}</td>
                                <td>{st.S}</td>
                                {st.T !== undefined ? (
                                  <>
                                    <td>{st.T}</td>
                                    <td>{st.W}</td>
                                  </>
                                ) : (
                                  <>
                                    <td>{st.Front}</td>
                                    <td>{st.Side}</td>
                                    <td>{st.Rear}</td>
                                  </>
                                )}
                                <td>{st.A}</td>
                                <td>{st.I}</td>
                                <td>{st.Ld}</td>
                                <td>{st.Sv || '-'}</td>
                                <td className="text-amber-400 font-bold">{st.Inv || '-'}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      {/* Who is equipped with what weapons */}
                      <div className="pt-1 space-y-1">
                        <span className="text-[10px] uppercase font-mono text-zinc-400 block">
                          Equipped Weapons &amp; Upgrades:
                        </span>
                        <div className="flex flex-wrap gap-1">
                          {equippedWeapons.map((item, wIdx) => (
                            <RuleBadge
                              key={wIdx}
                              name={item.name}
                              count={item.count}
                              variant={item.isUpgrade ? 'upgrade' : 'weapon'}
                            />
                          ))}
                        </div>
                      </div>

                      {/* Applicable Rules */}
                      <div className="pt-1 space-y-1">
                        <span className="text-[10px] uppercase font-mono text-zinc-400 block">
                          Applicable Special Rules:
                        </span>
                        <div className="flex flex-wrap gap-1">
                          {rules.map((rName, rIdx) => (
                            <RuleBadge key={rIdx} name={rName} variant="rule" />
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* MASTER WEAPONS ARSENAL TABLE */}
              <div className="space-y-2">
                <h4 className="font-bold text-cyan-300 uppercase tracking-wider text-xs border-b border-zinc-800 pb-1 flex items-center gap-2">
                  <Swords className="w-4 h-4" /> Weapons Reference Matrix
                </h4>
                <div className="overflow-x-auto rounded border border-zinc-800 bg-zinc-950">
                  <table className="w-full font-mono text-[11px] text-left">
                    <thead className="bg-zinc-900 text-zinc-400 border-b border-zinc-800">
                      <tr>
                        <th className="p-2 font-sans">Weapon Name</th>
                        <th className="p-2">Type</th>
                        <th className="p-2">Range</th>
                        <th className="p-2">Str</th>
                        <th className="p-2">AP</th>
                        <th className="p-2 font-sans">Special Rules</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-900 text-zinc-200">
                      {armyRulesSummary.weapons.map((w, idx) => (
                        <tr key={idx} className="hover:bg-zinc-900/40">
                          <td className="p-2 font-sans font-bold text-cyan-300">{w.name}</td>
                          <td className="p-2">{w.type}</td>
                          <td className="p-2">{w.range}</td>
                          <td className="p-2">{w.strength}</td>
                          <td className="p-2">{w.ap}</td>
                          <td className="p-2 font-sans">
                            {w.rules && w.rules.length > 0 ? (
                              <div className="flex flex-wrap gap-1">
                                {w.rules.map((r, rIdx) => (
                                  <RuleBadge key={rIdx} name={r} variant="rule" />
                                ))}
                              </div>
                            ) : (
                              <span className="text-zinc-500 font-mono">-</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
