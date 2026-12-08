import defaultCodexDarkEldar from '../data/codexDarkEldar.json';
import defaultCodexNecrons from '../data/codexNecrons.json';
import defaultCodexTau from '../data/codexTau.json';
import defaultCodexTyranids from '../data/codexTyranids.json';
import defaultCodexChaosSpaceMarines from '../data/codexChaosSpaceMarines.json';
import defaultCodexChaosDaemons from '../data/codexChaosDaemons.json';
import defaultCodexRenegadesHeretics from '../data/codexRenegadesAndHeretics.json';

import suppDeathGuard from '../data/codexDeathGuard.json';
import suppEmperorsChildren from '../data/codexEmperorsChildren.json';
import suppIronWarriors from '../data/codexIronWarriors.json';
import suppWorldEaters from '../data/codexWorldEaters.json';
import suppThousandSons from '../data/codexThousandSons.json';
import suppWordBearers from '../data/codexWordBearers.json';
import suppNightLords from '../data/codexNightLords.json';
import suppAlphaLegion from '../data/codexAlphaLegion.json';

import {
  CodexData,
  CodexSupplementData,
  GlobalUnitPatch,
  UnitDataSheet,
  UnitFilterCondition,
  UnitOption,
  UnitSheetOverride,
  WeaponProfile,
} from '../types/rules';

function deepClone<T>(val: T): T {
  return JSON.parse(JSON.stringify(val));
}

function replaceLegionPlaceholders(unit: UnitDataSheet, factionName?: string): void {
  if (!factionName) return;
  const rx = /<Legion>|\[Legion\]/gi;
  unit.keywords = (unit.keywords || []).map((k) => k.replace(rx, factionName));
  unit.specialRules = (unit.specialRules || []).map((r) => r.replace(rx, factionName));
  unit.defaultWargear = (unit.defaultWargear || []).map((w) => w.replace(rx, factionName));
  unit.options = (unit.options || []).map((o) => ({
    ...o,
    name: o.name.replace(rx, factionName),
  }));
}

function matchesFilter(unit: UnitDataSheet, sourceUnitId: string, when?: UnitFilterCondition): boolean {
  if (!when) return true;

  if (when.unitIds && when.unitIds.length > 0) {
    if (!when.unitIds.includes(unit.id) && !when.unitIds.includes(sourceUnitId)) return false;
  }
  if (when.excludeUnitIds && when.excludeUnitIds.length > 0) {
    if (when.excludeUnitIds.includes(unit.id) || when.excludeUnitIds.includes(sourceUnitId)) return false;
  }
  if (when.roles && when.roles.length > 0) {
    if (!when.roles.includes(unit.role)) return false;
  }
  if (when.unitTypeIncludes && when.unitTypeIncludes.length > 0) {
    const ut = (unit.unitType || '').toLowerCase();
    if (!when.unitTypeIncludes.some((t) => ut.includes(t.toLowerCase()))) return false;
  }
  if (when.specialRulesIncludes && when.specialRulesIncludes.length > 0) {
    const rulesLower = (unit.specialRules || []).map((r) => r.toLowerCase());
    if (!when.specialRulesIncludes.some((sr) => rulesLower.some((r) => r.includes(sr.toLowerCase())))) {
      return false;
    }
  }
  if (when.keywordsIncludes && when.keywordsIncludes.length > 0) {
    const kwLower = (unit.keywords || []).map((k) => k.toLowerCase());
    if (!when.keywordsIncludes.some((kw) => kwLower.includes(kw.toLowerCase()))) return false;
  }
  if (when.isCharacter !== undefined) {
    const isChar = (unit.specialRules || []).some((r) => /^character$/i.test(r.trim()));
    if (when.isCharacter !== isChar) return false;
  }
  if (when.isNonVehicle !== undefined) {
    const ut = (unit.unitType || '').toLowerCase();
    const isVeh = ut.includes('vehicle') || ut.includes('aircraft') || ut.includes('fortification');
    if (when.isNonVehicle === isVeh) return false;
  }
  if (when.defaultWargearIncludes && when.defaultWargearIncludes.length > 0) {
    const gearLower = (unit.defaultWargear || []).map((g) => g.toLowerCase());
    const layoutGearLower = (unit.modelLayouts || []).flatMap((l) => l.wargear || []).map((g) => g.toLowerCase());
    const allGear = [...gearLower, ...layoutGearLower];
    if (!when.defaultWargearIncludes.some((target) => allGear.some((g) => g.includes(target.toLowerCase())))) {
      return false;
    }
  }
  if (when.optionsNameIncludes && when.optionsNameIncludes.length > 0) {
    const optNamesLower = (unit.options || []).map((o) => o.name.toLowerCase());
    if (!when.optionsNameIncludes.some((target) => optNamesLower.some((n) => n.includes(target.toLowerCase())))) {
      return false;
    }
  }
  if (when.modelsCountMin !== undefined) {
    const maxModels = unit.maxModelsCount ?? unit.modelsCount ?? 1;
    if ((unit.modelsCount ?? 1) < when.modelsCountMin && maxModels < when.modelsCountMin) return false;
  }

  return true;
}

