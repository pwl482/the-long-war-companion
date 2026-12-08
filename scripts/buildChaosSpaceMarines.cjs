const { PDFParse } = require('pdf-parse');
const fs = require('fs');

async function buildCSM() {
  const p = new PDFParse({ data: fs.readFileSync('public/assets/aistudio/The_Long_War_-_Codex_Chaos_Space_Marines_v5.0_04dac8cb.pdf') });
  const doc = await p.getText();

  const csmSpans = [
    { start: 35, end: 35, role: 'HQ', name: 'Daemon Prince', points: 120 },
    { start: 36, end: 37, role: 'HQ', name: 'Chaos Lord', points: 80 },
    { start: 38, end: 39, role: 'HQ', name: 'Chaos Champion', points: 45 },
    { start: 40, end: 40, role: 'HQ', name: 'Haarken World Claimer', points: 120, isUnique: true },
    { start: 41, end: 41, role: 'HQ', name: 'Abaddon, The Despoiler', points: 255, isUnique: true },
    { start: 42, end: 43, role: 'HQ', name: 'Huron Blackheart', points: 125, isUnique: true },
    { start: 44, end: 44, role: 'HQ', name: 'Fabius Bile', points: 115, isUnique: true },
    { start: 45, end: 45, role: 'HQ', name: 'Cypher', points: 120, isUnique: true },
    { start: 46, end: 46, role: 'Troops', name: 'Inductii Squad', points: 120 },
    { start: 47, end: 48, role: 'Troops', name: 'Legionnaire Squad', points: 75 },
    { start: 49, end: 50, role: 'Elite', name: 'Chosen', points: 135 },
    { start: 51, end: 51, role: 'Elite', name: 'Possessed', points: 145 },
    { start: 52, end: 52, role: 'Elite', name: 'Mutilators', points: 140 },
    { start: 53, end: 53, role: 'Elite', name: 'Castraferrum Dreadnought', points: 105 },
    { start: 54, end: 54, role: 'Elite', name: 'Contemptor Dreadnought', points: 120 },
    { start: 55, end: 55, role: 'Elite', name: 'Venom Crawler', points: 85 },
    { start: 56, end: 56, role: 'Dedicated Transport', name: 'Rhino APC', points: 45 },
    { start: 57, end: 58, role: 'Dedicated Transport', name: 'Land Raider', points: 180 },
    { start: 59, end: 59, role: 'Dedicated Transport', name: 'Dreadclaw Drop Pod', points: 95 },
    { start: 60, end: 60, role: 'Dedicated Transport', name: 'Kharybdis Assault Claw', points: 205 },
    { start: 61, end: 61, role: 'Dedicated Transport', name: 'Termite Assault Drill', points: 60 },
    { start: 62, end: 62, role: 'Flyer', name: 'Heldrake', points: 120 },
    { start: 63, end: 63, role: 'Flyer', name: 'Hell Blade', points: 90 },
    { start: 64, end: 64, role: 'Flyer', name: 'Hell Talon', points: 115 },
    { start: 65, end: 65, role: 'Flyer', name: 'Xiphon Interceptor', points: 150 },
    { start: 66, end: 66, role: 'Flyer', name: 'Storm Eagle Gunship', points: 160 },
    { start: 67, end: 68, role: 'Fast Attack', name: 'Chaos Bike Squad', points: 55 },
    { start: 69, end: 69, role: 'Fast Attack', name: 'Raptors', points: 90 },
    { start: 70, end: 70, role: 'Fast Attack', name: 'Warp Talons', points: 195 },
    { start: 71, end: 71, role: 'Fast Attack', name: 'Chaos Spawn', points: 45 },
    { start: 72, end: 72, role: 'Fast Attack', name: 'Proteus Land Speeder', points: 60 },
    { start: 73, end: 73, role: 'Fast Attack', name: 'Javelin Attack Speeder', points: 100 },
    { start: 74, end: 74, role: 'Fast Attack', name: 'Sabre Strike Tank', points: 105 },
    { start: 75, end: 76, role: 'Heavy Support', name: 'Havocs', points: 95 },
    { start: 77, end: 77, role: 'Heavy Support', name: 'Obliterators', points: 165 },
    { start: 78, end: 78, role: 'Heavy Support', name: 'Rapier Battery', points: 65 },
    { start: 79, end: 79, role: 'Heavy Support', name: 'Fiend Pack', points: 120 },
    { start: 80, end: 80, role: 'Heavy Support', name: 'Defiler', points: 155 },
    { start: 81, end: 81, role: 'Heavy Support', name: 'Predator MBT', points: 115 },
    { start: 82, end: 82, role: 'Heavy Support', name: 'Vindicator Siege Tank', points: 115 },
    { start: 83, end: 83, role: 'Heavy Support', name: 'Arquitor Bombard', points: 140 },
    { start: 84, end: 85, role: 'Heavy Support', name: 'Deredeo Dreadnought', points: 110 },
    { start: 86, end: 86, role: 'Heavy Support', name: 'Fire Raptor Gunship', points: 170 },
    { start: 87, end: 87, role: 'Heavy Support', name: 'Vindicator Laser Destroyer', points: 140 },
    { start: 88, end: 89, role: 'Heavy Support', name: 'Sicaran Heavy Tank', points: 130 },
    { start: 90, end: 90, role: 'Heavy Support', name: 'Kratos Super Heavy Tank', points: 215 },
    { start: 91, end: 91, role: 'Lord of War', name: 'Leviathan Dreadnought', points: 160 },
    { start: 92, end: 92, role: 'Lord of War', name: 'Spartan Assault Tank', points: 275 },
    { start: 93, end: 93, role: 'Lord of War', name: 'Cerberus', points: 280 },
    { start: 94, end: 94, role: 'Lord of War', name: 'Falchion', points: 290 },
    { start: 95, end: 95, role: 'Lord of War', name: 'Fellblade', points: 275 },
    { start: 96, end: 96, role: 'Lord of War', name: 'Mastodon', points: 445 },
    { start: 97, end: 97, role: 'Lord of War', name: 'Typhon Siege Tank', points: 265 },
    { start: 98, end: 98, role: 'Lord of War', name: 'Thunderhawk Gunship', points: 460 },
    { start: 99, end: 99, role: 'Fortification', name: 'Hammerfall Bunker', points: 120 },
    { start: 100, end: 100, role: 'Fortification', name: 'Noctolith Crown', points: 35 }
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
      stats[span.name] = { M: '6\"', WS: 4, BS: 4, S: 4, T: 4, W: 1, A: 1, I: 4, Ld: 8, Sv: '3+' };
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
            id: `opt-csm-${span.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${optIdx}`,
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
      keywords = ['Chaos', 'Chaos Space Marines', span.name];
    }

    const unitId = `unit-csm-${span.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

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

  const units = csmSpans.map(parseUnit);

  const codex = {
    id: "codex-chaos-space-marines",
    name: "Codex: Chaos Space Marines",
    version: "v5.0",
    edition: "v5.0",
    faction: "Chaos Space Marines",
    description: "Veterans of the Long War, traitor legions and renegade Chapters bound to the dark gods, wielding corrupted power armour and daemon engines to burn the Imperium.",
    lore: "For ten thousand years, the Heretic Astartes have waged a bitter war of vengeance against the False Emperor and his rotting Imperium. Clad in desecrated power armour, bolstered by foul sorceries, pacts with daemons, and arcane technology forged in warp storms, the Chaos Space Marines fight with terrifying savagery to see the galaxy burn.",
    allegiances: [
      "Black Legion",
      "Red Corsairs",
      "Creations of Bile",
      "Word Bearers",
      "Iron Warriors",
      "Night Lords",
      "Alpha Legion",
      "World Eaters",
      "Death Guard",
      "Thousand Sons",
      "Emperor's Children"
    ],
    armySpecialRules: [
      {
        name: "Let the Galaxy Burn",
        description: "Chaos Space Marine units with this rule gain +1 to the charge roll in the Charge Phase against a Charge Target for each of the following conditions met (to a max of +4. Not cumulative with Sprint (x)):\n• The Charge Target is Pinned.\n• The Charge Target is affected by Blind.\n• The Charge Target is affected by Concussive.\n• The Charge Target is Falling Back after failing a Panic test.\n• The Charge Target has a lower Leadership (LD) characteristic than the charging unit.\n• The Charging unit has more models than the Charge Target (Bulky (x) counts as X models)."
      },
      {
        name: "Lord of Damnation",
        description: "You may only field 1 model in your army with this special rule. If your army includes a model with this special rule, they must be your Warlord."
      },
      {
        name: "Daemon",
        description: "A unit with this rule gains the Daemon Keyword. The Daemon unit has a 5+ Invulnerable save and the Fear (1) special rule. Daemon units have +1\" to their Movement (M) characteristic (included in default unit profiles)."
      },
      {
        name: "Chaos Boons",
        description: "At the start of each Battle Round, you may select 1 Chaos Space Marine unit with this special rule. That unit may roll 2D6 on the Chaos Boon table below. That unit gains the listed benefit for the rest of the game (all effects stack if applicable):\n• 2 Warp Surge: +1 to Movement (M) characteristic.\n• 3 Third Eye: +1 to Ballistic Skill (BS) characteristic.\n• 4 Precognition: +1 to Weapon Skill (WS) characteristic.\n• 5 Iron Muscles: +1 to Strength (S) characteristic.\n• 6 Loping Grace: Gains Sprint (1) special rule (or increase X by 1).\n• 7 Unnatural Resilience: +1 to Toughness (T) characteristic.\n• 8 Blood Rage: Gains Furious Charge (or +1 Attack if already has Furious Charge).\n• 9 Mind Fortress: Gains Indomitable Spirit (3+) special rule.\n• 10 Hyper Reflexes: +1 to Initiative (I) characteristic.\n• 11 Possession: Gains the Daemon special rule.\n• 12 Champion of Chaos: Select any one of the Chaos Boons above."
      }
    ],
    wargear: [
      { name: "Auspex Scanner", category: "Wargear & Equipment", description: "Enemy units may not Infiltrate within 18” of a model equipped with this wargear." },
      { name: "Melta Bomb", category: "Wargear & Equipment", description: "In combat, forgo attacks to make a single Strength 8, AP1 attack with Melta at Initiative step 1." },
      { name: "Chaos Sigil", category: "Wargear & Equipment", description: "A model with a Chaos Sigil has a 4+ Invulnerable save." },
      { name: "Narthecium", category: "Wargear & Equipment", description: "A model with this Wargear and their attached unit gain Feel No Pain (5+) Special rule." },
      { name: "Aura of Dark Glory", category: "Wargear & Equipment", description: "A model with an Aura of Dark Glory has a 5+ Invulnerable save." },
      { name: "Chaos Familiar", category: "Wargear & Equipment", description: "A model with Chaos Familiar gains +1 to their Attacks (A) characteristic." },
      { name: "Chaos Runes", category: "Wargear & Equipment", description: "A model with Chaos Runes has a 6+ Invulnerable save." },
      { name: "Grenade Harness", category: "Wargear & Equipment", description: "Unit does not suffer the penalties of a Disordered Charge for Charging through Difficult Terrain." },
      { name: "Bionics", category: "Wargear & Equipment", description: "A model with this wargear gains the Feel no Pain (6+) special rule." },
      { name: "Icon of Chaos", category: "Wargear & Equipment", description: "Counts as scoring 1 additional Wound for combat resolution. Units arriving via Deep Strike within 12\" do not scatter. When falling back off table, stops 1\" away from edge and rallies next Movement Phase." },
      { name: "Jump Pack", category: "Mobility", description: "Movement increased to 12\". Gains Hammer of Wrath (1), Fly, and Deep Strike special rules." },
      { name: "Bike", category: "Mobility", description: "Becomes Bike type. Gains +1 Toughness (T). Equipped with a Linked Boltgun." },
      { name: "Wings", category: "Mobility", description: "Movement increased to 12\". Gains Hammer of Wrath (1), Fly, and Deep Strike special rules." },
      { name: "Daemonic Steed", category: "Mobility", description: "Becomes Cavalry type. Gains +1 Strength (S), +1 Toughness (T), and +1 Wounds (W)." },
      { name: "Assault Launchers", category: "Vehicle Wargear", description: "Equipped model can make 1 additional Hammer of Wrath Attack." },
      { name: "Smoke Launchers", category: "Vehicle Wargear", description: "May set to smoke instead of Overwatching. Until start of next turn, gains a 4+ Cover Save." },
      { name: "Searchlight", category: "Vehicle Wargear", description: "Gains Night Vision. Target unit in Shooting Phase loses benefit of Night Fighting." },
      { name: "Mark of Chaos Undivided", category: "Chaos Mark", description: "Gains Undivided Keyword. Gains Fear (1). On failed Panic test, suffers D3 wounds instead of falling back. Grants access to Lore of Slaanesh, Nurgle, and Tzeentch if Psyker." },
      { name: "Mark of Khorne", category: "Chaos Mark", description: "Gains Khorne Keyword. Gains Furious Charge (or +1 Attack if already has Furious Charge). Psykers cannot take." },
      { name: "Mark of Tzeentch", category: "Chaos Mark", description: "Gains Tzeentch Keyword. +1 to Invulnerable saves (max 3+) or 6+ Invulnerable save if none. Psykers re-roll 1 dice on Psychic Tests. Grants access to Lore of Tzeentch." },
      { name: "Mark of Nurgle", category: "Chaos Mark", description: "Gains Nurgle Keyword. Gains Feel no Pain (5+). If no Wounds characteristic, gains Heavy Cover. Grants access to Lore of Nurgle." },
      { name: "Mark of Slaanesh", category: "Chaos Mark", description: "Gains Slaanesh Keyword. +1 to Initiative (I) characteristic and gains Sudden Strike special rule. Grants access to Lore of Slaanesh." }
    ],
    armours: [
      { name: "Power Armour", save: "3+", description: "Standard ceramite power armour conferring a 3+ Armour Save." },
      { name: "Artificer Armour", save: "2+", description: "Masterfully crafted ceramite plate conferring a 2+ Armour Save." },
      { name: "Terminator Armour", save: "2+", description: "Heavy Tactical Dreadnought armour. Confers a 2+ Armour Save, 5+ Invulnerable save, Relentless, and Bulky (2)." },
      { name: "Cataphractii Terminator Armour", save: "2+", description: "Reinforced Terminator plate conferring a 2+ Armour Save, 4+ Invulnerable save, Slow & Purposeful, and Bulky (2)." },
      { name: "Tartaros Terminator Armour", save: "2+", description: "Agile Terminator armour conferring a 2+ Armour Save, 5+ Invulnerable save, Relentless, Bulky (2), and Sprint (1)." },
      { name: "Daemon Engine Armour", save: "3+", description: "Living armoured skin of Daemon engines conferring a 3+ Armour Save." }
    ],
    relics: [
      {
        name: "Gorget of Eternal Hate",
        cost: 25,
        description: "One Character unit without Unique and no other Relic. Gains a 4+ Invulnerable save and the Last Stand special rule."
      },
      {
        name: "Scrolls of Magnus",
        cost: 35,
        description: "One Character unit without Unique and no other Relic. Once per game, cast 1 Psychic Power or Weapon from Lore of Tzeentch automatically."
      },
      {
        name: "Dimensional Key",
        cost: 10,
        description: "One Character unit without Unique and no other Relic. Friendly units arriving via Deep Strike wholly within 12\" do not roll for scatter and arrive with a Perfect Landing."
      },
      {
        name: "The Black Mace",
        cost: 10,
        description: "One Character unit without Unique and no other Relic. May exchange Power Maul or Daemonic Great Weapon for The Black Mace for 10pts.",
        weapon: {
          name: "The Black Mace",
          type: "Melee",
          range: "Melee",
          strength: "+3",
          ap: 3,
          rules: ["Master-Crafted", "Concussive", "Murderous Strike (6+)"]
        }
      },
      {
        name: "The Blade of the Relentless",
        cost: 10,
        description: "One Character unit without Unique and no other Relic. May exchange Power Sword for The Blade of the Relentless for 10pts.",
        weapon: {
          name: "The Blade of the Relentless",
          type: "Melee",
          range: "Melee",
          strength: "+1",
          ap: 3,
          rules: ["Master-Crafted", "Rending (6+)", "Parry"]
        }
      },
      {
        name: "The Warp's Malice",
        cost: 5,
        description: "One Character unit without Unique and no other Relic. May exchange Bolt Pistol for The Warp's Malice for 5pts.",
        weapon: {
          name: "The Warp's Malice",
          type: "Pistol 1",
          range: "12\"",
          strength: 6,
          ap: 3,
          rules: ["Master-Crafted", "Pinning"]
        }
      }
    ],
    weapons: {
      "Bolt Weapons": [
        { name: "Bolt Pistol", type: "Pistol 1", range: "12\"", strength: 4, ap: 5, rules: [] },
        { name: "Boltgun", type: "Rapid Fire 1", range: "24\"", strength: 4, ap: 5, rules: [] },
        { name: "Combi Bolter", type: "Rapid Fire 1", range: "24\"", strength: 4, ap: 5, rules: ["Linked"] },
        { name: "Heavy Bolter", type: "Heavy 3", range: "36\"", strength: 5, ap: 4, rules: ["Pinning"] },
        { name: "Linked Heavy Bolter", type: "Heavy 3", range: "36\"", strength: 5, ap: 4, rules: ["Linked", "Pinning"] },
        { name: "Linked Boltgun", type: "Rapid Fire 1", range: "24\"", strength: 4, ap: 5, rules: ["Linked"] }
      ],
      "Flamer Weapons": [
        { name: "Hand Flamer", type: "Pistol 1", range: "8\"", strength: 3, ap: 6, rules: ["Spray"] },
        { name: "Flamer", type: "Assault 1", range: "8\"", strength: 4, ap: 5, rules: ["Spray"] },
        { name: "Heavy Flamer", type: "Assault 1", range: "12\"", strength: 5, ap: 4, rules: ["Spray"] },
        { name: "Linked Heavy Flamer", type: "Assault 1", range: "12\"", strength: 5, ap: 4, rules: ["Linked", "Spray"] }
      ],
      "Melta Weapons": [
        { name: "Meltagun", type: "Assault 1", range: "12\"", strength: 8, ap: 1, rules: ["Melta"] },
        { name: "Multi-Melta", type: "Heavy 2", range: "24\"", strength: 8, ap: 1, rules: ["Melta"] },
        { name: "Magma Cutter", type: "Pistol 1", range: "6\"", strength: 8, ap: 1, rules: ["Melta"] }
      ],
      "Auto Weapons": [
        { name: "Autocannon", type: "Heavy 3", range: "36\"", strength: 7, ap: 4, rules: ["Pinning", "Rending (5+)"] },
        { name: "Reaper Autocannon", type: "Heavy 3", range: "24\"", strength: 7, ap: 4, rules: ["Pinning", "Linked", "Rending (5+)"] },
        { name: "Reaper Chain Cannon", type: "Heavy 5", range: "24\"", strength: 4, ap: 6, rules: ["Pinning"] },
        { name: "Assault Cannon", type: "Heavy 5", range: "24\"", strength: 6, ap: 5, rules: ["Rending (6+)", "Pinning"] },
        { name: "Linked Autocannon", type: "Heavy 3", range: "36\"", strength: 7, ap: 4, rules: ["Linked", "Rending (5+)", "Pinning"] }
      ],
      "Missile Weapons": [
        { name: "Missile Launcher (Frag)", type: "Heavy 1", range: "48\"", strength: 4, ap: 5, rules: ["Blast (Small)", "Variable"] },
        { name: "Missile Launcher (Krak)", type: "Heavy 1", range: "48\"", strength: 8, ap: 3, rules: ["Variable"] },
        { name: "Cyclone Missile Launcher (Frag)", type: "Heavy 1", range: "48\"", strength: 4, ap: 5, rules: ["Blast (Small)", "Barrage (2)", "Variable"] },
        { name: "Cyclone Missile Launcher (Krak)", type: "Heavy 2", range: "48\"", strength: 8, ap: 3, rules: ["Variable"] },
        { name: "Hunter-Killer Missile", type: "Heavy 1", range: "48\"", strength: 10, ap: 2, rules: ["Ammo (1)"] },
        { name: "Typhoon Missile Launcher (Frag)", type: "Heavy 1", range: "48\"", strength: 4, ap: 5, rules: ["Blast (Small)", "Barrage (3)", "Variable"] },
        { name: "Typhoon Missile Launcher (Krak)", type: "Heavy 3", range: "48\"", strength: 8, ap: 3, rules: ["Variable"] }
      ],
      "Grav Weapons": [
        { name: "Grav Pistol", type: "Pistol 1", range: "12\"", strength: 5, ap: 3, rules: ["Crushing (6+)", "Haywire (6+)"] },
        { name: "Grav Gun", type: "Rapid Fire 1", range: "24\"", strength: 5, ap: 3, rules: ["Crushing (6+)", "Haywire (6+)"] },
        { name: "Grav Cannon", type: "Heavy 3", range: "30\"", strength: 5, ap: 3, rules: ["Crushing (5+)", "Haywire (5+)"] }
      ],
      "Volkite Weapons": [
        { name: "Volkite Pistol", type: "Pistol 1", range: "12\"", strength: 5, ap: 6, rules: ["Deflagrate"] },
        { name: "Volkite Charger", type: "Assault 2", range: "24\"", strength: 5, ap: 5, rules: ["Deflagrate"] },
        { name: "Volkite Calivers", type: "Assault 2", range: "15\"", strength: 5, ap: 5, rules: ["Deflagrate"] },
        { name: "Volkite Culverin", type: "Heavy 3", range: "30\"", strength: 6, ap: 5, rules: ["Deflagrate"] }
      ],
      "Plasma Weapons": [
        { name: "Plasma Pistol", type: "Pistol 1", range: "12\"", strength: 7, ap: 2, rules: ["Gets Hot!"] },
        { name: "Plasma Gun", type: "Rapid Fire 1", range: "24\"", strength: 7, ap: 2, rules: ["Gets Hot!"] },
        { name: "Plasma Cannon", type: "Heavy 1", range: "36\"", strength: 7, ap: 2, rules: ["Blast (Small)", "Gets Hot!"] }
      ],
      "Power Weapons": [
        { name: "Power Sword", type: "Melee", range: "Melee", strength: "User", ap: 3, rules: ["Rending (6+)"] },
        { name: "Power Axe", type: "Melee", range: "Melee", strength: "+1", ap: 2, rules: ["Unwieldy"] },
        { name: "Power Maul", type: "Melee", range: "Melee", strength: "+2", ap: 3, rules: ["Concussive", "Crushing (6+)"] },
        { name: "Power Lance", type: "Melee", range: "Melee", strength: "+1", ap: 3, rules: ["Reach"] },
        { name: "Power Fist", type: "Melee", range: "Melee", strength: "X2", ap: 2, rules: ["Unwieldy", "Specialist Weapon"] },
        { name: "Lightning Claw", type: "Melee", range: "Melee", strength: "User", ap: 3, rules: ["Shred", "Specialist Weapon"] },
        { name: "Thunder Hammer", type: "Melee", range: "Melee", strength: "X2", ap: 2, rules: ["Unwieldy", "Concussive", "Specialist Weapon"] }
      ],
      "General Melee": [
        { name: "Close Combat Weapon", type: "Melee", range: "Melee", strength: "User", ap: "-", rules: [] },
        { name: "Marine Crew Weapons", type: "Melee", range: "Melee", strength: 4, ap: "-", rules: [] },
        { name: "Dreadnought Close Combat Weapon", type: "Melee", range: "Melee", strength: "+2", ap: 2, rules: ["Crushing (6+)", "Specialist Weapon"] }
      ],
      "Force Weapons": [
        { name: "Force Sword", type: "Melee", range: "Melee", strength: "User", ap: 3, rules: ["Force"] },
        { name: "Force Axe", type: "Melee", range: "Melee", strength: "+1", ap: 2, rules: ["Unwieldy", "Force"] },
        { name: "Force Stave", type: "Melee", range: "Melee", strength: "+1", ap: 4, rules: ["Force"] }
      ],
      "Chain Weapons": [
        { name: "Chainsword", type: "Melee", range: "Melee", strength: "User", ap: 5, rules: ["Shred"] },
        { name: "Chainfist", type: "Melee", range: "Melee", strength: "X2", ap: 2, rules: ["Unwieldy", "Specialist Weapon", "Armourbane"] },
        { name: "Chain Glaive", type: "Melee", range: "Melee", strength: "+1", ap: 4, rules: ["Rending (6+)", "Reach"] }
      ],
      "Warp Weapons": [
        { name: "Daemon Weapon of Undivided", type: "Melee", range: "Melee", strength: "User", ap: 3, rules: ["Murderous Strike (6+)", "Gets Hot!"] },
        { name: "Daemon Weapon of Tzeentch", type: "Melee", range: "Melee", strength: "User", ap: 3, rules: ["Bane", "Gets Hot!"] },
        { name: "Daemon Weapon of Nurgle", type: "Melee", range: "Melee", strength: "User", ap: 3, rules: ["Poison (2+)", "Gets Hot!"] },
        { name: "Daemon Weapon of Khorne", type: "Melee", range: "Melee", strength: "User", ap: 3, rules: ["Parry", "Gets Hot!"] },
        { name: "Daemon Weapon of Slaanesh", type: "Melee", range: "Melee", strength: "User", ap: 3, rules: ["Swift Strike", "Gets Hot!"] },
        { name: "Hideous Mutations", type: "Melee", range: "Melee", strength: "User", ap: 4, rules: ["Rending (5+)"] }
      ]
    },
    warlordTraits: [
      {
        id: "wt-gaze-of-the-gods",
        category: "Chaos Space Marines",
        name: "The Gaze of the Gods",
        lore: "Favoured amongst the Dark Gods, this exalted warlord is bequeathed the immortal fury of the warp itself.",
        effect: "The Warlord may roll on the Chaos Boon table during deployment, even if it was not selected to receive a Chaos Boon. If already rolled, may re-roll."
      },
      {
        id: "wt-flames-of-spite",
        category: "Chaos Space Marines",
        name: "Flames of Spite",
        lore: "The hatred of the Long War burns with palpable thermal fury from this ancient commander.",
        effect: "In combat, each unmodified wound roll of 6 with a melee weapon by this Warlord inflicts 1 additional automatic hit."
      },
      {
        id: "wt-master-of-union",
        category: "Chaos Space Marines",
        name: "Master of Union",
        lore: "A master at coordinating possessed hosts and legionnaires in symbiotic harmony.",
        effect: "Friendly Infantry and Daemon units within 12” of the Warlord gain +1 to their charge rolls."
      },
      {
        id: "wt-soul-eater",
        category: "Chaos Space Marines",
        name: "Soul Eater",
        lore: "Consuming the vital essences of slaughtered enemies to mend flesh and armour.",
        effect: "Each time this Warlord destroys an enemy Character or Monster in combat, it immediately Heals 1 lost wound."
      },
      {
        id: "wt-terrifying-presence",
        category: "Chaos Space Marines",
        name: "Terrifying Presence",
        lore: "A dread aura of malice that crushes enemy morale before swords are even drawn.",
        effect: "Enemy units within 6” of the Warlord suffer -1 to their Leadership (Ld) characteristic."
      },
      {
        id: "wt-veteran-of-the-long-war",
        category: "Chaos Space Marines",
        name: "Veteran of the Long War",
        lore: "Hardened by ten thousand years of ceaseless warfare against the Imperium.",
        effect: "The Warlord and attached unit gain the Hatred (Imperium) and Relentless special rules."
      }
    ],
    ritesOfWar: [
      {
        id: "row-raptor-assault",
        name: "Raptor Assault",
        lore: "Descending upon foes as a shrieking shadow, the Raptor hosts carve a bloody swathe before the main force arrives.",
        restrictions: [
          "Your army must include at least 2 units of Raptors.",
          "Your Warlord must be equipped with a Jump Pack or Wings.",
          "Your army may not include more Heavy Support Choices than it does Fast Attack Choices."
        ],
        benefits: [
          "You may field Raptors as Troops choices instead of Fast Attack choices.",
          "You may field Heldrakes as Heavy Support choices instead of Flyer choices."
        ]
      },
      {
        id: "row-daemonkin-host",
        name: "Daemonkin Host",
        lore: "The Daemonkin are united by their desire to ascend and give themselves over to the warp.",
        restrictions: [
          "Your army must include at least 2 units of Possessed.",
          "Your army must include at least 1 Chaos Lord, upgraded to a Master of Possessions.",
          "Your army must include more units with the Infantry type than any other type."
        ],
        benefits: [
          "You may field Possessed as Troops choices.",
          "You may field Warp Talons as Elite choices.",
          "During deployment, you may select 1 additional unit in your army to roll on the Chaos Boons table."
        ]
      },
      {
        id: "row-engine-horde",
        name: "Engine Horde",
        lore: "Whole menageries of warp-infused Daemon Engines directed by the artificers of their creation.",
        restrictions: [
          "Your army must include at least 2 units of Daemon Engines.",
          "Your army must include at least 1 Chaos Champion, upgraded to a Warp Smith.",
          "Your army must include more units with the Monster type than any other type."
        ],
        benefits: [
          "You may field Venom Crawlers as Troops choices with the Support Squad special rule.",
          "You may field Fiend Packs as Elite choices.",
          "Defiler units gain the Battle Smith (1) special rule but may only perform Rite of Corruption."
        ]
      },
      {
        id: "row-heavy-mechanized-assault",
        name: "Heavy Mechanized Assault",
        lore: "Extensive armouries of Land Raiders ferrying troops aggressively into the heart of enemy lines.",
        restrictions: [
          "Your army must include at least 1 Land Raider.",
          "All Infantry units in your army must begin the game embarked in a Transport or placed in reserves.",
          "For every Infantry unit with the Despoiler keyword, you must include 1 Vehicle unit with the Transport keyword."
        ],
        benefits: [
          "Land Raiders in your army gain the Move Through Cover special rule.",
          "The Rhino APC increases its Firing Ports (1) special rule to Firing Ports (2).",
          "Rhino APC units gain the Battle Smith (1) special rule."
        ]
      },
      {
        id: "row-chosen-host",
        name: "Chosen Host",
        lore: "The lord's chosen elite centre, veterans of a thousand conflicts wielding 10,000 years of warfare.",
        restrictions: [
          "Your army must include at least 2 Chosen units.",
          "All Troops choices in your army must have the Terminator or Veteran keyword.",
          "If your Warlord is slain, you lose D3 Victory Points at the end of the game."
        ],
        benefits: [
          "Any unit with the Terminator or Veteran keywords may be taken as Troops choices.",
          "You can select one Chaos Space Marine Infantry or Cavalry unit that does not have the Veteran keyword to gain the Veteran keyword."
        ]
      }
    ],
    units
  };

  fs.writeFileSync('src/data/codexChaosSpaceMarines.json', JSON.stringify(codex, null, 2));
  console.log(`Saved src/data/codexChaosSpaceMarines.json with ${codex.units.length} units!`);
}

buildCSM().catch(console.error);
