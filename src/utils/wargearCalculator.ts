import { UnitDataSheet } from '../types/rules';
import { SelectedUnitOption } from '../types/army';

export interface CalculatedWargearItem {
  raw: string;
  name: string;        // E.g. "Gauss Flux Arcs (P)", "Gauss Flayer", "Hydra Gauntlets"
  cleanName: string;   // Cleaned display name without (P) / (S) suffixes
  count: number;       // Exact count across the unit
  isUpgrade?: boolean; // True if acquired through option/upgrade/relic
  subModel?: string;   // Sub-model name if composite datasheet (e.g. "Zahndrek", "Triarch Menhir")
}

/**
 * Normalizes item names to find best matching entry in itemsMap
 */
function findMatchingKey(itemsMap: Map<string, CalculatedWargearItem>, target: string): string | null {
  const normTarget = target.toLowerCase()
    .replace(/^(?:\d+|one|two|both|any|a|an|up\s+to\s+\d+)\s+/, '')
    .replace(/\s*\([PS]\)$/i, '')
    .replace(/s$/, '')
    .trim();

  // 1. Exact or normalized stem match
  for (const [k] of itemsMap.entries()) {
    const normK = k.toLowerCase().replace(/\s*\([PS]\)$/i, '').replace(/s$/, '').trim();
    if (normK === normTarget) return k;
  }

  // 2. Specific domain aliases
  if (normTarget === 'blade' || normTarget === 'hekatarii blade') {
    for (const k of itemsMap.keys()) {
      if (k.includes('blade')) return k;
    }
  }
  if (normTarget === 'pistol' || normTarget === 'splinter pistol') {
    for (const k of itemsMap.keys()) {
      if (k.includes('pistol')) return k;
    }
  }
  if (normTarget === 'ccw' || normTarget === 'close combat weapon') {
    for (const k of itemsMap.keys()) {
      if (k.includes('combat weapon') || k.includes('ccw')) return k;
    }
  }
  if (normTarget.includes('pulse carbine')) {
    for (const k of itemsMap.keys()) {
      if (k.toLowerCase().includes('pulse carbine')) return k;
    }
  }
  if (normTarget.includes('markerlight')) {
    for (const k of itemsMap.keys()) {
      if (k.toLowerCase().includes('markerlight')) return k;
    }
  }
  if (normTarget.includes('scything talon')) {
    for (const k of itemsMap.keys()) {
      if (k.toLowerCase().includes('scything talon')) return k;
    }
  }
  if (normTarget.includes('gauss flux arc')) {
    for (const k of itemsMap.keys()) {
      if (k.includes('gauss flux arc')) return k;
    }
  }
  if (normTarget.includes('disintegrator cannon')) {
    for (const k of itemsMap.keys()) {
      if (k.includes('disintegrator')) return k;
    }
  }
  if (normTarget.includes('splinter rifle')) {
    for (const k of itemsMap.keys()) {
      if (k.includes('splinter rifle')) return k;
    }
  }
  if (normTarget.includes('shard carbine')) {
    for (const k of itemsMap.keys()) {
      if (k.includes('shard carbine')) return k;
    }
  }

  // 3. Substring match
  for (const k of itemsMap.keys()) {
    const normK = k.toLowerCase().replace(/\s*\([PS]\)$/i, '').trim();
    if (normK.includes(normTarget) || normTarget.includes(normK)) return k;
  }

  return null;
}

/**
 * Calculates the exact quantity of each wargear/weapon item equipped on a unit,
 * accounting for single-model weapon batteries (e.g. 4 Gauss Flux Arcs on a Monolith),
 * squad leader items (e.g. 1 Demi-Klaives for Klaivex + 4-9 Klaives for Incubi),
 * multi-model squad scaling (e.g. 10 Gauss Flayers on 10 Necron Warriors, 10 Scything Talons on 10 Hormagaunts),
 * and dynamic option exchanges/additions (e.g. 1 Blade & 1 Pistol exchanged for 2 Hydra Gauntlets).
 */