function stripDisallowedMarks(unit: UnitDataSheet, disallowed?: CodexSupplementData['removeGlobalMarkOptions']): void {
  if (!disallowed || disallowed.length === 0) return;
  const removeAll = disallowed.includes('all');
  const markPatterns: RegExp[] = [];
  if (removeAll || disallowed.includes('khorne')) markPatterns.push(/\bmark\s+(?:of\s+)?khorne\b/i);
  if (removeAll || disallowed.includes('nurgle')) markPatterns.push(/\bmark\s+(?:of\s+)?nurgle\b/i);
  if (removeAll || disallowed.includes('slaanesh')) markPatterns.push(/\bmark\s+(?:of\s+)?slaanesh\b/i);
  if (removeAll || disallowed.includes('tzeentch')) markPatterns.push(/\bmark\s+(?:of\s+)?tzeentch\b/i);
  if (removeAll || disallowed.includes('undivided')) markPatterns.push(/\bmark\s+(?:of\s+)?(?:chaos\s+)?undivided\b/i);

  unit.options = (unit.options || []).filter((o) => !markPatterns.some((rx) => rx.test(o.name)));
}

function applyGlobalPatch(unit: UnitDataSheet, sourceUnitId: string, patch: GlobalUnitPatch): void {
  if (!matchesFilter(unit, sourceUnitId, patch.when)) return;

  if (patch.removeKeywords && patch.removeKeywords.length > 0) {
    const rem = new Set(patch.removeKeywords.map((k) => k.toLowerCase()));
    unit.keywords = (unit.keywords || []).filter((k) => !rem.has(k.toLowerCase()));
  }
  if (patch.addKeywords && patch.addKeywords.length > 0) {
    for (const kw of patch.addKeywords) {
      if (!unit.keywords.some((k) => k.toLowerCase() === kw.toLowerCase())) {
        unit.keywords.push(kw);
      }
    }
  }

  if (patch.removeSpecialRules && patch.removeSpecialRules.length > 0) {
    const rem = new Set(patch.removeSpecialRules.map((r) => r.toLowerCase()));
    unit.specialRules = (unit.specialRules || []).filter((r) => !rem.has(r.toLowerCase()));
  }
  if (patch.addSpecialRules && patch.addSpecialRules.length > 0) {
    for (const sr of patch.addSpecialRules) {
      if (!unit.specialRules.some((r) => r.toLowerCase() === sr.toLowerCase())) {
        unit.specialRules.push(sr);
      }
    }
  }

  if (patch.removeWargear && patch.removeWargear.length > 0) {
    const rem = new Set(patch.removeWargear.map((w) => w.toLowerCase()));
    unit.defaultWargear = (unit.defaultWargear || []).filter((w) => !rem.has(w.toLowerCase()));
  }
  if (patch.addWargear && patch.addWargear.length > 0) {
    for (const wg of patch.addWargear) {
      if (!unit.defaultWargear.some((w) => w.toLowerCase() === wg.toLowerCase())) {
        unit.defaultWargear.push(wg);
      }
    }
  }

  if (patch.removeOptionIds && patch.removeOptionIds.length > 0) {
    const remIds = new Set(patch.removeOptionIds);
    unit.options = (unit.options || []).filter((o) => !remIds.has(o.id));
  }
  if (patch.removeOptionPatterns && patch.removeOptionPatterns.length > 0) {
    const rxs = patch.removeOptionPatterns.map((p) => new RegExp(p, 'i'));
    unit.options = (unit.options || []).filter((o) => !rxs.some((rx) => rx.test(o.name)));
  }
  if (patch.replaceOptionCostByPattern && patch.replaceOptionCostByPattern.length > 0) {
    for (const rule of patch.replaceOptionCostByPattern) {
      const rx = new RegExp(rule.pattern, 'i');
      unit.options = (unit.options || []).map((o) => (rx.test(o.name) ? { ...o, cost: rule.cost } : o));
    }
  }
  if (patch.addOptions && patch.addOptions.length > 0) {
    const unitSlug = sourceUnitId.replace(/^unit-[a-z0-9]+-/, '');
    for (const rawOpt of patch.addOptions) {
      const opt: UnitOption = deepClone(rawOpt);
      // Avoid optionId collision across units if caller reused a generic option id
      if (opt.id.includes('{unit}')) {
        opt.id = opt.id.replace(/\{unit\}/g, unitSlug);
      }
      if (!unit.options.some((existing) => existing.id === opt.id || existing.name.toLowerCase() === opt.name.toLowerCase())) {
        unit.options.push(opt);
      }
    }
  }
}

