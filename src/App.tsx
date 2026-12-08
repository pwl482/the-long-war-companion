/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  BookOpen, 
  Shield, 
  Trophy, 
  Swords, 
  Skull, 
  Download, 
  Upload, 
  HelpCircle,
  Database
} from 'lucide-react';
import { RulesTab } from './components/RulesTab';
import { ArmyBuilderTab } from './components/ArmyBuilderTab';
import { GameTrackerTab } from './components/GameTrackerTab';
import { BattleFlowTab } from './components/BattleFlowTab';
import { PWAInstallButton } from './components/PWAInstallButton';
import { OfflineIndicator } from './components/OfflineIndicator';
import { StorageService } from './services/storage';
import { RuleSection, BattlePack, CodexData } from './types/rules';
import { ArmyList } from './types/army';

export default function App() {
  const [activeTab, setActiveTab] = useState<'rules' | 'builder' | 'tracker' | 'flow'>('rules');
  const [coreRules, setCoreRules] = useState<RuleSection[]>(() => StorageService.getCoreRules());
  const [battlePacks, setBattlePacks] = useState<BattlePack[]>(() => StorageService.getBattlePacks());
  const [codices, setCodices] = useState<CodexData[]>(() => StorageService.getCodices());
  const [armyLists, setArmyLists] = useState<ArmyList[]>(() => StorageService.getArmyLists());
  const [pendingArmyForTracker, setPendingArmyForTracker] = useState<ArmyList | null>(null);

  const handleRulesUpdated = (newCore: RuleSection[], newBp: BattlePack[], newCodices: CodexData[]) => {
    setCoreRules(newCore);
    setBattlePacks(newBp);
    setCodices(newCodices);
  };

  const handleLoadIntoTracker = (army: ArmyList) => {
    setPendingArmyForTracker(army);
    setActiveTab('tracker');
  };

  const handleViewArmyListInBuilder = (armyId: string) => {
    setActiveTab('builder');
  };

  return (
    <div className="min-h-screen bg-[#070a0f] text-zinc-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-black">
      <OfflineIndicator />

      {/* TOP COMMAND HEADER */}
      <header className="sticky top-0 z-40 bg-[#0b1017]/95 backdrop-blur-md border-b border-zinc-800 shadow-[0_4px_20px_rgba(0,0,0,0.6)]">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-2">
          {/* Brand Logo & Title */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded bg-gradient-to-br from-cyan-500 via-blue-700 to-zinc-900 p-0.5 shadow-[0_0_12px_rgba(0,240,255,0.35)] flex items-center justify-center">
              <Skull className="w-5 h-5 text-zinc-100" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-black text-sm tracking-widest uppercase bg-gradient-to-r from-cyan-300 via-zinc-100 to-cyan-400 bg-clip-text text-transparent">
                  THE LONG WAR
                </h1>
                <span className="text-[9px] font-mono font-bold px-1.5 py-0.2 rounded bg-cyan-950 text-cyan-300 border border-cyan-800/80">
                  v5.0
                </span>
              </div>
              <p className="text-[10px] text-zinc-400 tracking-wider font-mono hidden sm:block">
                WARHAMMER 40K TACTICAL COMPANION
              </p>
            </div>
          </div>

          {/* Desktop Navigation Tabs */}
          <nav className="hidden md:flex items-center gap-1 bg-zinc-950/80 p-1 rounded-lg border border-zinc-800 text-xs font-semibold">
            <button
              onClick={() => setActiveTab('rules')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded transition cursor-pointer ${
                activeTab === 'rules'
                  ? 'bg-cyan-500 text-black font-extrabold shadow-[0_0_10px_rgba(0,240,255,0.4)]'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Rules Database</span>
            </button>

            <button
              onClick={() => setActiveTab('builder')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded transition cursor-pointer ${
                activeTab === 'builder'
                  ? 'bg-cyan-500 text-black font-extrabold shadow-[0_0_10px_rgba(0,240,255,0.4)]'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Army Builder</span>
            </button>

            <button
              onClick={() => setActiveTab('tracker')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded transition cursor-pointer ${
                activeTab === 'tracker'
                  ? 'bg-cyan-500 text-black font-extrabold shadow-[0_0_10px_rgba(0,240,255,0.4)]'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Trophy className="w-3.5 h-3.5" />
              <span>Game Tracker</span>
            </button>

            <button
              onClick={() => setActiveTab('flow')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded transition cursor-pointer ${
                activeTab === 'flow'
                  ? 'bg-cyan-500 text-black font-extrabold shadow-[0_0_10px_rgba(0,240,255,0.4)]'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Swords className="w-3.5 h-3.5" />
              <span>Battle Flow</span>
            </button>
          </nav>

          {/* Right Header Actions */}
          <div className="flex items-center gap-2">
            <PWAInstallButton />
          </div>
        </div>
      </header>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-3 sm:p-6">
        {activeTab === 'rules' && (
          <RulesTab
            coreRules={coreRules}
            battlePacks={battlePacks}
            codices={codices}
            onRulesUpdated={handleRulesUpdated}
          />
        )}

        {activeTab === 'builder' && (
          <ArmyBuilderTab
            codices={codices}
            battlePacks={battlePacks}
            coreRules={coreRules}
            onOpenRulesReference={() => setActiveTab('rules')}
            onLoadIntoGameTracker={handleLoadIntoTracker}
          />
        )}

        {activeTab === 'tracker' && (
          <GameTrackerTab
            battlePacks={battlePacks}
            codices={codices}
            armyLists={armyLists}
            onSwitchToTab={(t) => setActiveTab(t)}
            onViewArmyListInBuilder={handleViewArmyListInBuilder}
            initialArmyToLoad={pendingArmyForTracker}
          />
        )}

        {activeTab === 'flow' && <BattleFlowTab />}
      </main>

      {/* MOBILE-FIRST BOTTOM NAVIGATION BAR */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#090e15]/95 backdrop-blur-md border-t border-zinc-800 flex items-center justify-around py-1.5 px-2 safe-area-pb">
        <button
          onClick={() => setActiveTab('rules')}
          className={`flex flex-col items-center gap-0.5 py-1 px-2.5 rounded transition ${
            activeTab === 'rules' ? 'text-cyan-400 font-bold' : 'text-zinc-500 hover:text-zinc-300'
          }`}
        >
          <BookOpen className="w-5 h-5" />
          <span className="text-[10px] tracking-tight uppercase">Rules</span>
        </button>

        <button
          onClick={() => setActiveTab('builder')}
          className={`flex flex-col items-center gap-0.5 py-1 px-2.5 rounded transition ${
            activeTab === 'builder' ? 'text-cyan-400 font-bold' : 'text-zinc-500 hover:text-zinc-300'
          }`}
        >
          <Shield className="w-5 h-5" />
          <span className="text-[10px] tracking-tight uppercase">Builder</span>
        </button>

        <button
          onClick={() => setActiveTab('tracker')}
          className={`flex flex-col items-center gap-0.5 py-1 px-2.5 rounded transition ${
            activeTab === 'tracker' ? 'text-cyan-400 font-bold' : 'text-zinc-500 hover:text-zinc-300'
          }`}
        >
          <Trophy className="w-5 h-5" />
          <span className="text-[10px] tracking-tight uppercase">Tracker</span>
        </button>

        <button
          onClick={() => setActiveTab('flow')}
          className={`flex flex-col items-center gap-0.5 py-1 px-2.5 rounded transition ${
            activeTab === 'flow' ? 'text-cyan-400 font-bold' : 'text-zinc-500 hover:text-zinc-300'
          }`}
        >
          <Swords className="w-5 h-5" />
          <span className="text-[10px] tracking-tight uppercase">Flow</span>
        </button>
      </nav>
    </div>
  );
}
