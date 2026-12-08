import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { ArmyList, ArmyDetachment, ArmyUnit, sortArmyUnitsByRole } from '../types/army';
import { CodexData, BattlePack, UnitDataSheet, WeaponProfile, StatLine } from '../types/rules';
import { RuleGlossaryService, extractAcquiredItem } from './ruleGlossary';
import { getEffectiveModelsCount, getUnitWargearWithCounts, CalculatedWargearItem } from '../utils/wargearCalculator';

// Helper to safely trigger PDF download in browser / iframe environments
function savePDF(doc: jsPDF, filename: string) {
  if (typeof window !== 'undefined' && typeof document !== 'undefined') {
    try {
      const blob = doc.output('blob');
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.style.display = 'none';
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      setTimeout(() => {
        try {
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
        } catch (e) {
          // ignore cleanup error
        }
      }, 500);
      return;
    } catch (err) {
      console.warn('Fallback to standard doc.save:', err);
    }
  }
  doc.save(filename);
}

// Helper to add clean footer with page numbering to all pages in a jsPDF document
function addPageNumbers(doc: jsPDF, title: string, margin = 10) {
  const pageCount = doc.getNumberOfPages();
  const pageWidth = doc.internal.pageSize.getWidth();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(130, 140, 150);
    // Left footer
    doc.text(`The Long War — ${title}`, margin, 290);
    // Right footer
    doc.text(`Page ${i} of ${pageCount}`, pageWidth - margin, 290, { align: 'right' });
    // Thin line above footer
    doc.setDrawColor(210, 215, 220);
    doc.setLineWidth(0.2);
    doc.line(margin, 286, pageWidth - margin, 286);
  }
}

// ============================================================================
// 1. ARMY LIST PDF EXPORT
// ============================================================================