function applyUnitOverride(unit: UnitDataSheet, override: UnitSheetOverride): void {
  if (override.nameOverride) unit.name = override.nameOverride;
  if (override.roleOverride) unit.role = override.roleOverride;
  if (override.pointsOverride !== undefined) unit.points = override.pointsOverride;
  if (override.perModelCostOverride !== undefined) unit.perModelCost = override.perModelCostOverride;
  if (override.limitPerDetachmentOverride !== undefined) unit.limitPerDetachment = override.limitPerDetachmentOverride;
  if (override.limitPerArmyOverride !== undefined) unit.limitPerArmy = override.limitPerArmyOverride;

  if (override.removeKeywords && override.removeKeywords.length > 0) {
    const rem = new Set(override.removeKeywords.map((k) => k.toLowerCase()));
    unit.keywords = (unit.keywords || []).filter((k) => !rem.has(k.toLowerCase()));
  }
  if (override.addKeywords && override.addKeywords.length > 0) {
    for (const kw of override.addKeywords) {
      if (!unit.keywords.some((k) => k.toLowerCase() === kw.toLowerCase())) {
        unit.keywords.push(kw);
      }
    }
  }

  if (override.removeSpecialRules && override.removeSpecialRules.length > 0) {
    const rem = new Set(override.removeSpecialRules.map((r) => r.toLowerCase()));
    unit.specialRules = (unit.specialRules || []).filter((r) => !rem.has(r.toLowerCase()));
  }
  if (override.addSpecialRules && override.addSpecialRules.length > 0) {
    for (const sr of override.addSpecialRules) {
      if (!unit.specialRules.some((r) => r.toLowerCase() === sr.toLowerCase())) {
        unit.specialRules.push(sr);
      }
    }
  }

  if (override.removeWargear && override.removeWargear.length > 0) {
    const rem = new Set(override.removeWargear.map((w) => w.toLowerCase()));
    unit.defaultWargear = (unit.defaultWargear || []).filter((w) => !rem.has(w.toLowerCase()));
  }
  if (override.addWargear && override.addWargear.length > 0) {
    for (const wg of override.addWargear) {
      if (!unit.defaultWargear.some((w) => w.toLowerCase() === wg.toLowerCase())) {
        unit.defaultWargear.push(wg);
      }
    }
  }

  if (override.removeOptionIds && override.removeOptionIds.length > 0) {
    const remIds = new Set(override.removeOptionIds);
    unit.options = (unit.options || []).filter((o) => !remIds.has(o.id));
  }
  if (override.removeOptionPatterns && override.removeOptionPatterns.length > 0) {
    const rxs = override.removeOptionPatterns.map((p) => new RegExp(p, 'i'));
    unit.options = (unit.options || []).filter((o) => !rxs.some((rx) => rx.test(o.name)));
  }
  if (override.modifyOptions && override.modifyOptions.length > 0) {
    for (const mod of override.modifyOptions) {
      unit.options = (unit.options || []).map((o) => {
        if (o.id !== mod.id) return o;
        return {
          ...o,
          ...(mod.name !== undefined ? { name: mod.name } : {}),
          ...(mod.cost !== undefined ? { cost: mod.cost } : {}),
          ...(mod.maxCount !== undefined ? { maxCount: mod.maxCount } : {}),
        };
      });
    }
  }
  if (override.addOptions && override.addOptions.length > 0) {
    for (const opt of override.addOptions) {
      if (!unit.options.some((existing) => existing.id === opt.id)) {
        unit.options.push(deepClone(opt));
      }
    }
  }
}

