import React, { useState } from 'react';
import { 
  ShieldAlert, 
  Crosshair, 
  Swords, 
  Footprints, 
  Dices, 
  Flame, 
  HelpCircle,
  Skull,
  Zap,
  ChevronDown,
  ChevronRight,
  Sparkles,
  Info,
  Flag,
  Target,
  Clock,
  Compass,
  AlertTriangle,
  Layers,
  CheckCircle2,
  Dice5,
  Radio,
  FileText
} from 'lucide-react';
import { RuleBadge } from './RuleBadge';
import { exportBattleFlowToPDF } from '../services/pdfExportService';

export const BattleFlowTab: React.FC = () => {
  const [activePhase, setActivePhase] = useState<'prebattle' | 'turn' | 'shooting' | 'charge' | 'combat' | 'damage' | 'tables'>('prebattle');
  
  // Interactive Calculators State
  const [interactiveBS, setInteractiveBS] = useState<number>(4);
  const [attackerWS, setAttackerWS] = useState<number>(4);
  const [defenderWS, setDefenderWS] = useState<number>(4);
  const [attackerS, setAttackerS] = useState<number>(4);
  const [targetT, setTargetT] = useState<number>(4);
  
  // Interactive Vehicle Damage roll
  const [vehicleApMod, setVehicleApMod] = useState<number>(0);
  const [vehicleDamageRoll, setVehicleDamageRoll] = useState<number | null>(null);
  const [criticalSubRoll, setCriticalSubRoll] = useState<number | null>(null);

  // Quick dice roller
  const [diceCount, setDiceCount] = useState<number>(6);
  const [rolledDice, setRolledDice] = useState<number[]>([]);

  const handleRollDice = () => {
    const results = Array.from({ length: diceCount }, () => Math.floor(Math.random() * 6) + 1);
    results.sort((a, b) => b - a);
    setRolledDice(results);
  };

  const handleRollVehicleDamage = () => {
    const raw = Math.floor(Math.random() * 6) + 1;
    const total = Math.max(1, raw + vehicleApMod);
    setVehicleDamageRoll(total);
    if (total >= 7) {
      setCriticalSubRoll(Math.floor(Math.random() * 3) + 1);
    } else {
      setCriticalSubRoll(null);
    }
  };

  const getToWoundTarget = (s: number, t: number) => {
    const diff = s - t;
    if (diff >= 2) return '2+';
    if (diff === 1) return '3+';
    if (diff === 0) return '4+';
    if (diff === -1) return '5+';
    return '6+';
  };

  const getMeleeToHitTarget = (wsA: number, wsD: number) => {
    const diff = wsA - wsD;
    if (diff >= 2) return '2+';
    if (diff === 1) return '3+';
    if (diff === 0 || diff === -1) return '4+';
    return '5+';
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Tactical Sub-Nav Bar */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none border-b border-zinc-800 text-xs">
        <button
          onClick={() => setActivePhase('prebattle')}
          className={`px-3 py-2 rounded font-semibold tracking-wide whitespace-nowrap transition flex items-center gap-1.5 ${
            activePhase === 'prebattle'
              ? 'bg-amber-500/20 text-amber-300 border-b-2 border-amber-400'
              : 'text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <Flag className="w-3.5 h-3.5" /> Pre-Battle Setup
        </button>
        <button
          onClick={() => setActivePhase('turn')}
          className={`px-3 py-2 rounded font-semibold tracking-wide whitespace-nowrap transition flex items-center gap-1.5 ${
            activePhase === 'turn'
              ? 'bg-cyan-500/20 text-cyan-300 border-b-2 border-cyan-400'
              : 'text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <Footprints className="w-3.5 h-3.5" /> Turn &amp; Movement
        </button>
        <button
          onClick={() => setActivePhase('shooting')}
          className={`px-3 py-2 rounded font-semibold tracking-wide whitespace-nowrap transition flex items-center gap-1.5 ${
            activePhase === 'shooting'
              ? 'bg-cyan-500/20 text-cyan-300 border-b-2 border-cyan-400'
              : 'text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <Crosshair className="w-3.5 h-3.5" /> Shooting Phase
        </button>
        <button
          onClick={() => setActivePhase('charge')}
          className={`px-3 py-2 rounded font-semibold tracking-wide whitespace-nowrap transition flex items-center gap-1.5 ${
            activePhase === 'charge'
              ? 'bg-orange-500/20 text-orange-300 border-b-2 border-orange-400'
              : 'text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <Zap className="w-3.5 h-3.5" /> Charge Phase
        </button>
        <button
          onClick={() => setActivePhase('combat')}
          className={`px-3 py-2 rounded font-semibold tracking-wide whitespace-nowrap transition flex items-center gap-1.5 ${
            activePhase === 'combat'
              ? 'bg-cyan-500/20 text-cyan-300 border-b-2 border-cyan-400'
              : 'text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <Swords className="w-3.5 h-3.5" /> Combat Phase
        </button>
        <button
          onClick={() => setActivePhase('damage')}
          className={`px-3 py-2 rounded font-semibold tracking-wide whitespace-nowrap transition flex items-center gap-1.5 ${
            activePhase === 'damage'
              ? 'bg-rose-500/20 text-rose-300 border-b-2 border-rose-400'
              : 'text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <Flame className="w-3.5 h-3.5" /> Vehicle Damage
        </button>
        <button
          onClick={() => setActivePhase('tables')}
          className={`px-3 py-2 rounded font-semibold tracking-wide whitespace-nowrap transition flex items-center gap-1.5 ${
            activePhase === 'tables'
              ? 'bg-purple-500/20 text-purple-300 border-b-2 border-purple-400'
              : 'text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <Dices className="w-3.5 h-3.5" /> Dice Tables
        </button>

        <button
          onClick={exportBattleFlowToPDF}
          className="ml-auto px-3 py-1.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 hover:bg-cyan-500/30 font-semibold tracking-wide whitespace-nowrap transition flex items-center gap-1.5 shadow-[0_0_8px_rgba(0,240,255,0.2)] active:scale-95 cursor-pointer shrink-0"
          title="Export complete Battle Flow & Dice Tables as PDF"
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Export PDF</span>
        </button>
      </div>

      {/* QUICK DICE COGITATOR WIDGET */}
      <div className="bg-gradient-to-r from-zinc-900 via-zinc-900 to-zinc-950 rounded-lg p-3.5 border border-zinc-800 shadow-lg">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-2">
            <Dices className="w-4 h-4 text-cyan-400" />
            <span className="text-xs font-bold tracking-wider uppercase text-zinc-300">Quick Dice Cogitator</span>
          </div>
          <div className="flex items-center gap-2">
            {[1, 2, 3, 5, 6, 10].map((num) => (
              <button
                key={num}
                onClick={() => setDiceCount(num)}
                className={`px-2 py-0.5 rounded text-xs font-mono transition ${
                  diceCount === num
                    ? 'bg-cyan-500 text-black font-bold'
                    : 'bg-zinc-800 text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {num}D6
              </button>
            ))}
            <button
              onClick={handleRollDice}
              className="px-3 py-1 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 hover:bg-cyan-500/30 font-bold text-xs tracking-wider uppercase shadow-[0_0_10px_rgba(0,240,255,0.2)] active:scale-95 transition"
            >
              Roll
            </button>
          </div>
        </div>

        {rolledDice.length > 0 && (
          <div className="mt-3 pt-3 border-t border-zinc-800/80 flex items-center gap-2 flex-wrap">
            <span className="text-[11px] text-zinc-400 font-mono">Results:</span>
            {rolledDice.map((d, i) => (
              <span
                key={i}
                className={`w-7 h-7 rounded flex items-center justify-center font-bold font-mono text-xs border ${
                  d === 6
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.3)]'
                    : d === 1
                    ? 'bg-rose-500/20 text-rose-300 border-rose-500/60'
                    : 'bg-zinc-800 text-zinc-100 border-zinc-700'
                }`}
              >
                {d}
              </span>
            ))}
            <span className="text-xs text-zinc-400 ml-auto font-mono">
              Sum: <strong className="text-cyan-400">{rolledDice.reduce((a, b) => a + b, 0)}</strong>
            </span>
          </div>
        )}
      </div>

      {/* ========================================================================= */}
      {/* 0. PRE-BATTLE SEQUENCE */}
      {/* ========================================================================= */}
      {activePhase === 'prebattle' && (
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-amber-950/30 via-zinc-900 to-zinc-900 rounded-lg border border-amber-500/40 p-4">
            <div className="flex items-center gap-2 text-amber-400 mb-2 font-bold uppercase tracking-wider text-xs">
              <Flag className="w-4 h-4" /> Pre-Battle Sequence Checklist (Steps 1 – 8)
            </div>
            <p className="text-xs text-zinc-300 leading-relaxed">
              Before rolling for turn 1, players complete the mandatory pre-game steps below. Click any highlighted rule or wargear badge to inspect its detailed rules and sub-rules.
            </p>
          </div>

          <div className="space-y-3">
            {/* Step 1 */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-3.5 hover:border-amber-500/40 transition">
              <div className="flex items-center justify-between pb-2 border-b border-zinc-800 mb-2">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-amber-500 text-black font-extrabold text-[11px] flex items-center justify-center">1</span>
                  <h3 className="font-bold text-sm text-zinc-100">Agree on Points Limit &amp; Battle Pack / Mission</h3>
                </div>
                <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-zinc-800 text-amber-400 border border-zinc-700">1.1 Core</span>
              </div>
              <ul className="text-xs space-y-1.5 text-zinc-300">
                <li>• <strong>Points Limit:</strong> Incursion (1,000 pts), Strike Force (1,750 / 2,000 pts), or Onslaught / Grand Crusade (2,500+ pts).</li>
                <li>• <strong>Pick Mission:</strong> Select a battleplan from the Battle Pack (e.g. Crusade, Purge the Alien, Big Guns Never Tire, The Relic). Note primary and secondary victory point conditions.</li>
                <li>• <strong>Force Organization:</strong> Verify detachment limits and confirm <RuleBadge name="Support Squad" variant="rule" /> restrictions.</li>
              </ul>
            </div>

            {/* Step 2 */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-3.5 hover:border-amber-500/40 transition">
              <div className="flex items-center justify-between pb-2 border-b border-zinc-800 mb-2">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-amber-500 text-black font-extrabold text-[11px] flex items-center justify-center">2</span>
                  <h3 className="font-bold text-sm text-zinc-100">Set Up Battlefield Terrain &amp; Deployment Map</h3>
                </div>
                <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-zinc-800 text-amber-400 border border-zinc-700">7.0 Core</span>
              </div>
              <ul className="text-xs space-y-1.5 text-zinc-300">
                <li>• <strong>Place Terrain:</strong> Players alternate placing terrain pieces. Mutually agree on categories: Light Cover (6+), Heavy Cover (5+), <RuleBadge name="Difficult Terrain" variant="rule" /> (-2&quot; M), <RuleBadge name="Dangerous Terrain" variant="rule" /> (roll 1 = wound), Breachable ruins, and Impassable terrain.</li>
                <li>• <strong>Deployment Map:</strong> Determine deployment zones per mission (Dawn of War 12&quot;, Hammer &amp; Anvil 24&quot;, Vanguard Strike diagonals, or Search &amp; Destroy quarters).</li>
              </ul>
            </div>

            {/* Step 3 */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-3.5 hover:border-amber-500/40 transition">
              <div className="flex items-center justify-between pb-2 border-b border-zinc-800 mb-2">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-amber-500 text-black font-extrabold text-[11px] flex items-center justify-center">3</span>
                  <h3 className="font-bold text-sm text-zinc-100">Place Objective Markers</h3>
                </div>
                <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-zinc-800 text-amber-400 border border-zinc-700">1.1 Core</span>
              </div>
              <ul className="text-xs space-y-1.5 text-zinc-300">
                <li>• <strong>Marker Placement:</strong> Place Primary Objective markers as specified by mission. Unless stated otherwise, markers must be at least 12&quot; apart and 12&quot; from table edges.</li>
                <li>• <strong>Control Rules:</strong> Models within 3&quot; horizontally and 5&quot; vertically contest objectives. Note that units with <RuleBadge name="Expendable" variant="rule" /> or <RuleBadge name="Swarm" variant="rule" /> cannot hold or contest objectives if enemy units are nearby!</li>
              </ul>
            </div>

            {/* Step 4 */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-3.5 hover:border-amber-500/40 transition">
              <div className="flex items-center justify-between pb-2 border-b border-zinc-800 mb-2">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-amber-500 text-black font-extrabold text-[11px] flex items-center justify-center">4</span>
                  <h3 className="font-bold text-sm text-zinc-100">Generate Pre-Game Abilities &amp; Warlord Traits</h3>
                </div>
                <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-zinc-800 text-amber-400 border border-zinc-700">1.4 Core</span>
              </div>
              <ul className="text-xs space-y-2 text-zinc-300">
                <li>• <strong>Warlord Selection:</strong> Nominate 1 <RuleBadge name="Character" variant="rule" /> unit from an HQ or Lord of War role to be your Warlord.</li>
                <li>• <strong>Warlord Trait:</strong> Confirm your Warlord&apos;s trait (either preset on their datasheet or rolled on their detachment table).</li>
                <li>• <strong>Psychic Powers:</strong> Units with <RuleBadge name="Psyker" variant="rule" /> roll or select their discipline powers. Psykers can be opposed by <RuleBadge name="Deny the Witch" variant="rule" />.</li>
                <li>• <strong>Faction Abilities:</strong> Dark Eldar roll or assign Combat Drugs; Adeptus Mechanicus configure Canticles; Necrons assign Command Protocols.</li>
              </ul>
            </div>

            {/* Step 5 */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-3.5 hover:border-amber-500/40 transition">
              <div className="flex items-center justify-between pb-2 border-b border-zinc-800 mb-2">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-amber-500 text-black font-extrabold text-[11px] flex items-center justify-center">5</span>
                  <h3 className="font-bold text-sm text-zinc-100">Declare Reserves, Transports &amp; Attachments</h3>
                </div>
                <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-zinc-800 text-amber-400 border border-zinc-700">3.0 Core</span>
              </div>
              <ul className="text-xs space-y-2 text-zinc-300">
                <li>• <strong>Reserves Limit:</strong> No more than <strong>50%</strong> of your army&apos;s total points or units may be placed in Reserves.</li>
                <li>• <strong>Reserves Types:</strong> Declare units arriving via <RuleBadge name="Deep Strike" variant="rule" /> or <RuleBadge name="Outflank" variant="rule" />.</li>
                <li>• <strong>Embarked Units:</strong> Declare which units start embarked inside a <RuleBadge name="Transport" variant="rule" /> or <RuleBadge name="Assault Vehicle" variant="rule" /> (checking <RuleBadge name="Bulky" variant="rule" /> capacity limits).</li>
                <li>• <strong>Attached Characters:</strong> Independent models with <RuleBadge name="Character" variant="rule" /> may attach to friendly units of 2+ models of the same unit type.</li>
              </ul>
            </div>

            {/* Step 6 */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-3.5 hover:border-amber-500/40 transition">
              <div className="flex items-center justify-between pb-2 border-b border-zinc-800 mb-2">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-amber-500 text-black font-extrabold text-[11px] flex items-center justify-center">6</span>
                  <h3 className="font-bold text-sm text-zinc-100">Deploy Armies</h3>
                </div>
                <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-zinc-800 text-amber-400 border border-zinc-700">3.0 Core</span>
              </div>
              <ul className="text-xs space-y-1.5 text-zinc-300">
                <li>• <strong>Roll for Deployment:</strong> Players make a roll-off; highest roll picks deployment zone and begins deploying. Alternate unit-by-unit (or deploy whole army depending on mission pack).</li>
                <li>• <strong>Unit Coherency:</strong> All models must maintain <RuleBadge name="Unit Coherency" variant="rule" /> (within 2&quot; horizontally and 6&quot; vertically of another model, or 3&quot; / 9&quot; for <RuleBadge name="Skirmisher" variant="rule" /> units).</li>
                <li>• <strong>Fortifications:</strong> Static defenses and Webway Portals deploy first wholly within deployment zone.</li>
              </ul>
            </div>

            {/* Step 7 */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-3.5 hover:border-amber-500/40 transition">
              <div className="flex items-center justify-between pb-2 border-b border-zinc-800 mb-2">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-amber-500 text-black font-extrabold text-[11px] flex items-center justify-center">7</span>
                  <h3 className="font-bold text-sm text-zinc-100">Infiltrators &amp; Scout Redeployments</h3>
                </div>
                <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-zinc-800 text-amber-400 border border-zinc-700">15.0 Core</span>
              </div>
              <ul className="text-xs space-y-2 text-zinc-300">
                <li>• <strong>Infiltrators:</strong> Players alternate deploying units with <RuleBadge name="Infiltrate" variant="rule" /> anywhere on the battlefield outside the enemy deployment zone (&gt;6&quot; from enemy infiltrators).</li>
                <li>• <strong>Scout Moves:</strong> Units with <RuleBadge name="Scout" variant="rule" /> make a free Normal Move of up to their Movement (M)&quot; before round 1 begins (must end &gt;3&quot; from enemy units).</li>
                <li>• <strong>Bones of the Seer / Redeploy:</strong> Relics or special rules allowing unit redeployments resolve now before the first turn roll-off.</li>
              </ul>
            </div>

            {/* Step 8 */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-3.5 hover:border-amber-500/40 transition">
              <div className="flex items-center justify-between pb-2 border-b border-zinc-800 mb-2">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-amber-500 text-black font-extrabold text-[11px] flex items-center justify-center">8</span>
                  <h3 className="font-bold text-sm text-zinc-100">Roll for First Turn &amp; Seize the Initiative</h3>
                </div>
                <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-zinc-800 text-amber-400 border border-zinc-700">4.0 Core</span>
              </div>
              <ul className="text-xs space-y-2 text-zinc-300">
                <li>• <strong>Priority Roll:</strong> Players roll off using a <RuleBadge name="Priority Roll" variant="rule" /> (or the player who finished deploying first chooses whether to take turn 1).</li>
                <li>• <strong>Seize the Initiative:</strong> The player going second may roll a single D6. On an unmodified roll of 6, they <RuleBadge name="Seize the Initiative" variant="rule" /> and take the first turn instead!</li>
                <li>• <strong>Night Fighting Check:</strong> If applicable, roll 2D6 on the Night Fighting table. Dawn (2-4) applies Night Fighting in rounds 1 &amp; 2 (units with <RuleBadge name="Night Vision" variant="rule" /> ignore visibility restrictions).</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 1. TURN SEQUENCE & MOVEMENT */}
      {/* ========================================================================= */}
      {activePhase === 'turn' && (
        <div className="space-y-4">
          <div className="bg-zinc-900/90 rounded-lg border border-zinc-800 p-4">
            <div className="flex items-center gap-2 text-cyan-400 mb-2 font-bold uppercase tracking-wider text-xs">
              <Zap className="w-4 h-4" /> 4.0 Battle Round Structure (5 Rounds Total)
            </div>
            <p className="text-xs text-zinc-300 leading-relaxed">
              At the start of Round 1, players make a <RuleBadge name="Priority Roll" variant="rule" />. The battle flows back and forth for <strong>5 Battle Rounds</strong>. Each player turn executes the 4 mandatory phases below:
            </p>
          </div>

          <div className="space-y-4">
            {/* Step 1: MOVEMENT PHASE (DEEP DIVE) */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 hover:border-cyan-500/40 transition">
              <div className="flex items-center justify-between pb-2 border-b border-zinc-800 mb-3">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-cyan-500 text-black font-extrabold text-xs flex items-center justify-center">1</span>
                  <h3 className="font-bold text-base text-zinc-100">Movement Phase</h3>
                </div>
                <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-zinc-800 text-cyan-400 border border-zinc-700">6.0 Core Rules</span>
              </div>

              <div className="space-y-3 text-xs text-zinc-300">
                <div className="p-3 bg-zinc-950 rounded border border-zinc-800">
                  <div className="font-bold text-cyan-300 mb-1">Step 1.1: Start of Turn &amp; Rallying</div>
                  <p className="text-zinc-400">
                    Falling back units must test 2D6 ≤ Leadership (Ld). If passed, unit is rallied and may immediately move up to its Initiative (I)&quot; as a normal move (cannot embark). If failed, unit must make another Fall Back move of 2D6&quot; directly toward the nearest table edge. Units with <RuleBadge name="Stubborn" variant="rule" /> ignore negative Ld modifiers.
                  </p>
                </div>

                <div className="p-3 bg-zinc-950 rounded border border-zinc-800">
                  <div className="font-bold text-cyan-300 mb-1">Step 1.2: Reserves Arrival (Battle Round 2+)</div>
                  <p className="text-zinc-400 mb-2">
                    Roll a D6 for each unit in Reserves. On a <strong>3+</strong>, the unit arrives this turn. Any units remaining in reserve at the start of Round 4 are destroyed (unless in Ongoing Reserves).
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                    <div className="p-2 bg-zinc-900 rounded border border-zinc-800">
                      <strong className="text-cyan-400 block"><RuleBadge name="Deep Strike" variant="rule" /></strong>
                      Arrives &gt;3&quot; from enemy. Roll D6 on Deep Strike table: 1-2 Mishap (back to reserve), 3-4 Scatter 5&quot;, 5-6 Direct Hit. Eligible to charge on arrival!
                    </div>
                    <div className="p-2 bg-zinc-900 rounded border border-zinc-800">
                      <strong className="text-cyan-400 block"><RuleBadge name="Outflank" variant="rule" /></strong>
                      Arrives wholly within M&quot; of any battlefield edge &gt;6&quot; from enemy units.
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-zinc-950 rounded border border-zinc-800">
                  <div className="font-bold text-cyan-300 mb-1">Step 1.3: Declare Unit Movement Actions (Pick 1 Unit at a Time)</div>
                  <ul className="space-y-1.5 text-zinc-400 pl-1">
                    <li>• <strong>Normal Move:</strong> Move each model up to Movement (M)&quot;. Must finish &gt;3&quot; from all enemy units. Units with <RuleBadge name="Fly" variant="rule" /> ignore terrain and models. Aircraft can switch between Zoom mode and <RuleBadge name="Hover" variant="rule" />.</li>
                    <li>• <strong>Advance:</strong> Move up to Movement + Initiative (I)&quot;. Adds +X&quot; if the unit has <RuleBadge name="Sprint" variant="rule" />. Cannot shoot or charge this turn unless it has <RuleBadge name="Fleet" variant="rule" />! Units with <RuleBadge name="Slow and Purposeful" variant="rule" /> cannot advance.</li>
                    <li>• <strong>Retreat:</strong> If a unit begins the phase within 1&quot; of an enemy model, it may retreat up to M&quot; to end &gt;3&quot; away. May only fire <RuleBadge name="Snap Shots" variant="rule" /> in shooting phase, unless equipped with <RuleBadge name="Fade & Fire" variant="rule" /> or <RuleBadge name="Fly" variant="rule" /> (which allows shooting at full BS).</li>
                    <li>• <strong>Remain Stationary:</strong> Models do not move. Required to fire Heavy weapons at full BS (unless the unit has <RuleBadge name="Relentless" variant="rule" />) and <RuleBadge name="Ordnance" variant="rule" /> weapons.</li>
                  </ul>
                </div>

                <div className="p-3 bg-zinc-950 rounded border border-zinc-800">
                  <div className="font-bold text-cyan-300 mb-1">Step 1.4: Transports &amp; Embarking / Disembarking</div>
                  <ul className="space-y-1 text-zinc-400 pl-1">
                    <li>• <strong>Disembark:</strong> May disembark up to M&quot; if the <RuleBadge name="Transport" variant="rule" /> remained stationary or moved less than half its M. Models inside an <RuleBadge name="Assault Vehicle" variant="rule" /> may shoot and charge after disembarking!</li>
                    <li>• <strong>Embark:</strong> A unit may embark if all models finish a Normal Move wholly within 3&quot; of the transport. Models cannot embark and disembark in the same turn.</li>
                    <li>• <strong>Emergency Disembark:</strong> If a transport is destroyed or wrecked, passengers place within 3&quot;; roll D6 per model, 1 is slain.</li>
                  </ul>
                </div>

                <div className="p-3 bg-zinc-950 rounded border border-zinc-800">
                  <div className="font-bold text-cyan-300 mb-1">Step 1.5: Terrain Hazards &amp; Coherency Check</div>
                  <p className="text-zinc-400">
                    Moving through <RuleBadge name="Difficult Terrain" variant="rule" /> reduces movement by 2&quot; (-2&quot; M) unless equipped with <RuleBadge name="Move through Cover" variant="rule" />. Moving through <RuleBadge name="Dangerous Terrain" variant="rule" /> requires a D6 test per model (rolls of 1 cause 1 automatic wound with no saves allowed; vehicles suffer Immobilised). Units must maintain <RuleBadge name="Unit Coherency" variant="rule" />.
                  </p>
                </div>
              </div>
            </div>

            {/* Quick summary cards for other phases */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div 
                onClick={() => setActivePhase('shooting')}
                className="bg-zinc-900 border border-zinc-800 rounded-lg p-3 hover:border-cyan-400/60 transition cursor-pointer group"
              >
                <div className="flex items-center justify-between pb-1.5 border-b border-zinc-800 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-cyan-500 text-black font-extrabold text-[11px] flex items-center justify-center">2</span>
                    <h4 className="font-bold text-sm text-zinc-100 group-hover:text-cyan-300 transition">Shooting Phase</h4>
                  </div>
                  <ChevronRight className="w-4 h-4 text-zinc-500 group-hover:text-cyan-400 group-hover:translate-x-0.5 transition" />
                </div>
                <p className="text-[11px] text-zinc-400 leading-relaxed">
                  Reactions (<RuleBadge name="Overwatch" variant="rule" />, <RuleBadge name="Smoke" variant="rule" />, <RuleBadge name="Go to Ground" variant="rule" />), 5-step attack sequence, BS hit table, S vs T wound chart, Armour AP cancellations, and Panic tests.
                </p>
              </div>

              <div 
                onClick={() => setActivePhase('charge')}
                className="bg-zinc-900 border border-zinc-800 rounded-lg p-3 hover:border-orange-400/60 transition cursor-pointer group"
              >
                <div className="flex items-center justify-between pb-1.5 border-b border-zinc-800 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-orange-500 text-black font-extrabold text-[11px] flex items-center justify-center">3</span>
                    <h4 className="font-bold text-sm text-zinc-100 group-hover:text-orange-300 transition">Charge Phase</h4>
                  </div>
                  <ChevronRight className="w-4 h-4 text-zinc-500 group-hover:text-orange-400 group-hover:translate-x-0.5 transition" />
                </div>
                <p className="text-[11px] text-zinc-400 leading-relaxed">
                  Target eligibility, defensive Overwatch snap shots, 2D6&quot; charge roll, disordered charge penalties, and base-to-base charging movement.
                </p>
              </div>

              <div 
                onClick={() => setActivePhase('combat')}
                className="bg-zinc-900 border border-zinc-800 rounded-lg p-3 hover:border-cyan-400/60 transition cursor-pointer group"
              >
                <div className="flex items-center justify-between pb-1.5 border-b border-zinc-800 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-cyan-500 text-black font-extrabold text-[11px] flex items-center justify-center">4</span>
                    <h4 className="font-bold text-sm text-zinc-100 group-hover:text-cyan-300 transition">Combat Phase</h4>
                  </div>
                  <ChevronRight className="w-4 h-4 text-zinc-500 group-hover:text-cyan-400 group-hover:translate-x-0.5 transition" />
                </div>
                <p className="text-[11px] text-zinc-400 leading-relaxed">
                  Strict Initiative order (10 to 0), <RuleBadge name="Hammer of Wrath" variant="rule" />, Pile-in 3&quot;, WS hit matrix, Combat Resolution, and <RuleBadge name="Sweeping Advance" variant="rule" /> pursuit.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 2. SHOOTING PHASE */}
      {/* ========================================================================= */}
      {activePhase === 'shooting' && (
        <div className="space-y-4">
          <div className="bg-zinc-900 rounded-lg border border-zinc-800 p-4">
            <h3 className="text-sm font-bold text-cyan-400 uppercase tracking-wider mb-2 flex items-center gap-2">
              <Crosshair className="w-4 h-4" /> 8.0 Detailed Shooting Phase Step-by-Step Flow
            </h3>
            <p className="text-xs text-zinc-300 leading-relaxed mb-4">
              The active player selects eligible units one by one to resolve ranged attacks. Click any rule chip to inspect its rule parameters.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-zinc-950 rounded border border-zinc-800">
                <div className="font-bold text-cyan-300 mb-1 flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-full bg-cyan-500 text-black font-extrabold text-[10px] flex items-center justify-center">1</span>
                  Select Unit &amp; Defensive Reactions
                </div>
                <p className="text-zinc-400 leading-relaxed">
                  Select 1 friendly unit that did not Advance, Retreat, or Fall Back. Target unit may declare defensive reactions:
                </p>
                <div className="mt-2 space-y-1 pl-1 text-[11px] text-zinc-300">
                  <div>• <RuleBadge name="Overwatch" variant="rule" />: Unit forfeits shooting now to fire Snap Shots when charged.</div>
                  <div>• <RuleBadge name="Smoke" variant="rule" />: Vehicle/unit gains 4+ Cover save until next movement phase.</div>
                  <div>• <RuleBadge name="Go to Ground" variant="rule" />: Infantry gains +1 Cover save (max 4+) but becomes <RuleBadge name="Pinned" variant="rule" />.</div>
                </div>
              </div>

              <div className="p-3 bg-zinc-950 rounded border border-zinc-800">
                <div className="font-bold text-cyan-300 mb-1 flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-full bg-cyan-500 text-black font-extrabold text-[10px] flex items-center justify-center">2</span>
                  Check Range, LOS &amp; Weapon Selection
                </div>
                <p className="text-zinc-400 leading-relaxed">
                  Measure base-to-base from firing model to closest visible target model. Each model fires 1 weapon, unless the unit has <RuleBadge name="Firing Protocols" variant="rule" />. Heavy weapons fire as <RuleBadge name="Snap Shots" variant="rule" /> if moved (unless equipped with <RuleBadge name="Relentless" variant="rule" />). Psykers may cast on 2D6 ≤ Ld using <RuleBadge name="Psyker" variant="rule" />.
                </p>
              </div>

              <div className="p-3 bg-zinc-950 rounded border border-zinc-800">
                <div className="font-bold text-cyan-300 mb-1 flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-full bg-cyan-500 text-black font-extrabold text-[10px] flex items-center justify-center">3</span>
                  Roll to Hit (Ballistic Skill)
                </div>
                <p className="text-zinc-400 leading-relaxed">
                  Roll D6 vs Ballistic Skill table. Unmodified 1 always fails. BS 6+ re-rolls 1s. Aircraft are <RuleBadge name="Aircraft" variant="rule" /> and only hit on unmodified 6s unless firer has <RuleBadge name="Skyfire" variant="rule" />.
                </p>
                <div className="mt-2 flex flex-wrap gap-1 text-[11px]">
                  <RuleBadge name="Spray" variant="rule" />
                  <RuleBadge name="Blast" variant="rule" />
                  <RuleBadge name="Master-Crafted" variant="rule" />
                  <RuleBadge name="Linked" variant="rule" />
                  <RuleBadge name="Gets Hot" variant="rule" />
                  <RuleBadge name="Indirect Fire" variant="rule" />
                </div>
              </div>

              <div className="p-3 bg-zinc-950 rounded border border-zinc-800">
                <div className="font-bold text-cyan-300 mb-1 flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-full bg-cyan-500 text-black font-extrabold text-[10px] flex items-center justify-center">4</span>
                  Roll to Wound or Penetrate Armour Value
                </div>
                <p className="text-zinc-400 leading-relaxed">
                  Compare Weapon Strength vs Target Toughness (S vs T). Against Vehicles, roll D6 + S vs Armour Value (Front, Side, Rear).
                </p>
                <div className="mt-2 flex flex-wrap gap-1 text-[11px]">
                  <RuleBadge name="Poison" variant="rule" />
                  <RuleBadge name="Rending" variant="rule" />
                  <RuleBadge name="Shred" variant="rule" />
                  <RuleBadge name="Melta" variant="rule" />
                  <RuleBadge name="Lance" variant="rule" />
                  <RuleBadge name="Armourbane" variant="rule" />
                  <RuleBadge name="Haywire" variant="rule" />
                </div>
              </div>

              <div className="p-3 bg-zinc-950 rounded border border-zinc-800">
                <div className="font-bold text-cyan-300 mb-1 flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-full bg-cyan-500 text-black font-extrabold text-[10px] flex items-center justify-center">5</span>
                  Allocate Wounds, Saves &amp; Instant Death
                </div>
                <p className="text-zinc-400 leading-relaxed">
                  Target takes Armour, Invulnerable, or Cover save. <strong>If weapon AP ≤ Target Save, Armour save is denied!</strong> Attacks with <RuleBadge name="Ignores Cover" variant="rule" /> deny Cover saves; <RuleBadge name="Bane" variant="rule" /> denies Invulnerable saves. If S ≥ 2xT or caused by <RuleBadge name="Murderous Strike" variant="rule" />, target suffers <RuleBadge name="Instant Death" variant="rule" />! Survived wounds may roll <RuleBadge name="Feel no Pain" variant="rule" />.
                </p>
              </div>

              <div className="p-3 bg-zinc-950 rounded border border-zinc-800">
                <div className="font-bold text-cyan-300 mb-1 flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-full bg-cyan-500 text-black font-extrabold text-[10px] flex items-center justify-center">6</span>
                  Panic &amp; Pinning Morale Tests
                </div>
                <p className="text-zinc-400 leading-relaxed">
                  If 25% or more of remaining models are slain, unit must pass a <RuleBadge name="Panic" variant="rule" /> test (2D6 ≤ Ld) or Fall Back 2D6&quot;. Weapons with <RuleBadge name="Pinning" variant="rule" /> force an immediate Pinning test. Units with <RuleBadge name="Stubborn" variant="rule" /> ignore negative penalties.
                </p>
              </div>
            </div>
          </div>

          {/* Interactive To-Hit BS Calculator */}
          <div className="bg-zinc-900 rounded-lg border border-zinc-800 p-4">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-200">Interactive Ballistic Skill (BS) Calculator</h4>
              <span className="text-xs font-mono text-cyan-400">Current BS: {interactiveBS}</span>
            </div>
            <div className="flex items-center gap-1.5 overflow-x-auto pb-2">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((bs) => (
                <button
                  key={bs}
                  onClick={() => setInteractiveBS(bs)}
                  className={`px-3 py-1.5 rounded font-mono text-xs transition ${
                    interactiveBS === bs
                      ? 'bg-cyan-500 text-black font-extrabold shadow-[0_0_8px_rgba(0,240,255,0.4)]'
                      : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
                  }`}
                >
                  BS {bs}
                </button>
              ))}
            </div>

            <div className="mt-3 p-3 rounded bg-zinc-950 border border-zinc-800 flex items-center justify-between flex-wrap gap-2">
              <div>
                <span className="text-xs text-zinc-400">Target Roll to Hit: </span>
                <strong className="text-lg font-mono text-cyan-400 ml-1">
                  {interactiveBS === 1 ? '6+' : interactiveBS === 2 ? '5+' : interactiveBS === 3 ? '4+' : interactiveBS === 4 ? '3+' : '2+'}
                </strong>
                {interactiveBS >= 6 && (
                  <span className="ml-2 text-xs text-emerald-400 font-medium">
                    (Re-rolls 1s on {interactiveBS === 6 ? '6+' : interactiveBS === 7 ? '5+' : interactiveBS === 8 ? '4+' : interactiveBS === 9 ? '3+' : '2+'})
                  </span>
                )}
              </div>
              <span className="text-[11px] text-zinc-400">Snap Shots always resolve at BS 1 (6+)</span>
            </div>
          </div>

          {/* Interactive To-Wound S vs T Calculator */}
          <div className="bg-zinc-900 rounded-lg border border-zinc-800 p-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-200 mb-3">Strength vs Toughness To-Wound Calculator</h4>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[11px] text-zinc-400 block mb-1">Attacking Weapon Strength: {attackerS}</label>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={attackerS}
                  onChange={(e) => setAttackerS(Number(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </div>
              <div>
                <label className="text-[11px] text-zinc-400 block mb-1">Target Model Toughness: {targetT}</label>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={targetT}
                  onChange={(e) => setTargetT(Number(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </div>
            </div>

            <div className="mt-3 p-3 rounded bg-zinc-950 border border-zinc-800 flex items-center justify-between">
              <div>
                <span className="text-xs text-zinc-400">Required Wound Roll: </span>
                <strong className="text-lg font-mono text-cyan-400 ml-1">
                  {getToWoundTarget(attackerS, targetT)}
                </strong>
              </div>
              {attackerS >= targetT * 2 && (
                <span className="text-xs font-bold text-rose-400 flex items-center gap-1 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/30">
                  <Skull className="w-3.5 h-3.5" /> INSTANT DEATH
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 3. CHARGE PHASE */}
      {/* ========================================================================= */}
      {activePhase === 'charge' && (
        <div className="space-y-4">
          <div className="bg-zinc-900 rounded-lg border border-zinc-800 p-4">
            <h3 className="text-sm font-bold text-orange-400 uppercase tracking-wider mb-2 flex items-center gap-2">
              <Zap className="w-4 h-4" /> 11.0 Detailed Charge Phase Checklist
            </h3>
            <p className="text-xs text-zinc-300 leading-relaxed mb-4">
              The active player declares and resolves charges one unit at a time. A successful charge grants <strong>+1 Attack (A)</strong> in melee combat!
            </p>

            <div className="space-y-3 text-xs">
              <div className="p-3 bg-zinc-950 rounded border border-zinc-800">
                <div className="font-bold text-orange-300 mb-1">Step 3.1: Check Unit Eligibility</div>
                <p className="text-zinc-400 leading-relaxed">
                  Unit did NOT Advance (unless it has <RuleBadge name="Fleet" variant="rule" />), did NOT Retreat, did NOT Fall Back, and did not fire Heavy or Rapid Fire weapons (unless it has <RuleBadge name="Relentless" variant="rule" />). Units with Assault weapons, Pistols, or Grenades can freely charge after shooting.
                </p>
              </div>

              <div className="p-3 bg-zinc-950 rounded border border-zinc-800">
                <div className="font-bold text-orange-300 mb-1">Step 3.2: Declare Charge Target(s)</div>
                <p className="text-zinc-400 leading-relaxed">
                  Declare 1 or more enemy units within 12&quot; and visible as the target(s) of the charge. <strong>Target Restriction:</strong> If the charging unit fired in the Shooting Phase, it MUST declare at least one target that it shot at!
                </p>
              </div>

              <div className="p-3 bg-zinc-950 rounded border border-zinc-800">
                <div className="font-bold text-orange-300 mb-1">Step 3.3: Resolve Defensive Overwatch</div>
                <p className="text-zinc-400 leading-relaxed">
                  If the target unit set to <RuleBadge name="Overwatch" variant="rule" /> in the Shooting Phase, it may fire at the charging unit before charge distance is rolled. Overwatch attacks resolve as <RuleBadge name="Snap Shots" variant="rule" /> (BS 1, hitting on 6s). Weapons with <RuleBadge name="Spray" variant="rule" /> score a maximum of 5 automatic hits. Slain charging models are removed before the charge roll!
                </p>
              </div>

              <div className="p-3 bg-zinc-950 rounded border border-zinc-800">
                <div className="font-bold text-orange-300 mb-1">Step 3.4: Roll Charge Distance (2D6&quot;)</div>
                <p className="text-zinc-400 leading-relaxed">
                  Roll <strong>2D6&quot;</strong>. Units with <RuleBadge name="Sprint" variant="rule" /> add +X&quot; to their charge roll. Charging through <RuleBadge name="Difficult Terrain" variant="rule" /> inflicts a -2&quot; distance penalty (unless equipped with <RuleBadge name="Move through Cover" variant="rule" />).
                </p>
              </div>

              <div className="p-3 bg-zinc-950 rounded border border-zinc-800">
                <div className="font-bold text-orange-300 mb-1">Step 3.5: Move Charging Models or Resolve Failed Charge</div>
                <ul className="space-y-1.5 text-zinc-400 pl-1">
                  <li>• <strong>Successful Charge:</strong> If the roll is enough to bring the first charging model within 1/2&quot; of the target, the charge succeeds! Remaining models move up to the rolled distance, maintaining <RuleBadge name="Unit Coherency" variant="rule" /> and seeking base contact. Gains <strong>+1 Attack bonus</strong>!</li>
                  <li>• <strong>Disordered Charge:</strong> Charging through difficult/dangerous terrain (-2&quot;), charging multiple targets, or charging Aircraft counts as Disordered: the unit <strong>loses the +1 Attack bonus</strong>!</li>
                  <li>• <strong>Failed Charge:</strong> If distance is insufficient, models may make a surge move up to their Initiative (I)&quot; directly toward the target, but must remain &gt;3&quot; from enemy models and cannot fight this turn.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 4. COMBAT PHASE */}
      {/* ========================================================================= */}
      {activePhase === 'combat' && (
        <div className="space-y-4">
          <div className="bg-zinc-900 rounded-lg border border-zinc-800 p-4">
            <h3 className="text-sm font-bold text-cyan-400 uppercase tracking-wider mb-2 flex items-center gap-2">
              <Swords className="w-4 h-4" /> 12.0 Melee Combat Sequence &amp; The Initiative Order
            </h3>
            <p className="text-xs text-zinc-300 leading-relaxed mb-3">
              Combats do not alternate randomly! They resolve strictly through <strong>Initiative Steps 10 down to 0</strong>. All models fighting at the same Initiative step strike simultaneously (slain models in that step still get to strike before removal).
            </p>

            <div className="space-y-2 text-xs">
              <div className="p-2.5 rounded bg-zinc-950 border border-cyan-500/40">
                <div className="flex items-center justify-between font-mono font-bold text-cyan-400 mb-1">
                  <span>Initiative 10: Hammer of Wrath &amp; Extreme Speed</span>
                  <span className="text-[10px] bg-cyan-950 px-1.5 py-0.5 rounded border border-cyan-700">Step 10</span>
                </div>
                <p className="text-zinc-300">
                  Models with Initiative 10 strike here. Charging units equipped with <RuleBadge name="Hammer of Wrath" variant="rule" /> make their bonus attacks automatically at Strength User AP6 (AP2 if W4+ Monster/Vehicle). <RuleBadge name="Swift Strike" variant="rule" /> weapons also resolve at Step 10!
                </p>
              </div>

              <div className="p-2.5 rounded bg-zinc-950 border border-zinc-800">
                <div className="flex items-center justify-between font-mono font-bold text-cyan-400 mb-1">
                  <span>Initiative 9 to 2: Natural Initiative &amp; Characters</span>
                  <span className="text-[10px] bg-zinc-800 px-1.5 py-0.5 rounded border border-zinc-700">Steps 9 - 2</span>
                </div>
                <p className="text-zinc-300 mb-1">
                  Models strike in descending order of their current Initiative characteristic. Units that charged with <RuleBadge name="Sudden Strike" variant="rule" /> gain +1 to their Initiative for this phase!
                </p>
                <div className="pl-2 border-l border-zinc-800 space-y-1 text-zinc-400 text-[11px]">
                  <div>• <strong>Pile-In:</strong> Each model moves up to 3&quot; toward the nearest enemy in melee.</div>
                  <div>• <strong>Attacks Count:</strong> Base A + 1 (Charge bonus) + 1 (Dual melee or Pistol, unless <RuleBadge name="Two-Handed" variant="rule" /> or <RuleBadge name="Specialist Weapon" variant="rule" />). Also apply <RuleBadge name="Counter Attack" variant="rule" />, <RuleBadge name="Zealot" variant="rule" />, <RuleBadge name="Frenzy" variant="rule" />, and <RuleBadge name="Rage" variant="rule" />!</div>
                  <div>• <strong>To-Hit Matrix:</strong> Compare Attacker WS vs Defender WS. Modified by <RuleBadge name="Parry" variant="rule" /> or <RuleBadge name="Preferred Enemy" variant="rule" />.</div>
                  <div>• <strong>To-Wound:</strong> S vs T (or Rear AV vs Vehicles). Check <RuleBadge name="Furious Charge" variant="rule" />, <RuleBadge name="Rending" variant="rule" />, <RuleBadge name="Shred" variant="rule" />, <RuleBadge name="Murderous Strike" variant="rule" />.</div>
                  <div>• <strong>Saves:</strong> <em>Invulnerable saves ONLY!</em> (<strong>NO Cover Saves in Melee!</strong>). Cancelled if weapon has <RuleBadge name="Bane" variant="rule" />.</div>
                </div>
              </div>

              <div className="p-2.5 rounded bg-zinc-950 border border-zinc-800">
                <div className="flex items-center justify-between font-mono font-bold text-cyan-400 mb-1">
                  <span>Initiative 1: Heavy &amp; Unwieldy Weapons</span>
                  <span className="text-[10px] bg-zinc-800 px-1.5 py-0.5 rounded border border-zinc-700">Step 1</span>
                </div>
                <p className="text-zinc-300">
                  Massive weapons with <RuleBadge name="Unwieldy" variant="rule" /> (Power Fists, Thunder Hammers, heavy klaws) strike at Step 1. Models with <RuleBadge name="Last Stand" variant="rule" /> that were slain earlier fight here before being removed from the battlefield!
                </p>
              </div>

              <div className="p-2.5 rounded bg-zinc-950 border border-amber-500/40">
                <div className="flex items-center justify-between font-mono font-bold text-amber-400 mb-1">
                  <span>Initiative 0: Combat Resolution, Panic &amp; Sweeping Advance</span>
                  <span className="text-[10px] bg-amber-950 px-1.5 py-0.5 rounded border border-amber-700">Step 0</span>
                </div>
                <p className="text-zinc-300 leading-relaxed mb-2">
                  Total all unsaved wounds inflicted by each side. The side that inflicted more wounds wins the combat!
                </p>
                <div className="space-y-1.5 text-zinc-400 text-[11px] pl-1">
                  <div>• <strong>Hit &amp; Run:</strong> Models with <RuleBadge name="Hit & Run" variant="rule" /> may test Initiative (D6 ≤ I) to immediately disengage up to 3D6&quot;.</div>
                  <div>• <strong>Panic Test:</strong> The losing unit must pass a <RuleBadge name="Panic" variant="rule" /> test (2D6 ≤ Ld). On failure, the unit falls back 2D6&quot; directly towards its board edge.</div>
                  <div>• <strong>Sweeping Advance:</strong> The winning unit may pursue by rolling I + D6&quot; vs the fleeing unit&apos;s I + D6&quot;. Units with <RuleBadge name="Crusader" variant="rule" /> roll an extra D6! If the victor equals or beats the fleeing roll, the fleeing unit suffers automatic casualties (no saves) and remains locked!</div>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive WS vs WS Calculator */}
          <div className="bg-zinc-900 rounded-lg border border-zinc-800 p-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-200 mb-3">Weapon Skill (WS) Melee To-Hit Matrix</h4>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[11px] text-zinc-400 block mb-1">Attacker Weapon Skill: {attackerWS}</label>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={attackerWS}
                  onChange={(e) => setAttackerWS(Number(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </div>
              <div>
                <label className="text-[11px] text-zinc-400 block mb-1">Defender Weapon Skill: {defenderWS}</label>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={defenderWS}
                  onChange={(e) => setDefenderWS(Number(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </div>
            </div>

            <div className="mt-3 p-3 rounded bg-zinc-950 border border-zinc-800 flex items-center justify-between">
              <div>
                <span className="text-xs text-zinc-400">Required Melee Hit Roll: </span>
                <strong className="text-lg font-mono text-cyan-400 ml-1">
                  {getMeleeToHitTarget(attackerWS, defenderWS)}
                </strong>
              </div>
              <span className="text-[11px] text-zinc-400">Unmodified 1 fails, 6 always hits</span>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 5. VEHICLE DAMAGE CHART */}
      {/* ========================================================================= */}
      {activePhase === 'damage' && (
        <div className="space-y-4">
          <div className="bg-zinc-900 rounded-lg border border-zinc-800 p-4">
            <div className="flex items-center justify-between pb-3 border-b border-zinc-800 mb-3">
              <div>
                <h3 className="text-sm font-bold text-rose-400 uppercase tracking-wider flex items-center gap-2">
                  <Flame className="w-4 h-4" /> 10.1 Vehicle Damage Chart Roller
                </h3>
                <p className="text-xs text-zinc-400">
                  When a weapon penetrates Armour Value (D6 + S ≥ AV), roll on this chart. Weapons with <RuleBadge name="Tank Hunters" variant="rule" /> roll 2D6 and pick the result!
                </p>
              </div>
              <button
                onClick={handleRollVehicleDamage}
                className="px-3.5 py-2 rounded bg-rose-500/20 text-rose-300 border border-rose-500/50 hover:bg-rose-500/30 font-bold text-xs uppercase tracking-wider shadow-[0_0_12px_rgba(244,63,94,0.3)] active:scale-95 transition"
              >
                Roll Penetration Result
              </button>
            </div>

            {/* AP Modifiers buttons */}
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs text-zinc-400">Weapon AP Modifier:</span>
              <button
                onClick={() => setVehicleApMod(-1)}
                className={`px-2.5 py-1 rounded text-xs font-mono transition ${
                  vehicleApMod === -1 ? 'bg-rose-500 text-black font-bold' : 'bg-zinc-800 text-zinc-300'
                }`}
              >
                AP &apos;-&apos; (-1)
              </button>
              <button
                onClick={() => setVehicleApMod(0)}
                className={`px-2.5 py-1 rounded text-xs font-mono transition ${
                  vehicleApMod === 0 ? 'bg-rose-500 text-black font-bold' : 'bg-zinc-800 text-zinc-300'
                }`}
              >
                AP 3-6 (+0)
              </button>
              <button
                onClick={() => setVehicleApMod(1)}
                className={`px-2.5 py-1 rounded text-xs font-mono transition ${
                  vehicleApMod === 1 ? 'bg-rose-500 text-black font-bold' : 'bg-zinc-800 text-zinc-300'
                }`}
              >
                AP 2 (+1)
              </button>
              <button
                onClick={() => setVehicleApMod(2)}
                className={`px-2.5 py-1 rounded text-xs font-mono transition ${
                  vehicleApMod === 2 ? 'bg-rose-500 text-black font-bold' : 'bg-zinc-800 text-zinc-300'
                }`}
              >
                AP 1 (+2)
              </button>
            </div>

            {/* Result display */}
            {vehicleDamageRoll !== null && (
              <div className="p-3 rounded bg-zinc-950 border border-rose-500/40 mb-4 animate-in fade-in duration-200">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-mono text-zinc-400">Modified Chart Roll Result:</span>
                  <span className="text-base font-bold font-mono text-rose-400">{vehicleDamageRoll}</span>
                </div>
                <div className="text-sm font-bold text-zinc-100">
                  {vehicleDamageRoll <= 1 && '1: Superficial Damage — The attack bounces or only inflicts superficial cosmetic damage.'}
                  {(vehicleDamageRoll === 2 || vehicleDamageRoll === 3) && '2-3: Crew Shaken or Injured — Vehicle is Automatically Pinned!'}
                  {(vehicleDamageRoll === 4 || vehicleDamageRoll === 5) && '4-5: Weapon Destroyed — Primary weapon is destroyed. If none left, Secondary weapons destroyed. If none left, becomes Immobilised.'}
                  {vehicleDamageRoll === 6 && '6: Immobilised — Cannot move, charge, pile-in, or sweeping advance. (Aircraft explode on Critical hit instead). If already immobilised, counts as Weapon Destroyed.'}
                  {vehicleDamageRoll >= 7 && (
                    <div className="space-y-1 text-rose-300">
                      <div>7+: CRITICAL HIT!</div>
                      {criticalSubRoll && (
                        <div className="text-xs text-zinc-300 pl-2">
                          Sub-Roll D3 = {criticalSubRoll}:{' '}
                          {criticalSubRoll === 1 && 'Crippled — Vehicle is a wreck. Remains as Difficult Terrain.'}
                          {criticalSubRoll === 2 && 'Explodes! — All models within 5" take 1 S5 AP5 hit. Becomes wreck.'}
                          {criticalSubRoll === 3 && 'Out of Control! — Moves D6" in random direction, then explodes 5" S5 AP5 and becomes wreck.'}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Static Table Reference */}
            <div className="space-y-2 text-xs">
              <div className="p-2 rounded bg-zinc-950 border border-zinc-800 flex justify-between">
                <span className="font-bold text-zinc-200 w-16">1:</span>
                <span className="text-zinc-400 flex-1">Superficial damage (bounces or cosmetic only).</span>
              </div>
              <div className="p-2 rounded bg-zinc-950 border border-zinc-800 flex justify-between">
                <span className="font-bold text-zinc-200 w-16">2 - 3:</span>
                <span className="text-zinc-400 flex-1">Crew shaken or injured. Vehicle is automatically <RuleBadge name="Pinned" variant="rule" />.</span>
              </div>
              <div className="p-2 rounded bg-zinc-950 border border-zinc-800 flex justify-between">
                <span className="font-bold text-zinc-200 w-16">4 - 5:</span>
                <span className="text-zinc-400 flex-1">Weapon destroyed (Primary first; if none, Secondary; if none, Immobilised).</span>
              </div>
              <div className="p-2 rounded bg-zinc-950 border border-zinc-800 flex justify-between">
                <span className="font-bold text-zinc-200 w-16">6:</span>
                <span className="text-zinc-400 flex-1">Immobilised. No movement/charge. (Aircraft explode). If already immobilised = weapon destroyed.</span>
              </div>
              <div className="p-2 rounded bg-zinc-950 border border-rose-500/30 flex justify-between">
                <span className="font-bold text-rose-400 w-16">7+:</span>
                <span className="text-zinc-300 flex-1">Critical Hit! Roll D3: 1=Crippled, 2=Explodes 5&quot; S5 AP5, 3=Out of Control D6&quot; &amp; explodes. Super-heavies with <RuleBadge name="Super Heavy" variant="rule" /> lose 1 Structure Point.</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 6. DICE TABLES */}
      {/* ========================================================================= */}
      {activePhase === 'tables' && (
        <div className="space-y-4">
          {/* Perils of the Warp */}
          <div className="bg-zinc-900 rounded-lg border border-zinc-800 p-4">
            <h3 className="text-xs font-bold text-purple-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" /> Perils of the Warp Table (Double 1 or Double 6)
            </h3>
            <p className="text-xs text-zinc-400 mb-3">
              Triggered when casting powers with <RuleBadge name="Psyker" variant="rule" /> on double 1 or double 6. Can be modified by wargear like Gyrinx Familiar.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <div className="p-2 bg-zinc-950 rounded border border-zinc-800">
                <span className="font-bold text-zinc-200">1: </span>
                <span className="text-zinc-400">Nothing happens... For now.</span>
              </div>
              <div className="p-2 bg-zinc-950 rounded border border-zinc-800">
                <span className="font-bold text-zinc-200">2: </span>
                <span className="text-zinc-400">Psyker takes 1 automatic wound with no saves.</span>
              </div>
              <div className="p-2 bg-zinc-950 rounded border border-zinc-800">
                <span className="font-bold text-zinc-200">3: </span>
                <span className="text-zinc-400">Psyker takes D3 automatic wounds with no saves.</span>
              </div>
              <div className="p-2 bg-zinc-950 rounded border border-zinc-800">
                <span className="font-bold text-zinc-200">4: </span>
                <span className="text-zinc-400">Cannot cast anymore powers this Shooting Phase.</span>
              </div>
              <div className="p-2 bg-zinc-950 rounded border border-zinc-800">
                <span className="font-bold text-zinc-200">5: </span>
                <span className="text-zinc-400">Empowered! +1 Strength and Toughness until round end.</span>
              </div>
              <div className="p-2 bg-zinc-950 rounded border border-rose-500/30">
                <span className="font-bold text-rose-400">6: </span>
                <span className="text-rose-300">Dragged into the Warp and slain instantly! Remove model.</span>
              </div>
            </div>
          </div>

          {/* Deep Strike Mishap Table */}
          <div className="bg-zinc-900 rounded-lg border border-zinc-800 p-4">
            <h3 className="text-xs font-bold text-cyan-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Radio className="w-4 h-4" /> <RuleBadge name="Deep Strike" variant="rule" /> Table (D6)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
              <div className="p-2 bg-zinc-950 rounded border border-rose-500/30">
                <div className="font-bold text-rose-400">1 - 2: Mishap!</div>
                <p className="text-zinc-400 mt-0.5">Removed from battlefield and placed back into ongoing reserve.</p>
              </div>
              <div className="p-2 bg-zinc-950 rounded border border-amber-500/30">
                <div className="font-bold text-amber-400">3 - 4: Minimal Deviation</div>
                <p className="text-zinc-400 mt-0.5">Opponent scatters unit within 5&quot; of intended placement.</p>
              </div>
              <div className="p-2 bg-zinc-950 rounded border border-emerald-500/30">
                <div className="font-bold text-emerald-400">5 - 6: Perfect Landing</div>
                <p className="text-zinc-400 mt-0.5">Arrives exactly on target without scattering. Eligible to charge!</p>
              </div>
            </div>
          </div>

          {/* Night Fighting Table */}
          <div className="bg-zinc-900 rounded-lg border border-zinc-800 p-4">
            <h3 className="text-xs font-bold text-zinc-200 uppercase tracking-wider mb-2">Night Fighting Table (2D6)</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
              <div className="p-2 bg-zinc-950 rounded border border-zinc-800">
                <div className="font-bold text-cyan-400">2 - 4: Dawn</div>
                <p className="text-zinc-400 mt-0.5">Night Fighting applies in Battle Rounds 1 and 2.</p>
              </div>
              <div className="p-2 bg-zinc-950 rounded border border-zinc-800">
                <div className="font-bold text-zinc-300">5 - 9: Day</div>
                <p className="text-zinc-400 mt-0.5">Night Fighting rule is not used.</p>
              </div>
              <div className="p-2 bg-zinc-950 rounded border border-zinc-800">
                <div className="font-bold text-purple-400">10 - 12: Dusk</div>
                <p className="text-zinc-400 mt-0.5">Night Fighting applies in Battle Rounds 4 and 5.</p>
              </div>
            </div>
            <p className="text-[11px] text-zinc-400 mt-2">
              <strong>Night Fighting Effect:</strong> No unit is visible for shooting attacks unless within 18&quot;. Units with <RuleBadge name="Night Vision" variant="rule" /> ignore this restriction.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