/**
 * Computes effective model count including any selected custom options that add models (e.g. Shas'vre, mixed Tactical Drones).
 */
export function getEffectiveModelsCount(
  unitDef: UnitDataSheet,
  baseModelsCount?: number,
  selectedOptions: SelectedUnitOption[] = []
): number {
  const base = baseModelsCount !== undefined ? baseModelsCount : (unitDef.modelsCount || 1);
  if (!unitDef.options || selectedOptions.length === 0) return base;
  const added = selectedOptions.reduce((sum, sel) => {
    const optDef = unitDef.options.find((o) => o.id === sel.optionId);
    if (optDef?.addsModels) {
      return sum + (sel.count || 1) * optDef.addsModels;
    }
    return sum;
  }, 0);
  return base + added;
}

export function getUnitWargearWithCounts(
  unitDef: UnitDataSheet,
  currentModelsCount?: number,
  selectedOptions: SelectedUnitOption[] = [],
  relic?: string
): CalculatedWargearItem[] {
  const count = getEffectiveModelsCount(unitDef, currentModelsCount, selectedOptions);
  const baseCount = currentModelsCount !== undefined ? currentModelsCount : (unitDef.modelsCount || 1);
  const itemsMap = new Map<string, CalculatedWargearItem>();

  function addItem(rawName: string, qty: number, isOption = false, subModel?: string, multiplyLeadingNum = isOption) {
    if (!rawName || qty <= 0) return;
    let itemQty = qty;
    let clean = rawName.trim();

    // Check if rawName itself starts with a number (e.g. '4 Gauss Flux Arcs' or '2 Hydra Gauntlets')
    const numMatch = clean.match(/^(\d+)\s+(.*)$/);
    if (numMatch) {
      clean = numMatch[2].trim();
      if (multiplyLeadingNum) {
        itemQty = qty * parseInt(numMatch[1], 10);
      }
    }

    const key = clean.toLowerCase();
    if (itemsMap.has(key)) {
      itemsMap.get(key)!.count += itemQty;
    } else {
      itemsMap.set(key, {
        raw: rawName,
        name: clean,
        cleanName: clean.replace(/\s*\([PS]\)$/i, '').trim(),
        count: itemQty,
        isUpgrade: isOption,
        subModel,
      });
    }
  }

  function removeItem(targetName: string, qty: number): number {
    const matchKey = findMatchingKey(itemsMap, targetName);
    if (!matchKey) return 0;
    const entry = itemsMap.get(matchKey)!;
    const actualRemoved = Math.min(qty, entry.count);
    if (actualRemoved >= entry.count) {
      itemsMap.delete(matchKey);
    } else {
      entry.count -= actualRemoved;
    }
    return actualRemoved;
  }

  // 1. Process base model layouts if available, otherwise defaultWargear
  if (unitDef.modelLayouts && unitDef.modelLayouts.length > 0) {
    const fixedLayouts = unitDef.modelLayouts.filter((l) => !l.canAddMore);
    const expandableLayouts = unitDef.modelLayouts.filter((l) => l.canAddMore);

    const totalFixed = fixedLayouts.reduce((sum, l) => sum + (l.count || 1), 0);
    const remainingCount = Math.max(0, baseCount - totalFixed);
    const baseExpandableTotal = expandableLayouts.reduce((sum, l) => sum + (l.count || 1), 0) || 1;

    for (const layout of unitDef.modelLayouts) {
      let mCount = layout.count || 1;
      if (layout.canAddMore) {
        if (expandableLayouts.length === 1) {
          mCount = remainingCount;
        } else {
          mCount = Math.round((remainingCount * (layout.count || 1)) / baseExpandableTotal);
        }
      } else {
        mCount = Math.min(layout.count || 1, baseCount);
      }

      if (mCount > 0) {
        for (const gear of layout.wargear) {
          addItem(gear, mCount, false, layout.name, true);
        }
      }
    }
  } else {
    // Standard fallback for units without modelLayouts
    const baseModels = unitDef.modelsCount || 1;
    const isExpandable =
      (unitDef.maxModelsCount !== undefined && unitDef.maxModelsCount > baseModels) ||
      (unitDef.options || []).some(
        (o) => o.type === 'add_model' || /add.*additional.*models|include.*additional.*models/i.test(o.name)
      );

    unitDef.defaultWargear.forEach((gear) => {
      // Submodels with colon (e.g. Zahndrek & Obyron, Court of the Archon)
      const subMatch = gear.match(/^([^:]+):\s*(.*)$/);
      if (subMatch) {
        const subName = subMatch[1].trim();
        const subItems = subMatch[2].split(',').map((s) => s.trim());
        let subQty = baseModels === 0 ? 0 : 1;
        if (baseModels === 0 && unitDef.options) {
          const matchingOpt = selectedOptions.find((sel) => {
            const optDef = unitDef.options.find((o) => o.id === sel.optionId);
            return optDef?.addsModels && optDef.name.toLowerCase().includes(subName.toLowerCase());
          });
          if (matchingOpt) {
            const optDef = unitDef.options.find((o) => o.id === matchingOpt.optionId);
            subQty = (matchingOpt.count || 1) * (optDef?.addsModels || 1);
          }
        }
        if (subQty > 0) {
          subItems.forEach((item) => addItem(item, subQty, false, subName, true));
        }
        return;
      }

      // Standard wargear scaling:
      const numMatch = gear.match(/^(\d+)\s+(.*)$/);
      let qty = 1;
      let itemName = gear.trim();
      if (numMatch) {
        const num = parseInt(numMatch[1], 10);
        itemName = numMatch[2].trim();
        if (isExpandable) {
          const perModel = (num >= baseModels && num % baseModels === 0) ? (num / baseModels) : num;
          qty = baseCount * perModel;
        } else {
          qty = num;
        }
      } else {
        qty = isExpandable ? baseCount : 1;
      }

      addItem(itemName, qty, false);
    });
  }

  // Add base wargear for any selected custom options that add a Crisis Suit / expandable model layout
  selectedOptions.forEach((sel) => {
    const optDef = (unitDef.options || []).find((o) => o.id === sel.optionId);
    if (optDef?.addsModels && /crisis\s+suit/i.test(optDef.name) && unitDef.modelLayouts && unitDef.modelLayouts.length > 0) {
      const qty = (sel.count || 1) * optDef.addsModels;
      unitDef.modelLayouts[0].wargear.forEach((g) => addItem(g, qty, false));
    }
  });

  // 2. Process selected options
  const isExpandable =
    (unitDef.maxModelsCount !== undefined && unitDef.maxModelsCount > (unitDef.modelsCount || 1)) ||
    (unitDef.options || []).some(
      (o) => o.type === 'add_model' || !!o.addsModels || /add.*additional.*models|include.*additional.*models/i.test(o.name)
    );

  selectedOptions.forEach((opt) => {
    const optName = opt.name;
    const multiplier = opt.count !== undefined && opt.count > 0 ? opt.count : 1;

    // Strip prefixes like "Hekatrix:", "Sybarite:", "Dracon:", "Solarite:", "Heliarch:", "Acothyst:", "Unit:", "All models"
    const stripped = optName.replace(/^(?:[A-Za-z0-9\s]+:\s*|all\s+models\s+)/i, '').trim();

    // Check for weapon exchange / replacement pattern
    const exchangeMatch = stripped.match(/^(?:exchange|replace)\s+(.*?)\s+(?:for|with)\s+(.*)$/i);
    if (exchangeMatch) {
      const rawFrom = exchangeMatch[1].trim();
      const rawTo = exchangeMatch[2].trim();

      // Check if this replaces for the entire unit/all models
      const optDef = (unitDef.options || []).find((o) => o.id === opt.optionId);
      const isAll = /^(?:all\s+|warscythes|gauss\s+blasters|rod\s+of\s+the\s+covenant)/i.test(rawFrom) ||
        /all\s+models\s+|entire\s+unit|whole\s+unit/i.test(optName) ||
        /exchange\s+all\s+/i.test(optName) ||
        !!optDef?.isPerModelCost;

      // Clean condition parentheticals and point costs from rawTo (e.g. "(1 in 4)", "for 25pts.", "(per model)"),
      // while strictly preserving weapon profile tags like "(P)" and "(S)".
      const cleanTo = rawTo
        .replace(/\s+for\s+\d+\s*pts?\.?/i, '')
        .replace(/\s*\((?![PS]\b)[^)]*\)$/, '')
        .trim();

      // Determine items to remove
      interface ExchangePart {
        name: string;
        qty: number;
      }
      let fromParts: ExchangePart[] = [];

      if (/blades?\s*(?:&|and)\s*pistols?/i.test(rawFrom)) {
        // e.g. Wyches: Exchange Blades & Pistol for 2 Hydra Gauntlets
        fromParts = [
          { name: 'blade', qty: 1 },
          { name: 'pistol', qty: 1 },
        ];
      } else if (/archite\s+glaive\s*(?:&|and)\s*agoni[sz]er/i.test(rawFrom)) {
        // Succubus
        fromParts = [
          { name: 'archite glaive', qty: 1 },
          { name: 'agoniser', qty: 1 },
        ];
      } else if (/hyperphase\s+thresher\s*(?:&|and)\s*ophydian\s+claws/i.test(rawFrom)) {
        // Ophydian Destroyers
        fromParts = [
          { name: 'hyperphase thresher', qty: 1 },
          { name: 'ophydian claws', qty: 1 },
        ];
      } else if (/pulse\s+carbine\s*(?:&|and)\s*markerlight/i.test(rawFrom)) {
        // Pathfinders
        fromParts = [
          { name: 'pulse carbine', qty: 1 },
          { name: 'markerlight', qty: 1 },
        ];
      } else if (/^both\s+/i.test(rawFrom)) {
        fromParts = [{ name: rawFrom.replace(/^both\s+/i, '').trim(), qty: 2 }];
      } else if (/^up\s+to\s+(\d+)\s+/i.test(rawFrom)) {
        const m = rawFrom.match(/^up\s+to\s+(\d+)\s+(.*)$/i);
        fromParts = [{ name: m ? m[2].trim() : rawFrom, qty: m ? parseInt(m[1], 10) : 1 }];
      } else if (/^(?:one|any|a|an)\s+/i.test(rawFrom)) {
        fromParts = [{ name: rawFrom.replace(/^(?:one|any|a|an)\s+/i, '').trim(), qty: 1 }];
      } else {
        const numM = rawFrom.match(/^(\d+)\s+(.*)$/);
        const namePart = numM ? numM[2] : rawFrom.replace(/^all\s+/i, '').trim();
        const qtyPart = numM ? parseInt(numM[1], 10) : 1;
        fromParts = [{ name: namePart, qty: qtyPart }];
      }

      // Determine items to add
      let toParts: ExchangePart[] = [];
      const isCombinedSingle = /shard\s*net\s*(?:&|and)\s*impaler|wrecker\s*claws\s*(?:&|and)\s*bio\s*flail|lash\s*whip\s*(?:&|and)\s*.*bonesword|bonesword\s*(?:&|and)\s*lash\s*whip|kalamandras\s+jaws\s*(?:&|and)\s*claws|blade\s+stave\s*(?:&|and)\s*prey\s+hook|dart\s+bow\s*(?:&|and)\s*tri\s+blade|heavy\s+rail\s+cannon\s*(?:&|and)\s*fragmentation\s+cluster\s+shell\s+launcher|explosive\s+javelin\s*(?:&|and)\s*throwing\s+spears/i.test(cleanTo);

      if (!isCombinedSingle && /(?:&|\band\b)/i.test(cleanTo)) {
        toParts = cleanTo.split(/\s*(?:&|\band\b)\s*/i).map((s: string) => {
          const numM = s.match(/^(\d+)\s+(.*)$/);
          return {
            name: numM ? numM[2].trim() : s.trim(),
            qty: numM ? parseInt(numM[1], 10) : 1,
          };
        });
      } else {
        const numM = cleanTo.match(/^(\d+)\s+(.*)$/);
        toParts = [
          {
            name: numM ? numM[2].trim() : cleanTo,
            qty: numM ? parseInt(numM[1], 10) : 1,
          },
        ];
      }

      // Apply the exchange
      if (isAll) {
        // Find existing quantity of the item being replaced
        let removedQty = count;
        if (fromParts.length > 0) {
          const matchKey = findMatchingKey(itemsMap, fromParts[0].name);
          if (matchKey) {
            removedQty = itemsMap.get(matchKey)!.count;
            itemsMap.delete(matchKey);
          }
        }
        toParts.forEach((part) => {
          addItem(part.name, removedQty * part.qty, true);
        });
      } else {
        fromParts.forEach((part) => {
          removeItem(part.name, part.qty * multiplier);
        });
        toParts.forEach((part) => {
          addItem(part.name, part.qty * multiplier, true);
        });
      }
      return;
    }

    // Equip entire unit with X or Equip unit with X
    const entireMatch = stripped.match(/^(?:equip\s+(?:entire\s+unit|unit)\s+with|upgrade\s+entire\s+unit\s+with)\s+(.*)/i);
    if (entireMatch) {
      const cleanItem = entireMatch[1].replace(/\s*\((?![PS]\b)[^)]*\)/g, '').trim();
      addItem(cleanItem, isExpandable ? count : 1, true);
      return;
    }

    // Skip "Add N additional models" options unless they represent a distinct model type (e.g. Tactical Drone variants)
    const optDef = (unitDef.options || []).find((o) => o.id === opt.optionId);
    if (opt.type === 'add_model' || /add\s+\d+\s+additional.*models|include\s+additional.*models/i.test(optName)) {
      return;
    }
    if (optDef?.addsModels && /crisis\s+suit/i.test(optName)) {
      return;
    }

    // Standard add / upgrade wargear item (e.g. "Take Combat Drugs", "Take Phantasm Grenade", "Shadow Field")
    const cleanOpt = stripped
      .replace(/^(?:take|equip|purchase|include\s+(?:an\s+)?additional|include\s+\d+|add\s+(?:an\s+)?additional|add\s+\d+|upgrade\s+to|upgrade)\s+/i, '')
      .replace(/\s+for\s+\d+\s*pts?\.?/i, '')
      .replace(/\s*\((?![PS]\b)[^)]*\)/g, '')
      .trim();

    if (cleanOpt) {
      const isPerModel = isExpandable && (!!optDef?.isPerModelCost || /per\s+model/i.test(optName));
      addItem(cleanOpt, isPerModel ? count : multiplier, true);
    }
  });

  // 3. Relic
  if (relic) {
    addItem(relic, 1, true);
  }

  return Array.from(itemsMap.values());
}