function remapUnitAndOptionIds(unit: UnitDataSheet, sourceUnitId: string, prefix: string, idOverride?: string): void {
  const slug = sourceUnitId.replace(/^unit-[a-z0-9]+-/, '');
  unit.id = idOverride || `unit-${prefix}-${slug}`;
  const seenOptIds = new Set<string>();
  unit.options = (unit.options || []).map((o, idx) => {
    let nextId = o.id.startsWith(`${prefix}-`) || o.id.startsWith(`opt-${prefix}-`)
      ? o.id
      : `${prefix}-${o.id}`;
    if (seenOptIds.has(nextId)) {
      nextId = `${nextId}-${idx}`;
    }
    seenOptIds.add(nextId);
    return { ...o, id: nextId };
  });
}

function mergeWeapons(
  baseWeapons: Record<string, WeaponProfile[]>,
  addedWeapons?: Record<string, WeaponProfile[]>,
  inheritBase = true
): Record<string, WeaponProfile[]> {
  const result: Record<string, WeaponProfile[]> = inheritBase ? deepClone(baseWeapons || {}) : {};
  if (!addedWeapons) return result;
  for (const [cat, list] of Object.entries(addedWeapons)) {
    if (!result[cat]) {
      result[cat] = deepClone(list);
    } else {
      const existingNames = new Set(result[cat].map((w) => w.name.toLowerCase()));
      for (const w of list) {
        if (!existingNames.has(w.name.toLowerCase())) {
          result[cat].push(deepClone(w));
          existingNames.add(w.name.toLowerCase());
        }
      }
    }
  }
  return result;
}

function mergeNamedList<T extends { name: string }>(
  baseList: T[] | undefined,
  addedList: T[] | undefined,
  inheritBase = true
): T[] {
  const result: T[] = inheritBase && baseList ? deepClone(baseList) : [];
  if (!addedList) return result;
  const seen = new Set(result.map((x) => x.name.toLowerCase()));
  for (const item of addedList) {
    if (!seen.has(item.name.toLowerCase())) {
      result.push(deepClone(item));
      seen.add(item.name.toLowerCase());
    }
  }
  return result;
}

