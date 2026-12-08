import React, { useState, useMemo } from 'react';
import { 
  Search, 
  BookOpen, 
  Filter, 
  Download, 
  Upload, 
  RotateCcw, 
  Shield, 
  Crosshair, 
  Zap, 
  Skull, 
  ChevronRight, 
  ChevronDown,
  Sparkles,
  Layers,
  FileText,
  Dices,
  Swords,
  Compass,
  Flame,
  Crown
} from 'lucide-react';
import { RuleSection, BattlePack, CodexData, UnitDataSheet, WeaponProfile } from '../types/rules';
import { sortArmyUnitsByRole } from '../types/army';
import { StorageService } from '../services/storage';
import { RuleBadge } from './RuleBadge';
import { RuleGlossaryService } from '../services/ruleGlossary';
import { getUnitWargearWithCounts } from '../utils/wargearCalculator';

interface RulesTabProps {
  coreRules: RuleSection[];
  battlePacks: BattlePack[];
  codices: CodexData[];
  onRulesUpdated: (core: RuleSection[], bp: BattlePack[], codices: CodexData[]) => void;
}

export const RulesTab: React.FC<RulesTabProps> = ({
  coreRules,
  battlePacks,
  codices,
  onRulesUpdated,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});
  const [selectedCodexIndex, setSelectedCodexIndex] = useState<number>(0);
  const [selectedBattlePackId, setSelectedBattlePackId] = useState<string>('bp-crusade');
  const [rolledWeather, setRolledWeather] = useState<{ roll: number | string; name: string; description: string } | null>(null);
  const [rolledHazard, setRolledHazard] = useState<{ roll: number | string; name: string; description: string } | null>(null);
  const [drawnMaelstromObj, setDrawnMaelstromObj] = useState<{ roll: number | string; name: string; condition: string } | null>(null);

  const activeCodex = codices[selectedCodexIndex] || codices[0];
  const currentBattlePack = battlePacks.find((bp) => bp.id === selectedBattlePackId) || battlePacks[0];

  const toggleSection = (id: string, defaultState = false) => {
    setExpandedSections((prev) => {
      const current = prev[id] !== undefined ? prev[id] : defaultState;
      return { ...prev, [id]: !current };
    });
  };

  const expandAll = () => {
    const next: Record<string, boolean> = {};
    coreRules.forEach((s) => (next[s.id] = true));
    activeCodex?.units.forEach((u) => (next[u.id] = true));
    setExpandedSections(next);
  };

  const collapseAll = () => {
    setExpandedSections({});
  };

  // Filtered Core Rules
  const filteredCoreRules = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return coreRules.filter((rule) => {
      if (selectedCategory !== 'all') {
        if (selectedCategory === 'core' && !['core', 'movement', 'shooting', 'charges', 'combat', 'vehicles', 'terrain', 'organization'].includes(rule.category)) {
          return false;
        }
        if (selectedCategory === 'usr' && rule.category !== 'usr') return false;
        if (selectedCategory === 'weapon_usr' && rule.category !== 'weapon_usr') return false;
        if (selectedCategory === 'unit_types' && rule.category !== 'unit_types') return false;
        if (selectedCategory.startsWith('codex_') || selectedCategory === 'missions') return false;
      }
      if (!q) return true;
      const matchTitle = rule.title.toLowerCase().includes(q);
      const matchCode = rule.code.toLowerCase().includes(q);
      const matchContent = rule.content.toLowerCase().includes(q);
      const matchSubs = rule.subsections?.some((sub) =>
        sub.title.toLowerCase().includes(q) || sub.content.toLowerCase().includes(q) || sub.code.toLowerCase().includes(q)
      );
      const matchTags = rule.tags?.some((t) => t.toLowerCase().includes(q));
      return matchTitle || matchCode || matchContent || matchSubs || matchTags;
    });
  }, [coreRules, searchQuery, selectedCategory]);

  // Filtered Codex Units
  const filteredUnits = useMemo(() => {
    if (!activeCodex) return [];
    if (['core', 'usr', 'weapon_usr', 'unit_types', 'missions'].includes(selectedCategory)) return [];
    if (selectedCategory.startsWith('codex_') && selectedCategory !== 'codex_all' && selectedCategory !== 'codex_units') {
      return [];
    }

    const q = searchQuery.toLowerCase().trim();
    const list = activeCodex.units.filter((u) => {
      if (!q) return true;
      const matchName = u.name.toLowerCase().includes(q);
      const matchRole = u.role.toLowerCase().includes(q);
      const matchType = u.unitType.toLowerCase().includes(q);
      const matchKeywords = u.keywords.some((k) => k.toLowerCase().includes(q));
      const matchRules = u.specialRules.some((r) => r.toLowerCase().includes(q));
      const matchGear = u.defaultWargear.some((g) => g.toLowerCase().includes(q));
      return matchName || matchRole || matchType || matchKeywords || matchRules || matchGear;
    });
    return sortArmyUnitsByRole(list);
  }, [activeCodex, searchQuery, selectedCategory]);

  // Filtered Codex Weapons
  const filteredWeapons = useMemo(() => {
    if (!activeCodex) return [];
    if (['core', 'usr', 'weapon_usr', 'unit_types', 'missions', 'codex_units', 'codex_relics', 'codex_traits', 'codex_row'].includes(selectedCategory)) {
      return [];
    }
    const q = searchQuery.toLowerCase().trim();
    const result: Array<{ group: string; weapon: WeaponProfile }> = [];

    Object.entries(activeCodex.weapons || {}).forEach(([group, weaponsList]) => {
      weaponsList.forEach((w) => {
        if (!q) {
          result.push({ group, weapon: w });
        } else {
          const matchName = w.name.toLowerCase().includes(q);
          const matchRules = w.rules?.some((r) => r.toLowerCase().includes(q));
          const matchGroup = group.toLowerCase().includes(q);
          if (matchName || matchRules || matchGroup) {
            result.push({ group, weapon: w });
          }
        }
      });
    });
    return result;
  }, [activeCodex, searchQuery, selectedCategory]);

  // Handle Export Rules
  const handleExportRules = () => {
    StorageService.exportJSON(`The_Long_War_Rules_Bundle_${Date.now()}.json`, {
      version: '5.0',
      exportedAt: new Date().toISOString(),
      coreRules,
      battlePacks,
      codices,
    });
  };

  // Handle Import Rules
  const handleImportRules = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const data = await StorageService.readJSONFile(file);
      if (data.coreRules && data.battlePacks && data.codices) {
        StorageService.saveCoreRules(data.coreRules);
        StorageService.saveBattlePacks(data.battlePacks);
        StorageService.saveCodices(data.codices);
        onRulesUpdated(data.coreRules, data.battlePacks, data.codices);
        alert('Complete Rules Bundle successfully imported!');
      } else if (data.faction && data.units) {
        // Individual Codex imported!
        const existing = [...codices];
        const idx = existing.findIndex((c) => c.id === data.id);
        if (idx >= 0) existing[idx] = data;
        else existing.push(data);
        StorageService.saveCodices(existing);
        onRulesUpdated(coreRules, battlePacks, existing);
        alert(`Codex "${data.name}" successfully imported!`);
      } else {
        alert('Unrecognized JSON format. File should be a Rules Bundle or Codex.');
      }
    } catch (err: any) {
      alert(`Import error: ${err.message}`);
    }
    e.target.value = '';
  };

  const handleResetDefaults = () => {
    if (confirm('Reset all rules, missions, and codices back to factory defaults?')) {
      const def = StorageService.resetRulesToDefault();
      onRulesUpdated(def.coreRules, def.battlePacks, def.codices);
    }
  };

  return (
    <div className="space-y-5 pb-24">
      {/* Header controls & Export/Import */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-zinc-900/90 p-3.5 rounded-lg border border-zinc-800">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-cyan-400 shrink-0" />
          <div>
            <h2 className="text-sm font-extrabold tracking-wider uppercase text-zinc-100">
              Rules &amp; Codex Database
            </h2>
            <p className="text-[11px] text-zinc-400">
              Searchable Core Rules v5.0, Universal Special Rules, Weapon Traits, Missions &amp; Codexes
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
          <button
            onClick={handleExportRules}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-medium border border-zinc-700 transition cursor-pointer"
            title="Export complete rules and codices to JSON"
          >
            <Download className="w-3.5 h-3.5 text-cyan-400" />
            <span>Export JSON</span>
          </button>

          <label className="flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs font-medium border border-zinc-700 transition cursor-pointer">
            <Upload className="w-3.5 h-3.5 text-cyan-400" />
            <span>Import JSON</span>
            <input
              type="file"
              accept=".json"
              onChange={handleImportRules}
              className="hidden"
            />
          </label>

          <button
            onClick={handleResetDefaults}
            className="p-1.5 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-zinc-200 border border-zinc-700 transition"
            title="Reset to official rules"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-cyan-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search rules, USRs, weapon traits, datasheets, or wargear..."
          className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-zinc-900 border border-zinc-800 focus:border-cyan-400 focus:outline-none text-xs text-zinc-100 placeholder:text-zinc-500 shadow-inner"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-200 text-xs"
          >
            Clear
          </button>
        )}
      </div>

      {/* Codex / Faction Selector */}
      {codices.length > 1 && (
        <div className="flex flex-col gap-2 p-2 bg-zinc-950/80 rounded-lg border border-zinc-800">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[11px] font-mono text-zinc-400 px-1 uppercase font-bold flex items-center gap-1.5 shrink-0">
              <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
              Active Codex:
            </span>
            <div className="flex items-center gap-1.5 flex-wrap">
              {codices.map((cdx, idx) => (
                <button
                  key={cdx.id}
                  onClick={() => setSelectedCodexIndex(idx)}
                  className={`px-3 py-1 rounded text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 ${
                    selectedCodexIndex === idx
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400 shadow-[0_0_10px_rgba(0,240,255,0.25)] font-bold'
                      : 'bg-zinc-900 text-zinc-400 hover:text-zinc-200 border border-zinc-800 hover:border-zinc-700'
                  }`}
                >
                  <span>{cdx.name || `Codex: ${cdx.faction}`}</span>
                  <span className="text-[10px] font-mono opacity-60">({cdx.units.length} units)</span>
                </button>
              ))}
            </div>
          </div>
          {(activeCodex?.description || activeCodex?.lore) && (
            <div className="pt-1.5 border-t border-zinc-800/70 text-[11px] text-zinc-300 leading-relaxed font-sans flex items-start gap-2">
              <span className="text-[9px] font-mono font-bold uppercase px-1.5 py-0.5 rounded bg-cyan-950/80 text-cyan-400 border border-cyan-800/60 shrink-0">
                {activeCodex.faction}
              </span>
              <p className="italic text-zinc-300">
                {activeCodex.description || activeCodex.lore}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Category Chips Filter */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs">
        {[
          { id: 'all', label: 'All References' },
          { id: 'core', label: 'Core System' },
          { id: 'usr', label: 'Universal Special Rules' },
          { id: 'weapon_usr', label: 'Weapon Traits' },
          { id: 'unit_types', label: 'Unit Types' },
          { id: 'missions', label: 'Battle Packs & Missions' },
          { id: 'codex_all', label: `${activeCodex.name} (All)` },
          { id: 'codex_allegiances', label: activeCodex.faction.includes('Necron') ? 'Dynastic Allegiances' : 'Allegiances' },
          { id: 'codex_units', label: 'Datasheets' },
          { id: 'codex_weapons', label: 'Armoury Weapons' },
          { id: 'codex_relics', label: 'Relics' },
          { id: 'codex_traits', label: 'Warlord Traits' },
          { id: 'codex_row', label: 'Rites of War' },
        ].map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-3 py-1.5 rounded font-semibold whitespace-nowrap transition cursor-pointer ${
              selectedCategory === cat.id
                ? 'bg-cyan-500 text-black font-extrabold shadow-[0_0_10px_rgba(0,240,255,0.4)]'
                : 'bg-zinc-900 text-zinc-400 hover:text-zinc-200 border border-zinc-800'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Quick Collapse / Expand Bar */}
      <div className="flex items-center justify-between text-[11px] text-zinc-400 px-1">
        <span>
          Showing filtered entries (matching keywords highlight in live view)
        </span>
        <div className="flex items-center gap-3">
          <button onClick={expandAll} className="hover:text-cyan-400 transition">
            Expand All
          </button>
          <span>|</span>
          <button onClick={collapseAll} className="hover:text-cyan-400 transition">
            Collapse All
          </button>
        </div>
      </div>

      {/* SECTION: CODEX DATASHEETS (When relevant) */}
      {filteredUnits.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-cyan-400 font-bold uppercase tracking-wider text-xs border-b border-zinc-800 pb-1">
            <Shield className="w-4 h-4" /> Codex Datasheets ({filteredUnits.length})
          </div>
          <div className="grid grid-cols-1 gap-3">
            {filteredUnits.map((unit) => {
              const isExpanded = expandedSections[unit.id] ?? (searchQuery.trim().length > 0);
              return (
                <div
                  key={unit.id}
                  className="bg-zinc-900 border border-zinc-800 rounded-lg overflow-hidden hover:border-cyan-500/40 transition shadow-sm"
                >
                  <div
                    onClick={() => toggleSection(unit.id, isExpanded)}
                    className="p-2.5 sm:p-3 bg-zinc-950/80 flex items-center justify-between gap-2 sm:gap-3 cursor-pointer border-b border-zinc-800/80 min-w-0 select-none hover:bg-zinc-900/60 transition"
                  >
                    <div className="flex items-center gap-2 sm:gap-2.5 min-w-0 flex-1">
                      <RuleBadge name={unit.role} variant="role" className="shrink-0" />
                      <h3
                        className="font-bold text-xs sm:text-sm text-zinc-100 truncate min-w-0"
                        title={unit.name}
                      >
                        {unit.name}
                      </h3>
                      <span className="text-xs font-mono font-bold text-amber-400 shrink-0 whitespace-nowrap">
                        {unit.points} pts
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 ml-1">
                      <span className="text-[11px] text-zinc-400 font-mono whitespace-nowrap">
                        {unit.unitType}
                      </span>
                      {isExpanded ? (
                        <ChevronDown className="w-4 h-4 text-zinc-400 shrink-0" />
                      ) : (
                        <ChevronRight className="w-4 h-4 text-zinc-400 shrink-0" />
                      )}
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="p-3.5 space-y-3 text-xs">
                      {/* Statlines Table */}
                      <div className="overflow-x-auto rounded border border-zinc-800 bg-zinc-950">
                        <table className="w-full text-center font-mono text-xs">
                          <thead className="bg-zinc-900 text-zinc-400 border-b border-zinc-800 text-[10px]">
                            <tr>
                              <th className="py-1 px-2 text-left">Model</th>
                              <th className="py-1 px-1.5">M</th>
                              <th className="py-1 px-1.5">WS</th>
                              <th className="py-1 px-1.5">BS</th>
                              <th className="py-1 px-1.5">S</th>
                              {Object.values(unit.stats)[0]?.T !== undefined ? (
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
                              <th className="py-1 px-1.5 text-amber-400">Inv</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-zinc-900 text-zinc-200">
                            {Object.entries(unit.stats).map(([mName, st]) => (
                              <tr key={mName}>
                                <td className="py-1 px-2 text-left font-sans text-cyan-300 font-medium">
                                  {mName}
                                </td>
                                <td className="py-1 px-1.5">{st.M}</td>
                                <td className="py-1 px-1.5">{st.WS}</td>
                                <td className="py-1 px-1.5">{st.BS}</td>
                                <td className="py-1 px-1.5">{st.S}</td>
                                {st.T !== undefined ? (
                                  <>
                                    <td className="py-1 px-1.5">{st.T}</td>
                                    <td className="py-1 px-1.5">{st.W}</td>
                                  </>
                                ) : (
                                  <>
                                    <td className="py-1 px-1.5">{st.Front}</td>
                                    <td className="py-1 px-1.5">{st.Side}</td>
                                    <td className="py-1 px-1.5">{st.Rear}</td>
                                  </>
                                )}
                                <td className="py-1 px-1.5">{st.A}</td>
                                <td className="py-1 px-1.5">{st.I}</td>
                                <td className="py-1 px-1.5">{st.Ld}</td>
                                <td className="py-1 px-1.5">{st.Sv || '-'}</td>
                                <td className="py-1 px-1.5 font-bold text-amber-400">{st.Inv || '-'}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      {/* Preselected Warlord Trait */}
                      {unit.presetWarlordTrait && (
                        <div className="bg-amber-950/30 border border-amber-800/70 rounded-lg p-2.5 flex items-center justify-between gap-2 flex-wrap">
                          <div className="flex items-center gap-2">
                            <Crown className="w-4 h-4 text-amber-400 shrink-0" />
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-300">
                              Preselected Warlord Trait:
                            </span>
                          </div>
                          <RuleBadge name={unit.presetWarlordTrait} variant="rule" />
                        </div>
                      )}

                      {/* Wargear & Rules */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                        <div className="bg-zinc-950 p-2.5 rounded border border-zinc-800">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400 block mb-1">
                            Default Wargear
                          </span>
                          <div className="flex flex-wrap gap-1">
                            {getUnitWargearWithCounts(unit, unit.modelsCount).map((item, i) => (
                              <RuleBadge key={i} name={item.name} count={item.count} variant="wargear" />
                            ))}
                          </div>
                        </div>

                        <div className="bg-zinc-950 p-2.5 rounded border border-zinc-800">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400 block mb-1">
                            Special Rules
                          </span>
                          <div className="flex flex-wrap gap-1">
                            {unit.specialRules.map((r, i) => (
                              <RuleBadge key={i} name={r} variant="rule" />
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Options / Upgrades */}
                      {unit.options.length > 0 && (
                        <div className="bg-zinc-950 p-2.5 rounded border border-zinc-800">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 block mb-1">
                            Unit Upgrades &amp; Options
                          </span>
                          <ul className="space-y-1 text-zinc-300">
                            {unit.options.map((opt) => (
                              <li key={opt.id} className="flex justify-between items-center text-[11px]">
                                <div className="flex items-center gap-1.5">
                                  <RuleBadge name={opt.name} variant="upgrade" triggerIconOnly={true} />
                                  <span>• {opt.name}</span>
                                </div>
                                <span className="font-mono text-amber-400 font-bold ml-2">
                                  +{opt.cost}pts
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Keywords */}
                      <div className="flex items-center gap-1.5 flex-wrap pt-1 border-t border-zinc-800/80">
                        <span className="text-[10px] text-zinc-500 uppercase font-mono">
                          Keywords:
                        </span>
                        {unit.keywords.map((kw, i) => (
                          <span
                            key={i}
                            className="text-[10px] font-bold text-rose-400 bg-rose-950/40 px-1.5 py-0.5 rounded border border-rose-900/40"
                          >
                            {kw}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SECTION: CODEX WEAPONS */}
      {filteredWeapons.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-cyan-400 font-bold uppercase tracking-wider text-xs border-b border-zinc-800 pb-1">
            <Crosshair className="w-4 h-4" /> Codex Weapons &amp; Profiles ({filteredWeapons.length})
          </div>
          <div className="overflow-x-auto rounded border border-zinc-800 bg-zinc-900">
            <table className="w-full text-xs text-left">
              <thead className="bg-zinc-950 text-zinc-400 text-[10px] uppercase font-mono border-b border-zinc-800">
                <tr>
                  <th className="py-2 px-3">Weapon Name</th>
                  <th className="py-2 px-2">Group</th>
                  <th className="py-2 px-2">Type</th>
                  <th className="py-2 px-2">Range</th>
                  <th className="py-2 px-2">Str</th>
                  <th className="py-2 px-2">AP</th>
                  <th className="py-2 px-3">Special Rules</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800 font-mono text-zinc-200">
                {filteredWeapons.map(({ group, weapon }, idx) => (
                  <tr key={idx} className="hover:bg-zinc-800/50 transition">
                    <td className="py-2 px-3 font-sans font-bold text-cyan-300">
                      {weapon.name}
                    </td>
                    <td className="py-2 px-2 text-zinc-400 text-[11px] font-sans">
                      {group}
                    </td>
                    <td className="py-2 px-2">{weapon.type}</td>
                    <td className="py-2 px-2">{weapon.range}</td>
                    <td className="py-2 px-2">{weapon.strength}</td>
                    <td className="py-2 px-2">{weapon.ap}</td>
                    <td className="py-2 px-3 font-sans text-[11px]">
                      {weapon.rules && weapon.rules.length > 0 ? (
                        <div className="flex flex-wrap gap-1">
                          {weapon.rules.map((r, rIdx) => (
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
      )}

      {/* SECTION: CODEX ALLEGICES / DYNASTIES */}
      {(selectedCategory === 'all' || selectedCategory === 'codex_all' || selectedCategory === 'codex_allegiances') && (
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-cyan-400 font-bold uppercase tracking-wider text-xs border-b border-zinc-800 pb-1">
            <Sparkles className="w-4 h-4" /> {activeCodex.faction.includes('Necron') ? 'Dynastic Allegiances' : 'Sub-faction Allegiances'} ({activeCodex.allegiances.length})
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            {activeCodex.allegiances
              .filter((alg) => {
                if (!searchQuery) return true;
                const q = searchQuery.toLowerCase();
                const entry = RuleGlossaryService.getEntry(alg);
                return alg.toLowerCase().includes(q) || entry.summary.toLowerCase().includes(q) || (entry.detail && entry.detail.toLowerCase().includes(q));
              })
              .map((alg) => {
                const glossaryEntry = RuleGlossaryService.getEntry(alg);
                return (
                  <div
                    key={alg}
                    className="bg-zinc-900 border border-zinc-800 rounded-lg p-3.5 space-y-2 hover:border-cyan-500/40 transition"
                  >
                    <div className="flex items-center justify-between pb-1.5 border-b border-zinc-800">
                      <h4 className="font-bold text-sm text-cyan-300">{alg}</h4>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-800 text-zinc-300 border border-zinc-700">
                        Allegiance Rules
                      </span>
                    </div>
                    <p className="text-zinc-200 whitespace-pre-line leading-relaxed font-sans">
                      {glossaryEntry.summary}
                    </p>
                    {glossaryEntry.detail && (
                      <div className="text-zinc-400 text-[11px] italic pt-1 border-t border-zinc-800/80">
                        {glossaryEntry.detail}
                      </div>
                    )}
                  </div>
                );
              })}
          </div>
        </div>
      )}

      {/* SECTION: CODEX RITES OF WAR */}
      {(selectedCategory === 'all' || selectedCategory === 'codex_all' || selectedCategory === 'codex_row') && (
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-cyan-400 font-bold uppercase tracking-wider text-xs border-b border-zinc-800 pb-1">
            <Sparkles className="w-4 h-4" /> Rites of War ({activeCodex.ritesOfWar.length})
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {activeCodex.ritesOfWar.map((row, rIdx) => (
              <div
                key={row.id || row.name || `row-${rIdx}`}
                className="bg-zinc-900 border border-zinc-800 rounded-lg p-3.5 space-y-2 hover:border-cyan-500/40 transition"
              >
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-sm text-cyan-300">{row.name}</h4>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-800 text-zinc-300">
                    Rite of War
                  </span>
                </div>
                <p className="text-xs text-zinc-400 italic">{row.lore}</p>
                <div className="space-y-1.5 pt-1 text-xs">
                  <div className="bg-rose-950/30 p-2 rounded border border-rose-900/40">
                    <span className="text-[10px] font-bold uppercase text-rose-400 block">
                      Restrictions:
                    </span>
                    <ul className="text-zinc-300 space-y-0.5 mt-0.5">
                      {row.restrictions.map((r, i) => (
                        <li key={i}>• {r}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-emerald-950/30 p-2 rounded border border-emerald-900/40">
                    <span className="text-[10px] font-bold uppercase text-emerald-400 block">
                      Benefits:
                    </span>
                    <ul className="text-zinc-200 space-y-0.5 mt-0.5">
                      {row.benefits.map((b, i) => (
                        <li key={i}>• {b}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION: CODEX RELICS */}
      {(selectedCategory === 'all' || selectedCategory === 'codex_all' || selectedCategory === 'codex_relics') && (
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-cyan-400 font-bold uppercase tracking-wider text-xs border-b border-zinc-800 pb-1">
            <Zap className="w-4 h-4" /> Codex Relics ({activeCodex.relics.length})
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            {activeCodex.relics.map((relic, idx) => (
              <div
                key={idx}
                className="bg-zinc-900 border border-zinc-800 rounded-lg p-3 space-y-1.5 hover:border-cyan-500/40 transition"
              >
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-zinc-100">{relic.name}</h4>
                  <span className="font-mono font-bold text-amber-400">+{relic.cost}pts</span>
                </div>
                <p className="text-zinc-300 leading-relaxed">{relic.description}</p>
                {relic.weapon && (
                  <div className="bg-zinc-950 p-2 rounded border border-zinc-800 font-mono text-[11px] text-cyan-300">
                    Profile: {relic.weapon.type} | R: {relic.weapon.range} | S: {relic.weapon.strength} | AP: {relic.weapon.ap}
                    {relic.weapon.rules && (
                      <div className="text-amber-300 font-sans mt-0.5">Rules: {relic.weapon.rules.join(', ')}</div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION: BATTLE PACKS & MISSIONS */}
      {(selectedCategory === 'all' || selectedCategory === 'missions') && (
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2 border-b border-zinc-800 pb-2">
            <div className="flex items-center gap-2 text-cyan-400 font-bold uppercase tracking-wider text-xs">
              <FileText className="w-4 h-4" /> The Long War Battle Packs ({battlePacks.length})
            </div>
            <span className="text-[11px] text-zinc-400">
              Select a battle pack to view detachment force org, missions &amp; rules
            </span>
          </div>

          {/* Battle Pack Selector Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
            {battlePacks.map((bp) => {
              const isSelected = bp.id === currentBattlePack?.id;
              return (
                <button
                  key={bp.id}
                  onClick={() => {
                    setSelectedBattlePackId(bp.id);
                    setRolledWeather(null);
                    setRolledHazard(null);
                    setDrawnMaelstromObj(null);
                  }}
                  className={`p-2.5 rounded-lg text-left transition border cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'bg-zinc-800 border-cyan-400 text-white shadow-[0_0_12px_rgba(0,240,255,0.25)]'
                      : 'bg-zinc-900/80 border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700'
                  }`}
                >
                  <div className="font-bold text-xs leading-tight mb-1">{bp.name}</div>
                  <div className="flex items-center justify-between text-[10px] text-zinc-400">
                    <span className="font-mono text-cyan-400">{bp.missions.length} Missions</span>
                    <span className="text-zinc-500 font-mono">{bp.version}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Battle Pack Header & Overview */}
          {currentBattlePack && (
            <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-zinc-800/80 pb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-base font-bold text-zinc-100">{currentBattlePack.name}</h2>
                    <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-mono text-[10px] border border-cyan-500/40">
                      {currentBattlePack.version}
                    </span>
                  </div>
                  {currentBattlePack.description && (
                    <p className="text-xs text-zinc-400 italic mt-1 leading-relaxed">
                      {currentBattlePack.description}
                    </p>
                  )}
                </div>

                {/* Points Tiers */}
                <div className="flex items-center gap-2 flex-wrap">
                  {currentBattlePack.pointsTiers.map((tier) => (
                    <div
                      key={tier.size}
                      className="px-2.5 py-1 rounded bg-zinc-950 border border-zinc-800 text-[11px]"
                    >
                      <span className="text-zinc-400 font-medium">{tier.size}: </span>
                      <span className="text-cyan-400 font-mono font-bold">{tier.points} pts</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Force Organization & Detachment Info */}
              {currentBattlePack.forceOrg && (
                <div className="space-y-1.5 text-xs">
                  <div className="text-[11px] font-bold text-zinc-300 uppercase tracking-wider flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-cyan-400" /> Detachment Force Organization
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {Object.entries(currentBattlePack.forceOrg).map(([detKey, slots]) => (
                      <div key={detKey} className="bg-zinc-950 p-2.5 rounded border border-zinc-800/80 text-[11px]">
                        <span className="font-bold text-zinc-200 capitalize block mb-1">
                          {detKey} Detachment
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {Object.entries(slots).map(([role, conf]) => (
                            <span
                              key={role}
                              className={`px-1.5 py-0.5 rounded text-[10px] font-mono border ${
                                conf.compulsory > 0
                                  ? 'bg-cyan-950 text-cyan-200 border-cyan-600/50 font-bold'
                                  : 'bg-zinc-900 text-zinc-400 border-zinc-800'
                              }`}
                            >
                              {conf.label || role}: {conf.compulsory > 0 ? `${conf.compulsory}+` : `${conf.min}-${conf.max}`}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Interactive Tool: Weather Table (Crusade & Shadow War) */}
              {currentBattlePack.weatherTable && currentBattlePack.weatherTable.length > 0 && (
                <div className="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-zinc-200 flex items-center gap-1.5">
                      <Compass className="w-3.5 h-3.5 text-amber-400" /> Weather Pattern Generator (D6 Table)
                    </span>
                    <button
                      onClick={() => {
                        const roll = Math.floor(Math.random() * currentBattlePack.weatherTable!.length);
                        setRolledWeather(currentBattlePack.weatherTable![roll]);
                      }}
                      className="px-2.5 py-1 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30 text-[11px] font-bold flex items-center gap-1.5 transition cursor-pointer"
                    >
                      <Dices className="w-3.5 h-3.5" /> Roll Weather (D6)
                    </button>
                  </div>

                  {rolledWeather && (
                    <div className="p-2 rounded bg-amber-500/10 border border-amber-500/30 text-[11px]">
                      <strong className="text-amber-300">Rolled Result [{rolledWeather.roll}]: {rolledWeather.name}</strong>
                      <p className="text-zinc-300 mt-0.5">{rolledWeather.description}</p>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1.5 text-[11px]">
                    {currentBattlePack.weatherTable.map((w) => (
                      <div
                        key={w.roll}
                        className={`p-2 rounded border ${
                          rolledWeather?.roll === w.roll
                            ? 'bg-amber-500/20 border-amber-400 text-white font-medium'
                            : 'bg-zinc-900/60 border-zinc-800/80 text-zinc-400'
                        }`}
                      >
                        <span className="font-mono font-bold text-amber-400">[{w.roll}] </span>
                        <strong className="text-zinc-200">{w.name}: </strong>
                        <span>{w.description}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Interactive Tool: Hazardous Environment (Void War) */}
              {currentBattlePack.environmentalEffects && currentBattlePack.environmentalEffects.length > 0 && (
                <div className="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-zinc-200 flex items-center gap-1.5">
                      <Flame className="w-3.5 h-3.5 text-red-400" /> Hazardous Environment Hazards (D4 Table)
                    </span>
                    <button
                      onClick={() => {
                        const roll = Math.floor(Math.random() * currentBattlePack.environmentalEffects!.length);
                        setRolledHazard(currentBattlePack.environmentalEffects![roll]);
                      }}
                      className="px-2.5 py-1 rounded bg-red-500/20 text-red-300 border border-red-500/40 hover:bg-red-500/30 text-[11px] font-bold flex items-center gap-1.5 transition cursor-pointer"
                    >
                      <Dices className="w-3.5 h-3.5" /> Roll Hazard (D4)
                    </button>
                  </div>

                  {rolledHazard && (
                    <div className="p-2 rounded bg-red-500/10 border border-red-500/30 text-[11px]">
                      <strong className="text-red-300">Rolled Hazard [{rolledHazard.roll}]: {rolledHazard.name}</strong>
                      <p className="text-zinc-300 mt-0.5">{rolledHazard.description}</p>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px]">
                    {currentBattlePack.environmentalEffects.map((h) => (
                      <div
                        key={h.roll}
                        className={`p-2 rounded border ${
                          rolledHazard?.roll === h.roll
                            ? 'bg-red-500/20 border-red-400 text-white font-medium'
                            : 'bg-zinc-900/60 border-zinc-800/80 text-zinc-400'
                        }`}
                      >
                        <span className="font-mono font-bold text-red-400">[{h.roll}] </span>
                        <strong className="text-zinc-200">{h.name}: </strong>
                        <span>{h.description}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Interactive Tool: Variable Primary Objectives (Maelstrom of War) */}
              {currentBattlePack.variableObjectives && currentBattlePack.variableObjectives.length > 0 && (
                <div className="bg-zinc-950 p-3 rounded-lg border border-zinc-800 space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-zinc-200 flex items-center gap-1.5">
                      <Swords className="w-3.5 h-3.5 text-purple-400" /> Variable Tactical Objectives (D66 Deck)
                    </span>
                    <button
                      onClick={() => {
                        const roll = Math.floor(Math.random() * currentBattlePack.variableObjectives!.length);
                        setDrawnMaelstromObj(currentBattlePack.variableObjectives![roll]);
                      }}
                      className="px-2.5 py-1 rounded bg-purple-500/20 text-purple-300 border border-purple-500/40 hover:bg-purple-500/30 text-[11px] font-bold flex items-center gap-1.5 transition cursor-pointer"
                    >
                      <Dices className="w-3.5 h-3.5" /> Draw / Roll D66 Objective
                    </button>
                  </div>

                  {drawnMaelstromObj && (
                    <div className="p-3 rounded bg-purple-950/40 border border-purple-500/40 text-xs space-y-1">
                      <div className="flex items-center justify-between">
                        <strong className="text-purple-300 font-bold text-sm">
                          [{drawnMaelstromObj.roll}] {drawnMaelstromObj.name}
                        </strong>
                        <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-200 text-[10px] font-mono">
                          Active Tactical Objective
                        </span>
                      </div>
                      <p className="text-zinc-200">{drawnMaelstromObj.condition}</p>
                    </div>
                  )}

                  <div className="max-h-48 overflow-y-auto space-y-1 pr-1 border border-zinc-800/80 rounded p-1.5 bg-zinc-900/40">
                    {currentBattlePack.variableObjectives.map((obj, i) => (
                      <div
                        key={i}
                        className={`p-1.5 rounded flex items-start gap-2 text-[11px] ${
                          drawnMaelstromObj?.roll === obj.roll
                            ? 'bg-purple-500/20 border border-purple-500/40 text-white'
                            : 'text-zinc-400'
                        }`}
                      >
                        <span className="font-mono font-bold text-purple-400 shrink-0">[{obj.roll}]</span>
                        <div>
                          <strong className="text-zinc-200">{obj.name}: </strong>
                          <span>{obj.condition}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Special Rules & Secondary Objectives */}
              {((currentBattlePack.missionSpecialRules && currentBattlePack.missionSpecialRules.length > 0) ||
                (currentBattlePack.secondaryObjectives && currentBattlePack.secondaryObjectives.length > 0)) && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  {currentBattlePack.missionSpecialRules && currentBattlePack.missionSpecialRules.length > 0 && (
                    <div className="bg-zinc-950 p-3 rounded-lg border border-zinc-800/80 space-y-2">
                      <span className="font-bold text-zinc-300 uppercase font-mono text-[11px] block">
                        Pack Special Rules
                      </span>
                      <div className="space-y-1.5 text-[11px]">
                        {currentBattlePack.missionSpecialRules.map((sr, idx) => (
                          <div key={idx} className="border-l-2 border-cyan-500/50 pl-2">
                            <strong className="text-cyan-300 block">{sr.name}</strong>
                            <p className="text-zinc-400 leading-snug">{sr.rules}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {currentBattlePack.secondaryObjectives && currentBattlePack.secondaryObjectives.length > 0 && (
                    <div className="bg-zinc-950 p-3 rounded-lg border border-zinc-800/80 space-y-2">
                      <span className="font-bold text-zinc-300 uppercase font-mono text-[11px] block">
                        {currentBattlePack.id === 'bp-war-games'
                          ? `War Games Secondary Objectives (${currentBattlePack.secondaryObjectives.length} - Choose 2 for your Opponent)`
                          : currentBattlePack.fixedSecondaries
                          ? `Fixed Secondary Objectives (${currentBattlePack.secondaryObjectives.length} - Active for all players)`
                          : `Crusade Secondary Objectives (${currentBattlePack.secondaryObjectives.length} - Choose 2 for yourself)`}
                      </span>

                      {currentBattlePack.id === 'bp-war-games' && (
                        <div className="p-2 rounded bg-amber-500/10 border border-amber-500/30 text-[11px] text-amber-300 leading-snug">
                          <strong>Opponent Assignment:</strong> Each player selects 2 Secondary Objectives <em>for their opponent</em> before the beginning of the game, after determining the mission.
                        </div>
                      )}
                      <div className="max-h-40 overflow-y-auto space-y-1.5 text-[11px] pr-1">
                        {currentBattlePack.secondaryObjectives.map((so, idx) => (
                          <div key={idx} className="border-l-2 border-emerald-500/50 pl-2">
                            <strong className="text-emerald-300 block">{so.name}</strong>
                            <p className="text-zinc-400 leading-snug">{so.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Missions List */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-cyan-400 font-bold uppercase tracking-wider text-xs border-b border-zinc-800 pb-1">
              <FileText className="w-4 h-4" /> {currentBattlePack?.name} Missions ({currentBattlePack?.missions.length || 0})
            </div>
            <div className="grid grid-cols-1 gap-3">
              {currentBattlePack?.missions.map((m) => {
                const isExpanded = expandedSections[`mission-${m.id}`] ?? false;
                return (
                  <div
                    key={m.id}
                    className="bg-zinc-900 border border-zinc-800 rounded-lg overflow-hidden hover:border-cyan-500/40 transition"
                  >
                    <div
                      onClick={() => toggleSection(`mission-${m.id}`)}
                      className="p-3 bg-zinc-950 flex items-center justify-between cursor-pointer border-b border-zinc-800"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-mono font-bold text-xs flex items-center justify-center">
                          {m.number}
                        </span>
                        <h3 className="font-bold text-sm text-zinc-100">{m.name}</h3>
                      </div>
                      <div className="flex items-center gap-2">
                        {m.specialRules?.map((sr, i) => (
                          <span
                            key={i}
                            className="hidden sm:inline-block px-1.5 py-0.5 rounded text-[10px] font-mono bg-zinc-900 text-zinc-400 border border-zinc-800"
                          >
                            {sr}
                          </span>
                        ))}
                        {isExpanded ? (
                          <ChevronDown className="w-4 h-4 text-zinc-400" />
                        ) : (
                          <ChevronRight className="w-4 h-4 text-zinc-400" />
                        )}
                      </div>
                    </div>

                    {isExpanded && (
                      <div className="p-3.5 space-y-2.5 text-xs">
                        <p className="text-zinc-400 italic">&quot;{m.fluff}&quot;</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-zinc-300">
                          <div className="bg-zinc-950 p-2.5 rounded border border-zinc-800">
                            <strong className="text-cyan-400 block mb-1">Deployment:</strong>
                            <p>{m.deployment}</p>
                            <p className="mt-1 text-zinc-400">{m.attackerDefender}</p>
                          </div>
                          <div className="bg-zinc-950 p-2.5 rounded border border-zinc-800">
                            <strong className="text-cyan-400 block mb-1">Victory Conditions:</strong>
                            <ul className="space-y-1">
                              {m.victoryConditions.map((v, i) => (
                                <li key={i}>• {v}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                        <div className="bg-zinc-950 p-2 rounded border border-zinc-800 text-[11px] text-zinc-400">
                          <strong className="text-zinc-200">Layout: </strong>
                          {m.layoutDescription}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* SECTION: CORE RULES & SPECIAL RULES */}
      {filteredCoreRules.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-cyan-400 font-bold uppercase tracking-wider text-xs border-b border-zinc-800 pb-1">
            <BookOpen className="w-4 h-4" /> Core Rules Reference ({filteredCoreRules.length})
          </div>

          <div className="space-y-3">
            {filteredCoreRules.map((sec) => {
              const isExpanded = expandedSections[sec.id] ?? true;
              return (
                <div
                  key={sec.id}
                  className="bg-zinc-900 border border-zinc-800 rounded-lg overflow-hidden hover:border-cyan-500/40 transition"
                >
                  <div
                    onClick={() => toggleSection(sec.id)}
                    className="p-3 bg-zinc-950 flex items-center justify-between cursor-pointer border-b border-zinc-800"
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-xs text-cyan-400">
                        {sec.code}
                      </span>
                      <h3 className="font-bold text-sm text-zinc-100">{sec.title}</h3>
                    </div>
                    {isExpanded ? (
                      <ChevronDown className="w-4 h-4 text-zinc-400" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-zinc-400" />
                    )}
                  </div>

                  {isExpanded && (
                    <div className="p-3.5 space-y-3 text-xs leading-relaxed text-zinc-300">
                      <p>{sec.content}</p>

                      {sec.subsections && sec.subsections.length > 0 && (
                        <div className="space-y-2 mt-2 pt-2 border-t border-zinc-800">
                          {sec.subsections.map((sub, sIdx) => (
                            <div
                              key={sIdx}
                              className="p-2.5 rounded bg-zinc-950 border border-zinc-800 hover:border-zinc-700 transition"
                            >
                              <div className="font-bold text-zinc-200 flex items-center justify-between mb-1">
                                <span className="text-cyan-300">{sub.title}</span>
                                <span className="text-[10px] font-mono text-zinc-500">
                                  {sub.code}
                                </span>
                              </div>
                              <p className="text-zinc-300 whitespace-pre-line">{sub.content}</p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