/**
 * Formats a list of calculated wargear items into a scannable summary string
 * e.g. "4× Gauss Flux Arcs (P), 1× Particle Whip (S), 1× Portal of Exile"
 */
export function formatWargearSummary(items: CalculatedWargearItem[]): string {
  return items.map((i) => `${i.count}× ${i.name}`).join(', ');
}

export interface OptionGroupInfo {
  groupId: string;
  type: 'quota' | 'exclusive' | 'toggle';
  maxCount: number;
  title?: string;
  isLeaderOrChar?: boolean;
}

/**
 * Categorizes an option into a shared squad quota group,
 * a mutually exclusive character/leader replacement group, or an independent toggle.
 */
export function getOptionGroupInfo(
  opt: {
    id?: string;
    name: string;
    maxCount?: number;
    type?: string;
    quotaGroup?: string;
    quotaMax?: number;
    quotaPerModels?: number;
    quotaAllowance?: number;
    minSquadSize?: number;
    targetModel?: string;
  },
  unitDef: UnitDataSheet,
  currentModelsCount: number
): OptionGroupInfo {
  const optName = opt.name;
  const stripped = optName.replace(/^(?:[A-Za-z0-9\s]+:\s*|all\s+models\s+)/i, '').trim();
  const prefixMatch = optName.match(/^([A-Za-z0-9\s]+):\s*(.*)$/);
  const prefix = prefixMatch ? prefixMatch[1].trim() : (unitDef.modelsCount === 1 ? 'Character' : 'Squad');
  const exMatch = stripped.match(/^(?:exchange|replace)\s+(.*?)\s+(?:for|with)\s+(.*)$/i);

  const isMultiModelUnit = (unitDef.maxModelsCount && unitDef.maxModelsCount > 1) || (unitDef.modelsCount && unitDef.modelsCount > 1);
  const isLeader = !!prefixMatch || /leader|champion|sergeant|shas'vre|shas'ui|sybarite|hekatrix|acothyst|solarite|helliarch|arena champion|nightfiend/i.test(optName);

  // 1. Explicit data-driven quota groups and per-model ratios from codex JSON
  if (opt.quotaGroup || opt.quotaPerModels) {
    const groupKey = opt.quotaGroup || (opt.id || opt.name).toLowerCase().replace(/[^a-z0-9]/g, '_');
    let max = opt.quotaMax ?? (opt.maxCount ?? 1);

    if (opt.quotaPerModels && opt.quotaPerModels > 0) {
      const y = opt.quotaPerModels;
      const x = opt.quotaAllowance || 1;
      const minSquad = opt.minSquadSize ?? y;

      if (currentModelsCount < minSquad) {
        max = 0;
      } else {
        const calculated = Math.floor(currentModelsCount / y) * x;
        max = opt.quotaMax ? Math.min(opt.quotaMax, calculated) : calculated;
      }
    }

    const titleDesc = opt.quotaPerModels
      ? `${opt.quotaAllowance || 1} in every ${opt.quotaPerModels} models (Max: ${max})`
      : `Limit: max ${max}`;

    return {
      groupId: `${unitDef.id}_quota_${groupKey}`,
      type: 'quota',
      maxCount: max,
      title: titleDesc,
      isLeaderOrChar: false,
    };
  }

  // 2. Frequency tags fallback for legacy options (e.g. 1 in 3, 1 in 4, 3 in 5, 2 in 4, 2 in 10, per cannon, per model, per suit)
  const freqMatch = optName.match(/\((?:up\s+to\s+)?(\d+\s+in\s+(?:every\s+)?\d+|per\s+cannon|per\s+model|(?:\d+\s+)?per\s+suit)\)/i);

  if (freqMatch) {
    const fStr = freqMatch[1].toLowerCase();
    let max = 0;
    const inMatch = fStr.match(/(\d+)\s+in\s+(?:every\s+)?(\d+)/);
    const perSuitMatch = fStr.match(/(\d+)\s+per\s+suit/);

    if (inMatch) {
      const x = parseInt(inMatch[1], 10);
      const y = parseInt(inMatch[2], 10);
      // Strictly enforce squad size threshold: if currentModelsCount < y, max is 0!
      if (currentModelsCount < y) {
        max = 0;
      } else {
        max = Math.floor(currentModelsCount / y) * x;
      }
    } else if (perSuitMatch) {
      const x = parseInt(perSuitMatch[1], 10);
      max = x * currentModelsCount;
    } else if (fStr.includes('per model') || fStr.includes('per suit')) {
      max = currentModelsCount;
    } else if (fStr.includes('per cannon')) {
      max = 3;
    }

    let target = 'gear';
    if (exMatch) {
      target = exMatch[1].toLowerCase().replace(/^all\s+/i, '').replace(/\s*\([PS]\)$/i, '').trim();
    } else if (/drone\b(?!.*controller)/i.test(optName)) {
      target = 'drones';
    }

    return {
      groupId: `${unitDef.id}_quota_${target}`,
      type: 'quota',
      maxCount: max,
      title: `${target.toUpperCase()} Limit: max ${max} (${fStr})`,
      isLeaderOrChar: false,
    };
  }

  // 3. Drone purchases on characters or squads with limited drone allowance (e.g. max 2 drones total)
  if (/^(?:purchase|take)\s+.*drone\b(?!.*controller)/i.test(optName) && !optName.includes('per suit')) {
    if (!isMultiModelUnit || opt.maxCount === 2) {
      const droneMax = opt.maxCount || 2;
      return {
        groupId: `${unitDef.id}_quota_drones`,
        type: 'quota',
        maxCount: droneMax,
        title: `Drones Limit: max ${droneMax}`,
        isLeaderOrChar: false,
      };
    }
  }

  // 4. Weapon replacements
  if (exMatch) {
    const fromClean = exMatch[1].toLowerCase().replace(/^all\s+/i, '').replace(/\s*\([PS]\)$/i, '').trim();

    if (isLeader || !isMultiModelUnit) {
      // Single character or squad leader exclusive replacement
      return {
        groupId: `${unitDef.id}_exclusive_${prefix.toLowerCase()}_${fromClean}`,
        type: 'exclusive',
        maxCount: 1,
        title: `Replaces ${exMatch[1].trim()}`,
        isLeaderOrChar: true,
      };
    } else {
      // Multi-model squad weapon replacement:
      // The squad as a whole can exchange up to currentModelsCount total weapons across this replacement group
      const squadMax = opt.maxCount ? Math.min(opt.maxCount, currentModelsCount) : currentModelsCount;
      return {
        groupId: `${unitDef.id}_squad_ex_${fromClean}`,
        type: 'quota',
        maxCount: squadMax,
        title: `Squad: Replace ${exMatch[1].trim()} (up to ${squadMax})`,
        isLeaderOrChar: false,
      };
    }
  }

  // 5. Multi-model battlesuit support systems (Velocity Tracker, ATS, Shield Generator, etc.)
  const isBattlesuitSquad = isMultiModelUnit && (
    unitDef.unitType.toLowerCase().includes('battlesuit')
  );

  if (isBattlesuitSquad && /take (?:velocity tracker|advanced targeting|drone controller|shield generator|decoy launchers|disruption pods|sensor spines|flechette)/i.test(optName)) {
    const max = opt.maxCount ? Math.min(opt.maxCount, currentModelsCount) : currentModelsCount;
    return {
      groupId: `${unitDef.id}_opt_${opt.id || optName}`,
      type: 'quota',
      maxCount: max,
      title: `Up to 1 per suit (max ${max})`,
      isLeaderOrChar: false,
    };
  }

  // 6. Standard repeatable options with explicit maxCount > 1
  if (opt.maxCount && opt.maxCount > 1) {
    return {
      groupId: `${unitDef.id}_opt_${opt.id || optName}`,
      type: 'quota',
      maxCount: opt.maxCount,
      title: `Limit: up to ${opt.maxCount}`,
      isLeaderOrChar: false,
    };
  }

  // 7. Standard independent single toggle
  return {
    groupId: `${unitDef.id}_opt_${opt.id || optName}`,
    type: 'toggle',
    maxCount: 1,
    isLeaderOrChar: false,
  };
}

/**
 * Computes maximum allowed selections for an option given current squad size
 */
export function getOptionMaxCount(
  opt: {
    id?: string;
    name: string;
    maxCount?: number;
    type?: string;
    quotaGroup?: string;
    quotaMax?: number;
    quotaPerModels?: number;
    quotaAllowance?: number;
    minSquadSize?: number;
    targetModel?: string;
  },
  unitDef: UnitDataSheet,
  currentModelsCount: number
): number {
  return getOptionGroupInfo(opt, unitDef, currentModelsCount).maxCount;
}