export function resolveSupplementCodex(
  supp: CodexSupplementData,
  resolvedMap: Map<string, CodexData>
): CodexData {
  const baseCodex =
    resolvedMap.get(supp.baseCodexId) ||
    (supp.baseCodexId === 'codex-csm' ? resolvedMap.get('codex-chaos-space-marines') : undefined);
  if (!baseCodex) {
    throw new Error(`Missing baseCodexId "${supp.baseCodexId}" for supplement "${supp.id}"`);
  }

  const resolvedUnits: UnitDataSheet[] = [];
  const baseUnitMap = new Map(baseCodex.units.map((u) => [u.id, u]));

  // 1. Inherit and patch base units listed in baseUnitIds
  for (const baseUnitId of supp.baseUnitIds) {
    const rawBase = baseUnitMap.get(baseUnitId);
    if (!rawBase) continue;
    const unit = deepClone(rawBase);

    replaceLegionPlaceholders(unit, supp.replacePlaceholderFactionName || supp.faction);
    stripDisallowedMarks(unit, supp.removeGlobalMarkOptions);

    // Strip / filter inherited psychic powers, machine rites, prayers
    if (supp.stripBasePsychicPowersOnUnits) {
      unit.options = (unit.options || []).filter((o) => o.type !== 'psychic_power');
    } else if (Array.isArray(supp.inheritBasePsychicPowers)) {
      const allowedDiscs = supp.inheritBasePsychicPowers.map((d) => d.toLowerCase());
      unit.options = (unit.options || []).filter((o) => {
        if (o.type !== 'psychic_power') return true;
        const nameLow = o.name.toLowerCase();
        return allowedDiscs.some((d) => nameLow.includes(d));
      });
    } else if (supp.inheritBasePsychicPowers === false) {
      unit.options = (unit.options || []).filter((o) => o.type !== 'psychic_power');
    }

    if (supp.inheritBaseMachineRites === false) {
      unit.options = (unit.options || []).filter((o) => o.type !== 'machine_rite');
    }
    if (supp.inheritBasePrayers === false) {
      unit.options = (unit.options || []).filter((o) => o.type !== 'prayer');
    }

    // Apply global unit patches
    for (const patch of supp.globalUnitPatches || []) {
      applyGlobalPatch(unit, baseUnitId, patch);
    }

    // Apply unit-specific overrides for base CSM units
    const unitOverride = (supp.unitOverrides || []).find(
      (ov) => !ov.sourceCodexId && ov.baseUnitId === baseUnitId
    );
    if (unitOverride) {
      applyUnitOverride(unit, unitOverride);
    }

    remapUnitAndOptionIds(unit, baseUnitId, supp.unitIdPrefix, unitOverride?.idOverride);
    resolvedUnits.push(unit);
  }

  // 2. Import units from sibling codices via unitOverrides with sourceCodexId (e.g. Alpha Legion Cult Marines)
  for (const ov of supp.unitOverrides || []) {
    if (!ov.sourceCodexId) continue;
    const srcCodex = resolvedMap.get(ov.sourceCodexId);
    if (!srcCodex) continue;
    const srcUnit = srcCodex.units.find((u) => u.id === ov.baseUnitId);
    if (!srcUnit) continue;
    const imported = deepClone(srcUnit);
    replaceLegionPlaceholders(imported, supp.replacePlaceholderFactionName || supp.faction);
    stripDisallowedMarks(imported, supp.removeGlobalMarkOptions);
    applyUnitOverride(imported, ov);
    remapUnitAndOptionIds(imported, ov.baseUnitId, supp.unitIdPrefix, ov.idOverride);
    resolvedUnits.push(imported);
  }

  // 3. Add supplement-exclusive units (ensure option IDs are unique if needed)
  for (const newUnit of supp.units || []) {
    const unit = deepClone(newUnit);
    replaceLegionPlaceholders(unit, supp.replacePlaceholderFactionName || supp.faction);
    resolvedUnits.push(unit);
  }

  // 4. Resolve Rites of War
  const baseRites = baseCodex.ritesOfWar || [];
  let inheritedRites: typeof baseRites = [];
  if (supp.inheritBaseRitesOfWarIds && supp.inheritBaseRitesOfWarIds.length > 0) {
    if (supp.inheritBaseRitesOfWarIds.includes('ALL')) {
      inheritedRites = deepClone(baseRites);
    } else {
      const wanted = new Set(supp.inheritBaseRitesOfWarIds);
      inheritedRites = deepClone(baseRites.filter((r) => wanted.has(r.id)));
    }
  }
  const ritesOfWar = [...inheritedRites, ...deepClone(supp.ritesOfWar || [])];

  // 5. Resolve Warlord Traits
  const warlordTraits = [
    ...(supp.inheritBaseWarlordTraits ? deepClone(baseCodex.warlordTraits || []) : []),
    ...deepClone(supp.warlordTraits || []),
  ];

  // 6. Resolve Psychic Powers
  let inheritedPowers: CodexData['psychicPowers'] = [];
  if (supp.inheritBasePsychicPowers === true) {
    inheritedPowers = deepClone(baseCodex.psychicPowers || []);
  } else if (Array.isArray(supp.inheritBasePsychicPowers)) {
    const wantedDiscs = supp.inheritBasePsychicPowers.map((d) => d.toLowerCase());
    inheritedPowers = deepClone(
      (baseCodex.psychicPowers || []).filter((p) =>
        p.discipline ? wantedDiscs.includes(p.discipline.toLowerCase()) : false
      )
    );
  }
  const psychicPowers = mergeNamedList(inheritedPowers, supp.addedPsychicPowers, true);

  // 7. Resolve Machine Rites & Prayers
  const machineRites = mergeNamedList(
    baseCodex.machineRites,
    supp.addedMachineRites,
    supp.inheritBaseMachineRites !== false
  );
  const prayers = mergeNamedList(
    baseCodex.prayers,
    supp.addedPrayers,
    supp.inheritBasePrayers !== false
  );

  // 8. Resolve Relics, Weapons, Wargear, Armours
  const relics = mergeNamedList(baseCodex.relics, supp.relics, !!supp.inheritBaseRelics);
  const weapons = mergeWeapons(baseCodex.weapons, supp.addedWeapons, supp.inheritBaseWeapons !== false);
  const wargear = mergeNamedList(baseCodex.wargear, supp.addedWargear, supp.inheritBaseWargear !== false);
  const armours = mergeNamedList(baseCodex.armours, supp.addedArmours, supp.inheritBaseArmours !== false);

  return {
    id: supp.id,
    name: supp.name,
    version: supp.version,
    faction: supp.faction,
    description: supp.description,
    lore: supp.lore,
    allegiances: supp.allegiances || [],
    armySpecialRules: deepClone(supp.armySpecialRules || []),
    wargear,
    armours,
    relics,
    weapons,
    warlordTraits,
    ritesOfWar,
    psychicPowers,
    machineRites,
    prayers,
    units: resolvedUnits,
  };
}

