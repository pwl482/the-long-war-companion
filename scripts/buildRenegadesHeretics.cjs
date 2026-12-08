const { PDFParse } = require('pdf-parse');
const fs = require('fs');

async function buildRH() {
  const p = new PDFParse({ data: fs.readFileSync('public/assets/aistudio/The_Long_War_-_Codex_Renegades___Heretics_v5.0_db009a0e.pdf') });
  const doc = await p.getText();

  const rhSpans = [
    { start: 27, end: 28, role: 'HQ', name: 'Vashtorr the Arkifane', points: 230, isUnique: true },
    { start: 29, end: 30, role: 'HQ', name: 'Renegade Command Squad', points: 55 },
    { start: 31, end: 32, role: 'Heavy Support', name: 'Renegade Malcador Command Tank', points: 140 },
    { start: 33, end: 33, role: 'Troops', name: 'Enslaver', points: 115 },
    { start: 34, end: 35, role: 'Heavy Support', name: 'Enslaver Behemoth', points: 135 },
    { start: 36, end: 36, role: 'Fast Attack', name: 'Knight War Dog', points: 140 },
    { start: 37, end: 37, role: 'Lord of War', name: 'Knight Tyrant', points: 370 },
    { start: 38, end: 38, role: 'Lord of War', name: 'Knight Cerastus', points: 275 },
    { start: 39, end: 41, role: 'Lord of War', name: 'Knight Acastus', points: 360 },
    { start: 42, end: 42, role: 'Lord of War', name: 'Warhound Scout Titan', points: 450 },
    { start: 43, end: 45, role: 'Lord of War', name: 'Reaver Battle Titan', points: 525 },
    { start: 46, end: 46, role: 'HQ', name: 'Daemon Prince', points: 120 },
    { start: 47, end: 48, role: 'HQ', name: 'Dark Master', points: 45 },
    { start: 49, end: 49, role: 'HQ', name: 'Iconarch', points: 60 },
    { start: 50, end: 50, role: 'HQ', name: 'Demagogue', points: 70 },
    { start: 51, end: 51, role: 'HQ', name: 'Mind Witch', points: 65 },
    { start: 52, end: 53, role: 'HQ', name: 'Heretek Priest', points: 75 },
    { start: 54, end: 54, role: 'HQ', name: 'Tzaangor Shaman', points: 70 },
    { start: 55, end: 55, role: 'HQ', name: 'Mamon the Transfigured', points: 175, isUnique: true },
    { start: 56, end: 56, role: 'HQ', name: 'Archon Urlock Gaur', points: 110, isUnique: true },
    { start: 57, end: 57, role: 'HQ', name: 'Vulgrar Thrice Cursed', points: 110, isUnique: true },
    { start: 58, end: 59, role: 'Troops', name: 'Cultist Mob', points: 30 },
    { start: 60, end: 60, role: 'Troops', name: 'Accursed Cultists', points: 45 },
    { start: 61, end: 61, role: 'Troops', name: 'Renegade Guardsmen', points: 70 },
    { start: 62, end: 62, role: 'Troops', name: 'Beastmen', points: 80 },
    { start: 63, end: 63, role: 'Troops', name: 'Pox Walker Mob', points: 55 },
    { start: 64, end: 64, role: 'Elite', name: 'Ogryn Berserkers', points: 85 },
    { start: 65, end: 65, role: 'Elite', name: 'Plague Ogryns', points: 110 },
    { start: 66, end: 66, role: 'Elite', name: 'Tzaangors', points: 95 },
    { start: 67, end: 67, role: 'Elite', name: 'Torments', points: 90 },
    { start: 68, end: 68, role: 'Elite', name: 'Rogue Psyker Cabal', points: 35 },
    { start: 69, end: 69, role: 'Elite', name: 'Blessed Blades', points: 85 },
    { start: 70, end: 70, role: 'Elite', name: 'Renegade Enforcer', points: 30 },
    { start: 71, end: 71, role: 'Elite', name: 'Apostate Preacher', points: 20 },
    { start: 72, end: 72, role: 'Elite', name: 'Hired Guns', points: 50 },
    { start: 73, end: 73, role: 'Elite', name: 'Slaangors', points: 60 },
    { start: 74, end: 74, role: 'Elite', name: 'Negavolt Cultists', points: 75 },
    { start: 75, end: 75, role: 'Elite', name: 'Gore Mongers', points: 105 },
    { start: 76, end: 76, role: 'Elite', name: 'Earthshaker Carriage', points: 90 },
    { start: 77, end: 77, role: 'Dedicated Transport', name: 'Chimera APC', points: 75 },
    { start: 78, end: 78, role: 'Dedicated Transport', name: 'Taurox Armoured Car', points: 60 },
    { start: 79, end: 79, role: 'Dedicated Transport', name: 'Iron Crawler', points: 55 },
    { start: 80, end: 80, role: 'Dedicated Transport', name: 'Centaur Light Carrier', points: 45 },
    { start: 81, end: 81, role: 'Fast Attack', name: 'Sentinel', points: 65 },
    { start: 82, end: 82, role: 'Fast Attack', name: 'Hell Hound Assault Tank', points: 90 },
    { start: 83, end: 83, role: 'Fast Attack', name: 'Chaos Spawn', points: 45 },
    { start: 84, end: 84, role: 'Fast Attack', name: 'Tzaangor Enlightened', points: 70 },
    { start: 85, end: 85, role: 'Heavy Support', name: 'Cultist Heavy Weapon Team', points: 55 },
    { start: 86, end: 86, role: 'Heavy Support', name: 'Soul Grinder', points: 180 },
    { start: 87, end: 87, role: 'Heavy Support', name: 'Leman Russ Battle Tank', points: 120 },
    { start: 88, end: 88, role: 'Heavy Support', name: 'Hydra Flak Tank', points: 115 },
    { start: 89, end: 89, role: 'Heavy Support', name: 'Wyvern Suppression Tank', points: 105 },
    { start: 90, end: 90, role: 'Heavy Support', name: 'Basilisk Artillery Gun', points: 120 },
    { start: 91, end: 91, role: 'Heavy Support', name: 'Malcador Assault Tank', points: 135 },
    { start: 92, end: 92, role: 'Heavy Support', name: 'Malcador Annihilator Tank', points: 160 },
    { start: 93, end: 93, role: 'Heavy Support', name: 'Malcador Defender Tank', points: 185 },
    { start: 94, end: 94, role: 'Heavy Support', name: 'Giant Chaos Spawn', points: 90 },
    { start: 95, end: 95, role: 'Heavy Support', name: 'Macharius Heavy Tank', points: 170 },
    { start: 96, end: 96, role: 'Heavy Support', name: 'Mutalith Vortex Beast', points: 120 },
    { start: 97, end: 98, role: 'Lord of War', name: 'Baneblade Super Heavy Tank', points: 290 },
    { start: 99, end: 100, role: 'Lord of War', name: 'Knight Despoiler', points: 230 },
    { start: 101, end: 101, role: 'Lord of War', name: 'Lord of Skulls', points: 270 },
    { start: 102, end: 102, role: 'Lord of War', name: 'Greater Brass Scorpion', points: 340 },
    { start: 103, end: 103, role: 'Fortification', name: 'Noctolith Crown', points: 35 },
    { start: 104, end: 104, role: 'Fortification', name: 'Chaos Bastion', points: 125 }
  ];

  function parseUnit(span) {
    let fullText = '';
    for (let p = span.start - 1; p <= span.end - 1; p++) {
      fullText += doc.pages[p].text + '\n';
    }
    const lines = fullText.split('\n').map(l => l.trim()).filter(Boolean);

    // Stats
    const stats = {};
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (line.match(/M\s+WS\s+BS\s+S\s+T\s+W\s+A\s+I\s+Ld\s+Sv/i)) {
        for (let j = i + 1; j < Math.min(i + 10, lines.length); j++) {
          const sLine = lines[j];
          if (sLine.startsWith('Unit Composition') || sLine.startsWith('●') || sLine.startsWith('•')) break;
          const m = sLine.match(/^(.*?)\s+(\d+["”]?)\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)\s+([0-9\+-]+)$/);
          if (m) {
            stats[m[1].trim() || span.name] = {
              M: m[2].endsWith('\"') || m[2].endsWith('”') ? m[2] : m[2] + '\"',
              WS: parseInt(m[3]),
              BS: parseInt(m[4]),
              S: parseInt(m[5]),
              T: parseInt(m[6]),
              W: parseInt(m[7]),
              A: parseInt(m[8]),
              I: parseInt(m[9]),
              Ld: parseInt(m[10]),
              Sv: m[11]
            };
          }
        }
      } else if (line.match(/Front\s+Side\s+Rear/i)) {
        for (let j = i + 1; j < Math.min(i + 10, lines.length); j++) {
          const sLine = lines[j];
          if (sLine.startsWith('Unit Composition') || sLine.startsWith('●') || sLine.startsWith('•')) break;
          const m = sLine.match(/^(.*?)\s+(\d+["”]?)\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)(?:\s+(\d+))?$/);
          if (m) {
            stats[m[1].trim() || span.name] = {
              M: m[2].endsWith('\"') || m[2].endsWith('”') ? m[2] : m[2] + '\"',
              WS: parseInt(m[3]),
              BS: parseInt(m[4]),
              S: parseInt(m[5]),
              Front: parseInt(m[6]),
              Side: parseInt(m[7]),
              Rear: parseInt(m[8]),
              A: parseInt(m[9]),
              I: parseInt(m[10]),
              Ld: parseInt(m[11]),
              Sv: '-',
              Capacity: m[12] ? parseInt(m[12]) : 0
            };
          }
        }
      }
    }

    if (Object.keys(stats).length === 0) {
      stats[span.name] = { M: '6\"', WS: 3, BS: 3, S: 3, T: 3, W: 1, A: 1, I: 3, Ld: 7, Sv: '5+' };
    }

    // Unit Type
    let unitType = 'Infantry';
    const utMatch = fullText.match(/Unit Type\s*[\n●•]\s*([A-Za-z\s]+)/i);
    if (utMatch) {
      unitType = utMatch[1].trim().replace(/\.$/, '').split('\n')[0].trim();
    }

    // Unit Composition & models count
    let modelsCount = 1;
    const compMatch = fullText.match(/Unit Composition\s*[\n●•\s]+(\d+)/i);
    if (compMatch) {
      modelsCount = parseInt(compMatch[1]);
    }

    // Default Wargear
    const defaultWargear = [];
    const wargearMatch = fullText.match(/Wargear:?([\s\S]*?)(?:Special Rules|Options)/i);
    if (wargearMatch) {
      const wgLines = wargearMatch[1].split(/[●•]/).map(l => l.trim().replace(/\.$/, '')).filter(Boolean);
      wgLines.forEach(l => {
        if (!l.includes(':') && l.length > 1 && l.length < 50) {
          defaultWargear.push(l);
        }
      });
    }

    // Special Rules
    const specialRules = [];
    const srMatch = fullText.match(/Special Rules:?([\s\S]*?)(?:Options|Keywords|[A-Z][a-z]+:)/i);
    if (srMatch) {
      const srLines = srMatch[1].split(/[●•]/).map(l => l.trim().replace(/\.$/, '')).filter(Boolean);
      srLines.forEach(l => {
        if (l.length > 1 && l.length < 60 && !l.toLowerCase().includes('option')) {
          specialRules.push(l);
        }
      });
    }

    // Options
    const options = [];
    const optMatch = fullText.match(/Options:?([\s\S]*?)(?:Keywords|$)/i);
    if (optMatch) {
      const optLines = optMatch[1].split('\n').map(l => l.trim()).filter(Boolean);
      let optIdx = 0;
      for (let l of optLines) {
        const ptsMatch = l.match(/(?:for|\+)\s*(\d+)\s*pts?/i);
        const cleanLine = l.replace(/^[●•○o\-\*]\s*/, '').trim();
        if (ptsMatch && cleanLine.length > 3) {
          optIdx++;
          const cost = parseInt(ptsMatch[1]);
          let type = 'purchase_wargear';
          if (cleanLine.toLowerCase().includes('exchange') || cleanLine.toLowerCase().includes('replace')) {
            type = 'exchange_weapon';
          } else if (cleanLine.toLowerCase().includes('upgrade') || cleanLine.toLowerCase().includes('champion')) {
            type = 'upgrade_character';
          } else if (cleanLine.toLowerCase().includes('additional') || cleanLine.toLowerCase().includes('more') || cleanLine.toLowerCase().includes('include up to')) {
            type = 'add_model';
          }
          options.push({
            id: `opt-rh-${span.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${optIdx}`,
            name: cleanLine,
            cost,
            type
          });
        }
      }
    }

    // Keywords
    let keywords = [];
    const kwMatch = fullText.match(/Keywords\s+([\s\S]*?)$/i);
    if (kwMatch) {
      keywords = kwMatch[1].split(/[.,\n]/).map(k => k.trim().replace(/[●•]/, '')).filter(k => k.length > 0 && k.length < 35);
    }
    if (keywords.length === 0) {
      keywords = ['Chaos', 'Renegades & Heretics', span.name];
    }

    const unitId = `unit-rh-${span.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

    return {
      id: unitId,
      name: span.name,
      role: span.role,
      points: span.points,
      unitType,
      modelsCount,
      stats,
      defaultWargear,
      specialRules,
      options,
      keywords,
      isUnique: span.isUnique || false
    };
  }

  const units = rhSpans.map(parseUnit);

  const codex = {
    id: "codex-renegades-heretics",
    name: "Codex: Renegades & Heretics",
    version: "v5.0",
    edition: "v5.0",
    faction: "Renegades & Heretics",
    description: "Mortal cultists, traitor guardsmen, mutants, apostate preachers, and corrupt war machines rising in revolt against the Imperium to worship the Dark Gods.",
    lore: "When the tendrils of Chaos sink into the populace of an Imperial world, whole regiments of the Astra Militarum, planetary defence forces, labor cults, and mutant underworlds rise up in rebellion. Led by charismatic demagogues and wicked psykers, the Renegades & Heretics wage dirty, fanatical insurgencies, sacrificing millions in brutal attrition to please their shadowy patrons.",
    allegiances: [
      "Chaos Undivided",
      "Khorne",
      "Nurgle",
      "Tzeentch",
      "Slaanesh"
    ],
    armySpecialRules: [
      {
        name: "Dark Overlord",
        description: "A model with this special rule that is included in your army must be your Warlord."
      },
      {
        name: "Human Shields",
        description: "Each time a friendly Renegade & Heretics unit that is not the Knight or Titan type within 6” would suffer a wound or penetrating hit but before saves are made, you may roll a D6. On a 6+ the wound may be allocated to a unit with this special rule instead. If the unit with this special rule contains 11 or more models, you may allocate wounds to it unit on a 5+. This unit may not make any saves against the wound nor Feel no Pain rolls. Wounds allocated in this manner do not cause Panic or Pinning tests."
      },
      {
        name: "Daemon",
        description: "A unit with this rule gains the Daemon Keyword. The Daemon unit has a 5+ Invulnerable save and the Fear (1) special rule. Daemon units have +1\" to their Movement (M) characteristic (included in default unit profiles)."
      },
      {
        name: "Ion Shield",
        description: "A model with this special rule has a 4+ Invulnerable save against all Shooting Attacks resolved against its Front Armour Value (FA). In addition, you gain the Rotate Ion Shields Reaction (Instead of Setting to Overwatch, unit may rotate 4+ save to chosen facing, resolving own shooting as Snap Shots)."
      }
    ],
    wargear: [
      { name: "Chaos Runes", category: "Wargear & Equipment", description: "A model with this wargear has a 6+ Invulnerable save." },
      { name: "Chaos Familiar", category: "Wargear & Equipment", description: "A model with Chaos Familiar gains +1 to their Attacks (A) characteristic." },
      { name: "Aura of Dark Glory", category: "Wargear & Equipment", description: "A model with an Aura of Dark Glory has a 5+ Invulnerable save." },
      { name: "Melta Bomb", category: "Wargear & Equipment", description: "In combat, forgo attacks to make a single Strength 8, AP1 attack with Melta at Initiative step 1." },
      { name: "Chaos Sigil", category: "Wargear & Equipment", description: "A model with a Chaos Sigil has a 4+ Invulnerable save." },
      { name: "Chemical Rebreather", category: "Wargear & Equipment", description: "Re-roll Armour save rolls against weapons with Poison (x)." },
      { name: "Bionics", category: "Wargear & Equipment", description: "A model with this wargear gains the Feel no Pain (6+) special rule." },
      { name: "Vox Caster", category: "Wargear & Equipment", description: "A unit with this Wargear automatically Rallies at the start of its Movement phase." },
      { name: "Med-Kit", category: "Wargear & Equipment", description: "A model with this Wargear and their attached unit gain Feel No Pain (5+) Special rule." },
      { name: "Banner of the Apostate", category: "Wargear & Equipment", description: "A unit that includes a model with this wargear gains +1 to their Leadership (LD) characteristic." },
      { name: "Drug Injector", category: "Wargear & Equipment", description: "At start of turn, may inject combat drugs to gain Sprint (1), Furious Charge, and Frenzy until next turn; all weapons gain Gets Hot!." },
      { name: "Icon of Chaos", category: "Wargear & Equipment", description: "Counts as scoring 1 additional Wound for combat resolution. Deep Strike units within 12\" do not scatter. Fall Back stops 1\" from edge and rallies next turn." },
      { name: "Wings/Jump Pack", category: "Mobility", description: "Increases Movement to 12\". Gains Hammer of Wrath (1), Fly, and Deep Strike special rules." },
      { name: "Mount", category: "Mobility", description: "Becomes Cavalry type. +1 to Wounds (W). Equipped with close combat weapons." },
      { name: "Daemonic Steed", category: "Mobility", description: "Becomes Cavalry type. +1 Strength (S), +1 Toughness (T), and +1 Wounds (W)." },
      { name: "Hunting Rig", category: "Mobility", description: "3+ Armour Save, equipped with 2 Lightning Claws and 2 Storm Bolters. +2 S, +2 T, +1 W, Sprint (1), Fleet, Firing Protocols (2), Regeneration, and Relentless." },
      { name: "Smoke Launchers", category: "Vehicle", description: "May set to smoke instead of Overwatching. Grants 4+ Cover Save until next turn." },
      { name: "Searchlight", category: "Vehicle", description: "Gains Night Vision. Target unit in Shooting Phase loses benefit of Night Fighting." },
      { name: "Mark of Chaos Undivided", category: "Chaos Mark", description: "Gains Undivided Keyword. Gains Fear (1). On failed Panic test, suffers D3 wounds instead of falling back. Access to Lore of Slaanesh, Nurgle, and Tzeentch if Psyker." },
      { name: "Mark of Khorne", category: "Chaos Mark", description: "Gains Khorne Keyword. Gains Furious Charge (or +1 Attack if already has Furious Charge). Psykers cannot purchase." },
      { name: "Mark of Tzeentch", category: "Chaos Mark", description: "Gains Tzeentch Keyword. +1 to Invulnerable saves (max 3+) or 6+ Invulnerable save if none. Psykers re-roll 1 dice on Psychic Tests. Access to Lore of Tzeentch." },
      { name: "Mark of Nurgle", category: "Chaos Mark", description: "Gains Nurgle Keyword. Gains Feel no Pain (5+). If no Wounds characteristic, gains Heavy Cover. Access to Lore of Nurgle." },
      { name: "Mark of Slaanesh", category: "Chaos Mark", description: "Gains Slaanesh Keyword. +1 to Initiative (I) characteristic and gains Sudden Strike special rule. Access to Lore of Slaanesh." }
    ],
    armours: [
      { name: "Scrap Armour", save: "6+", description: "Improvised Armour providing a 6+ Armour Save." },
      { name: "Flak Armour", save: "5+", description: "Basic Combat armour providing a 5+ Armour Save." },
      { name: "Carapace Armour", save: "4+", description: "Heavy Combat Armour conferring a 4+ Armour save." },
      { name: "Plate Armour", save: "3+", description: "Heavy front plate providing a 3+ Armour Save, but cannot perform Sweeping Advances." },
      { name: "Power Armour", save: "3+", description: "Basic Power Armour providing a 3+ Armour Save." },
      { name: "Warp Armour", save: "2+", description: "Masterwork Armour issued to champions providing a 2+ Armour Save." },
      { name: "Armoured Plate", save: "3+", description: "Heavy armoured plating on walking vehicles conferring a 3+ Armour save." },
      { name: "Daemon Engine Armour", save: "3+", description: "Living armoured skin of Daemon engines conferring a 3+ Armour save." }
    ],
    relics: [
      {
        name: "Book of the Occult",
        cost: 20,
        description: "One Character unit without Unique and no other Relic. Once per game at start of Movement Phase, summon 1 Bloodletter, Daemonette, Plaguebearers, Nurglings or Pink Horrors wholly within 12”."
      },
      {
        name: "The Murder Sword",
        cost: 15,
        description: "One Character unit without Unique and no other Relic. May exchange Power Sword for The Murder Sword for 10pts.",
        weapon: {
          name: "The Murder Sword",
          type: "Melee",
          range: "Melee",
          strength: "+1",
          ap: 2,
          rules: ["Master-Crafted", "Swift Strike", "Bane"]
        }
      },
      {
        name: "Seed of Corruption",
        cost: 20,
        description: "One Character unit without Unique and no other Relic. Once per game when slain, before removal, summon 1 unit of Poxwalkers wholly within 12”."
      },
      {
        name: "Chalice of Entropic Power",
        cost: 30,
        description: "One Character unit without Unique or Daemon and no other Relic. Roll D3 each turn: 1: +1 S, 2: +1 T, 3: +1 W (cumulative)."
      },
      {
        name: "Icon of Sin",
        cost: 10,
        description: "One Character unit without Unique and no other Relic. Gains Fear (2). Imperium units gain Hatred against bearer and attached unit. Bearer and attached unit re-roll Invulnerable save rolls of 1."
      },
      {
        name: "Artifact of Lost Xeno-Heresy",
        cost: 25,
        description: "One Character unit without Unique and no other Relic. Gains a 3+ Invulnerable Save. Once per game, gains Arcing (6+) on all weapons until end of turn."
      },
      {
        name: "The Blighted Bolter",
        cost: 5,
        description: "One Character unit without Unique and no other Relic. May exchange Boltgun or Bolt Pistol for The Blighted Bolter for 5pts.",
        weapon: {
          name: "The Blighted Bolter",
          type: "Rapid Fire 1",
          range: "24\"",
          strength: 5,
          ap: 5,
          rules: ["Master-Crafted", "Bane (Imperium)"]
        }
      },
      {
        name: "Xeno-Heretical Pistol",
        cost: 15,
        description: "One Character unit without Unique and no other Relic. May exchange Las Pistol or Auto Pistol for Xeno-Heretical Pistol for 10pts.",
        weapon: {
          name: "Xeno-Heretical Pistol",
          type: "Pistol 1",
          range: "18\"",
          strength: 6,
          ap: 2,
          rules: ["Master-Crafted", "Melta", "Lance", "Precision Hits"]
        }
      },
      {
        name: "The Whispering Sword",
        cost: 10,
        description: "One Character unit without Unique and no other Relic. May exchange Power Sword for The Whispering Sword for 20pts.",
        weapon: {
          name: "The Whispering Sword",
          type: "Melee",
          range: "Melee",
          strength: "User",
          ap: 1,
          rules: ["Master-Crafted", "Parry", "Bane (Psyker)"]
        }
      }
    ],
    weapons: {
      "Warp Weapons": [
        { name: "Warp Bolter", type: "Rapid Fire 1", range: "24\"", strength: 4, ap: 4, rules: [] },
        { name: "Rift Barb", type: "Assault 2", range: "18\"", strength: "User", ap: 5, rules: ["Rending (6+)"] },
        { name: "Hell Flame", type: "Pistol 1", range: "8\"", strength: "User", ap: 5, rules: [] },
        { name: "Spine Volley", type: "Assault 4", range: "12\"", strength: "User", ap: 6, rules: [] },
        { name: "Daemonic Great Weapon", type: "Melee", range: "Melee", strength: "+2", ap: 2, rules: ["Two-Handed", "Crushing (6+)"] },
        { name: "Hellfire", type: "Assault 1", range: "12\"", strength: 5, ap: 4, rules: ["Spray"] }
      ],
      "Las Weapons": [
        { name: "Las Pistol", type: "Pistol 1", range: "12\"", strength: 3, ap: 6, rules: [] },
        { name: "Lasgun", type: "Rapid Fire 1", range: "24\"", strength: 3, ap: 6, rules: [] },
        { name: "Hot-Shot Lasgun", type: "Rapid Fire 1", range: "18\"", strength: 3, ap: 3, rules: [] },
        { name: "Hot-Shot Laspistol", type: "Pistol 1", range: "8\"", strength: 3, ap: 3, rules: [] },
        { name: "Lascannon", type: "Heavy 1", range: "48\"", strength: 9, ap: 2, rules: [] },
        { name: "Linked Lascannon", type: "Heavy 1", range: "48\"", strength: 9, ap: 2, rules: ["Linked"] }
      ],
      "Flamer Weapons": [
        { name: "Hand Flamer", type: "Pistol 1", range: "8\"", strength: 3, ap: 6, rules: ["Spray"] },
        { name: "Flamer", type: "Assault 1", range: "8\"", strength: 4, ap: 5, rules: ["Spray"] },
        { name: "Heavy Flamer", type: "Assault 1", range: "12\"", strength: 5, ap: 4, rules: ["Spray"] }
      ],
      "Melta Weapons": [
        { name: "Meltagun", type: "Assault 1", range: "12\"", strength: 8, ap: 1, rules: ["Melta"] },
        { name: "Multi-Melta", type: "Heavy 2", range: "24\"", strength: 8, ap: 1, rules: ["Melta"] }
      ],
      "Auto Weapons": [
        { name: "Autopistol", type: "Pistol 1", range: "12\"", strength: 3, ap: "-", rules: [] },
        { name: "Autogun", type: "Rapid Fire 1", range: "24\"", strength: 3, ap: "-", rules: [] },
        { name: "Heavy Stubber", type: "Heavy 3", range: "36\"", strength: 4, ap: 6, rules: [] },
        { name: "Autocannon", type: "Heavy 3", range: "36\"", strength: 7, ap: 4, rules: ["Pinning", "Rending (5+)"] }
      ],
      "Kinetic Weapons": [
        { name: "Shotgun", type: "Assault 2", range: "12\"", strength: 4, ap: 5, rules: ["Concussive"] },
        { name: "Sniper Rifle", type: "Heavy 1", range: "48\"", strength: 4, ap: 5, rules: ["Precision Hits", "Rending (5+)"] },
        { name: "Battle Cannon", type: "Heavy 1", range: "72\"", strength: 8, ap: 3, rules: ["Blast (Large)"] },
        { name: "Linked Battle Cannon", type: "Heavy 1", range: "72\"", strength: 8, ap: 3, rules: ["Blast (Large)", "Linked"] },
        { name: "Eradicator Nova Cannon", type: "Heavy 1", range: "36\"", strength: 6, ap: 3, rules: ["Blast (Large)", "Ignores Cover"] },
        { name: "Vanquisher Battle Cannon", type: "Heavy 2", range: "72\"", strength: 9, ap: 2, rules: ["Sunder", "Crushing (5+)"] }
      ],
      "Artillery Weapons": [
        { name: "Mortar", type: "Heavy 1", range: "12-48\"", strength: 4, ap: 5, rules: ["Blast (Small)", "Indirect Fire"] },
        { name: "Demolisher Cannon", type: "Heavy 1", range: "36\"", strength: 10, ap: 2, rules: ["Blast (Small)", "Ordnance", "Concussive", "Pinning"] },
        { name: "Earthshaker Cannon", type: "Heavy 1", range: "98\"", strength: 9, ap: 3, rules: ["Blast (Large)", "Ordnance", "Pinning"] }
      ],
      "Bolt Weapons": [
        { name: "Bolt Pistol", type: "Pistol 1", range: "12\"", strength: 4, ap: 5, rules: [] },
        { name: "Boltgun", type: "Rapid Fire 1", range: "24\"", strength: 4, ap: 5, rules: [] },
        { name: "Storm Bolter", type: "Assault 2", range: "24\"", strength: 4, ap: 5, rules: [] },
        { name: "Heavy Bolter", type: "Heavy 3", range: "36\"", strength: 5, ap: 4, rules: ["Pinning"] }
      ],
      "Power Weapons": [
        { name: "Power Sword", type: "Melee", range: "Melee", strength: "User", ap: 3, rules: ["Rending (6+)"] },
        { name: "Power Axe", type: "Melee", range: "Melee", strength: "+1", ap: 2, rules: ["Unwieldy"] },
        { name: "Power Maul", type: "Melee", range: "Melee", strength: "+2", ap: 3, rules: ["Crushing (6+)", "Concussive"] },
        { name: "Power Lance", type: "Melee", range: "Melee", strength: "+1", ap: 3, rules: ["Reach"] },
        { name: "Power Fist", type: "Melee", range: "Melee", strength: "X2", ap: 2, rules: ["Unwieldy", "Specialist Weapon"] },
        { name: "Power Drill", type: "Melee", range: "Melee", strength: "X2", ap: 1, rules: ["Unwieldy", "Specialist Weapon", "Crushing (5+)", "Arcing (5+)"] }
      ],
      "Chain Weapons": [
        { name: "Chainsword", type: "Melee", range: "Melee", strength: "User", ap: "-", rules: ["Shred"] },
        { name: "Eviscerator", type: "Melee", range: "Melee", strength: "X2", ap: 1, rules: ["Shred", "Sunder", "Unwieldy", "Two-Handed"] }
      ],
      "General Melee": [
        { name: "Close Combat Weapon", type: "Melee", range: "Melee", strength: "User", ap: "-", rules: [] },
        { name: "Cult Crew Weapons", type: "Melee", range: "Melee", strength: 3, ap: "-", rules: [] }
      ]
    },
    warlordTraits: [
      {
        id: "wt-rh-brute",
        category: "Renegades & Heretics",
        name: "Brute",
        lore: "The Warlord is a specimen of strength, smashing most enemies before them into a bloody pulp.",
        effect: "The Warlord gains +1 to their Strength (S) and Toughness (T) characteristics and gains Hammer of Wrath (1) (or +1 if already has it)."
      },
      {
        id: "wt-rh-dark-prophet",
        category: "Renegades & Heretics",
        name: "Dark Prophet",
        lore: "Speaking with the voice of the Ruinous Powers, their blasphemous sermons inspire terrible zealotry.",
        effect: "Friendly Renegades & Heretics units within 12” of the Warlord gain the Stubborn and Hatred special rules."
      },
      {
        id: "wt-rh-cunning-tyrant",
        category: "Renegades & Heretics",
        name: "Cunning Tyrant",
        lore: "A ruthless leader who spends the lives of followers with calculated efficiency.",
        effect: "The Warlord and attached unit gain the Infiltrate and Move Through Cover special rules."
      }
    ],
    ritesOfWar: [
      {
        id: "row-lost-and-the-damned",
        name: "Lost & the Damned",
        lore: "Millions of damned souls pouring forward in zealous misguided fury to drown the foe in bodies.",
        restrictions: [
          "Your army must include more Troops choices than any other choice.",
          "Units with the Vehicle type may not be taken as compulsory choices."
        ],
        benefits: [
          "During deployment, select 1 Cultist Mob to be Marked for Sacrifice (+1 Attack, Zealot).",
          "Cultist Mob units may purchase Blasting Charges (10pts) or Frag Grenades (5pts).",
          "You may field 1 Accursed Cultist unit without taking a slot for each Cultist Mob in your army."
        ]
      },
      {
        id: "row-cult-of-the-arkifane",
        name: "Cult of the Arkifane",
        lore: "A cult of machinery and fire presiding over endless daemon-infused machines and infernal teleporteriums.",
        restrictions: [
          "If your army includes Vashtorr the Arkifane, he must be your Warlord.",
          "You may not include any units with Marks of Chaos except Mark of Chaos Undivided.",
          "Your army may not include more Vehicle type units than Infantry type units."
        ],
        benefits: [
          "You may include Fiend Packs from Codex – Chaos Space Marines as Elites choices in your primary detachment.",
          "You may field Soul Grinders as Troops choices (non-compulsory).",
          "You gain access to Vashtorr the Arkifane."
        ]
      },
      {
        id: "row-traitor-command",
        name: "Traitor Command",
        lore: "Disciplined former Imperial soldiers and PDF officers maintaining military command and squad tactics.",
        restrictions: [
          "Your army must include at least 2 Renegade Guardsmen Squads for every 1000pts.",
          "May not include Torments, Beastmen, Tzaangors, Tzaangor Enlightened, Slaangors, or Negavolt Cultists."
        ],
        benefits: [
          "You gain access to Renegade Command Squad and Renegade Malcador Command Tank.",
          "Renegade Guardsmen Squads and Renegade Command Squads gain the Squad Tactics special rule (Las Overcharge, Grenade Volley, Breaching Move, Bayonet Wall, Suppressive Fire)."
        ]
      },
      {
        id: "row-enslaver-hive",
        name: "Enslaver Hive",
        lore: "Horrifying interdimensional parasites that dominate the wills of mortal thralls into a living hive.",
        restrictions: [
          "Your army must include at least 1 Enslaver unit.",
          "All non-Enslaver Infantry units in your army gain the Thrall special rule."
        ],
        benefits: [
          "You gain access to Enslaver (Troops) and Enslaver Behemoth (Heavy Support).",
          "Enslavers gain access to the Enslaver Psychic Discipline (Drain Will, Psychic Shock)."
        ]
      },
      {
        id: "row-chaos-knight-dreadhold",
        name: "Chaos Knight Dreadhold",
        lore: "Fallen noble houses and dread Freeblades dedicated to the destruction of the Imperium.",
        restrictions: [
          "All units in your army must have the Knight keyword or be Cultist / Renegade Guard auxiliary units."
        ],
        benefits: [
          "You gain access to Knight War Dog, Knight Tyrant, Knight Cerastus, and Knight Acastus.",
          "Knights gain Ion Shield and Rotate Ion Shields reaction."
        ]
      },
      {
        id: "row-chaos-legio-titanica-cohort",
        name: "Chaos Legio Titanica Cohort",
        lore: "Ancient god-engines of the Dark Mechanicum marching to lay waste to whole civilizations.",
        restrictions: [
          "May only be taken in games of 2,500pts or more."
        ],
        benefits: [
          "You gain access to Warhound Scout Titan and Reaver Battle Titan as Lords of War."
        ]
      }
    ],
    units
  };

  fs.writeFileSync('src/data/codexRenegadesAndHeretics.json', JSON.stringify(codex, null, 2));
  console.log(`Saved src/data/codexRenegadesAndHeretics.json with ${codex.units.length} units!`);
}

buildRH().catch(console.error);