export function exportArmyListToPDF(
  army: ArmyList,
  codices: CodexData[],
  battlePacks: BattlePack[]
) {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const allUnits = codices.flatMap((c) => c.units);
  const primaryCodex = codices.find((c) => c.faction === army.primaryFaction) || codices[0];
  const battlePack = battlePacks.find((bp) => bp.id === army.battlePackId) || battlePacks[0];

  // Calculate total points
  const totalPoints = army.detachments.reduce(
    (sum, d) => sum + d.units.reduce((uSum, u) => uSum + (u.totalPoints || 0), 0),
    0
  );

  let currentY = 16;
  const margin = 10;
  const tableWidth = 190;

  // Title & Header Banner
  doc.setFillColor(15, 23, 42); // slate-900
  doc.rect(margin, currentY, tableWidth, 22, 'F');

  doc.setTextColor(248, 250, 252);
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text(army.name || 'Army Roster', margin + 4, currentY + 9);

  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(148, 163, 184);
  const subtitle = `Faction: ${army.primaryFaction}  |  Battle Pack: ${battlePack?.name || 'Standard'}  |  Points: ${totalPoints} / ${army.pointsLimit} pts`;
  doc.text(subtitle, margin + 4, currentY + 16);

  currentY += 28;

  // Detachments & Warlord Summary Box
  const warlordUnit = army.detachments
    .flatMap((d) => d.units)
    .find((u) => u.isWarlord);
  const warlordDef = warlordUnit ? allUnits.find((u) => u.id === warlordUnit.unitDefId) : null;
  const warlordTraitName = warlordUnit?.warlordTrait;
  const warlordTraitEntry = warlordTraitName ? RuleGlossaryService.getEntry(warlordTraitName) : null;
  const secondaryTraitName = warlordUnit?.secondaryWarlordTrait;
  const secondaryTraitEntry = secondaryTraitName ? RuleGlossaryService.getEntry(secondaryTraitName) : null;

  const detInfoRows: string[][] = [];
  army.detachments.forEach((d) => {
    const dCodex = codices.find((c) => c.faction === d.faction) || primaryCodex;
    const detRiteId = d.riteOfWarId || (d.id === 'primary' ? army.primaryRiteOfWarId : undefined);
    const rite = dCodex.ritesOfWar?.find((r) => r.id === detRiteId);
    const dPoints = d.units.reduce((s, u) => s + (u.totalPoints || 0), 0);
    const hasAllegiance = dCodex.allegiances && dCodex.allegiances.length > 0 && d.allegiance;
    detInfoRows.push([
      d.id === 'primary' ? 'Primary Detachment' : 'Allied Detachment',
      `${d.faction}${hasAllegiance ? ` (${d.allegiance})` : ''}`,
      rite ? `${rite.name}` : 'None',
      `${d.units.length} units`,
      `${dPoints} pts`,
    ]);
  });

  autoTable(doc, {
    startY: currentY,
    head: [['Detachment', 'Faction & Allegiance', 'Rite of War', 'Units', 'Points']],
    body: detInfoRows,
    theme: 'grid',
    headStyles: { fillColor: [30, 41, 59], textColor: [255, 255, 255], fontStyle: 'bold', fontSize: 8 },
    bodyStyles: { fontSize: 8, textColor: [30, 41, 59] },
    margin: { left: margin, right: margin },
  });

  currentY = (doc as any).lastAutoTable.finalY + 6;

  // Warlord Trait Box (if present)
  if (warlordUnit && warlordDef) {
    const wlName = warlordUnit.customName || warlordDef.name;
    const traitTitle = warlordTraitEntry ? warlordTraitEntry.title : warlordTraitName || 'Standard Trait';
    const traitDesc = warlordTraitEntry ? warlordTraitEntry.summary : 'Warlord command benefit.';
    const splitTrait = doc.splitTextToSize(traitDesc, tableWidth - 8);

    const secTitle = secondaryTraitEntry ? secondaryTraitEntry.title : secondaryTraitName;
    const secDesc = secondaryTraitEntry ? secondaryTraitEntry.summary : '';
    const splitSec = secondaryTraitName ? doc.splitTextToSize(`Secondary Trait (+15 pts) — ${secTitle}: ${secDesc}`, tableWidth - 8) : [];

    const boxHeight = 10 + splitTrait.length * 3.6 + (splitSec.length > 0 ? 2 + splitSec.length * 3.6 : 0);

    doc.setFillColor(241, 245, 249);
    doc.setDrawColor(203, 213, 225);
    doc.rect(margin, currentY, tableWidth, boxHeight, 'FD');

    doc.setFontSize(8.5);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(15, 23, 42);
    doc.text(`Warlord: ${wlName}  —  Trait: ${traitTitle}`, margin + 4, currentY + 5.5);

    doc.setFontSize(7.5);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(71, 85, 105);
    doc.text(splitTrait, margin + 4, currentY + 10);

    if (splitSec.length > 0) {
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(120, 53, 15);
      doc.text(splitSec, margin + 4, currentY + 10 + splitTrait.length * 3.6 + 1.5);
    }

    currentY += boxHeight + 4;
  }

  // ==========================================================================
  // SECTION 1: CONCISE TABLE OF UNIT PROFILES, WARGEAR & RULES
  // ==========================================================================
  if (currentY > 230) {
    doc.addPage();
    currentY = 16;
  }

  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(15, 23, 42);
  doc.text('1. UNIT PROFILES, WARGEAR & RULES', margin, currentY);
  currentY += 4;

  const unitRows: any[] = [];
  const equippedWeapons = new Map<string, WeaponProfile>();
  const allSpecialRulesSet = new Set<string>();

  army.detachments.forEach((det) => {
    const sortedUnits = sortArmyUnitsByRole(det.units);

    sortedUnits.forEach((armyUnit) => {
      const def = allUnits.find((u) => u.id === armyUnit.unitDefId);
      if (!def) return;

      const unitName =
        armyUnit.customName && armyUnit.customName.trim().toLowerCase() !== def.name.trim().toLowerCase()
          ? `${armyUnit.customName} (${def.name})`
          : def.name;
      const warlordLabel = armyUnit.isWarlord ? ' [WARLORD]' : '';

      // Collect wargear items with accurate counts
      const wargearItems: CalculatedWargearItem[] = getUnitWargearWithCounts(
        def,
        armyUnit.modelsCount,
        armyUnit.selectedOptions,
        armyUnit.relic
      );
      const wargearStr = wargearItems
        .map((w) => (w.count && w.count > 1 ? `${w.count}x ${w.name}` : w.name))
        .join(', ') || 'Standard';

      // Collect weapon profiles from wargear
      wargearItems.forEach((w) => {
        const weaponProf = RuleGlossaryService.findWeapon(w.name);
        if (weaponProf && !equippedWeapons.has(weaponProf.name.toLowerCase())) {
          equippedWeapons.set(weaponProf.name.toLowerCase(), weaponProf);
          if (weaponProf.rules) {
            weaponProf.rules.forEach((r) => allSpecialRulesSet.add(r));
          }
        }
      });

      // Special rules for this unit
      const rulesList = [...(def.specialRules || [])];
      if (def.presetWarlordTrait) rulesList.push(def.presetWarlordTrait);
      if (armyUnit.warlordTrait) rulesList.push(armyUnit.warlordTrait);
      if (armyUnit.secondaryWarlordTrait) rulesList.push(armyUnit.secondaryWarlordTrait);
      if (armyUnit.relic) rulesList.push(`Relic: ${armyUnit.relic}`);

      armyUnit.selectedOptions.forEach((opt) => {
        const optDef = def.options?.find((o) => o.id === opt.optionId);
        if (
          optDef &&
          (optDef.type === 'upgrade_character' ||
            optDef.type === 'psychic_power' ||
            optDef.type === 'machine_rite' ||
            optDef.type === 'prayer')
        ) {
          rulesList.push(optDef.name);
        }
      });

      rulesList.forEach((r) => allSpecialRulesSet.add(r));

      const fullRulesText = rulesList.join(', ') || 'None';
      const allStatEntries = Object.entries(def.stats);
      const effModels = getEffectiveModelsCount(def, armyUnit.modelsCount, armyUnit.selectedOptions);

      // Resolve active statlines for units with variant mount/battlesuit profiles or optional retinue members
      let activeEntries: Array<[string, StatLine, number, boolean]> = [];

      if (def.modelsCount === 0) {
        // Composite optional-member unit (e.g. Court of the Archon)
        allStatEntries.forEach(([mName, s]) => {
          const mLower = mName.toLowerCase().trim();
          const matchingSel = armyUnit.selectedOptions.find((sel) => {
            const optDef = def.options?.find((o) => o.id === sel.optionId);
            return optDef?.addsModels && optDef.name.toLowerCase().includes(mLower);
          });
          if (matchingSel && (matchingSel.count || 0) > 0) {
            activeEntries.push([mName, s, matchingSel.count || 1, false]);
          }
        });
        if (activeEntries.length === 0 && allStatEntries.length > 0) {
          activeEntries.push([allStatEntries[0][0], allStatEntries[0][1], 0, false]);
        }
      } else if (def.modelsCount === 1 && !def.maxModelsCount && allStatEntries.length > 1) {
        // Single-model character/commander with optional mount or armour variant profiles (e.g. Heralds, Crisis Commander, Farsight)
        let chosen = allStatEntries[0];
        const selNames = armyUnit.selectedOptions.map((o) => o.name.toLowerCase());
        const selIds = armyUnit.selectedOptions.map((o) => o.optionId);
        if (selIds.includes('opt-ch-xv86') || selIds.includes('opt-farsight-xv86') || selNames.some((n) => n.includes('xv86'))) {
          chosen = allStatEntries.find(([k]) => /xv86|cold/i.test(k)) || chosen;
        } else if (selIds.includes('opt-ch-xv85') || selNames.some((n) => n.includes('xv85'))) {
          chosen = allStatEntries.find(([k]) => /xv85|enforcer/i.test(k)) || chosen;
        } else if (selNames.some((n) => n.includes('daemonic chariot'))) {
          chosen = allStatEntries.find(([k]) => /chariot/i.test(k)) || chosen;
        } else if (selNames.some((n) => n.includes('daemonic steed'))) {
          chosen = allStatEntries.find(([k]) => /steed/i.test(k)) || chosen;
        } else if (selNames.some((n) => /\bdisc\b/i.test(n))) {
          chosen = allStatEntries.find(([k]) => /\bdisc\b/i.test(k)) || chosen;
        }
        activeEntries.push([chosen[0], chosen[1], 1, false]);
      } else {
        // Multi-model or expandable squad
        allStatEntries.forEach(([mName, s]) => {
          const mLower = mName.toLowerCase().trim();
          let mCount = 1;
          let isLeader = false;

          if (def.modelLayouts && def.modelLayouts.length > 0) {
            const matched = def.modelLayouts.find((l) => {
              const lName = l.name.toLowerCase().trim();
              const sKey = (l.statsKey || '').toLowerCase().trim();
              return (
                lName === mLower ||
                sKey === mLower ||
                mLower.includes(lName) ||
                lName.includes(mLower) ||
                (lName.slice(0, 3) === mLower.slice(0, 3) && lName.slice(-4) === mLower.slice(-4))
              );
            });
            if (matched) {
              isLeader = !!matched.isLeader;
              if (matched.canAddMore) {
                const otherCount = def.modelLayouts
                  .filter((l) => l !== matched)
                  .reduce((sum, l) => sum + (l.count || 1), 0);
                mCount = Math.max(1, effModels - otherCount);
              } else {
                mCount = matched.count || 1;
              }
              activeEntries.push([mName, s, mCount, isLeader]);
            } else if (/shas'vre|iridium/i.test(mLower)) {
              // Optional Battlesuit leader / armour variant not in base modelLayouts
              const hasIridium = armyUnit.selectedOptions.some((o) => o.optionId === 'opt-cst-iridium');
              const addShasvreOpt = armyUnit.selectedOptions.find((o) => o.optionId === 'opt-cst-add-shasvre' || o.optionId === 'opt-bs-shasvre');
              if (mLower.includes('iridium')) {
                if (hasIridium) activeEntries.push([mName, s, 1, true]);
              } else if (addShasvreOpt && (addShasvreOpt.count || 0) > 0 && !(def.id === 'unit-crisis-suit-team' && hasIridium)) {
                activeEntries.push([mName, s, addShasvreOpt.count || 1, true]);
              }
            } else {
              isLeader = /leader|sergeant|sybarite|syberite|hekatrix|acothyst|champion|dracon|squad leader/i.test(mLower);
              mCount = isLeader ? 1 : Math.max(1, effModels - 1);
              activeEntries.push([mName, s, mCount, isLeader]);
            }
          } else {
            isLeader = /leader|sergeant|sybarite|syberite|hekatrix|acothyst|champion|dracon|squad leader/i.test(mLower);
            mCount = isLeader ? 1 : Math.max(1, effModels - 1);
            activeEntries.push([mName, s, mCount, isLeader]);
          }
        });
        // Adjust expandable Shas'ui count if optional Shas'vre / Iridium models were added
        if (def.id === 'unit-crisis-suit-team' || def.id === 'unit-broadside-suits') {
          const shasvreCount = activeEntries.filter((e) => e[3]).reduce((sum, e) => sum + e[2], 0);
          if (shasvreCount > 0 && activeEntries[0] && !activeEntries[0][3]) {
            const uiCount = Math.max(0, effModels - shasvreCount);
            if (uiCount > 0) {
              activeEntries[0][2] = uiCount;
            } else {
              activeEntries = activeEntries.filter((e) => e[3]);
            }
          }
        }
      }

      if (activeEntries.length > 1) {
        // Multi-model unit: Add a distinct Unit Header row that cleanly frames and groups all squad members
        unitRows.push([
          {
            content: `${armyUnit.role} • ${unitName}${warlordLabel}  —  ${armyUnit.totalPoints} pts  (${effModels} models)`,
            colSpan: 14,
            styles: {
              fillColor: [241, 245, 249],
              textColor: [15, 23, 42],
              fontStyle: 'bold',
              fontSize: 7,
              cellPadding: { top: 1.5, bottom: 1.5, left: 3, right: 3 },
            },
          },
        ]);

        activeEntries.forEach(([mName, s, mCount, isLeader], idx) => {
          const isFirst = idx === 0;
          const modelLabel = `${mCount}x ${mName}${isLeader ? ' [Leader]' : ''}`;

          const isVehicle = s.T === undefined && s.Front !== undefined;
          const colM = s.M || (isVehicle ? '12"' : '6"');
          const colWS = isVehicle ? '-' : String(s.WS ?? '-');
          const colBS = String(s.BS ?? '-');
          const colS = isVehicle ? '-' : String(s.S ?? '-');
          const colTF = isVehicle ? String(s.Front ?? '-') : String(s.T ?? '-');
          const colWSide = isVehicle ? String(s.Side ?? '-') : String(s.W ?? '-');
          const colIR = isVehicle ? String(s.Rear ?? '-') : String(s.I ?? '-');
          const colA = isVehicle ? '-' : String(s.A ?? '-');
          const colLd = isVehicle ? '-' : String(s.Ld ?? '-');
          const colSv = s.Sv || '-';
          const colInv = s.Inv || '-';

          const rowCells: any[] = [
            {
              content: modelLabel,
              styles: {
                fontStyle: isLeader ? 'bold' : 'normal',
                textColor: isLeader ? [15, 23, 42] : [51, 65, 85],
              },
            },
            colM,
            colWS,
            colBS,
            colS,
            colTF,
            colWSide,
            colIR,
            colA,
            colLd,
            colSv,
            colInv,
          ];

          if (isFirst) {
            rowCells.push({ content: wargearStr, rowSpan: activeEntries.length, styles: { valign: 'top' } });
            rowCells.push({ content: fullRulesText, rowSpan: activeEntries.length, styles: { valign: 'top' } });
          }

          unitRows.push(rowCells);
        });
      } else {
        // Single-model unit (or single active variant): Compact single row
        const [mName, s] = activeEntries[0] || allStatEntries[0] || [def.name, {} as StatLine];
        const isVehicle = s.T === undefined && s.Front !== undefined;
        const colM = s.M || (isVehicle ? '12"' : '6"');
        const colWS = isVehicle ? '-' : String(s.WS ?? '-');
        const colBS = String(s.BS ?? '-');
        const colS = isVehicle ? '-' : String(s.S ?? '-');
        const colTF = isVehicle ? String(s.Front ?? '-') : String(s.T ?? '-');
        const colWSide = isVehicle ? String(s.Side ?? '-') : String(s.W ?? '-');
        const colIR = isVehicle ? String(s.Rear ?? '-') : String(s.I ?? '-');
        const colA = isVehicle ? '-' : String(s.A ?? '-');
        const colLd = isVehicle ? '-' : String(s.Ld ?? '-');
        const colSv = s.Sv || '-';
        const colInv = s.Inv || '-';

        const variantSuffix = mName && mName.toLowerCase() !== def.name.toLowerCase() ? ` (${mName})` : '';
        const displayName = `${unitName}${variantSuffix}${warlordLabel}\n[${armyUnit.role} • ${armyUnit.totalPoints} pts • ${effModels}m]`;

        unitRows.push([
          displayName,
          colM,
          colWS,
          colBS,
          colS,
          colTF,
          colWSide,
          colIR,
          colA,
          colLd,
          colSv,
          colInv,
          wargearStr,
          fullRulesText,
        ]);
      }
    });
  });

  autoTable(doc, {
    startY: currentY,
    head: [
      ['Unit / Model', 'M', 'WS', 'BS', 'S', 'T / F', 'W / S', 'I / R', 'A', 'Ld', 'Sv', 'Inv', 'Wargear', 'Special Rules'],
    ],
    body: unitRows,
    theme: 'grid',
    headStyles: {
      fillColor: [15, 23, 42],
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 7,
      halign: 'center',
    },
    bodyStyles: {
      fontSize: 6.5,
      textColor: [30, 41, 59],
      cellPadding: 1.5,
    },
    columnStyles: {
      0: { cellWidth: 36, halign: 'left', fontStyle: 'bold' },
      1: { cellWidth: 8, halign: 'center' },
      2: { cellWidth: 6.5, halign: 'center' },
      3: { cellWidth: 6.5, halign: 'center' },
      4: { cellWidth: 6.5, halign: 'center' },
      5: { cellWidth: 8, halign: 'center' },
      6: { cellWidth: 8, halign: 'center' },
      7: { cellWidth: 8, halign: 'center' },
      8: { cellWidth: 6.5, halign: 'center' },
      9: { cellWidth: 7, halign: 'center' },
      10: { cellWidth: 7.5, halign: 'center' },
      11: { cellWidth: 7.5, halign: 'center' },
      12: { cellWidth: 35, halign: 'left' },
      13: { cellWidth: 35, halign: 'left' },
    },
    margin: { left: margin, right: margin },
  });

  currentY = (doc as any).lastAutoTable.finalY + 8;

  // ==========================================================================
  // SECTION 2: WEAPON PROFILES TABLE
  // ==========================================================================
  if (currentY > 230) {
    doc.addPage();
    currentY = 16;
  }

  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(15, 23, 42);
  doc.text('2. WEAPON PROFILES', margin, currentY);
  currentY += 4;

  const weaponRows: string[][] = [];
  const sortedWeapons = Array.from(equippedWeapons.values()).sort((a, b) =>
    a.name.localeCompare(b.name)
  );

  sortedWeapons.forEach((w) => {
    weaponRows.push([
      w.name,
      w.range || 'Melee',
      w.type || 'Melee',
      String(w.strength ?? 'User'),
      String(w.ap ?? '-'),
      w.rules && w.rules.length > 0 ? w.rules.join(', ') : '—',
      w.description || '—',
    ]);
  });

  if (weaponRows.length > 0) {
    autoTable(doc, {
      startY: currentY,
      head: [['Weapon Name', 'Range', 'Type', 'Str', 'AP', 'Weapon Special Rules', 'Notes']],
      body: weaponRows,
      theme: 'striped',
      headStyles: { fillColor: [15, 23, 42], textColor: [255, 255, 255], fontStyle: 'bold', fontSize: 8 },
      bodyStyles: { fontSize: 7.5, textColor: [30, 41, 59] },
      columnStyles: {
        0: { cellWidth: 34, fontStyle: 'bold' },
        1: { cellWidth: 16 },
        2: { cellWidth: 22 },
        3: { cellWidth: 14, halign: 'center' },
        4: { cellWidth: 14, halign: 'center' },
        5: { cellWidth: 44 },
        6: { cellWidth: 46 },
      },
      margin: { left: margin, right: margin },
    });
    currentY = (doc as any).lastAutoTable.finalY + 8;
  } else {
    doc.setFontSize(8.5);
    doc.setFont('helvetica', 'italic');
    doc.setTextColor(100, 116, 139);
    doc.text('No standard weapon profiles detected.', margin, currentY + 4);
    currentY += 10;
  }

  // ==========================================================================
  // SECTION 3: SPECIAL RULES & ARMY DOCTRINES (WRITTEN OUT)
  // ==========================================================================
  if (currentY > 230) {
    doc.addPage();
    currentY = 16;
  }

  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(15, 23, 42);
  doc.text('3. SPECIAL RULES & ARMY DOCTRINES (WRITTEN OUT)', margin, currentY);
  currentY += 4;

  const ruleRowsMap = new Map<string, { title: string; category: string; description: string }>();

  // 1. Codex Army Special Rules & 2. Detachment Allegiance doctrines & Rites of War
  army.detachments.forEach((det) => {
    const dCodex = codices.find((c) => c.faction === det.faction) || primaryCodex;
    if (dCodex.armySpecialRules && dCodex.armySpecialRules.length > 0) {
      dCodex.armySpecialRules.forEach((r) => {
        ruleRowsMap.set(r.name.toLowerCase().trim(), {
          title: r.name,
          category: 'Army Special Rule',
          description: r.detail ? `${r.description}\n${r.detail}` : r.description,
        });
      });
    }

    if (dCodex.allegiances && dCodex.allegiances.length > 0 && det.allegiance) {
      const entry = RuleGlossaryService.getEntry(det.allegiance);
      const title = `Allegiance: ${det.allegiance}`;
      ruleRowsMap.set(title.toLowerCase().trim(), {
        title,
        category: 'Allegiance Doctrine',
        description: entry.summary || `Faction doctrine for ${det.allegiance}.`,
      });
    }

    const detRiteId = det.riteOfWarId || (det.id === 'primary' ? army.primaryRiteOfWarId : undefined);
    if (detRiteId) {
      const rite = dCodex.ritesOfWar?.find((r) => r.id === detRiteId);
      if (rite) {
        const title = `Rite of War: ${rite.name}`;
        const desc = `Benefits: ${rite.benefits.join('; ')}\nRestrictions: ${rite.restrictions.join('; ')}`;
        ruleRowsMap.set(title.toLowerCase().trim(), {
          title,
          category: 'Rite of War',
          description: desc,
        });
      }
    }
  });

  // 3. All Unit Special Rules, Weapon Traits, Warlord Traits & Relics
  allSpecialRulesSet.forEach((rName) => {
    const entry = RuleGlossaryService.getEntry(rName);
    const title = entry.title || rName;
    const desc = entry.summary
      ? (entry.detail ? `${entry.summary}\n${entry.detail}` : entry.summary)
      : 'Rule definition in core rules.';
    ruleRowsMap.set(title.toLowerCase().trim(), {
      title,
      category: entry.category || 'Special Rule',
      description: desc,
    });
  });

  // Sort rules alphabetically
  const sortedRules = Array.from(ruleRowsMap.values()).sort((a, b) =>
    a.title.localeCompare(b.title)
  );

  const ruleRows = sortedRules.map((r) => [r.title, r.category, r.description]);

  if (ruleRows.length > 0) {
    autoTable(doc, {
      startY: currentY,
      head: [['Rule / Trait', 'Category', 'Exact Rules Text & Summary']],
      body: ruleRows,
      theme: 'striped',
      headStyles: { fillColor: [15, 23, 42], textColor: [255, 255, 255], fontStyle: 'bold', fontSize: 8 },
      bodyStyles: { fontSize: 7.5, textColor: [30, 41, 59] },
      columnStyles: {
        0: { cellWidth: 40, fontStyle: 'bold' },
        1: { cellWidth: 34 },
        2: { cellWidth: 116 },
      },
      margin: { left: margin, right: margin },
    });
  }

  // Add page numbers
  addPageNumbers(doc, `${army.name} — Army Roster`, margin);

  // Download PDF
  const safeFilename = `${army.name.replace(/[^a-zA-Z0-9_-]/g, '_')}_TheLongWar.pdf`;
  savePDF(doc, safeFilename);
}