let cachedDefaultCodices: CodexData[] | null = null;

export function getDefaultCodices(): CodexData[] {
  if (cachedDefaultCodices) return cachedDefaultCodices;

  const baseCodices: CodexData[] = [
    defaultCodexDarkEldar as unknown as CodexData,
    defaultCodexNecrons as unknown as CodexData,
    defaultCodexTau as unknown as CodexData,
    defaultCodexTyranids as unknown as CodexData,
    defaultCodexChaosSpaceMarines as unknown as CodexData,
    defaultCodexChaosDaemons as unknown as CodexData,
    defaultCodexRenegadesHeretics as unknown as CodexData,
  ];

  const resolvedMap = new Map<string, CodexData>();
  for (const c of baseCodices) {
    resolvedMap.set(c.id, c);
  }

  // Resolve primary CSM Legion supplements first so Alpha Legion can reference their Cult Marines
  const primarySupplements = [
    suppDeathGuard,
    suppEmperorsChildren,
    suppIronWarriors,
    suppWorldEaters,
    suppThousandSons,
    suppWordBearers,
    suppNightLords,
  ] as unknown as CodexSupplementData[];

  const resolvedSupplements: CodexData[] = [];
  for (const supp of primarySupplements) {
    const resolved = resolveSupplementCodex(supp, resolvedMap);
    resolvedMap.set(resolved.id, resolved);
    resolvedSupplements.push(resolved);
  }

  // Resolve Alpha Legion after sibling supplements
  const alphaResolved = resolveSupplementCodex(suppAlphaLegion as unknown as CodexSupplementData, resolvedMap);
  resolvedMap.set(alphaResolved.id, alphaResolved);
  resolvedSupplements.push(alphaResolved);

  // Order codices naturally: base Xenos/Chaos + CSM + 8 Legions
  cachedDefaultCodices = [
    baseCodices[0],
    baseCodices[1],
    baseCodices[2],
    baseCodices[3],
    baseCodices[4],
    ...resolvedSupplements,
    baseCodices[5],
    baseCodices[6],
  ];

  return cachedDefaultCodices;
}
