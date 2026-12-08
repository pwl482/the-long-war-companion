import React, { useState, useEffect } from 'react';
import { 
  Trophy, 
  RotateCcw, 
  Plus, 
  Minus, 
  CloudRain, 
  Moon, 
  Sun, 
  BookOpen, 
  Swords, 
  Settings, 
  Target, 
  Shield,
  CheckCircle,
  HelpCircle,
  Flame,
  Compass,
  Dices,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  Radio,
  FileText,
  Layers,
  Sparkles
} from 'lucide-react';
import { BattlePack, Mission, CodexData } from '../types/rules';
import { ArmyList, sortArmyUnitsByRole } from '../types/army';
import { GameState, GameUnitStatus, PlayerGameState } from '../types/game';
import { StorageService } from '../services/storage';

interface GameTrackerTabProps {
  battlePacks: BattlePack[];
  codices: CodexData[];
  armyLists: ArmyList[];
  onSwitchToTab: (tab: 'rules' | 'builder' | 'tracker' | 'flow') => void;
  onViewArmyListInBuilder?: (armyId: string) => void;
  initialArmyToLoad?: ArmyList | null;
}

export const GameTrackerTab: React.FC<GameTrackerTabProps> = ({
  battlePacks,
  codices,
  armyLists,
  onSwitchToTab,
  onViewArmyListInBuilder,
  initialArmyToLoad,
}) => {
  const defaultPack = battlePacks[0];

  const createInitialGame = (): GameState => {
    return {
      id: `game-${Date.now()}`,
      title: 'Crusade Engagement',
      battlePackId: defaultPack?.id || 'bp-crusade',
      missionId: defaultPack?.missions[0]?.id || 'mis-1',
      round: 1,
      activePlayerIndex: 0,
      phase: 'Movement',
      nightFightingActive: false,
      nightFightingPhase: 'Day',
      players: [
        {
          name: 'Player 1',
          faction: 'Primary Force',
          primaryScore: 0,
          secondaryScores: {
            'Decapitating Strike': 0,
            'Break the Line': 0,
          },
          selectedSecondaries: ['Decapitating Strike', 'Break the Line'],
          painTokenBank: 0,
          units: [],
        },
        {
          name: 'Player 2',
          faction: 'Opponent',
          primaryScore: 0,
          secondaryScores: {
            'Give no Ground': 0,
            'Priority Survival': 0,
          },
          selectedSecondaries: ['Give no Ground', 'Priority Survival'],
          painTokenBank: 0,
          units: [],
        },
      ],
      combatLog: [],
    };
  };

  const [gameState, setGameState] = useState<GameState>(() => {
    return StorageService.getGameState() || createInitialGame();
  });

  // Split into two subtabs: 'parameters' (setup) vs 'scoring' (live tracker)
  const [subTab, setSubTab] = useState<'scoring' | 'parameters'>('scoring');

  // Persist game state
  useEffect(() => {
    StorageService.saveGameState(gameState);
  }, [gameState]);

  // Load initial army if passed
  useEffect(() => {
    if (initialArmyToLoad) {
      loadArmyIntoPlayer(0, initialArmyToLoad);
    }
  }, [initialArmyToLoad]);

  const [isRulesDrawerOpen, setIsRulesDrawerOpen] = useState(false);
  const [drawnMaelstromObj, setDrawnMaelstromObj] = useState<{ roll: string | number; name: string; condition: string } | null>(null);

  const activePack =
    battlePacks.find((p) => p.id === gameState.battlePackId) || battlePacks[0];
  const activeMission =
    activePack?.missions.find((m) => m.id === gameState.missionId) || activePack?.missions[0];

  // Resolve all active rules for the current pack and mission
  const activeMissionRules = React.useMemo(() => {
    if (!activePack) return [];
    const list: Array<{ name: string; description: string }> = [];

    // 1. Mission-specific special rules
    if (activeMission?.specialRules) {
      activeMission.specialRules.forEach((ruleName) => {
        const found = activePack.missionSpecialRules?.find(
          (r) => r.name.toLowerCase() === ruleName.toLowerCase()
        );
        list.push({
          name: ruleName,
          description: found?.rules || 'Mission special rule active for this battle scenario.',
        });
      });
    }

    // 2. Pack-wide special rules not already included
    (activePack.missionSpecialRules || []).forEach((pr) => {
      if (!list.some((item) => item.name.toLowerCase() === pr.name.toLowerCase())) {
        list.push({
          name: pr.name,
          description: pr.rules,
        });
      }
    });

    return list;
  }, [activePack, activeMission]);

  const updatePlayer = (playerIdx: 0 | 1, updates: Partial<PlayerGameState>) => {
    const nextPlayers = [...gameState.players] as [PlayerGameState, PlayerGameState];
    nextPlayers[playerIdx] = { ...nextPlayers[playerIdx], ...updates };
    setGameState({ ...gameState, players: nextPlayers });
  };

  const resetGame = () => {
    if (confirm('Reset match parameters, scores, and unit tracker data?')) {
      const fresh = createInitialGame();
      setGameState(fresh);
      StorageService.saveGameState(fresh);
    }
  };

  // Roll Weather or Environmental Hazard based on Active Pack
  const handleRollWeather = () => {
    if (activePack?.environmentalEffects && activePack.environmentalEffects.length > 0) {
      const roll = Math.floor(Math.random() * activePack.environmentalEffects.length) + 1;
      const h = activePack.environmentalEffects.find((item) => Number(item.roll) === roll) || activePack.environmentalEffects[0];
      if (h) {
        setGameState({
          ...gameState,
          activeWeather: { roll: typeof h.roll === 'number' ? h.roll : parseInt(String(h.roll), 10) || 1, name: `[Hazard] ${h.name}`, description: h.description },
        });
      }
      return;
    }

    const table = activePack?.weatherTable || battlePacks[0]?.weatherTable;
    if (table && table.length > 0) {
      const roll = Math.floor(Math.random() * table.length) + 1;
      const w = table.find((item) => Number(item.roll) === roll) || table[0];
      if (w) {
        setGameState({
          ...gameState,
          activeWeather: { roll: typeof w.roll === 'number' ? w.roll : parseInt(String(w.roll), 10) || 1, name: w.name, description: w.description },
        });
      }
    }
  };

  // Roll Night Fighting
  const handleRollNightFighting = () => {
    const d1 = Math.floor(Math.random() * 6) + 1;
    const d2 = Math.floor(Math.random() * 6) + 1;
    const total = d1 + d2;
    let phase: 'Dawn' | 'Day' | 'Dusk' = 'Day';
    if (total <= 4) phase = 'Dawn';
    else if (total >= 10) phase = 'Dusk';

    const isActiveNow =
      (phase === 'Dawn' && (gameState.round === 1 || gameState.round === 2)) ||
      (phase === 'Dusk' && (gameState.round === 4 || gameState.round === 5));

    setGameState({
      ...gameState,
      nightFightingPhase: phase,
      nightFightingActive: isActiveNow,
    });
  };

  // Load an army list into player's live roster
  const loadArmyIntoPlayer = (playerIdx: 0 | 1, army: ArmyList) => {
    const codex = codices.find((c) => c.faction === army.primaryFaction) || codices[0];
    const liveUnits: GameUnitStatus[] = [];

    army.detachments.forEach((det) => {
      sortArmyUnitsByRole(det.units).forEach((u) => {
        const def = codex.units.find((d) => d.id === u.unitDefId);
        const stats = def ? Object.values(def.stats)[0] : null;
        liveUnits.push({
          unitInstanceId: u.id,
          name: def?.name || u.customName || 'Unit',
          role: u.role,
          totalModels: u.modelsCount || 1,
          modelsLost: 0,
          woundsLost: 0,
          maxWounds: stats?.W || (stats?.Front ? 3 : 1),
          isSlain: false,
          isPinned: false,
          isShaken: false,
          isImmobilized: false,
          isWeaponDestroyed: false,
          painTokensAllocated: 0,
        });
      });
    });

    updatePlayer(playerIdx, {
      name: `${army.name}`,
      armyListId: army.id,
      faction: army.primaryFaction,
      units: liveUnits,
    });
  };

  const updateUnitStatus = (playerIdx: 0 | 1, unitId: string, updates: Partial<GameUnitStatus>) => {
    const p = gameState.players[playerIdx];
    const nextUnits = p.units.map((u) => (u.unitInstanceId === unitId ? { ...u, ...updates } : u));
    updatePlayer(playerIdx, { units: nextUnits });
  };

  const getPlayerTotalVP = (player: PlayerGameState) => {
    let secondaryTotal = 0;
    if (activePack?.id === 'bp-crusade' || activePack?.id === 'bp-war-games') {
      player.selectedSecondaries.forEach((s) => {
        secondaryTotal += player.secondaryScores[s] || 0;
      });
    } else if (activePack?.id === 'bp-maelstrom') {
      const fixedNames = ['Decapitating Strike', 'First Blood', 'Break the Line'];
      fixedNames.forEach((s) => {
        secondaryTotal += player.secondaryScores[s] || 0;
      });
    }
    return player.primaryScore + secondaryTotal;
  };

  return (
    <div className="space-y-5 pb-28">
      {/* SUBTAB SWITCHER (Game Parameters vs Score & Turn Tracker) */}
      <div className="flex items-center justify-between border-b border-zinc-800 pb-2 flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setSubTab('scoring')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition cursor-pointer flex items-center gap-1.5 ${
              subTab === 'scoring'
                ? 'bg-cyan-500 text-black shadow-[0_0_10px_rgba(0,240,255,0.4)]'
                : 'bg-zinc-900 text-zinc-400 hover:text-zinc-200 border border-zinc-800'
            }`}
          >
            <Trophy className="w-3.5 h-3.5" />
            <span>Score &amp; Turn Tracker</span>
          </button>

          <button
            onClick={() => setSubTab('parameters')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition cursor-pointer flex items-center gap-1.5 ${
              subTab === 'parameters'
                ? 'bg-cyan-500 text-black shadow-[0_0_10px_rgba(0,240,255,0.4)]'
                : 'bg-zinc-900 text-zinc-400 hover:text-zinc-200 border border-zinc-800'
            }`}
          >
            <Settings className="w-3.5 h-3.5" />
            <span>Game Parameters &amp; Mission</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onSwitchToTab('flow')}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-zinc-900 hover:bg-zinc-800 text-cyan-300 border border-zinc-800 text-xs font-semibold transition cursor-pointer"
          >
            <Swords className="w-3.5 h-3.5" />
            <span>Battle Flow</span>
          </button>
          <button
            onClick={() => onSwitchToTab('rules')}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800 text-xs font-semibold transition cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
            <span>Rules</span>
          </button>
          <button
            onClick={resetGame}
            className="p-1.5 rounded bg-zinc-900 hover:bg-rose-950 text-zinc-400 hover:text-rose-400 border border-zinc-800 transition cursor-pointer"
            title="Reset match data"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* SUBTAB 1: SCORE & TURN TRACKER (Pure In-Game Focus) */}
      {subTab === 'scoring' && (
        <div className="space-y-4">
          {/* ACTIVE MISSION & ENVIRONMENTAL CONDITIONS BAR */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-3 space-y-2.5 shadow-md">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40">
                  {activePack?.name}
                </span>
                <span className="font-bold text-sm text-zinc-100 flex items-center gap-1.5">
                  <Swords className="w-4 h-4 text-cyan-400" />
                  {activeMission ? `Mission ${activeMission.number}: ${activeMission.name}` : 'Mission Overview'}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsRulesDrawerOpen(!isRulesDrawerOpen)}
                  className="px-2.5 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700 text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Mission Rules ({activeMissionRules.length})</span>
                  {isRulesDrawerOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            {/* Environmental & Hazard Condition Quick-Status Row */}
            <div className="flex items-center gap-2 flex-wrap text-xs pt-1 border-t border-zinc-800/80">
              {/* Hazard (Void War) */}
              {activePack?.environmentalEffects && activePack.environmentalEffects.length > 0 ? (
                <div className="flex items-center gap-1.5 bg-red-950/40 border border-red-500/40 px-2 py-1 rounded-md text-[11px]">
                  <Flame className="w-3.5 h-3.5 text-red-400 shrink-0" />
                  <span className="text-zinc-300">
                    <strong className="text-red-300">Hazard: </strong>
                    {gameState.activeWeather?.name || 'Standard Compartment'}
                  </span>
                  <button
                    onClick={handleRollWeather}
                    className="ml-1 px-1.5 py-0.5 rounded bg-red-500/20 hover:bg-red-500/30 text-red-200 text-[10px] font-bold font-mono transition cursor-pointer"
                    title="Roll D4 Hazardous Environment"
                  >
                    <Dices className="w-3 h-3 inline mr-0.5" />
                    Roll D4
                  </button>
                </div>
              ) : activePack?.weatherTable && activePack.weatherTable.length > 0 ? (
                <div className="flex items-center gap-1.5 bg-blue-950/40 border border-blue-500/40 px-2 py-1 rounded-md text-[11px]">
                  <CloudRain className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span className="text-zinc-300">
                    <strong className="text-cyan-300">Weather: </strong>
                    {gameState.activeWeather?.name || 'Standard Clear'}
                  </span>
                  <button
                    onClick={handleRollWeather}
                    className="ml-1 px-1.5 py-0.5 rounded bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-200 text-[10px] font-bold font-mono transition cursor-pointer"
                    title="Roll D6 Weather Pattern"
                  >
                    <Dices className="w-3 h-3 inline mr-0.5" />
                    Roll D6
                  </button>
                </div>
              ) : null}

              {/* Night Fighting */}
              {(activePack?.id === 'bp-crusade' || activePack?.id === 'bp-shadow-war' || activeMissionRules.some(r => r.name.toLowerCase().includes('night fighting'))) && (
                <div className={`flex items-center gap-1.5 px-2 py-1 rounded-md border text-[11px] ${
                  gameState.nightFightingActive
                    ? 'bg-purple-950/50 border-purple-500/50 text-purple-200'
                    : 'bg-zinc-950 border-zinc-800 text-zinc-400'
                }`}>
                  <Moon className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                  <span>
                    <strong>Night: </strong>
                    {gameState.nightFightingPhase} {gameState.nightFightingActive ? '(18" Max)' : ''}
                  </span>
                  <button
                    onClick={handleRollNightFighting}
                    className="ml-1 px-1.5 py-0.5 rounded bg-purple-500/20 hover:bg-purple-500/30 text-purple-200 text-[10px] font-bold font-mono transition cursor-pointer"
                    title="Roll 2D6 Night Fighting"
                  >
                    <Dices className="w-3 h-3 inline mr-0.5" />
                    2D6
                  </button>
                </div>
              )}

              {/* Maelstrom Tactical Objective Drawer Button */}
              {activePack?.variableObjectives && activePack.variableObjectives.length > 0 && (
                <div className="flex items-center gap-1.5 bg-purple-950/40 border border-purple-500/40 px-2 py-1 rounded-md text-[11px]">
                  <Radio className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                  <span className="text-zinc-300">
                    <strong className="text-purple-300">Tactical Obj: </strong>
                    {drawnMaelstromObj ? `[${drawnMaelstromObj.roll}] ${drawnMaelstromObj.name}` : 'None drawn'}
                  </span>
                  <button
                    onClick={() => {
                      const roll = Math.floor(Math.random() * activePack.variableObjectives!.length);
                      setDrawnMaelstromObj(activePack.variableObjectives![roll]);
                    }}
                    className="ml-1 px-1.5 py-0.5 rounded bg-purple-500/20 hover:bg-purple-500/30 text-purple-200 text-[10px] font-bold font-mono transition cursor-pointer"
                    title="Draw D66 Tactical Objective"
                  >
                    <Dices className="w-3 h-3 inline mr-0.5" />
                    Draw D66
                  </button>
                </div>
              )}

              {/* Quick Rule Chips */}
              {activeMissionRules.slice(0, 5).map((r) => (
                <span
                  key={r.name}
                  onClick={() => setIsRulesDrawerOpen(!isRulesDrawerOpen)}
                  className="px-2 py-0.5 rounded bg-zinc-950 hover:bg-zinc-800 text-zinc-300 border border-zinc-800 text-[10px] font-mono cursor-pointer transition flex items-center gap-1"
                >
                  <Shield className="w-2.5 h-2.5 text-cyan-400" />
                  {r.name}
                </span>
              ))}
            </div>

            {/* EXPANDABLE IN-GAME MISSION RULES DRAWER */}
            {isRulesDrawerOpen && (
              <div className="pt-2 border-t border-zinc-800 space-y-2 text-xs">
                <div className="text-[11px] font-bold uppercase tracking-wider text-cyan-400 font-mono flex items-center justify-between">
                  <span>Active Mission &amp; Scenario Rules Reference</span>
                  <span className="text-zinc-500 font-normal">Click toggle to collapse</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 max-h-64 overflow-y-auto pr-1">
                  {activeMissionRules.map((r, idx) => (
                    <div
                      key={idx}
                      className="p-2.5 rounded bg-zinc-950 border border-zinc-800/90 text-[11px] space-y-1"
                    >
                      <div className="flex items-center gap-1.5 text-amber-400 font-bold">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                        <span>{r.name}</span>
                      </div>
                      <p className="text-zinc-300 leading-snug">{r.description}</p>
                    </div>
                  ))}
                </div>

                {/* Drawn Maelstrom Tactical Objective Detail Card (if drawn) */}
                {drawnMaelstromObj && (
                  <div className="p-2.5 rounded bg-purple-950/40 border border-purple-500/40 text-[11px] space-y-1">
                    <div className="flex items-center justify-between">
                      <strong className="text-purple-300 font-bold">
                        Drawn Tactical Objective [{drawnMaelstromObj.roll}]: {drawnMaelstromObj.name}
                      </strong>
                      <span className="text-[10px] font-mono text-purple-400">Active Maelstrom Card</span>
                    </div>
                    <p className="text-zinc-200">{drawnMaelstromObj.condition}</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* VP SCOREBOARDS SIDE-BY-SIDE */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {([0, 1] as const).map((playerIdx) => {
              const player = gameState.players[playerIdx];
              const totalVP = getPlayerTotalVP(player);

              return (
                <div
                  key={playerIdx}
                  className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 space-y-4 shadow-md"
                >
                  {/* Player Score Header */}
                  <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
                    <div>
                      <h3 className="font-black text-base text-zinc-100">{player.name}</h3>
                      <span className="text-[11px] text-zinc-500 block">{player.faction}</span>
                    </div>

                    <div className="text-right">
                      <span className="text-[10px] text-zinc-400 uppercase font-mono block">Total Victory Points</span>
                      <span className="font-mono text-3xl font-black text-amber-400">{totalVP} VP</span>
                    </div>
                  </div>

                  {/* Primary Mission Score with Direct Scoring Rule Text */}
                  <div className="p-3 rounded bg-zinc-950 border border-zinc-800 space-y-2">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <span className="text-xs font-bold text-zinc-100 block">Primary Mission VP</span>
                        {activeMission && (
                          <span className="text-[10px] text-cyan-400 font-semibold block">
                            {activeMission.name}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          onClick={() =>
                            updatePlayer(playerIdx, { primaryScore: Math.max(0, player.primaryScore - 1) })
                          }
                          className="w-8 h-8 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-200 flex items-center justify-center font-bold text-sm cursor-pointer"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="font-mono font-bold text-lg text-cyan-400 w-7 text-center">
                          {player.primaryScore}
                        </span>
                        <button
                          onClick={() =>
                            updatePlayer(playerIdx, { primaryScore: player.primaryScore + 1 })
                          }
                          className="w-8 h-8 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-200 flex items-center justify-center font-bold text-sm cursor-pointer"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Primary Mission Scoring Text directly next to counters */}
                    <div className="text-[11px] text-zinc-300 bg-zinc-900/90 rounded p-2 border border-zinc-800/80 leading-snug">
                      <span className="text-[10px] uppercase font-mono text-amber-400 font-bold block mb-0.5">Primary Scoring:</span>
                      {activeMission?.victoryConditions?.[0] || 'Objectives controlled & mission victory conditions'}
                    </div>
                  </div>

                  {/* Secondary Objectives Scores: Crusade (chosen 2), War Games (assigned 2), or Maelstrom (3 fixed) */}
                  {((activePack?.id === 'bp-crusade' && player.selectedSecondaries.length > 0) ||
                    (activePack?.id === 'bp-war-games' && player.selectedSecondaries.length > 0) ||
                    activePack?.id === 'bp-maelstrom') && (
                    <div className="space-y-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400 block">
                        {activePack?.id === 'bp-war-games'
                          ? 'War Games Secondaries (Assigned by Opponent)'
                          : activePack?.id === 'bp-maelstrom'
                          ? 'Maelstrom Fixed Secondary Objectives (3)'
                          : 'Crusade Secondary Objectives'}
                      </span>
                      {(activePack?.id === 'bp-maelstrom'
                        ? activePack?.secondaryObjectives || []
                        : player.selectedSecondaries.map((secName) => {
                            const found = (activePack?.secondaryObjectives || []).find((s) => s.name === secName);
                            return found || { name: secName, description: 'Secondary goal' };
                          })
                      ).map((sec) => {
                        const secName = sec.name;
                        const score = player.secondaryScores[secName] || 0;

                        return (
                          <div
                            key={secName}
                            className="flex items-center justify-between p-2.5 rounded bg-zinc-950 border border-zinc-800/80 text-xs"
                          >
                            <div className="max-w-[70%]">
                              <strong className="text-zinc-200 block text-xs">{secName}</strong>
                              <span className="text-[10px] text-zinc-400 leading-tight block">
                                {sec.description}
                              </span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <button
                                onClick={() => {
                                  const next = { ...player.secondaryScores };
                                  next[secName] = Math.max(0, score - 1);
                                  updatePlayer(playerIdx, { secondaryScores: next });
                                }}
                                className="w-7 h-7 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 flex items-center justify-center text-xs font-bold cursor-pointer"
                              >
                                -
                              </button>
                              <span className="font-mono font-bold text-sm text-amber-400 w-5 text-center">
                                {score}
                              </span>
                              <button
                                onClick={() => {
                                  const next = { ...player.secondaryScores };
                                  next[secName] = score + 1;
                                  updatePlayer(playerIdx, { secondaryScores: next });
                                }}
                                className="w-7 h-7 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 flex items-center justify-center text-xs font-bold cursor-pointer"
                              >
                                +
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Unit Casualty & Status Cards */}
                  {player.units.length > 0 && (
                    <div className="space-y-2 pt-2 border-t border-zinc-800">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 block">
                          Unit Statuses ({player.units.length})
                        </span>
                        {player.armyListId && onViewArmyListInBuilder && (
                          <button
                            onClick={() => onViewArmyListInBuilder(player.armyListId!)}
                            className="text-xs text-cyan-400 hover:text-cyan-300 font-semibold"
                          >
                            View in Builder →
                          </button>
                        )}
                      </div>

                      <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                        {player.units.map((unit) => (
                          <div
                            key={unit.unitInstanceId}
                            className={`p-2.5 rounded border text-xs transition ${
                              unit.isSlain
                                ? 'bg-zinc-950/60 border-zinc-900 opacity-60'
                                : 'bg-zinc-950 border-zinc-800 hover:border-zinc-700'
                            }`}
                          >
                            <div className="flex items-center justify-between mb-1.5">
                              <div className="flex items-center gap-1.5">
                                <span className="text-[10px] font-mono px-1 py-0.2 rounded bg-zinc-900 text-zinc-400 border border-zinc-800">
                                  {unit.role}
                                </span>
                                <strong className={`font-bold ${unit.isSlain ? 'line-through text-zinc-500' : 'text-zinc-200'}`}>
                                  {unit.name}
                                </strong>
                              </div>

                              {/* Models lost tracker */}
                              <div className="flex items-center gap-1 text-[11px] font-mono text-zinc-400">
                                <span>Models:</span>
                                <button
                                  onClick={() =>
                                    updateUnitStatus(playerIdx, unit.unitInstanceId, {
                                      modelsLost: Math.max(0, unit.modelsLost - 1),
                                    })
                                  }
                                  className="w-5 h-5 rounded bg-zinc-800 flex items-center justify-center text-xs"
                                >
                                  -
                                </button>
                                <span className="font-bold text-zinc-200">
                                  {Math.max(0, unit.totalModels - unit.modelsLost)} / {unit.totalModels}
                                </span>
                                <button
                                  onClick={() =>
                                    updateUnitStatus(playerIdx, unit.unitInstanceId, {
                                      modelsLost: Math.min(unit.totalModels, unit.modelsLost + 1),
                                      isSlain: unit.modelsLost + 1 >= unit.totalModels,
                                    })
                                  }
                                  className="w-5 h-5 rounded bg-zinc-800 flex items-center justify-center text-xs"
                                >
                                  +
                                </button>
                              </div>
                            </div>

                            {/* Status Flags */}
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <button
                                onClick={() =>
                                  updateUnitStatus(playerIdx, unit.unitInstanceId, { isPinned: !unit.isPinned })
                                }
                                className={`px-1.5 py-0.5 rounded text-[10px] font-bold border transition cursor-pointer ${
                                  unit.isPinned
                                    ? 'bg-amber-500/20 text-amber-300 border-amber-500'
                                    : 'bg-zinc-900 text-zinc-500 border-zinc-800'
                                }`}
                              >
                                Pinned
                              </button>
                              <button
                                onClick={() =>
                                  updateUnitStatus(playerIdx, unit.unitInstanceId, { isShaken: !unit.isShaken })
                                }
                                className={`px-1.5 py-0.5 rounded text-[10px] font-bold border transition cursor-pointer ${
                                  unit.isShaken
                                    ? 'bg-orange-500/20 text-orange-300 border-orange-500'
                                    : 'bg-zinc-900 text-zinc-500 border-zinc-800'
                                }`}
                              >
                                Shaken
                              </button>
                              <button
                                onClick={() =>
                                  updateUnitStatus(playerIdx, unit.unitInstanceId, { isImmobilized: !unit.isImmobilized })
                                }
                                className={`px-1.5 py-0.5 rounded text-[10px] font-bold border transition cursor-pointer ${
                                  unit.isImmobilized
                                    ? 'bg-rose-500/20 text-rose-300 border-rose-500'
                                    : 'bg-zinc-900 text-zinc-500 border-zinc-800'
                                }`}
                              >
                                Immobilised
                              </button>
                              <button
                                onClick={() =>
                                  updateUnitStatus(playerIdx, unit.unitInstanceId, { isSlain: !unit.isSlain })
                                }
                                className={`px-1.5 py-0.5 rounded text-[10px] font-bold border transition ml-auto cursor-pointer ${
                                  unit.isSlain
                                    ? 'bg-rose-900 text-rose-200 border-rose-700'
                                    : 'bg-zinc-900 text-zinc-500 border-zinc-800'
                                }`}
                              >
                                {unit.isSlain ? 'SLAIN' : 'Mark Slain'}
                              </button>
                            </div>
                          </div>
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

      {/* SUBTAB 2: GAME PARAMETERS & SETUP */}
      {subTab === 'parameters' && (
        <div className="space-y-5">
          {/* Mission Selection & Rules Briefing */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 space-y-3">
            <div className="flex items-center justify-between pb-3 border-b border-zinc-800 flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <Target className="w-5 h-5 text-cyan-400 shrink-0" />
                <h3 className="text-sm font-bold tracking-wider text-zinc-100 uppercase">
                  Mission Selection &amp; Battleplan
                </h3>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <select
                  value={gameState.battlePackId}
                  onChange={(e) => {
                    const newPack = battlePacks.find((p) => p.id === e.target.value) || battlePacks[0];
                    setGameState({
                      ...gameState,
                      battlePackId: newPack.id,
                      missionId: newPack.missions[0]?.id || '',
                    });
                  }}
                  className="bg-zinc-950 text-amber-300 font-mono text-xs py-1.5 px-3 rounded border border-zinc-700 focus:border-amber-400 font-bold"
                >
                  {battlePacks.map((bp) => (
                    <option key={bp.id} value={bp.id}>
                      {bp.name}
                    </option>
                  ))}
                </select>

                <select
                  value={gameState.missionId}
                  onChange={(e) => setGameState({ ...gameState, missionId: e.target.value })}
                  className="bg-zinc-950 text-cyan-300 font-mono text-xs py-1.5 px-3 rounded border border-zinc-700 focus:border-cyan-400 font-bold"
                >
                  {activePack?.missions.map((m) => (
                    <option key={m.id} value={m.id}>
                      Mission {m.number}: {m.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {activeMission && (
              <div className="space-y-3 text-xs">
                <p className="text-zinc-400 italic leading-relaxed">&quot;{activeMission.fluff}&quot;</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-zinc-300">
                  <div className="bg-zinc-950 p-3 rounded border border-zinc-800">
                    <strong className="text-cyan-400 block mb-1 uppercase font-mono text-[11px]">
                      Deployment Rules:
                    </strong>
                    <p>{activeMission.deployment}</p>
                    <p className="mt-1 text-zinc-400 font-medium">{activeMission.attackerDefender}</p>
                  </div>

                  <div className="bg-zinc-950 p-3 rounded border border-zinc-800">
                    <strong className="text-cyan-400 block mb-1 uppercase font-mono text-[11px]">
                      Victory Conditions:
                    </strong>
                    <ul className="space-y-1">
                      {activeMission.victoryConditions.map((v, i) => (
                        <li key={i}>• {v}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="bg-zinc-950 p-2.5 rounded border border-zinc-800 text-[11px] text-zinc-400">
                  <strong className="text-zinc-200">Battlefield Layout: </strong>
                  {activeMission.layoutDescription}
                </div>
              </div>
            )}
          </div>

          {/* DEDICATED MISSION SPECIAL RULES & ENVIRONMENT GUIDE */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 space-y-3 shadow-md">
            <div className="flex items-center justify-between pb-2 border-b border-zinc-800 flex-wrap gap-2">
              <h4 className="font-bold text-amber-400 uppercase tracking-wider text-xs flex items-center gap-2">
                <Shield className="w-4 h-4 text-amber-400" />
                <span>Active Mission &amp; Battle Pack Rules ({activeMissionRules.length})</span>
              </h4>
              <span className="text-[11px] font-mono text-zinc-400 font-semibold">{activePack?.name}</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              {activeMissionRules.map((rule, idx) => (
                <div
                  key={idx}
                  className="bg-zinc-950 p-3 rounded-lg border border-zinc-800/80 space-y-1 hover:border-zinc-700 transition"
                >
                  <strong className="text-cyan-300 font-bold text-xs flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    {rule.name}
                  </strong>
                  <p className="text-zinc-300 text-[11px] leading-relaxed">{rule.description}</p>
                </div>
              ))}
            </div>

            {/* If pack has Hazardous Environment D4 Table (Void War) */}
            {activePack?.environmentalEffects && activePack.environmentalEffects.length > 0 && (
              <div className="mt-3 bg-zinc-950 p-3 rounded-lg border border-red-500/30 space-y-2 text-xs">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <span className="font-bold text-red-300 flex items-center gap-1.5">
                    <Flame className="w-4 h-4 text-red-400" />
                    Hazardous Environment Table (D4 Hazards)
                  </span>
                  <button
                    onClick={handleRollWeather}
                    className="px-2.5 py-1 rounded bg-red-500/20 text-red-300 border border-red-500/40 hover:bg-red-500/30 text-[11px] font-bold flex items-center gap-1.5 transition cursor-pointer"
                  >
                    <Dices className="w-3.5 h-3.5" /> Roll Hazard (D4)
                  </button>
                </div>
                {gameState.activeWeather && (
                  <div className="p-2 rounded bg-red-500/10 border border-red-500/30 text-[11px]">
                    <strong className="text-red-300">Active Result: {gameState.activeWeather.name}</strong>
                    <p className="text-zinc-300 mt-0.5">{gameState.activeWeather.description}</p>
                  </div>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px]">
                  {activePack.environmentalEffects.map((h) => (
                    <div
                      key={h.roll}
                      className={`p-2 rounded border ${
                        gameState.activeWeather?.roll === h.roll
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

            {/* If pack has Weather Table D6 Table (Crusade / Shadow War) */}
            {activePack?.weatherTable && activePack.weatherTable.length > 0 && (
              <div className="mt-3 bg-zinc-950 p-3 rounded-lg border border-cyan-500/30 space-y-2 text-xs">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <span className="font-bold text-cyan-300 flex items-center gap-1.5">
                    <Compass className="w-4 h-4 text-cyan-400" />
                    Weather Pattern Table (D6 Weather)
                  </span>
                  <button
                    onClick={handleRollWeather}
                    className="px-2.5 py-1 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 hover:bg-cyan-500/30 text-[11px] font-bold flex items-center gap-1.5 transition cursor-pointer"
                  >
                    <Dices className="w-3.5 h-3.5" /> Roll Weather (D6)
                  </button>
                </div>
                {gameState.activeWeather && (
                  <div className="p-2 rounded bg-cyan-500/10 border border-cyan-500/30 text-[11px]">
                    <strong className="text-cyan-300">Active Weather: {gameState.activeWeather.name}</strong>
                    <p className="text-zinc-300 mt-0.5">{gameState.activeWeather.description}</p>
                  </div>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1.5 text-[11px]">
                  {activePack.weatherTable.map((w) => (
                    <div
                      key={w.roll}
                      className={`p-2 rounded border ${
                        gameState.activeWeather?.roll === w.roll
                          ? 'bg-cyan-500/20 border-cyan-400 text-white font-medium'
                          : 'bg-zinc-900/60 border-zinc-800/80 text-zinc-400'
                      }`}
                    >
                      <span className="font-mono font-bold text-cyan-400">[{w.roll}] </span>
                      <strong className="text-zinc-200">{w.name}: </strong>
                      <span>{w.description}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* If pack has Variable Objectives (Maelstrom of War) */}
            {activePack?.variableObjectives && activePack.variableObjectives.length > 0 && (
              <div className="mt-3 bg-zinc-950 p-3 rounded-lg border border-purple-500/30 space-y-2 text-xs">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <span className="font-bold text-purple-300 flex items-center gap-1.5">
                    <Radio className="w-4 h-4 text-purple-400" />
                    Variable Primary Objectives (D66 Tactical Deck)
                  </span>
                  <button
                    onClick={() => {
                      const roll = Math.floor(Math.random() * activePack.variableObjectives!.length);
                      setDrawnMaelstromObj(activePack.variableObjectives![roll]);
                    }}
                    className="px-2.5 py-1 rounded bg-purple-500/20 text-purple-300 border border-purple-500/40 hover:bg-purple-500/30 text-[11px] font-bold flex items-center gap-1.5 transition cursor-pointer"
                  >
                    <Dices className="w-3.5 h-3.5" /> Draw / Roll D66 Objective
                  </button>
                </div>
                {drawnMaelstromObj && (
                  <div className="p-2.5 rounded bg-purple-950/40 border border-purple-500/40 text-[11px] space-y-1">
                    <strong className="text-purple-300 font-bold block">
                      Active Drawn Objective [{drawnMaelstromObj.roll}]: {drawnMaelstromObj.name}
                    </strong>
                    <p className="text-zinc-200">{drawnMaelstromObj.condition}</p>
                  </div>
                )}
                <div className="max-h-48 overflow-y-auto space-y-1 border border-zinc-800/80 rounded p-1.5 bg-zinc-900/40">
                  {activePack.variableObjectives.map((obj, i) => (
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
          </div>

          {/* Environmental Conditions: Night Fighting & Weather */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-3.5 space-y-2 text-xs">
              <div className="flex items-center justify-between pb-2 border-b border-zinc-800">
                <div className="flex items-center gap-1.5 font-bold text-zinc-200">
                  <Moon className="w-4 h-4 text-cyan-400" />
                  <span>Night Fighting: {gameState.nightFightingPhase}</span>
                </div>
                <button
                  onClick={handleRollNightFighting}
                  className="px-2.5 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-cyan-400 font-mono text-xs transition cursor-pointer"
                >
                  Roll 2D6
                </button>
              </div>
              <p className="text-zinc-400">
                {gameState.nightFightingPhase === 'Dawn' && 'Dawn: Night Fighting applies in Battle Rounds 1 and 2.'}
                {gameState.nightFightingPhase === 'Day' && 'Day: Standard daylight visibility.'}
                {gameState.nightFightingPhase === 'Dusk' && 'Dusk: Night Fighting applies in Battle Rounds 4 and 5.'}
              </p>
              <div className="flex items-center justify-between pt-1">
                <span className="text-[11px] text-zinc-500 font-mono">Max Visibility:</span>
                <span className="font-mono text-xs font-bold text-cyan-400">
                  {gameState.nightFightingActive ? '18" (Night Fighting Active)' : 'Full Battlefield'}
                </span>
              </div>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-3.5 space-y-2 text-xs">
              <div className="flex items-center justify-between pb-2 border-b border-zinc-800">
                <div className="flex items-center gap-1.5 font-bold text-zinc-200">
                  <CloudRain className="w-4 h-4 text-cyan-400" />
                  <span>
                    {activePack?.environmentalEffects ? 'Environment / Hazard' : 'Weather'}:{' '}
                    {gameState.activeWeather?.name || 'Standard Clear'}
                  </span>
                </div>
                <button
                  onClick={handleRollWeather}
                  className="px-2.5 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-cyan-400 font-mono text-xs transition cursor-pointer"
                >
                  {activePack?.environmentalEffects ? 'Roll D4 Hazard' : 'Roll Weather'}
                </button>
              </div>
              <p className="text-zinc-400">
                {gameState.activeWeather?.description || 'No special environmental modifiers in effect.'}
              </p>
            </div>
          </div>

          {/* Players Roster & Secondary Selection Configuration */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {([0, 1] as const).map((playerIdx) => {
              const player = gameState.players[playerIdx];
              const otherPlayer = gameState.players[playerIdx === 0 ? 1 : 0];

              return (
                <div key={playerIdx} className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 space-y-3 text-xs">
                  <h4 className="font-bold text-cyan-400 uppercase tracking-wider text-xs pb-1 border-b border-zinc-800">
                    Player {playerIdx + 1} Configuration
                  </h4>

                  <div className="space-y-1.5">
                    <label className="text-[11px] text-zinc-400 font-mono block">Player / Force Name:</label>
                    <input
                      type="text"
                      value={player.name}
                      onChange={(e) => updatePlayer(playerIdx, { name: e.target.value })}
                      className="w-full bg-zinc-950 text-zinc-100 p-2 rounded border border-zinc-800 focus:border-cyan-400 text-xs"
                    />
                  </div>

                  {/* Load Army List */}
                  <div className="space-y-1.5">
                    <label className="text-[11px] text-zinc-400 font-mono block">Deploy Army Roster:</label>
                    <select
                      value={player.armyListId || ''}
                      onChange={(e) => {
                        const army = armyLists.find((a) => a.id === e.target.value);
                        if (army) loadArmyIntoPlayer(playerIdx, army);
                      }}
                      className="w-full bg-zinc-950 text-zinc-200 p-2 rounded border border-zinc-800 focus:border-cyan-400 text-xs"
                    >
                      <option value="">-- Select Saved Army List --</option>
                      {armyLists.map((a) => (
                        <option key={a.id} value={a.id}>
                          {a.name} ({a.pointsLimit} pts)
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Secondary Objectives Configuration */}
                  {activePack?.id === 'bp-crusade' || activePack?.id === 'bp-war-games' ? (
                    <div className="space-y-1.5 pt-1">
                      <div className="flex items-center justify-between">
                        <label className="text-[11px] text-zinc-300 font-mono font-bold block">
                          {activePack?.id === 'bp-war-games'
                            ? `Assign 2 Secondaries for ${player.name} (Chosen by ${otherPlayer.name}):`
                            : `Choose 2 Crusade Secondaries (for ${player.name}):`}
                        </label>
                        <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded border ${
                          activePack?.id === 'bp-war-games'
                            ? 'bg-amber-950 text-amber-300 border-amber-700/60'
                            : 'bg-cyan-950 text-cyan-300 border-cyan-700/60'
                        }`}>
                          {activePack?.id === 'bp-war-games' ? 'Chosen by Opponent' : 'Self Chosen'}
                        </span>
                      </div>

                      {activePack?.id === 'bp-war-games' && (
                        <div className="p-2 rounded bg-amber-500/10 border border-amber-500/30 text-[11px] text-amber-300 leading-snug">
                          <strong>War Games Rule:</strong> {otherPlayer.name} selects 2 Secondary Objectives that {player.name} must attempt to score during the battle.
                        </div>
                      )}

                      <div className="space-y-1 max-h-48 overflow-y-auto pr-1">
                        {(activePack?.secondaryObjectives || []).map((sec) => {
                          const isChosen = player.selectedSecondaries.includes(sec.name);
                          return (
                            <div
                              key={sec.name}
                              onClick={() => {
                                let next: string[];
                                if (isChosen) {
                                  next = player.selectedSecondaries.filter((s) => s !== sec.name);
                                } else {
                                  if (player.selectedSecondaries.length >= 2) {
                                    next = [player.selectedSecondaries[1], sec.name];
                                  } else {
                                    next = [...player.selectedSecondaries, sec.name];
                                  }
                                }
                                updatePlayer(playerIdx, { selectedSecondaries: next });
                              }}
                              className={`p-2 rounded border text-[11px] cursor-pointer transition flex items-center justify-between ${
                                isChosen
                                  ? activePack?.id === 'bp-war-games'
                                    ? 'bg-amber-950/50 text-amber-200 border-amber-500/50'
                                    : 'bg-cyan-950/50 text-cyan-200 border-cyan-500/50'
                                  : 'bg-zinc-950 text-zinc-400 border-zinc-800 hover:border-zinc-700'
                              }`}
                            >
                              <div>
                                <strong className="block text-zinc-200">{sec.name}</strong>
                                <span className="text-[10px] text-zinc-500">{sec.description}</span>
                              </div>
                              {isChosen && (
                                <CheckCircle className={`w-4 h-4 shrink-0 ml-2 ${
                                  activePack?.id === 'bp-war-games' ? 'text-amber-400' : 'text-cyan-400'
                                }`} />
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ) : activePack?.id === 'bp-maelstrom' ? (
                    <div className="space-y-1.5 pt-1">
                      <label className="text-[11px] text-purple-400 font-mono font-bold block">
                        3 Fixed Secondary Objectives (Active for both players):
                      </label>
                      <div className="space-y-1.5">
                        {(activePack?.secondaryObjectives || []).map((sec) => (
                          <div key={sec.name} className="p-2 rounded bg-purple-950/30 border border-purple-500/30 text-[11px]">
                            <strong className="text-purple-300 block">{sec.name} (+1 VP)</strong>
                            <span className="text-zinc-400 text-[10px]">{sec.description}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="pt-2 text-[11px] text-zinc-500 italic border-t border-zinc-800/60">
                      No secondary objectives in this Battle Pack (Primary Mission scoring only).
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