// ============================================================================
// 2. BATTLE FLOW SECTION PDF EXPORT
// ============================================================================

export function exportBattleFlowToPDF() {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  let currentY = 16;

  // Title Banner
  doc.setFillColor(15, 23, 42); // slate-900
  doc.rect(14, currentY, 182, 20, 'F');

  doc.setTextColor(248, 250, 252);
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('THE LONG WAR — BATTLE FLOW & RULES REFERENCE', 18, currentY + 8.5);

  doc.setFontSize(8.5);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(148, 163, 184);
  doc.text('Complete Turn Sequence, Phase Rules, Attack Sequences & Dice Cogitator Tables', 18, currentY + 15);

  currentY += 26;

  // Helper to print section titles
  const addSectionHeader = (title: string, subtitle?: string) => {
    if (currentY > 255) {
      doc.addPage();
      currentY = 16;
    }
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(15, 23, 42);
    doc.text(title, 14, currentY);
    currentY += 4;
    if (subtitle) {
      doc.setFontSize(8);
      doc.setFont('helvetica', 'italic');
      doc.setTextColor(100, 116, 139);
      doc.text(subtitle, 14, currentY);
      currentY += 4;
    }
  };

  // Helper to add structured table
  const addFlowTable = (head: string[], body: (string | { content: string; styles?: any })[][], colStyles?: any) => {
    if (currentY > 250) {
      doc.addPage();
      currentY = 16;
    }
    autoTable(doc, {
      startY: currentY,
      head: [head],
      body: body as any,
      theme: 'grid',
      headStyles: { fillColor: [15, 23, 42], textColor: [255, 255, 255], fontStyle: 'bold', fontSize: 8 },
      bodyStyles: { fontSize: 7.5, textColor: [30, 41, 59] },
      columnStyles: colStyles,
      margin: { left: 14, right: 14 },
    });
    currentY = (doc as any).lastAutoTable.finalY + 7;
  };

  // ==========================================================================
  // SECTION 1: PRE-BATTLE SEQUENCE (STEPS 1 – 8)
  // ==========================================================================
  addSectionHeader('1. PRE-BATTLE SETUP SEQUENCE (STEPS 1 – 8)', 'Mandatory steps executed prior to Battle Round 1');

  const preBattleSteps = [
    [
      { content: 'Step 1\nAgree Points & Mission', styles: { fontStyle: 'bold', halign: 'center' } },
      'Agree on Points Limit (Incursion 1,000 pts, Strike Force 1,750 / 2,000 pts, Onslaught 2,500+ pts). Select battleplan from Battle Pack (Crusade, Purge the Alien, Big Guns Never Tire, The Relic). Note primary and secondary victory point conditions. Confirm Force Organization detachment limits and Support Squad restrictions.',
    ],
    [
      { content: 'Step 2\nTerrain & Map', styles: { fontStyle: 'bold', halign: 'center' } },
      'Alternate placing terrain pieces. Agree on terrain categories: Light Cover (6+ save), Heavy Cover (5+ save), Difficult Terrain (-2" M), Dangerous Terrain (D6 per model, 1 = auto-wound / immobilised), Breachable ruins, and Impassable terrain. Determine deployment zones (Dawn of War 12", Hammer & Anvil 24", Vanguard Strike diagonals, or Search & Destroy quarters).',
    ],
    [
      { content: 'Step 3\nObjective Markers', styles: { fontStyle: 'bold', halign: 'center' } },
      'Place Primary Objective markers per mission instructions (at least 12" from edges and 12" apart unless noted). Models within 3" horizontally and 5" vertically contest objectives. Units with Expendable or Swarm cannot score or contest objectives if enemy units are within 6"!',
    ],
    [
      { content: 'Step 4\nPre-Game Abilities', styles: { fontStyle: 'bold', halign: 'center' } },
      'Nominate 1 Character model from HQ or Lord of War role as Warlord. Confirm Warlord Trait (preset or rolled). Psykers roll or select psychic discipline powers (opposed by Deny the Witch within 24"). Faction preparations: roll/assign Combat Drugs, Canticles, or Command Protocols.',
    ],
    [
      { content: 'Step 5\nDeclare Reserves', styles: { fontStyle: 'bold', halign: 'center' } },
      'No more than 50% of army total points/units may be placed in Reserves. Declare units arriving via Deep Strike or Outflank. Declare units embarking inside Transports or Assault Vehicles (checking Bulky capacity limits). Independent Characters attach to friendly 2+ model units.',
    ],
    [
      { content: 'Step 6\nDeploy Armies', styles: { fontStyle: 'bold', halign: 'center' } },
      'Players roll off; highest roll chooses deployment zone and begins deploying. Alternate unit-by-unit (or whole army per mission). All models must maintain Unit Coherency (2" horizontal, 6" vertical; Skirmishers 3" horizontal, 9" vertical). Fortifications deploy wholly within deployment zone.',
    ],
    [
      { content: 'Step 7\nInfiltrators & Scout', styles: { fontStyle: 'bold', halign: 'center' } },
      'Alternate deploying units with Infiltrate anywhere outside enemy deployment zone (>6" from enemy infiltrators). Units with Scout make a free Normal Move of up to their Movement (M)" before round 1 begins (must end >3" from enemies). Redeployment relics (e.g. Bones of the Seer) resolve now.',
    ],
    [
      { content: 'Step 8\nFirst Turn & Seize', styles: { fontStyle: 'bold', halign: 'center' } },
      'Make Priority Roll (highest chooses first or second turn; or player who finished deploying first). The player going second may roll a D6: on an unmodified 6, they Seize the Initiative and take the first turn! Roll 2D6 for Night Fighting if applicable (2-4 Dawn = rounds 1 & 2; Night Vision ignores 18" visibility limit).',
    ],
  ];

  addFlowTable(['Step', 'Instructions & Rules Interactions'], preBattleSteps, {
    0: { cellWidth: 32 },
    1: { cellWidth: 'auto' },
  });

  // ==========================================================================
  // SECTION 2: BATTLE ROUND & MOVEMENT PHASE
  // ==========================================================================
  addSectionHeader('2. BATTLE ROUND & MOVEMENT PHASE (6.0 CORE)', '5 Battle Rounds total. Movement phase resolves first each turn');

  const movementSteps = [
    [
      { content: 'Step 1.1\nRallying', styles: { fontStyle: 'bold', halign: 'center' } },
      'Falling back units test 2D6 ≤ Ld. If passed, unit is rallied and may move up to Initiative (I)" as a normal move (cannot embark). On fail, unit falls back 2D6" directly toward nearest table edge. Units with Stubborn ignore negative Ld modifiers.',
    ],
    [
      { content: 'Step 1.2\nReserves Arrival', styles: { fontStyle: 'bold', halign: 'center' } },
      'Battle Round 2+: Roll D6 for each reserved unit. Arrives on 3+. Units in reserve at start of Round 4 are destroyed (unless in Ongoing Reserves).\n• Deep Strike: Arrives >3" from enemy. Roll D6: 1-2 Mishap (back to reserve), 3-4 Scatter 5", 5-6 Direct Hit. Eligible to charge on arrival!\n• Outflank: Arrives wholly within M" of any board edge >6" from enemies.',
    ],
    [
      { content: 'Step 1.3\nDeclare Action', styles: { fontStyle: 'bold', halign: 'center' } },
      'Pick 1 unit at a time to declare action:\n• Normal Move: Move up to M". Must finish >3" from enemy units. Fly ignores terrain/models. Aircraft choose Zoom or Hover mode.\n• Advance: Move up to M + Initiative (I)" (+X" for Sprint). Cannot shoot or charge this turn (unless Fleet). Slow and Purposeful units cannot advance.\n• Retreat: Units within 1" of enemy retreat up to M" to >3" away. May only fire Snap Shots in shooting phase (full BS for Fly or Fade & Fire).\n• Remain Stationary: Models do not move. Required to fire Heavy weapons at full BS (unless Relentless) and Ordnance weapons.',
    ],
    [
      { content: 'Step 1.4\nTransports', styles: { fontStyle: 'bold', halign: 'center' } },
      '• Disembark: Move up to M" if Transport remained stationary or moved less than half M. Models inside an Assault Vehicle can shoot and charge after disembarking!\n• Embark: Move wholly within 3" of transport. Cannot embark and disembark in same turn.\n• Emergency Disembark: If transport destroyed, place models within 3"; roll D6 per model, 1 is slain.',
    ],
    [
      { content: 'Step 1.5\nHazards & Coherency', styles: { fontStyle: 'bold', halign: 'center' } },
      'Difficult Terrain: -2" M (unless Move through Cover). Dangerous Terrain: roll D6 per model, 1 = 1 auto-wound with no saves (vehicles become Immobilised). All units must finish in Unit Coherency (2" horizontal, 6" vertical; Skirmishers 3"/9").',
    ],
  ];

  addFlowTable(['Movement Step', 'Execution & Rules Parameters'], movementSteps, {
    0: { cellWidth: 32 },
    1: { cellWidth: 'auto' },
  });

  // ==========================================================================
  // SECTION 3: SHOOTING PHASE
  // ==========================================================================
  addSectionHeader('3. SHOOTING PHASE (8.0 CORE)', 'Active player fires ranged weapons unit-by-unit');

  const shootingSteps = [
    [
      { content: 'Step 1\nUnit & Reactions', styles: { fontStyle: 'bold', halign: 'center' } },
      'Select unit that did not Advance, Retreat, or Fall Back. Target unit may declare defensive reactions:\n• Overwatch: Forfeit shooting now to fire Snap Shots (BS 1) when charged.\n• Smoke: Vehicle/unit gains 4+ Cover save until next movement phase.\n• Go to Ground: Infantry gains +1 Cover save (max 4+) but becomes Pinned.',
    ],
    [
      { content: 'Step 2\nRange & Weapons', styles: { fontStyle: 'bold', halign: 'center' } },
      'Measure base-to-base from firing model to closest visible target. 1 weapon per model unless Firing Protocols (X). Heavy weapons fire Snap Shots if moved (unless Relentless). Psykers cast on 2D6 ≤ Ld.',
    ],
    [
      { content: 'Step 3\nTo Hit (BS)', styles: { fontStyle: 'bold', halign: 'center' } },
      'Roll D6 vs Ballistic Skill: BS1: 6+, BS2: 5+, BS3: 4+, BS4: 3+, BS5: 2+, BS6+: 2+ re-rolling 1s. Snap Shots resolve at BS 1. Aircraft only hit on unmodified 6s (unless Skyfire). Master-Crafted re-rolls 1 hit; Linked re-rolls all failed hits; Gets Hot inflicts wound on 1; Spray auto-hits (max 5 hits; max 10 if Linked); Blast scatters on miss.',
    ],
    [
      { content: 'Step 4\nTo Wound / Penetrate', styles: { fontStyle: 'bold', halign: 'center' } },
      'Compare Weapon Strength vs Target Toughness (S vs T): S≥T+2: 2+, S=T+1: 3+, S=T: 4+, S=T-1: 5+, S≤T-2: 6+. Unmodified 1 fails, 6 wounds.\n• Vehicle Penetration: D6 + Strength vs Front, Side, or Rear Armour Value (AV). If ≥ AV, scores Penetrating hit and rolls on Vehicle Damage Chart.\n• Modifiers: Poison wounds on X+; Shred re-rolls failed wounds; Rending X+ resolves at AP2 & +1 Str vs AV; Melta +2 Str at half range; Lance treats AV > 12 as 12; Armourbane rolls 2D6 + S vs AV; Haywire auto-penetrates on X+.',
    ],
    [
      { content: 'Step 5\nSaves & Instant Death', styles: { fontStyle: 'bold', halign: 'center' } },
      'Target takes Armour, Invulnerable, or Cover save. If weapon AP ≤ Target Save, Armour save is denied! Ignores Cover denies Cover saves; Bane denies Invulnerable saves. If Strength ≥ 2x Toughness or caused by Murderous Strike, target suffers Instant Death (all remaining wounds lost). Survived wounds may roll Feel No Pain (X+).',
    ],
    [
      { content: 'Step 6\nPanic & Pinning', styles: { fontStyle: 'bold', halign: 'center' } },
      'If 25% or more of remaining models are slain, unit must pass a Panic test (2D6 ≤ Ld) or Fall Back 2D6" toward board edge. Weapons with Pinning force a Pinning test (half M, -1 to hit, no reactions). Stubborn units ignore negative Ld penalties.',
    ],
  ];

  addFlowTable(['Shooting Step', 'Detailed Sequence'], shootingSteps, {
    0: { cellWidth: 32 },
    1: { cellWidth: 'auto' },
  });

  // ==========================================================================
  // SECTION 4: CHARGE PHASE
  // ==========================================================================
  addSectionHeader('4. CHARGE PHASE (11.0 CORE)', 'Active player declares and resolves charges');

  const chargeSteps = [
    [
      { content: 'Step 3.1\nEligibility', styles: { fontStyle: 'bold', halign: 'center' } },
      'Unit did NOT Advance (unless Fleet), did NOT Retreat, did NOT Fall Back, and did not fire Heavy or Rapid Fire weapons (unless Relentless). Units with Assault weapons, Pistols, or Grenades can freely charge after shooting.',
    ],
    [
      { content: 'Step 3.2\nDeclare Target', styles: { fontStyle: 'bold', halign: 'center' } },
      'Declare 1 or more visible enemy units within 12" as charge target(s). Target Restriction: If the unit shot in the Shooting Phase, it MUST declare at least one target that it shot at!',
    ],
    [
      { content: 'Step 3.3\nOverwatch', styles: { fontStyle: 'bold', halign: 'center' } },
      'If target set to Overwatch, it fires Snap Shots (BS 1, hitting on 6s; Spray max 5 hits) before charge distance is rolled. Slain chargers are removed immediately before rolling distance.',
    ],
    [
      { content: 'Step 3.4\nRoll Distance (2D6")', styles: { fontStyle: 'bold', halign: 'center' } },
      'Roll 2D6". Add +X" for Sprint. Charging through Difficult Terrain suffers -2" penalty (unless Move through Cover).',
    ],
    [
      { content: 'Step 3.5\nMove or Fail', styles: { fontStyle: 'bold', halign: 'center' } },
      '• Successful Charge: First model must finish within 1/2" of target. Remaining models move up to roll, maintaining coherency and base contact. Grants +1 Attack bonus in combat!\n• Disordered Charge: Charging terrain (-2"), multiple targets, or aircraft loses the +1 Attack bonus!\n• Failed Charge: If roll is insufficient, models may make surge move up to Initiative (I)" toward target (>3" from enemies; cannot fight).',
    ],
  ];

  addFlowTable(['Charge Step', 'Rules Parameters'], chargeSteps, {
    0: { cellWidth: 32 },
    1: { cellWidth: 'auto' },
  });

  // ==========================================================================
  // SECTION 5: COMBAT PHASE (MELEE & INITIATIVE ORDER)
  // ==========================================================================
  addSectionHeader('5. COMBAT PHASE & INITIATIVE ORDER (12.0 CORE)', 'Melee combats resolve in descending Initiative order (Steps 10 to 0)');

  const combatSteps = [
    [
      { content: 'Step 10\nHammer of Wrath', styles: { fontStyle: 'bold', halign: 'center' } },
      'Models with Initiative 10 strike here. Charging models with Hammer of Wrath resolve automatic hits at Str User AP6 (AP2 if W4+ Monster/Vehicle). Swift Strike weapons also resolve here in the first round of combat.',
    ],
    [
      { content: 'Steps 9 to 2\nNatural Initiative', styles: { fontStyle: 'bold', halign: 'center' } },
      'Models strike at their Initiative characteristic (tied initiative strikes simultaneously; slain models in that step still strike).\n• Pile-In: Each model moves up to 3" towards nearest enemy in melee.\n• Attacks Count: Base A + 1 (Charge bonus) + 1 (Dual melee or Pistol; unless Two-Handed or Specialist Weapon). Add Counter Attack (+1 on turn charged), Zealot (+1 on charge), Frenzy (+1), Rage (+1 A, -1 WS).\n• To Hit Matrix: Compare WS vs WS (WS≥T+2: 2+, WS=T+1: 3+, WS=T or T-1: 4+, WS≤T-2: 5+; modified by Parry or Preferred Enemy).\n• To Wound: S vs T (Rear AV for vehicles). Furious Charge (+1 S), Piercing (x2 S on charge), Rending, Shred, Poison, Murderous Strike.\n• Saves: Invulnerable saves ONLY! (NO Cover saves in melee!). Cancelled if weapon has Bane.\n• Allocation: Attacker allocates to base contact models (Precision Strikes allows allocating to specific characters on 6s).',
    ],
    [
      { content: 'Step 1\nUnwieldy & Last Stand', styles: { fontStyle: 'bold', halign: 'center' } },
      'Massive weapons with Unwieldy (Power Fists, Thunder Hammers) strike at Step 1. Models with Last Stand that were slain earlier fight here before being removed from play.',
    ],
    [
      { content: 'Step 0\nResolution & Sweeping', styles: { fontStyle: 'bold', halign: 'center' } },
      'Total unsaved wounds inflicted by each side. Highest wounds wins!\n• Hit & Run: Units with Hit & Run may test Initiative (D6 ≤ I) to immediately disengage 3D6".\n• Panic Test: Losing unit rolls 2D6 ≤ Ld. On fail, falls back 2D6" toward table edge.\n• Sweeping Advance: Winning unit rolls I + D6" vs fleeing unit\'s I + D6" (Crusader rolls extra D6!). If victor equals or beats opponent, fleeing unit suffers automatic casualties (no saves) and remains locked in combat!',
    ],
  ];

  addFlowTable(['Initiative Step', 'Combat Sequence & Rules Interactions'], combatSteps, {
    0: { cellWidth: 32 },
    1: { cellWidth: 'auto' },
  });

  // ==========================================================================
  // SECTION 6: VEHICLE DAMAGE CHART (10.0 CORE)
  // ==========================================================================
  addSectionHeader('6. VEHICLE DAMAGE CHART (10.0 CORE)', 'Roll D6 on chart when penetrating Armour Value (D6 + S ≥ AV)');

  const damageChartRows = [
    ['1', 'Superficial Damage', 'The attack bounces or only inflicts superficial cosmetic damage.'],
    ['2 – 3', 'Crew Shaken or Injured', 'Vehicle is Automatically Pinned (halves M, -1 to hit, no reactions).'],
    ['4 – 5', 'Weapon Destroyed', 'Primary weapon is destroyed. If none left, Secondary weapons destroyed. If none left, becomes Immobilised.'],
    ['6', 'Immobilised', 'Cannot move, charge, pile-in, or sweeping advance. (Aircraft explode on Critical hit instead). If already immobilised = weapon destroyed.'],
    ['7+', 'Critical Hit! (Roll D3)', '1: Crippled — Vehicle is a wreck. Remains as Difficult Terrain.\n2: Explodes! — All models within 5" take 1 S5 AP5 hit. Becomes wreck.\n3: Out of Control! — Moves D6" in random direction, then explodes 5" S5 AP5 and becomes wreck.\n(Super-heavies with Super Heavy rule lose 1 Structure Point instead of destruction).'],
  ];

  addFlowTable(['Chart Roll', 'Result Name', 'Effect Description'], damageChartRows, {
    0: { cellWidth: 24, fontStyle: 'bold', halign: 'center' },
    1: { cellWidth: 42, fontStyle: 'bold' },
    2: { cellWidth: 'auto' },
  });

  const apModRows = [
    ['AP "-"', '-1 to Chart Roll', 'Low-penetration weaponry bounces easily.'],
    ['AP 3 – 6', '+0 to Chart Roll', 'Standard armor penetrating ordnance.'],
    ['AP 2', '+1 to Chart Roll', 'Heavy anti-armor ordnance; critical hit on rolls of 6+.'],
    ['AP 1', '+2 to Chart Roll', 'Devastating anti-armor firepower; critical hit on rolls of 5+.'],
    ['Tank Hunters', 'Roll 2D6 and Pick', 'Tank hunter specialists choose the preferred penetration result.'],
  ];

  addFlowTable(['AP Value / Rule', 'Damage Chart Modifier', 'Combat Rationale'], apModRows, {
    0: { cellWidth: 32, fontStyle: 'bold' },
    1: { cellWidth: 38, fontStyle: 'bold' },
    2: { cellWidth: 'auto' },
  });

  // ==========================================================================
  // SECTION 7: ALL DICE TABLES
  // ==========================================================================
  addSectionHeader('7. QUICK REFERENCE DICE TABLES', 'All universal cogitator dice tables in The Long War');

  // Perils of the Warp
  const perilsRows = [
    ['1', 'Nothing happens... For now.'],
    ['2', 'Psyker takes 1 automatic wound with no saves allowed.'],
    ['3', 'Psyker takes D3 automatic wounds with no saves allowed.'],
    ['4', 'Psyker cannot cast any more powers this Shooting Phase.'],
    ['5', 'Empowered! Psyker gains +1 Strength and +1 Toughness until round end.'],
    ['6', 'Dragged into the Warp and slain instantly! Remove model from the battlefield.'],
  ];

  doc.setFontSize(9);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(15, 23, 42);
  doc.text('Perils of the Warp Table (Double 1 or Double 6 on Psychic Test)', 14, currentY);
  currentY += 3;

  addFlowTable(['Roll D6', 'Peril Effect (Psychic test double 1 or 6)'], perilsRows, {
    0: { cellWidth: 20, fontStyle: 'bold', halign: 'center' },
    1: { cellWidth: 'auto' },
  });

  // Deep Strike Table
  const deepStrikeRows = [
    ['1 – 2', 'Mishap!', 'Unit is removed from the battlefield and placed back into ongoing reserve.'],
    ['3 – 4', 'Minimal Deviation', 'Opponent scatters the unit within 5" of intended placement point.'],
    ['5 – 6', 'Perfect Landing', 'Unit arrives exactly on target without scattering. Eligible to charge!'],
  ];

  doc.setFontSize(9);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(15, 23, 42);
  doc.text('Deep Strike Arrival Table (D6)', 14, currentY);
  currentY += 3;

  addFlowTable(['Roll D6', 'Result', 'Landing Resolution'], deepStrikeRows, {
    0: { cellWidth: 20, fontStyle: 'bold', halign: 'center' },
    1: { cellWidth: 38, fontStyle: 'bold' },
    2: { cellWidth: 'auto' },
  });

  // Night Fighting Table
  const nightFightingRows = [
    ['2 – 4', 'Dawn', 'Night Fighting rules apply in Battle Rounds 1 and 2.'],
    ['5 – 9', 'Day', 'Clear daylight; Night Fighting rule is not used.'],
    ['10 – 12', 'Dusk', 'Night Fighting rules apply in Battle Rounds 4 and 5.'],
  ];

  doc.setFontSize(9);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(15, 23, 42);
  doc.text('Night Fighting Table (2D6)', 14, currentY);
  currentY += 3;

  addFlowTable(['Roll 2D6', 'Time of Day', 'Effect (No unit visible > 18" unless firer has Night Vision)'], nightFightingRows, {
    0: { cellWidth: 20, fontStyle: 'bold', halign: 'center' },
    1: { cellWidth: 32, fontStyle: 'bold' },
    2: { cellWidth: 'auto' },
  });

  // Characteristic To-Hit and To-Wound Matrices
  const bsRows = [
    ['BS 1', '6+', 'Snap Shots always resolve at BS 1'],
    ['BS 2', '5+', 'Heavy weapons or militia'],
    ['BS 3', '4+', 'Standard infantry line'],
    ['BS 4', '3+', 'Space Marines, Kabalites, Veterans'],
    ['BS 5', '2+', 'Elite marksmen, Archons, Champions'],
    ['BS 6+', '2+ (re-roll 1s)', 'BS 6 re-rolls 1s on 6+; BS 7 on 5+; BS 8 on 4+; BS 9 on 3+; BS 10 on 2+'],
  ];

  doc.setFontSize(9);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(15, 23, 42);
  doc.text('Ballistic Skill (BS) Shooting To-Hit Matrix', 14, currentY);
  currentY += 3;

  addFlowTable(['Ballistic Skill', 'Target Roll', 'Notes & Re-Rolls'], bsRows, {
    0: { cellWidth: 30, fontStyle: 'bold' },
    1: { cellWidth: 32, fontStyle: 'bold' },
    2: { cellWidth: 'auto' },
  });

  const wsRows = [
    ['WS Attacker ≥ WS Defender + 2', '2+', 'Master swordsman or overwhelmed defender'],
    ['WS Attacker = WS Defender + 1', '3+', 'Superior combat training'],
    ['WS Attacker = WS Defender or -1', '4+', 'Evenly matched or slight disadvantage'],
    ['WS Attacker ≤ WS Defender - 2', '5+', 'Severely outclassed in close combat'],
  ];

  doc.setFontSize(9);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(15, 23, 42);
  doc.text('Weapon Skill (WS) Melee To-Hit Matrix', 14, currentY);
  currentY += 3;

  addFlowTable(['WS Comparison', 'Melee Hit Roll', 'Combat Condition'], wsRows, {
    0: { cellWidth: 50, fontStyle: 'bold' },
    1: { cellWidth: 32, fontStyle: 'bold' },
    2: { cellWidth: 'auto' },
  });

  const stRows = [
    ['Strength ≥ Toughness + 2', '2+', 'Overwhelming physical force (Instant Death if S ≥ 2xT)'],
    ['Strength = Toughness + 1', '3+', 'Superior weapon potency'],
    ['Strength = Toughness', '4+', 'Even parity of attack power and fortitude'],
    ['Strength = Toughness - 1', '5+', 'Resilient target armor/hide'],
    ['Strength ≤ Toughness - 2', '6+', 'Target endurance vastly exceeds weapon caliber'],
  ];

  doc.setFontSize(9);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(15, 23, 42);
  doc.text('Strength vs Toughness (S vs T) To-Wound Matrix', 14, currentY);
  currentY += 3;

  addFlowTable(['S vs T Differential', 'Required Wound Roll', 'Damage Classification'], stRows, {
    0: { cellWidth: 50, fontStyle: 'bold' },
    1: { cellWidth: 36, fontStyle: 'bold' },
    2: { cellWidth: 'auto' },
  });

  // Add page numbers
  addPageNumbers(doc, 'Battle Flow & Rules Reference');

  // Save PDF
  savePDF(doc, 'TheLongWar_BattleFlow_RulesReference.pdf');
}
