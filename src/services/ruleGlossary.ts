import { getDefaultCodices } from '../utils/codexResolver';
import { WeaponProfile } from '../types/rules';

const DEFAULT_CODICES = getDefaultCodices();

export interface GlossaryEntry {
  title: string;
  category: string;
  summary: string;
  detail?: string;
  rules?: string[];
}

const GLOSSARY_MAP: Record<string, GlossaryEntry> = {
  // Core & Pre-Battle Rules
  'sweeping advance': {
    title: 'Sweeping Advance',
    category: 'Core Rule',
    summary: 'At Initiative Step 0, after winning combat, the victor may pursue a falling back enemy by rolling I + D6" vs the fleeing unit\'s I + D6". If the sweeping unit equals or beats the opponent, the fleeing unit suffers automatic wounds equal to models within 3" (no saves allowed) and remains locked in combat!',
  },
  'go to ground': {
    title: 'Go to Ground',
    category: 'Core Rule',
    summary: 'When targeted by shooting, an Infantry unit may declare Go to Ground to gain +1 to its Cover Save (up to max 4+), but immediately becomes Pinned until the end of its next turn.',
  },
  'pinned': {
    title: 'Pinned',
    category: 'Core Rule',
    summary: 'Pinned units halve their Movement (M) characteristic, suffer -1 to all Hit rolls, and cannot declare reactions (Overwatch or Smoke). Recovers automatically at the end of the unit\'s next turn.',
  },
  'panic': {
    title: 'Panic Test',
    category: 'Core Rule',
    summary: 'If a unit loses 25% or more of its remaining models in a single phase, or loses a combat, it must immediately pass a Leadership test (2D6 ≤ Ld). On failure, the unit immediately Falls Back 2D6" directly towards the nearest board edge.',
  },
  'overwatch': {
    title: 'Overwatch',
    category: 'Core Reaction',
    summary: 'A unit may forfeit shooting in its Shooting Phase to set to Overwatch. When charged in the enemy Charge Phase, it fires Snap Shots (BS 1, max 5 hits for Spray) before the charger rolls charge distance. If uncharged, may fire at a target within 12" at the end of the enemy Charge Phase.',
  },
  'smoke': {
    title: 'Smoke',
    category: 'Core Reaction',
    summary: 'A vehicle or unit with smoke launchers may forfeit shooting in its Shooting Phase to deploy Smoke. Grants a 4+ Cover Save against all shooting attacks until its next Movement Phase.',
  },
  'seize the initiative': {
    title: 'Seize the Initiative',
    category: 'Pre-Battle Rule',
    summary: 'After deployment and before Battle Round 1 begins, the player going second may roll a D6. On an unmodified roll of 6, they seize the initiative and take the first turn instead!',
  },
  'priority roll': {
    title: 'Priority Roll',
    category: 'Core Rule',
    summary: 'At the start of Round 1, both players roll a D6. The player with the highest roll chooses whether to take the first or second turn.',
  },
  'snap shots': {
    title: 'Snap Shots',
    category: 'Core Rule',
    summary: 'Rushed or evasive shooting attacks resolved at Ballistic Skill 1 (hitting on 6+). Hit rolls of Snap Shots cannot be modified, but re-rolls are allowed. Blast weapons can never fire Snap Shots.',
  },
  'pile in': {
    title: 'Pile In',
    category: 'Core Rule',
    summary: 'At their Initiative step before fighting, each model can move up to 3" towards the closest enemy model in base contact or within melee range.',
  },
  'dangerous terrain': {
    title: 'Dangerous Terrain',
    category: 'Core Rule',
    summary: 'When moving through dangerous terrain, roll a D6 for each model. On a roll of 1, the model suffers 1 automatic wound with no saves allowed (Vehicles suffer an Immobilised result instead).',
  },
  'difficult terrain': {
    title: 'Difficult Terrain',
    category: 'Core Rule',
    summary: 'Units moving through difficult terrain reduce their Movement (M) characteristic by 2" (-2"). Charging through difficult terrain counts as a Disordered Charge (loses the +1 Attack charge bonus).',
  },
  'unit coherency': {
    title: 'Unit Coherency',
    category: 'Core Rule',
    summary: 'All models in a unit must remain within 2" horizontally and 6" vertically of at least one other model in the unit (or 3" horizontally / 9" vertically for Skirmishers). Models out of coherency at turn end must be removed by the controlling player until coherent.',
  },

  // Universal Special Rules
  'adamantium will': {
    title: 'Adamantium Will',
    category: 'Universal Special Rule',
    summary: '-1 to hit and -1 to wound from Psychic Weapons and Psychic Powers.',
  },
  'assault vehicle': {
    title: 'Assault Vehicle',
    category: 'Universal Special Rule',
    summary: 'Embarked models can shoot and fight while embarked. Slain on 1 or 2 if transport explodes.',
  },
  'bulky': {
    title: 'Bulky (X)',
    category: 'Universal Special Rule',
    summary: 'Each model counts as X models for Transport capacity.',
  },
  'battle smith': {
    title: 'Battle Smith (X)',
    category: 'Universal Special Rule',
    summary: 'Forfeit shooting to perform X Machine Rites on 2D6 ≤ Ld.',
  },
  'battle-hardened': {
    title: 'Battle-Hardened',
    category: 'Universal Special Rule',
    summary: 'Treats Toughness as 1 higher for determining Instant Death.',
  },
  'character': {
    title: 'Character',
    category: 'Universal Special Rule',
    summary: 'May attach to a 2+ model unit during deployment. Wounds resolved against character or unit.',
  },
  'counter attack': {
    title: 'Counter Attack',
    category: 'Universal Special Rule',
    summary: '+1 Attacks (A) in combat phase on turns when charged.',
  },
  'crusader': {
    title: 'Crusader',
    category: 'Universal Special Rule',
    summary: 'Rolls an extra D6 when making Sweeping Advance rolls.',
  },
  'deep strike': {
    title: 'Deep Strike',
    category: 'Universal Special Rule',
    summary: 'Deploys off-board. Arrives round 2+ >3" away. Roll D6: 1-2 Mishap, 3-4 Scatter 5", 5-6 Direct hit. May charge!',
  },
  'deny the witch': {
    title: 'Deny the Witch',
    category: 'Universal Special Rule',
    summary: 'Enemy Psykers within 24" and LOS suffer -1 to Ld on Psychic tests.',
  },
  'fade & fire': {
    title: 'Fade & Fire',
    category: 'Universal Special Rule',
    summary: 'May Retreat in Movement Phase and still shoot at full Ballistic Skill (BS).',
  },
  'feel no pain': {
    title: 'Feel no Pain (X+)',
    category: 'Universal Special Rule',
    summary: 'Roll D6 when allocated a wound. On X+, the wound is ignored.',
  },
  'fear': {
    title: 'Fear (X)',
    category: 'Universal Special Rule',
    summary: 'Enemy units within 3" suffer -X to their Leadership (LD) characteristic.',
  },
  'fleet': {
    title: 'Fleet',
    category: 'Universal Special Rule',
    summary: 'May Advance and still declare a charge in the Charge Phase.',
  },
  'fly': {
    title: 'Fly',
    category: 'Universal Special Rule',
    summary: 'Ignores terrain and models when moving. Can charge Aircraft. Retreat and shoot at full BS.',
  },
  'expendable': {
    title: 'Expendable',
    category: 'Universal Special Rule',
    summary: 'Does not contest objectives if enemy is within 6". Never awards VP when slain.',
  },
  'frenzy': {
    title: 'Frenzy',
    category: 'Universal Special Rule',
    summary: 'When wounded or models slain, permanently gains +1 Attack, but must charge if within 12".',
  },
  'firing protocols': {
    title: 'Firing Protocols (X)',
    category: 'Universal Special Rule',
    summary: 'May shoot with X different weapons in shooting phase, targeting different units.',
  },
  'furious charge': {
    title: 'Furious Charge (X)',
    category: 'Universal Special Rule',
    summary: '+1 Strength in Combat Phase if unit successfully charged.',
  },
  'hammer of wrath': {
    title: 'Hammer of Wrath (X)',
    category: 'Universal Special Rule',
    summary: 'At Initiative 10 on charge, makes X attacks at Strength User AP6 (AP2 if W4+ Monster/Vehicle/Walker) hitting automatically.',
  },
  'hatred': {
    title: 'Hatred (X)',
    category: 'Universal Special Rule',
    summary: 'Re-roll wound rolls of 1 against specified targets (or all enemy units).',
  },
  'hit & run': {
    title: 'Hit & Run',
    category: 'Universal Special Rule',
    summary: 'At Initiative 0, pass Initiative test (D6 ≤ I) to immediately make normal move and leave melee.',
  },
  'hover': {
    title: 'Hover',
    category: 'Universal Special Rule',
    summary: 'Aircraft chooses at start of move: M becomes 12", +1 BS, treated as Vehicle, hit normally.',
  },
  'infiltrate': {
    title: 'Infiltrate',
    category: 'Universal Special Rule',
    summary: 'Deploys anywhere outside enemy deployment zone >6" from other infiltrators after normal deployment.',
  },
  'last stand': {
    title: 'Last Stand',
    category: 'Universal Special Rule',
    summary: 'If slain before fighting, still strikes at Initiative 1 before removal.',
  },
  'monster hunter': {
    title: 'Monster Hunter',
    category: 'Universal Special Rule',
    summary: 'Re-roll wound rolls against units with the Monster type.',
  },
  'move through cover': {
    title: 'Move through Cover',
    category: 'Universal Special Rule',
    summary: 'Ignores penalties and dangerous tests from Difficult and Dangerous terrain.',
  },
  'outflank': {
    title: 'Outflank',
    category: 'Universal Special Rule',
    summary: 'Arrives from reserves on 3+, deploying within M" of any board edge >6" from enemy.',
  },
  'preferred enemy': {
    title: 'Preferred Enemy (X)',
    category: 'Universal Special Rule',
    summary: 'Re-roll hit rolls of 1 against specified targets.',
  },
  'psyker': {
    title: 'Psyker (X)',
    category: 'Universal Special Rule',
    summary: 'Can cast X powers per shooting phase on 2D6 ≤ Ld. Double 1 or double 6 causes Perils of the Warp!',
  },
  'relentless': {
    title: 'Relentless',
    category: 'Universal Special Rule',
    summary: 'Fire Heavy weapons at full BS after moving. May charge after firing Heavy/Rapid Fire.',
  },
  'scout': {
    title: 'Scout',
    category: 'Universal Special Rule',
    summary: 'Makes a free normal move after deployment before round 1 begins.',
  },
  'slow and purposeful': {
    title: 'Slow and Purposeful',
    category: 'Universal Special Rule',
    summary: 'No reactions (except smoke). Cannot Advance or Sweeping Advance.',
  },
  'sprint': {
    title: 'Sprint (X)',
    category: 'Universal Special Rule',
    summary: 'Adds +X" to all Advance moves and Charge rolls.',
  },
  'stubborn': {
    title: 'Stubborn',
    category: 'Universal Special Rule',
    summary: 'Never suffers negative modifiers to Leadership (LD).',
  },
  'sudden strike': {
    title: 'Sudden Strike',
    category: 'Universal Special Rule',
    summary: '+1 Initiative in combat phase after completing a charge.',
  },
  'night vision': {
    title: 'Night Vision',
    category: 'Universal Special Rule',
    summary: 'Ignores Night Fighting visibility rules.',
  },
  'super heavy': {
    title: 'Super Heavy (X)',
    category: 'Universal Special Rule',
    summary: 'Has X Structure Points. Loses 1 SP per critical Wreck/Explode instead of destruction. Explodes 10" S6 AP4.',
  },
  'tank hunters': {
    title: 'Tank Hunters',
    category: 'Universal Special Rule',
    summary: 'Roll 2D6 on Vehicle Damage Chart and choose the result.',
  },
  'zealot': {
    title: 'Zealot',
    category: 'Universal Special Rule',
    summary: '+1 Attacks (A) in combat phase after completing a charge.',
  },
  'skirmisher': {
    title: 'Skirmisher',
    category: 'Universal Special Rule',
    summary: '3" horizontal and 9" vertical coherency. +1 to Cover Saves (max 4+).',
  },
  'support squad': {
    title: 'Support Squad',
    category: 'Universal Special Rule',
    summary: 'May not be fielded as a compulsory choice in Force Organization Chart.',
  },
  'rage': {
    title: 'Rage',
    category: 'Universal Special Rule',
    summary: 'At the start of the Combat Phase, a unit with this special rule can choose to increase every model in the unit\'s Attack (A) characteristic by 1, but all models in the unit suffer -1 to their Weapon Skill (WS) characteristic until the end of the Phase.',
  },
  'regeneration': {
    title: 'Regeneration',
    category: 'Universal Special Rule',
    summary: 'At the start of each of your turns, each model with this special rule may roll a D6 for each lost wound. On a 5+, that lost wound is restored.',
  },
  'indomitable spirit': {
    title: 'Indomitable Spirit (X+)',
    category: 'Universal Special Rule',
    summary: 'When a model with this rule suffers an unsaved wound that causes Instant Death, roll a D6. On an X+, Instant Death is ignored and the model suffers only 1 normal wound instead.',
  },
  'siege attackers': {
    title: 'Siege Attackers',
    category: 'Universal Special Rule',
    summary: 'Re-roll failed armor penetration rolls against Fortifications and Buildings.',
  },
  'priest': {
    title: 'Priest (X)',
    category: 'Universal Special Rule',
    summary: 'Knows and may recite X Rites or War Hymns per Battle Round.',
  },
  'fire points': {
    title: 'Fire Points (X)',
    category: 'Universal Special Rule',
    summary: 'Up to X embarked models can shoot out from this vehicle.',
  },
  'skilled rider': {
    title: 'Skilled Rider',
    category: 'Universal Special Rule',
    summary: 'Automatically passes Dangerous Terrain tests and adds +1 to Cover Saves when moving.',
  },
  'transport': {
    title: 'Transport (X)',
    category: 'Universal Special Rule',
    summary: 'May carry up to X models of eligible unit types. Embarked models may shoot if Assault Vehicle or Open-topped.',
  },
  'unique': {
    title: 'Unique',
    category: 'Universal Special Rule',
    summary: 'Only one model with this name may be fielded in your army list.',
  },
  'daemon': {
    title: 'Daemon',
    category: 'Universal Special Rule',
    summary: 'Creature formed of warp energy. Confers a 5+ Invulnerable save, Fear (1), and +1" to Movement characteristic.',
  },
  'infantry': {
    title: 'Infantry',
    category: 'Universal Special Rule',
    summary: 'Standard foot soldiers. Movement: 6". Can Go to Ground when targeted for +1 Cover Save (max 4+) and becomes Pinned.',
  },
  'cavalry': {
    title: 'Cavalry',
    category: 'Universal Special Rule',
    summary: 'Movement: 10". Fleet, Hammer of Wrath (1), +1 Toughness.',
  },
  'monster': {
    title: 'Monster',
    category: 'Universal Special Rule',
    summary: 'Huge biological monstrosity. Melee attacks resolve at AP2. May Smash or Sweeping Advance.',
  },
  'walker': {
    title: 'Walker',
    category: 'Universal Special Rule',
    summary: 'Bipedal vehicle combat walker. Uses Armour Values, can fight in melee and make Stomp attacks.',
  },
  'jetbike': {
    title: 'Jetbike',
    category: 'Universal Special Rule',
    summary: 'Ultra-fast skimmer bike. Movement: 16". Gains Fly, Hammer of Wrath (1), and +1 Toughness.',
  },
  'vehicle': {
    title: 'Vehicle',
    category: 'Universal Special Rule',
    summary: 'War engine with Armour Values (Front/Side/Rear) and Hull Points instead of Toughness/Wounds.',
  },
  'aircraft': {
    title: 'Aircraft',
    category: 'Universal Special Rule',
    summary: 'Supersonic flyer. Must maintain Minimum Move (18") in Zoom mode. Hard to Hit (only hit on 6s by non-Skyfire).',
  },
  'swarm': {
    title: 'Swarm',
    category: 'Universal Special Rule',
    summary: 'Mass of small vermin or flying creatures. Cannot score/contest objectives; Blast weapons cause double hits.',
  },
  'beast': {
    title: 'Beast',
    category: 'Universal Special Rule',
    summary: 'Movement: 12". Fleet, moves through cover without penalty.',
  },

  // Weapon Special Rules
  'arcing': {
    title: 'Arcing (X)',
    category: 'Weapon Special Rule',
    summary: 'Hit rolls ≥ X score 2 hits instead of 1.',
  },
  'bane': {
    title: 'Bane (X)',
    category: 'Weapon Special Rule',
    summary: 'Target may not make Invulnerable saves against wounds caused by this weapon.',
  },
  'barrage': {
    title: 'Barrage (X)',
    category: 'Weapon Special Rule',
    summary: 'Scores +X additional hits under blast marker distributed evenly.',
  },
  'piercing': {
    title: 'Piercing',
    category: 'Weapon Special Rule',
    summary: 'Strength x2 if the equipped model successfully completed a charge.',
  },
  'blast': {
    title: 'Blast (Small / Large)',
    category: 'Weapon Special Rule',
    summary: 'Places 2" or 3" marker touching target. On miss, opponent scatters D6" (or D6+2"). No Snap Shots.',
  },
  'blind': {
    title: 'Blind',
    category: 'Weapon Special Rule',
    summary: 'Target cannot make reactions and halves BS & WS until end of next combat phase.',
  },
  'bombing run': {
    title: 'Bombing Run',
    category: 'Weapon Special Rule',
    summary: 'Attacks 1 enemy unit passed over in movement. Always hits Rear Armor.',
  },
  'concussive': {
    title: 'Concussive',
    category: 'Weapon Special Rule',
    summary: 'Target halves Initiative until end of following combat phase.',
  },
  'crushing': {
    title: 'Crushing (X)',
    category: 'Weapon Special Rule',
    summary: 'Wound rolls ≥ X inflict 2 wounds instead of 1.',
  },
  'cumbersome': {
    title: 'Cumbersome',
    category: 'Weapon Special Rule',
    summary: 'Melee weapon makes only 1 attack in combat phase regardless of Attacks characteristic.',
  },
  'force': {
    title: 'Force',
    category: 'Weapon Special Rule',
    summary: 'Pass Psychic test at start of combat to grant all wounds Instant Death until phase end.',
  },
  'gets hot': {
    title: 'Gets Hot!',
    category: 'Weapon Special Rule',
    summary: 'Hit roll of 1 inflicts 1 wound on firer (Armour save allowed). Destroys weapon on vehicle.',
  },
  'haywire': {
    title: 'Haywire (X+)',
    category: 'Weapon Special Rule',
    summary: 'Always scores wound or penetrating hit on Vehicles/Walkers/Drones on X+ regardless of T/AV.',
  },
  'ignores cover': {
    title: 'Ignores Cover',
    category: 'Weapon Special Rule',
    summary: 'Cover saves cannot be taken against this weapon.',
  },
  'lance': {
    title: 'Lance',
    category: 'Weapon Special Rule',
    summary: 'Target Armor Value higher than 12 counts as 12.',
  },
  'master-crafted': {
    title: 'Master-Crafted',
    category: 'Weapon Special Rule',
    summary: 'Re-roll 1 hit roll per phase (or 1 wound roll for Spray weapons).',
  },
  'melta': {
    title: 'Melta',
    category: 'Weapon Special Rule',
    summary: '+2 Strength within half range or in melee.',
  },
  'murderous strike': {
    title: 'Murderous Strike (X+)',
    category: 'Weapon Special Rule',
    summary: 'Wound roll ≥ X counts as Instant Death (D3 wounds vs Monsters/Walkers/Primarchs).',
  },
  'indirect fire': {
    title: 'Indirect Fire',
    category: 'Weapon Special Rule',
    summary: 'Fires without Line of Sight (-1 to hit). Ignores visibility for wound allocation.',
  },
  'ordnance': {
    title: 'Ordnance',
    category: 'Weapon Special Rule',
    summary: 'Must remain stationary to fire; cannot charge. No Snap Shots or Overwatch.',
  },
  'psychic weapon': {
    title: 'Psychic Weapon',
    category: 'Weapon Special Rule',
    summary: 'Requires passing a Psychic test to fire. Counts toward psychic powers per phase.',
  },
  'precision hits': {
    title: 'Precision Hits',
    category: 'Weapon Special Rule',
    summary: 'Attacker allocates unsaved wounds to specific models in target unit.',
  },
  'poison': {
    title: 'Poison (X+)',
    category: 'Weapon Special Rule',
    summary: 'Always wounds on X+ against non-vehicles regardless of Toughness.',
  },
  'pinning': {
    title: 'Pinning',
    category: 'Weapon Special Rule',
    summary: 'Target must pass 2D6 ≤ Ld or become Pinned (half M, -1 to hit, no reactions).',
  },
  'rending': {
    title: 'Rending (X+)',
    category: 'Weapon Special Rule',
    summary: 'Wound roll of X+ resolves at AP2. +1 Strength vs vehicle Armor Value on X+.',
  },
  'reach': {
    title: 'Reach',
    category: 'Weapon Special Rule',
    summary: 'Melee range of 2" instead of 1".',
  },
  'shred': {
    title: 'Shred',
    category: 'Weapon Special Rule',
    summary: 'Re-roll all failed wound rolls.',
  },
  'specialist weapon': {
    title: 'Specialist Weapon',
    category: 'Weapon Special Rule',
    summary: 'Does not grant +1 Attack for extra melee weapon unless both weapons are Specialist.',
  },
  'spray': {
    title: 'Spray',
    category: 'Weapon Special Rule',
    summary: 'Auto-hits models in range (max 5 hits; max 10 if Linked). Ignores cover. Max 5 on overwatch.',
  },
  'skyfire': {
    title: 'Skyfire',
    category: 'Weapon Special Rule',
    summary: 'Fires at Aircraft with full BS. -1 to hit vs non-flyers.',
  },
  'sunder': {
    title: 'Sunder',
    category: 'Weapon Special Rule',
    summary: 'Re-rolls penetration rolls against Vehicles.',
  },
  'sweeping': {
    title: 'Sweeping (X)',
    category: 'Weapon Special Rule',
    summary: '+X additional attacks if target unit has 3 or more models.',
  },
  'two-handed': {
    title: 'Two-Handed',
    category: 'Weapon Special Rule',
    summary: 'Cannot gain +1 Attack for additional melee weapons or pistols.',
  },
  'linked': {
    title: 'Linked',
    category: 'Weapon Special Rule',
    summary: 'Re-roll all failed hit rolls. Linked Spray weapons score up to 10 hits.',
  },
  'unwieldy': {
    title: 'Unwieldy',
    category: 'Weapon Special Rule',
    summary: 'Initiative reduced to 1 in melee.',
  },
  'deflagrate': {
    title: 'Deflagrate',
    category: 'Weapon Special Rule',
    summary: 'Each unsaved wound inflicts an additional automatic hit at weapon S and AP.',
  },
  'variable': {
    title: 'Variable',
    category: 'Weapon Special Rule',
    summary: 'Select weapon profile mode when declaring attack.',
  },
  'parry': {
    title: 'Parry',
    category: 'Weapon Special Rule',
    summary: 'Counts WS as 1 higher when attacked in combat for determining opponent to-hit roll.',
  },
  'swift strike': {
    title: 'Swift Strike',
    category: 'Weapon Special Rule',
    summary: 'Strikes at Initiative step 10 in the first round of melee combat.',
  },
  'combi': {
    title: 'Combi',
    category: 'Weapon Special Rule',
    summary: 'Can fire in either standard mode or special secondary weapon mode (often one use or limited).',
  },
  'ammo': {
    title: 'Ammo (X)',
    category: 'Weapon Special Rule',
    summary: 'Limited ammunition; weapon may only be fired X times per game.',
  },
  'macro': {
    title: 'Macro',
    category: 'Weapon Special Rule',
    summary: 'Titanic destructive firepower; rolls 2D6 for Armor Penetration and inflicts massive damage.',
  },
  'armourbane': {
    title: 'Armourbane',
    category: 'Weapon Special Rule',
    summary: 'Rolls an additional D6 when rolling for Armour Penetration against vehicles (total 2D6 + Strength).',
  },
  'instant death': {
    title: 'Instant Death',
    category: 'Universal Special Rule',
    summary: 'Causes target to lose all remaining Wounds if an unsaved wound is suffered from an attack of Strength double the target’s Toughness or with this special rule.',
  },
  'precision strikes': {
    title: 'Precision Strikes',
    category: 'Weapon Special Rule',
    summary: 'On a To Hit roll of 6 in combat, the attacker allocates the wound to a specific model in the enemy unit.',
  },
  'pain leech': {
    title: 'Pain Leech',
    category: 'Weapon Special Rule',
    summary: 'Slaying an enemy model with this weapon immediately advances the unit’s Power from Pain level.',
  },
  'soul leach': {
    title: 'Soul Leach',
    category: 'Weapon Special Rule',
    summary: 'Each unsaved wound inflicted by this weapon restores 1 lost Wound to the bearer (up to their starting maximum).',
  },
  'suicidal explosion': {
    title: 'Suicidal Explosion',
    category: 'Weapon Special Rule',
    summary: 'Detonates automatically upon reaching melee combat or being destroyed, centering a Blast marker on the model and removing it as a casualty.',
  },
  'sacrificial': {
    title: 'Sacrificial',
    category: 'Weapon Special Rule',
    summary: 'After resolving attacks with this weapon, the firing model suffers 1 wound or is destroyed by the dark pact or explosive reaction.',
  },
  'morphing form': {
    title: 'Morphing Form',
    category: 'Weapon Special Rule',
    summary: 'Bearer may choose between multiple biomorphed attack profiles at the start of each combat phase.',
  },
  'agonizing thorns': {
    title: 'Agonizing Thorns',
    category: 'Weapon Special Rule',
    summary: 'Unsaved wounds force the target unit to take an immediate Pinning test with a -1 penalty to Leadership.',
  },

  // Codex Specific Rules & Wargear
  'dodge': {
    title: 'Dodge',
    category: 'Codex Special Rule',
    summary: '4+ Feel no Pain when engaged in Melee Combat.',
  },
  'she who thirsts': {
    title: 'She Who Thirsts',
    category: 'Codex Special Rule',
    summary: 'Eldar units with this rule have Hatred (Slaanesh).',
  },
  'power from pain': {
    title: 'Power from Pain',
    category: 'Codex Special Rule',
    summary: 'Gains Pain Tokens when units die. 1: Feel no Pain (5+), 2: Fleet, 3: +1 Attack, 4: Stubborn.',
  },
  'overlords court': {
    title: 'Overlords Court',
    category: 'Codex Special Rule',
    summary: 'Include 1 Court of the Archon without taking up a Force Org slot.',
  },
  'arena beasts': {
    title: 'Arena Beasts',
    category: 'Codex Special Rule',
    summary: 'Field 1 Beast unit per Beast Master without taking up a Force Org slot.',
  },
  'beast hide': {
    title: 'Beast Hide',
    category: 'Wargear & Armour',
    summary: 'Confers a 5+ Armour Save.',
  },
  'armoured scales': {
    title: 'Armoured Scales',
    category: 'Wargear & Armour',
    summary: 'Confers a 4+ Armour save.',
  },
  'twilight shroud': {
    title: 'Twilight Shroud',
    category: 'Wargear & Armour',
    summary: 'Unit and attached unit gain Heavy Cover (5+ cover save) even in the open.',
  },
  'bones of the seer': {
    title: 'Bones of the Seer',
    category: 'Wargear & Armour',
    summary: 'Re-deploy up to 2 units after deployment before round 1 begins.',
  },
  'jump pack': {
    title: 'Jump Pack',
    category: 'Wargear & Armour',
    summary: 'Jump movement: unit can move up to 12" ignoring intervening terrain and models, and gains the Deep Strike rule.',
  },
  'deadly arms': {
    title: 'Deadly Arms',
    category: 'Codex Special Rule',
    summary: 'Gains Rending (6+) on all equipped Melee weapons.',
  },
  'mercenary blade': {
    title: 'Mercenary Blade',
    category: 'Codex Special Rule',
    summary: 'This unit may NOT be selected as your Warlord.',
  },
  'beast tamer': {
    title: 'Beast Tamer',
    category: 'Codex Special Rule',
    summary: 'Can only join Gladiator Beast units (even though not a Beast).',
  },
  'driving lash': {
    title: 'Driving Lash',
    category: 'Codex Special Rule',
    summary: 'Attached Gladiator Beast unit gains +2 Attacks (A).',
  },
  'bodyguard muscle': {
    title: 'Bodyguard Muscle',
    category: 'Codex Special Rule',
    summary: 'Wounds allocated to the unit must be allocated to Sslyth models first.',
  },
  'killing beasts': {
    title: 'Killing Beasts',
    category: 'Codex Special Rule',
    summary: 'If Frenzy is triggered on an Ur-Ghul, the entire unit gains Frenzy.',
  },
  'winged hunter': {
    title: 'Winged Hunter',
    category: 'Codex Special Rule',
    summary: 'Gains Skyfire on all equipped weapons when targeting enemy Aircraft.',
  },
  'skilled riders': {
    title: 'Skilled Riders',
    category: 'Codex Special Rule',
    summary: 'Always counts as having Light Cover (6+). If advanced, gains Heavy Cover (5+).',
  },
  'otherworldly': {
    title: 'Otherworldly',
    category: 'Codex Special Rule',
    summary: 'Confers a 4+ Invulnerable save.',
  },
  'reservoir of pain': {
    title: 'Reservoir of Pain',
    category: 'Codex Special Rule',
    summary: 'Unit and attached unit always count as having at least 1 Pain Token.',
  },
  'parasite engine': {
    title: 'Parasite Engine',
    category: 'Codex Special Rule',
    summary: 'May join Infantry units even though it has the Monster type.',
  },
  'contempt for death': {
    title: 'Contempt for Death',
    category: 'Codex Special Rule',
    summary: 'First time slain, remains on the battlefield and heals all lost wounds.',
  },
  'master of pain': {
    title: 'Master of Pain',
    category: 'Codex Special Rule',
    summary: 'Whenever you earn a Pain Token, you gain 2 Pain Tokens instead.',
  },
  'sculptor of torments': {
    title: 'Sculptor of Torments',
    category: 'Codex Special Rule',
    summary: 'Attached Grotesque unit gains +1 Strength and +1 Toughness.',
  },
  'herald of ynnead': {
    title: 'Herald of Ynnead',
    category: 'Codex Special Rule',
    summary: 'When benefiting from Strength from Death, gains +1 Weapon Skill (WS).',
  },
  'gyrinx familiar': {
    title: 'Gyrinx Familiar',
    category: 'Wargear & Armour',
    summary: 'Once per Battle Round, treats a Peril of the Warp result as 1 (nothing happens).',
  },
  'ancient warsuit': {
    title: 'Ancient Warsuit',
    category: 'Wargear & Armour',
    summary: 'Confers a 2+ Armour Save and 4+ Invulnerable Save.',
  },
  'warden of yvraine': {
    title: 'Warden of Yvraine',
    category: 'Codex Special Rule',
    summary: 'May permanently attach to Yvraine during deployment as 1 combined unit.',
  },
  'spirit storm': {
    title: 'Spirit Storm',
    category: 'Wargear & Armour',
    summary: 'Confers a 3+ Armour Save.',
  },
  'inevitable death': {
    title: 'Inevitable Death',
    category: 'Codex Special Rule',
    summary: 'Once per Battle Round when a unit is slain/wrecked, teleport Yncarne within 6".',
  },
  'mirage field': {
    title: 'Mirage Field',
    category: 'Wargear & Armour',
    summary: 'Cannot be targeted unless within 6". Eldar within 12" gain Light Cover (+1 if in cover).',
  },
  'hidden webways': {
    title: 'Hidden Webways',
    category: 'Codex Special Rule',
    summary: 'Deploy as 2 pieces: 1 in deployment zone, 1 anywhere >9" from enemy.',
  },
  'linked gates': {
    title: 'Linked Gates',
    category: 'Codex Special Rule',
    summary: 'Friendly Eldar models may embark and disembark across either linked gate piece.',
  },
  'gate from beyond': {
    title: 'Gate from Beyond',
    category: 'Codex Special Rule',
    summary: 'Eldar units arriving via Outflank may deploy within 12" of a gate piece.',
  },
  'the crystal heart': {
    title: 'The Crystal Heart',
    category: 'Wargear & Armour',
    summary: 'Never affected by Psychic Powers and cannot be targeted by Psychic Weapons.',
  },
  'the serpent\'s venom': {
    title: 'The Serpent\'s Venom',
    category: 'Codex Special Rule',
    summary: 'All weapons in your army with Poison (X) re-roll wound rolls of 1.',
  },
  'silence': {
    title: 'Silence',
    category: 'Weapon Special Rule',
    summary: 'Hits halve target Leadership until phase end and suppress Stubborn.',
  },
  'sorrow': {
    title: 'Sorrow',
    category: 'Weapon Special Rule',
    summary: 'Unsaved wound forces target unit to make Panic test even if they won combat.',
  },
  'netted': {
    title: 'Netted',
    category: 'Weapon Special Rule',
    summary: 'Start of combat, select 1 enemy model in melee range: halves its WS until phase end.',
  },
  'shadow field': {
    title: 'Shadow Field',
    category: 'Wargear & Armour',
    summary: '2+ Invulnerable Save. First time an invul save is failed, disabled for remainder of battle.',
  },
  'clone field': {
    title: 'Clone Field',
    category: 'Wargear & Armour',
    summary: 'Roll D3 start of each player turn: ignore that many wounds allocated this turn.',
  },
  'force field': {
    title: 'Force Field',
    category: 'Wargear & Armour',
    summary: 'Confers a 4+ Invulnerable save.',
  },
  'soul trap': {
    title: 'Soul Trap',
    category: 'Wargear & Armour',
    summary: 'Gains the Regeneration special rule.',
  },
  'cluster caltrops': {
    title: 'Cluster Caltrops',
    category: 'Wargear & Armour',
    summary: 'All charges against this unit are treated as Disordered Charges.',
  },
  'grav talon': {
    title: 'Grav Talon',
    category: 'Wargear & Armour',
    summary: 'Gains Haywire (4+) on Hammer of Wrath attacks.',
  },
  'flicker fields': {
    title: 'Flicker Fields',
    category: 'Wargear & Armour',
    summary: '5+ Invulnerable save against Shooting attacks.',
  },
  'night shields': {
    title: 'Night Shields',
    category: 'Wargear & Armour',
    summary: 'Cannot be targeted in Shooting Phase if more than 18" away.',
  },
  'shock prow': {
    title: 'Shock Prow',
    category: 'Wargear & Armour',
    summary: '+1 to Hammer of Wrath (X).',
  },
  'chain snares': {
    title: 'Chain Snares',
    category: 'Wargear & Armour',
    summary: 'Gains Furious Charge special rule.',
  },
  'splinter racks': {
    title: 'Splinter Racks',
    category: 'Wargear & Armour',
    summary: 'Vehicle and embarked units gain Linked on all Splinter weapons.',
  },
  'enhanced either sails': {
    title: 'Enhanced Either Sails',
    category: 'Wargear & Armour',
    summary: '+4" to Movement (M).',
  },
  'retro fire jets': {
    title: 'Retro Fire Jets',
    category: 'Wargear & Armour',
    summary: 'Grants Deep Strike special rule.',
  },
  'ghost plate': {
    title: 'Ghost Plate',
    category: 'Wargear & Armour',
    summary: '4+ Armour save and 5+ Invulnerable save.',
  },
  'kabalite armour': {
    title: 'Kabalite Armour',
    category: 'Wargear & Armour',
    summary: 'Confers a 5+ Armour save.',
  },
  'incubus warsuit': {
    title: 'Incubus Warsuit',
    category: 'Wargear & Armour',
    summary: 'Confers a 3+ Armour save.',
  },
  'wych suit': {
    title: 'Wych Suit',
    category: 'Wargear & Armour',
    summary: '6+ Armour save and 4+ Invulnerable save in Combat Phase.',
  },
  'armoured carapace': {
    title: 'Armoured Carapace',
    category: 'Wargear & Armour',
    summary: 'Confers a 3+ Armour save.',
  },
  'gnarl skin': {
    title: 'Gnarl Skin',
    category: 'Wargear & Armour',
    summary: 'Confers a 6+ save.',
  },
  'hardened chitin': {
    title: 'Hardened Chitin',
    category: 'Wargear & Armour',
    summary: 'Coven upgrade: confers a 4+ Armour Save.',
  },
  // Battlefield Roles
  'hq': {
    title: 'HQ (Headquarters)',
    category: 'Battlefield Role',
    summary: 'Command elements, Archons, Haemonculi, and Succubi. Crusade detachment requires 1-3 HQ slots. Primary detachment HQ may be chosen as Warlord.',
  },
  'troops': {
    title: 'Troops',
    category: 'Battlefield Role',
    summary: 'Core battleline infantry (Warriors, Wyches). Crusade detachment requires 2-6 Troops slots. Compulsory scoring units for holding objectives.',
  },
  'troop': {
    title: 'Troops',
    category: 'Battlefield Role',
    summary: 'Core battleline infantry. Crusade detachment requires 2-6 Troops slots. Compulsory scoring units for holding objectives.',
  },
  'elite': {
    title: 'Elite',
    category: 'Battlefield Role',
    summary: 'Veteran specialists, Incubi, Wracks, and Mandrakes. 0-3 slots in Crusade Detachment. Elite shock assault and stealth units.',
  },
  'elites': {
    title: 'Elite',
    category: 'Battlefield Role',
    summary: 'Veteran specialists, Incubi, Wracks, and Mandrakes. 0-3 slots in Crusade Detachment. Elite shock assault and stealth units.',
  },
  'fast attack': {
    title: 'Fast Attack',
    category: 'Battlefield Role',
    summary: 'High-speed raiders, Reaver jetbikes, Scourges, and Hellions. 0-3 slots in Crusade Detachment. Outflank & hit-and-run specialists.',
  },
  'heavy support': {
    title: 'Heavy Support',
    category: 'Battlefield Role',
    summary: 'Heavy gunboats, Ravagers, Talos, and Cronos pain engines. 0-3 slots in Crusade Detachment. Anti-tank and heavy fire support.',
  },
  'dedicated transport': {
    title: 'Dedicated Transport',
    category: 'Battlefield Role',
    summary: 'Venoms and Raiders bought specifically to transport a Troops or Elite unit. Maximum 1 transport per eligible unit.',
  },
  'flyer': {
    title: 'Flyer',
    category: 'Battlefield Role',
    summary: 'Supersonic aircraft (Razorwing Jetfighter, Voidraven Bomber) with Zoom and Hover modes. 0-2 slots in Crusade Detachment.',
  },
  'fortification': {
    title: 'Fortification',
    category: 'Battlefield Role',
    summary: 'Static fortifications, Webway Portals, and bastion networks. 0-1 slot in Crusade Detachment.',
  },
  'lord of war': {
    title: 'Lord of War',
    category: 'Battlefield Role',
    summary: 'Super-heavy war engines, massive skimmers (Tantalus), and supreme commanders. Allowed in Large battles (2,000+ points, 0-1 slot).',
  },
  // Upgrades & Squad Leaders
  'sybarite': {
    title: 'Sybarite Upgrade',
    category: 'Buyable Upgrade',
    summary: 'Squad leader promotion: +1 Attack (A) and +1 Leadership (Ld), access to melee and pistol arsenal options.',
  },
  'hekatrix': {
    title: 'Hekatrix Upgrade',
    category: 'Buyable Upgrade',
    summary: 'Wych squad leader promotion: +1 Attack (A) and +1 Leadership (Ld), access to Wych special weapons and phantasm launcher.',
  },
  'klaivex': {
    title: 'Klaivex Upgrade',
    category: 'Buyable Upgrade',
    summary: 'Incubi squad leader promotion: +1 Attack (A) and +1 Leadership (Ld), access to Demiklaives.',
  },
  'solarite': {
    title: 'Solarite Upgrade',
    category: 'Buyable Upgrade',
    summary: 'Scourge squad leader promotion: +1 Attack (A) and +1 Leadership (Ld), access to special melee and ranged options.',
  },
  'arena champion': {
    title: 'Arena Champion Upgrade',
    category: 'Buyable Upgrade',
    summary: 'Reaver jetbike squad leader promotion: +1 Attack (A) and +1 Leadership (Ld), access to heat lance / blaster upgrades.',
  },
  'helliarch': {
    title: 'Helliarch Upgrade',
    category: 'Buyable Upgrade',
    summary: 'Hellion squad leader promotion: +1 Attack (A) and +1 Leadership (Ld), access to phantasm grenade launcher and agoniser.',
  },
  'acothyst': {
    title: 'Acothyst Upgrade',
    category: 'Buyable Upgrade',
    summary: 'Wrack squad leader promotion: +1 Attack (A) and +1 Leadership (Ld), access to scissorhands, flesh gauntlet, or hexrifle.',
  },
  'lokhust heavy destroyer': {
    title: 'Lokhust Heavy Destroyer',
    category: 'Buyable Upgrade',
    summary: 'Destroyer squad heavy fire support specialist: upgrades Gauss Cannon to Gauss Destructor or Enmitic Exterminator.',
  },
  'grisly trophies': {
    title: 'Grisly Trophies',
    category: 'Wargear & Armour',
    summary: 'Enemy units within 6" roll an extra D6 on Panic and Morale tests, discarding the lowest.',
  },
  'torment grenade launcher': {
    title: 'Torment Grenade Launcher',
    category: 'Wargear & Armour',
    summary: 'Assault 1, Blast (3"), Poison (4+). Enemy units hit suffer -1 to Leadership until phase end.',
  },
  'phantasm grenade launcher': {
    title: 'Phantasm Grenade Launcher',
    category: 'Wargear & Armour',
    summary: 'Assault 1, Blast (3"). Units charged by this model do not gain defensive cover bonuses.',
  },
  'webway portal': {
    title: 'Webway Portal',
    category: 'Wargear & Armour',
    summary: 'Allows reserved units to arrive via Deep Strike within 6" without scattering.',
  },
  // Additional Codex Special Rules, Weapons & Wargear
  'shard net & impaler': {
    title: 'Shard Net & Impaler',
    category: 'Weapon Profile',
    summary: 'Melee | Range: Melee | Str: +1 | AP: 5',
    detail: 'Rules: Precision Hits, Netted (-1 Attack to base contact enemies)',
  },
  'shard net and impaler': {
    title: 'Shard Net and Impaler',
    category: 'Weapon Profile',
    summary: 'Melee | Range: Melee | Str: +1 | AP: 5',
    detail: 'Rules: Precision Hits, Netted (-1 Attack to base contact enemies)',
  },
  'leagues apart': {
    title: 'Leagues Apart',
    category: 'Codex Special Rule / Warlord Trait',
    summary: "Lelith Hesperax's Rule & Preset Warlord Trait: Characters cannot join this unit, and this unit cannot join other units. Lelith gains +1 Attack for each enemy Character model she slays in a Challenge.",
  },
  'lord hellion': {
    title: 'Lord Hellion',
    category: 'Codex Special Rule / Warlord Trait',
    summary: "Baron Sathonyx's Rule & Preset Warlord Trait: Friendly units with Skyboard in the same detachment gain +1 to Charge distance rolls and gain Stealth when Baron Sathonyx is attached.",
  },
  'hunter of heads': {
    title: 'Hunter of Heads',
    category: 'Codex Special Rule / Warlord Trait',
    summary: "Kheradruakh's Rule & Preset Warlord Trait: Must issue and accept Challenges whenever eligible. In challenges, close combat attacks gain Instant Death and re-roll wound rolls of 1.",
  },
  'dark trophies': {
    title: 'Dark Trophies',
    category: 'Wargear & Armour',
    summary: 'Grisly war trophies. Confers the Fear (1) special rule.',
  },
  'lightweight plating': {
    title: 'Lightweight Plating',
    category: 'Wargear & Armour',
    summary: 'Lightweight vehicle armour plating conferring a 3+ Armour save.',
  },
  'ghostplate armour': {
    title: 'Ghostplate Armour',
    category: 'Wargear & Armour',
    summary: 'Flexible combat suit conferring a 4+ Armour save and 5+ Invulnerable save.',
  },
  'gnarlskin': {
    title: 'Gnarlskin',
    category: 'Wargear & Armour',
    summary: 'Hardened, scarred dermal layers conferring a 6+ Armour save.',
  },
  'incubi armour': {
    title: 'Incubi Armour',
    category: 'Wargear & Armour',
    summary: 'Heavy traditional Tormentor warsuit conferring a 3+ Armour save.',
  },
  'night shield': {
    title: 'Night Shield',
    category: 'Wargear & Armour',
    summary: 'Vehicle cannot be targeted in the Shooting Phase if more than 18" away.',
  },
  'flickerfield': {
    title: 'Flickerfield',
    category: 'Wargear & Armour',
    summary: 'Confers a 5+ Invulnerable save against Shooting attacks.',
  },
  'chain-snares': {
    title: 'Chain Snares',
    category: 'Wargear & Armour',
    summary: 'Barbed trailing cables. Vehicle gains the Furious Charge special rule.',
  },
  'enhanced aethersails': {
    title: 'Enhanced Aethersails',
    category: 'Wargear & Armour',
    summary: 'Vehicle gains +4" to its Movement (M) characteristic.',
  },
  'reaver jetbike': {
    title: 'Reaver Jetbike',
    category: 'Wargear & Armour',
    summary: 'Unit type becomes Jetbike, +1 T, +1 W, 4+ Armour save, equipped with Blade Vanes and Splinter Rifle.',
  },
  'skyboard': {
    title: 'Skyboard',
    category: 'Wargear & Armour',
    summary: 'Movement becomes 12". Gains Hammer of Wrath (1), Fly, Deep Strike, and equipped with Splinter Pods.',
  },
  'sky board': {
    title: 'Sky Board',
    category: 'Wargear & Armour',
    summary: 'Movement becomes 12". Gains Hammer of Wrath (1), Fly, Deep Strike, and equipped with Splinter Pods.',
  },
  'wings': {
    title: 'Wings',
    category: 'Wargear & Armour',
    summary: 'Increases Movement (M) to 12". Gains Hammer of Wrath (1), Fly, and Deep Strike special rules.',
  },
  'soul-trap': {
    title: 'Soul-Trap',
    category: 'Wargear & Armour',
    summary: 'Bearer gains the Regeneration special rule.',
  },
  'envenomed blades': {
    title: 'Envenomed Blades',
    category: 'Wargear & Armour',
    summary: 'Vehicle impact and melee attacks gain Poison (4+).',
  },
  'strength from death': {
    title: 'Strength From Death',
    category: 'Codex Special Rule',
    summary: 'Whenever a non-vehicle unit is destroyed within 7" of a unit with this rule, that unit may immediately perform a Soulburst action: make a free Move, Shoot, or Fight (or gain +1 Attack / Pain Token).',
  },
  'runesuit': {
    title: 'Runesuit',
    category: 'Wargear & Armour',
    summary: 'Confers a 4+ Invulnerable Save.',
  },
  'limit: 1 per army': {
    title: 'Limit: 1 Per Army',
    category: 'Codex Special Rule',
    summary: 'You may only include at most one of this unit, weapon, or upgrade across your entire army list.',
  },
  'limited: 1 per army': {
    title: 'Limited: 1 Per Army',
    category: 'Codex Special Rule',
    summary: 'You may only include at most one of this unit, weapon, or upgrade across your entire army list.',
  },
  'limit: 1 per detachment': {
    title: 'Limit: 1 Per Detachment',
    category: 'Codex Special Rule',
    summary: 'You may only include at most one of this unit or upgrade per detachment.',
  },
  'limited: 1 per detachment': {
    title: 'Limit: 1 Per Detachment',
    category: 'Codex Special Rule',
    summary: 'You may only include at most one of this unit or upgrade per detachment.',
  },
  'limited: 1 per archon': {
    title: 'Limited: 1 Per Archon',
    category: 'Codex Special Rule',
    summary: 'This retinue or upgrade option may only be selected at most once for each Archon in the detachment.',
  },
  'haemonculus ancient': {
    title: 'Haemonculus Ancient Upgrade',
    category: 'Buyable Upgrade',
    summary: 'Master flesh-sculptor promotion: increases characteristics by +1 WS, +1 T, +1 W, +1 A, and grants the Battle-Hardened special rule.',
  },
  'eldar': {
    title: 'Eldar',
    category: 'Codex Special Rule',
    summary: 'Aeldari racial faction keyword. Ancient, psychic-attuned, and fleet-footed warriors.',
  },
  'dark eldar': {
    title: 'Dark Eldar',
    category: 'Codex Special Rule',
    summary: 'Drukhari faction keyword. Masters of pain, poison, combat drugs, and lightning raids from Commorragh.',
  },
  'kabal': {
    title: 'Kabal',
    category: 'Codex Special Rule',
    summary: 'Commorrite ruling syndicates consisting of Archons, Trueborn, Kabalites, and raiders. Archons lead these ruthless hierarchies and command access to Kabal Warlord Traits.',
  },
  'wych cult': {
    title: 'Wych Cult',
    category: 'Codex Special Rule',
    summary: 'Gladiatorial acrobats and arena champions of Commorragh including Succubi, Wyches, and Bloodbrides. Succubi lead these arena cults and command access to Wych Cult Warlord Traits.',
  },
  'coven': {
    title: 'Haemonculus Coven',
    category: 'Codex Special Rule',
    summary: 'Dark underground fleshcrafters and surgical masters including Haemonculi, Wracks, Grotesques, and pain engines. Haemonculi lead these Covens and command access to Coven Warlord Traits.',
  },
  'ynnari': {
    title: 'Ynnari Sect',
    category: 'Codex Special Rule',
    summary: 'Followers of Ynnead, the Aeldari God of the Dead. Led by the Reborn triumvirate: Yvraine, the Visarch, and the Yncarne.',
  },
  'ynnari sect': {
    title: 'Ynnari Sect',
    category: 'Codex Special Rule',
    summary: 'Followers of Ynnead, the Aeldari God of the Dead. Led by the Reborn triumvirate: Yvraine, the Visarch, and the Yncarne.',
  },
  'corsair': {
    title: 'Corsair Fleet',
    category: 'Codex Special Rule',
    summary: 'Aeldari outcasts and raiders who roam the void, such as the Sky Serpent Corsairs commanded by Duke Sliscus.',
  },
  'mercenary': {
    title: 'Mercenary',
    category: 'Codex Special Rule',
    summary: 'Commorrite mercenaries (Incubi, Scourges, Mandrakes). Fights for any Dark Eldar archon; cannot be selected as Warlord.',
  },
  'gladiator beast': {
    title: 'Gladiator Beasts',
    category: 'Codex Special Rule',
    summary: 'Arena beasts (Khymerae, Clawed Fiends, Razorwing Flocks) handled by a Beast Master without taking Force Org slots.',
  },
  'gladiator beasts': {
    title: 'Gladiator Beasts',
    category: 'Codex Special Rule',
    summary: 'Arena beasts (Khymerae, Clawed Fiends, Razorwing Flocks) handled by a Beast Master without taking Force Org slots.',
  },
  'ur-ghul': {
    title: 'Ur-Ghul',
    category: 'Ability',
    summary: 'Court of the Archon blind predator | M: 6" | WS: 4 | BS: 2 | S: 4 | T: 4 | W: 1 | A: 2 | I: 4 | Ld: 10 | Sv: - | 2 CCW, Frenzy',
  },
  'sslyth': {
    title: 'Sslyth',
    category: 'Ability',
    summary: 'Court of the Archon ophidian bodyguard | M: 6" | WS: 4 | BS: 4 | S: 4 | T: 4 | W: 2 | A: 2 | I: 5 | Ld: 8 | Sv: 4+ | Armoured Scales, Shard Carbine, 2 CCW, Splinter Pistol',
  },
  'medusae': {
    title: 'Medusae',
    category: 'Ability',
    summary: 'Court of the Archon empathic parasite | M: 6" | WS: 4 | BS: 4 | S: 3 | T: 3 | W: 2 | A: 1 | I: 3 | Ld: 10 | Sv: 5+ | Eye Blast, Kabalite Armour',
  },
  'lhaemian': {
    title: 'Lhaemian',
    category: 'Ability',
    summary: 'Court of the Archon poison mistress | M: 6" | WS: 6 | BS: 4 | S: 3 | T: 3 | W: 2 | A: 2 | I: 5 | Ld: 8 | Sv: 5+ | Shaimeshi Blade, Kabalite Armour, Splinter Pistol',
  },

  // Necron Army Special Rules
  'command protocols': {
    title: 'Command Protocols',
    category: 'Codex Special Rule',
    summary: 'Any Necron Character unit with this special rule and any attached unit ignores the Slow & Purposeful special rule.',
  },
  'quantum shielding': {
    title: 'Quantum Shielding',
    category: 'Codex Special Rule',
    summary: 'All Penetrating Hits against a model with this rule are resolved with -1 to the Roll on the Vehicle Damage Chart (-2 if the model also has Super Heavy (x)).',
  },
  'destroyer cult': {
    title: 'Destroyer Cult',
    category: 'Codex Special Rule',
    summary: 'Units with this rule have Hatred. You may not include more Destroyer Cult units than Dynasty units in your army. Destroyer Cult units may only be joined by Destroyer Cult Characters.',
  },
  'cult of the destroyer': {
    title: 'Cult of the Destroyer',
    category: 'Codex Special Rule',
    summary: 'Units with this rule have Hatred. You may not include more Destroyer Cult units than Dynasty units in your army. Destroyer Cult units may only be joined by Destroyer Cult Characters.',
  },
  'living metal': {
    title: 'Living Metal',
    category: 'Codex Special Rule',
    summary: 'When suffering a wound or penetrating hit, roll D6: on a 6, it is ignored (does not stack with Feel no Pain; controlling player chooses which to roll).',
  },
  'reanimation protocols': {
    title: 'Reanimation Protocols',
    category: 'Codex Special Rule',
    summary: 'Start of Movement Phase:\n• Non-character Infantry/Jetbike/Swarm/Cavalry: return 1 slain model (with 1W remaining if W>1) or heal 1W if no slain models.\n• Characters: heal 1 Wound.\n• Automata & Walkers: gain Regeneration (5+ restore lost wound).\n• Monsters: may re-roll Regeneration rolls.',
  },

  // Necron Weapon Rules
  'gauss': {
    title: 'Gauss',
    category: 'Weapon Special Rule',
    summary: 'Always Penetrates on a roll of a 6 regardless of target Armour Value. Any roll on the Damage chart has -1 unless the weapon has AP 2 or better.',
  },
  'powered': {
    title: 'Powered',
    category: 'Weapon Special Rule',
    summary: 'If the model remained stationary in its previous movement phase, it may opt to fire the High Powered version of this weapon profile (cannot fire any other weapons).',
  },
  'exiled': {
    title: 'Exiled',
    category: 'Weapon Special Rule',
    summary: 'Wounds from this weapon are always treated as Instant Death regardless of target Toughness.',
  },
  'exile': {
    title: 'Exiled',
    category: 'Weapon Special Rule',
    summary: 'Wounds from this weapon are always treated as Instant Death regardless of target Toughness.',
  },
  'quake': {
    title: 'Quake',
    category: 'Weapon Special Rule',
    summary: 'A unit hit by a weapon with this rule halves its Movement (M) characteristic until the start of this unit\'s next Shooting Phase.',
  },

  // Necron Wargear & Armour
  'phase shifter': {
    title: 'Phase Shifter',
    category: 'Wargear & Armour',
    summary: 'Confers a 4+ Invulnerable save.',
  },
  'canoptek control node': {
    title: 'Canoptek Control Node',
    category: 'Wargear & Armour',
    summary: 'May join Swarm and Cavalry Canoptek units. Attached Canoptek units adopt the bearer\'s WS and BS characteristics.',
  },
  'shadow loom': {
    title: 'Shadow Loom',
    category: 'Wargear & Armour',
    summary: 'Confers a 5+ Invulnerable save.',
  },
  'fabricator claw array': {
    title: 'Fabricator Claw Array',
    category: 'Wargear & Armour',
    summary: 'Start of Movement Phase: select 1 friendly Infantry, Swarm, Cavalry or Jetbike unit within 6" to Heal 1 Wound or return 1 slain model with 1W.',
  },
  'phylactery': {
    title: 'Phylactery',
    category: 'Wargear & Armour',
    summary: 'Once per game, the first time this model would be slain and removed from play, it remains on the battlefield with 1 wound remaining.',
  },
  'gloom prism': {
    title: 'Gloom Prism',
    category: 'Wargear & Armour',
    summary: 'Confers the Deny the Witch and Adamantium Will special rules.',
  },
  'dispersion shield': {
    title: 'Dispersion Shield',
    category: 'Wargear & Armour',
    summary: 'Confers a 4+ Invulnerable save. In addition, enemy units targeting this unit treat their ranged weapons as having Gets Hot!.',
  },
  'nebuloscope': {
    title: 'Nebuloscope',
    category: 'Wargear & Armour',
    summary: 'Bearer\'s unit gains Ignores Cover on all equipped ranged weapons.',
  },
  'mindshackle scarabs': {
    title: 'Mindshackle Scarabs',
    category: 'Wargear & Armour',
    summary: 'Enemy units within 3" of this model suffer -3 to their Leadership (LD) characteristic.',
  },
  'shield vanes': {
    title: 'Shield Vanes',
    category: 'Wargear & Armour',
    summary: 'Bearer gains +1 to its Armour Save when targeted by weapons with Blast (x) or Spray.',
  },
  'shieldvanes': {
    title: 'Shield Vanes',
    category: 'Wargear & Armour',
    summary: 'Bearer gains +1 to its Armour Save when targeted by weapons with Blast (x) or Spray.',
  },
  'translocation shroud': {
    title: 'Translocation Shroud',
    category: 'Wargear & Armour',
    summary: 'Bearer and any attached unit gain the Deep Strike special rule.',
  },
  'plasmacyte': {
    title: 'Plasmacyte',
    category: 'Wargear & Armour',
    summary: 'Token wargear. Once per game, grant the unit Rage and Gets Hot! on melee weapons until the end of the phase.',
  },
  'necrodermis': {
    title: 'Necrodermis',
    category: 'Wargear & Armour',
    summary: 'Living metal skin conferring a 4+ Armour save.',
  },
  'reinforced necrodermis': {
    title: 'Reinforced Necrodermis',
    category: 'Wargear & Armour',
    summary: 'Hardened living metal skin for nobility and heavy constructs. Confers a 3+ Armour save.',
  },
  'undying necrodermis': {
    title: 'Undying Necrodermis',
    category: 'Wargear & Armour',
    summary: 'The Tomb Guard rite of war upgrade for Lychguard conferring a 2+ Save.',
  },
  'c’tan necrodermis': {
    title: 'C’tan Necrodermis',
    category: 'Wargear & Armour',
    summary: 'God-shard shell conferring a 3+ Invulnerable save.',
  },
  'sempiternal weave': {
    title: 'Sempiternal Weave',
    category: 'Wargear & Armour',
    summary: 'Ancient crystalline weave conferring a 2+ Armour save.',
  },
  'timesplinter’s cloak': {
    title: 'Timesplinter’s Cloak',
    category: 'Wargear & Armour',
    summary: 'Chronomantic temporal weave conferring a 3+ Invulnerable save.',
  },
  'containment field': {
    title: 'Containment Field',
    category: 'Wargear & Armour',
    summary: 'Heavy containment field conferring a 5+ Invulnerable save.',
  },
  'transtemporal force field': {
    title: 'Transtemporal Force Field',
    category: 'Wargear & Armour',
    summary: 'Temporal energy distortion conferring a 5+ Invulnerable save.',
  },
  'tesseract field': {
    title: 'Tesseract Field',
    category: 'Wargear & Armour',
    summary: '5+ Invulnerable save. Enemy charges against this model are Disordered Charges. All terrain within 6" counts as Difficult Terrain.',
  },

  // Necron Unit Rules & Abilities
  'chronomancer': {
    title: 'Chronomancer',
    category: 'Codex Special Rule',
    summary: 'Bearer and any attached unit gain a 5+ Invulnerable save and +1 Initiative (I).',
  },
  'psychomancer': {
    title: 'Psychomancer',
    category: 'Codex Special Rule',
    summary: 'Bearer gains the Fear (4) special rule.',
  },
  'technomancer': {
    title: 'Technomancer',
    category: 'Codex Special Rule',
    summary: 'Bearer gains a Jump Pack. Start of Movement Phase: select 1 attached unit to Heal 1 Wound or return 1 slain model with 1W.',
  },
  'geomancer': {
    title: 'Geomancer',
    category: 'Codex Special Rule',
    summary: 'Grants Heavy Cover to attached unit (improves to 4+ Cover if already in Heavy Cover).',
  },
  'plasmancer': {
    title: 'Plasmancer',
    category: 'Codex Special Rule',
    summary: 'Bearer gains the Living Lightning wargear (Assault 3, 18", S6, AP3, Arcing 6+, Haywire 6+, Deflagrate).',
  },
  'thrall guards': {
    title: 'Thrall Guards',
    category: 'Codex Special Rule',
    summary: 'This unit may always join Cryptothralls units even though it is not an Automata type.',
  },
  'royal retainers': {
    title: 'Royal Retainers',
    category: 'Codex Special Rule',
    summary: 'For each Necron Lord in your army, you may include 1 Royal Warden unit without taking up a Force Organization Slot.',
  },
  'mind of the machine': {
    title: 'Mind of the Machine',
    category: 'Codex Special Rule',
    summary: 'In the Shooting Phase, instead of shooting, select 1 enemy Vehicle, Walker, Aircraft, or Automata within 18": it may only fire Snap Shots until your next Shooting Phase.',
  },
  'surrogate hosts': {
    title: 'Surrogate Hosts',
    category: 'Codex Special Rule',
    summary: 'When slain, remove 1 friendly Necron Infantry model anywhere on the battlefield and place Trazyn within 1" of where that model was.',
  },
  'empyric overcharger': {
    title: 'Empyric Overcharger',
    category: 'Codex Special Rule',
    summary: 'This unit and any attached unit may not be targeted by Psychic Powers or weapons with the Psychic Weapon special rule.',
  },
  'rites of reanimation': {
    title: 'Rites of Reanimation',
    category: 'Codex Special Rule',
    summary: 'Return D3 Infantry models instead of 1 to an attached Infantry unit (with W1) during Reanimation Protocols.',
  },
  'infectious murder-madness': {
    title: 'Infectious Murder-Madness',
    category: 'Codex Special Rule',
    summary: 'Model and any attached unit with Hatred re-roll all Hit rolls instead of only Hit rolls of 1.',
  },
  'nekrosor’s crusaders': {
    title: 'Nekrosor’s Crusaders',
    category: 'Codex Special Rule',
    summary: 'May join any other units with the Destroyer Cult keyword regardless of usual unit type restrictions.',
  },
  'phasing monster': {
    title: 'Phasing Monster',
    category: 'Codex Special Rule',
    summary: 'Confers a 4+ Invulnerable Save and the Move Through Cover special rule.',
  },
  'prescient strikes': {
    title: 'Prescient Strikes',
    category: 'Codex Special Rule',
    summary: 'This unit and all models in the attached unit gain the Precision Hits special rule.',
  },
  'chronometron': {
    title: 'Chronometron',
    category: 'Codex Special Rule',
    summary: 'Model and any attached unit gain a 5+ Invulnerable save.',
  },
  'eternal madness': {
    title: 'Eternal Madness',
    category: 'Codex Special Rule',
    summary: 'This unit may never be selected to be your Warlord.',
  },
  'transient madness': {
    title: 'Transient Madness',
    category: 'Codex Special Rule',
    summary: 'Start of each Battle Round: roll D6. On a 6, madness lifts: all Sautekh units gain Last Stand and Stubborn, and re-roll Charge and Outflank rolls until round end.',
  },
  'the vargards duty': {
    title: 'The Vargards Duty',
    category: 'Codex Special Rule',
    summary: 'While Vargard Obyron is alive and in this unit, add +1 to the roll for Transient Madness (madness lifts on 5+).',
  },
  'phaeron of the blades': {
    title: 'Phaeron of the Blades',
    category: 'Codex Special Rule',
    summary: 'Each Combat Phase at Initiative step 1, may make up to 3 additional attacks with the Scythe of Dust (disabled if 4 or fewer wounds remaining).',
  },
  'phaeron of the stars': {
    title: 'Phaeron of the Stars',
    category: 'Codex Special Rule',
    summary: 'Each Combat Phase at Initiative step 2, may make up to 3 additional attacks with the Staff of Stars (disabled if 5 or fewer wounds remaining).',
  },
  'scarab hive': {
    title: 'Scarab Hive',
    category: 'Codex Special Rule',
    summary: 'May join Canoptek Scarab Swarm units as a Character. At the end of opponent\'s Charge Phase, return 1 slain model to an attached Scarab Swarm with all wounds remaining.',
  },
  'reanimation beam': {
    title: 'Reanimation Beam',
    category: 'Codex Special Rule',
    summary: 'Start of Movement Phase: select 1 friendly Necron unit within 12" to add +1 to its Living Metal rolls until your next Shooting Phase.',
  },
  'hexmark': {
    title: 'Hexmark',
    category: 'Codex Special Rule',
    summary: 'Gains Precision Hits on all equipped weapons.',
  },
  'tesseract explosion': {
    title: 'Tesseract Explosion',
    category: 'Codex Special Rule',
    summary: 'When suffering an Explodes result on the Vehicle damage chart, explosion is 3D6" in size and resolved at Strength 10, AP 1.',
  },
  'eternity gate': {
    title: 'Eternity Gate',
    category: 'Codex Special Rule',
    summary: 'Friendly Necron units arriving via Outflank or Deep Strike may deploy within 12" without scattering and automatically arrive without rolling.',
  },
  'reality unravels': {
    title: 'Reality Unravels',
    category: 'Codex Special Rule',
    summary: 'When slain, before removal, all units within 6" suffer D6 Strength 8, AP 1 automatic hits.',
  },
  'writhing worldscape': {
    title: 'Writhing Worldscape',
    category: 'Codex Special Rule',
    summary: 'Any charge declared against this model always counts as a Disordered Charge.',
  },
  'immune to natural law': {
    title: 'Immune to Natural Law',
    category: 'Codex Special Rule',
    summary: 'This model is never subject to Instant Death (Void Dragon loses D3 wounds instead).',
  },
  'grand illusion': {
    title: 'Grand Illusion',
    category: 'Codex Special Rule',
    summary: 'After deployment finishes before turn 1, redeploy your entire army (including infiltrators and reserves).',
  },
  'misdirection': {
    title: 'Misdirection',
    category: 'Codex Special Rule',
    summary: 'Shooting attacks targeting this model are resolved as Snap Shots. Melee attacks against it are resolved at WS 1.',
  },
  'matter absorption': {
    title: 'Matter Absorption',
    category: 'Codex Special Rule',
    summary: 'In any turn where any unit was slain and removed from play, re-roll dice for Regeneration.',
  },
  'enslaved stargod': {
    title: 'Enslaved Stargod',
    category: 'Codex Special Rule',
    summary: 'Bound entity compelled by necrodermis control matrices to serve the dynasties.',
  },
  'grav pulse': {
    title: 'Grav Pulse',
    category: 'Codex Special Rule',
    summary: 'All terrain (including open terrain) within 12" of this model\'s base is treated as Difficult Terrain.',
  },
  'teleportation matrix': {
    title: 'Teleportation Matrix',
    category: 'Codex Special Rule',
    summary: 'In Shooting Phase, instead of shooting, remove from battlefield and redeploy anywhere >9" from enemy models.',
  },
  'sepulchral scarabs': {
    title: 'Sepulchral Scarabs',
    category: 'Codex Special Rule',
    summary: 'Start of Movement Phase: if not suffering a Critical Destroyed result, all damage taken by the unit is ignored and repaired.',
  },
  'translocation protocols': {
    title: 'Translocation Protocols',
    category: 'Codex Special Rule',
    summary: 'If within 3" of a friendly Cryptek at end of Shooting Phase, may remove and redeploy anywhere >3" from enemy models.',
  },
  'reanimation nodes': {
    title: 'Reanimation Nodes',
    category: 'Codex Special Rule',
    summary: 'Start of Movement Phase: friendly Necron within 12" can either Heal 1 additional wound, Re-Roll Regeneration, or Return 1 additional model with 1W.',
  },

  // Necron Dynasties (Allegiances)
  'sautekh': {
    title: 'Allegiance: Sautekh',
    category: 'Codex Special Rule',
    summary: '• Terror of the Storm: Sautekh units gain Fear (1) and may re-roll Living Metal rolls of 1.\n• The Storm Lords Host: If Imotekh the Storm Lord is in your army, he must be your Warlord. Sautekh Characters must declare a charge if enemy units are within charge range at the start of the Charge Phase.',
    detail: 'All Necron units change their [Dynasty] keyword to Sautekh and gain Allegiance: Sautekh.',
  },
  'szarekhan': {
    title: 'Allegiance: Szarekhan',
    category: 'Codex Special Rule',
    summary: '• Under a Veil of Silence: Szarekhan units gain Adamantium Will and Indomitable Will (5+).\n• Dynasty of the Silent King: If your army includes the Silent King, he must be your Warlord. All Szarekhan units in your army have Hatred (Tyranids).',
    detail: 'All Necron units change their [Dynasty] keyword to Szarekhan and gain Allegiance: Szarekhan.',
  },
  'maynarkl': {
    title: 'Allegiance: Maynarkl',
    category: 'Codex Special Rule',
    summary: '• Blood Madness: All Maynarkl units gain Rage and Frenzy.\n• Curse of the Flayer: Your army must include at least 1 unit of Flayed Ones per 1,000 pts.',
    detail: 'All Necron units change their [Dynasty] keyword to Maynarkl and gain Allegiance: Maynarkl.',
  },
  'maynarkh': {
    title: 'Allegiance: Maynarkh',
    category: 'Codex Special Rule',
    summary: '• Blood Madness: All Maynarkl units gain Rage and Frenzy.\n• Curse of the Flayer: Your army must include at least 1 unit of Flayed Ones per 1,000 pts.',
    detail: 'All Necron units change their [Dynasty] keyword to Maynarkl and gain Allegiance: Maynarkl.',
  },
  'mephrit': {
    title: 'Allegiance: Mephrit',
    category: 'Codex Special Rule',
    summary: '• Unleashed Solar Fury: All Mephrit units increase the range of all Shooting weapons they are equipped with by 6”.\n• Star Destroyers: Your army must include more Heavy Support choices than Fast Attack choices.',
    detail: 'All Necron units change their [Dynasty] keyword to Mephrit and gain Allegiance: Mephrit.',
  },
  'nepherkh': {
    title: 'Allegiance: Nepherkh',
    category: 'Codex Special Rule',
    summary: '• Skins of Living Gold: Nepherkh Characters improve Armour Save from Reinforced Necrodermis to 2+ Sv. Other Nepherkh units may re-roll save rolls of 1 against Blast (x) and Spray weapons.\n• The Light of the Stars: Your army must include more Fast Attack choices than Heavy Support choices.',
    detail: 'All Necron units change their [Dynasty] keyword to Nepherkh and gain Allegiance: Nepherkh.',
  },
  'nihilakh': {
    title: 'Allegiance: Nihilakh',
    category: 'Codex Special Rule',
    summary: '• Treasures of Opulence: Nihilakh Characters gain Master-Crafted on all equipped weapons. Other Nihilakh units may re-roll Hit rolls of 1.\n• Arrogant and Proud: Nihilakh Characters and attached units may not make a Retreat move in the Movement Phase.',
    detail: 'All Necron units change their [Dynasty] keyword to Nihilakh and gain Allegiance: Nihilakh.',
  },
  'novokh': {
    title: 'Allegiance: Novokh',
    category: 'Codex Special Rule',
    summary: '• Martial Heritage: Novokh units gain +1 to their Weapon Skill (WS) Characteristic.\n• Codes of Combat: During deployment, select 1 enemy Character. If not slain in the Combat Phase by game end, lose 1 VP.',
    detail: 'All Necron units change their [Dynasty] keyword to Novokh and gain Allegiance: Novokh.',
  },

  // Necron Keywords
  'necron': {
    title: 'Necron',
    category: 'Codex Special Rule',
    summary: 'Ancient soulless android warrior of the dynasties. Features Reanimation Protocols, Living Metal, and Gauss weaponry.',
  },
  'necron dynasty': {
    title: 'Necron Dynasty',
    category: 'Codex Special Rule',
    summary: 'Faction keyword for the great dynasties of the Necron empire.',
  },
  'necrons dynasties': {
    title: 'Necrons Dynasties',
    category: 'Codex Special Rule',
    summary: 'Faction keyword for the great dynasties of the Necron empire.',
  },
  'canoptek': {
    title: 'Canoptek',
    category: 'Codex Special Rule',
    summary: 'Automated artificial intelligence construct designed to maintain and defend tomb complexes during the Great Sleep.',
  },
  'triarch': {
    title: 'Triarch',
    category: 'Codex Special Rule',
    summary: 'Elite guardians and judicial enforcers loyal directly to the Silent King and the ancient codes of the Necrontyr.',
  },
  'dynastic agents': {
    title: 'Dynastic Agents',
    category: 'Codex Special Rule',
    summary: 'Specialists such as Crypteks and independent nobles operating outside the rigid hierarchy of standard battle phalanxes.',
  },
  'c’tan': {
    title: 'C’tan',
    category: 'Codex Special Rule',
    summary: 'Splinter of a godlike Star God bound in necrodermis. Bends physical reality, immune to Instant Death, and causes Reality Unravels when destroyed.',
  },
  'c\'tan': {
    title: 'C’tan',
    category: 'Codex Special Rule',
    summary: 'Splinter of a godlike Star God bound in necrodermis. Bends physical reality, immune to Instant Death, and causes Reality Unravels when destroyed.',
  },
  'automata': {
    title: 'Automata',
    category: 'Universal Special Rule',
    summary: 'Machine construct type unit. Gains Regeneration via Reanimation Protocols and operates with relentless mechanical efficiency.',
  },

  // T'au Septs
  't\'au sept': {
    title: "T'au Sept",
    category: 'Codex Special Rule',
    summary: 'The primary Sept of the Empire. Coordinated Fire: Overwatch is resolved at Ballistic Skill 2 (instead of Snap Shots), and Supporting Fire applies to any T\'au Sept unit within 6" of a charged friendly unit.',
  },
  'vior\'la': {
    title: "Vior'la Sept",
    category: 'Codex Special Rule',
    summary: 'Hot-blooded, hyper-aggressive hunters. Units of this Sept may Advance in the Movement Phase and still fire all ranged weapons at full Ballistic Skill.',
  },
  'sa\'cea': {
    title: "Sa'cea Sept",
    category: 'Codex Special Rule',
    summary: 'Calm, unflinching discipline and superior marksmanship. Each unit of this Sept may re-roll a single failed hit roll when performing a Shooting Attack in the Shooting Phase.',
  },
  'dal\'yth': {
    title: "Dal'yth Sept",
    category: 'Codex Special Rule',
    summary: 'Master negotiators and adaptive field camouflage. Units of this Sept that remain stationary during their Movement Phase count as being in Light Cover (or Heavy Cover if already in Light Cover).',
  },
  'bork\'an': {
    title: "Bork'an Sept",
    category: 'Codex Special Rule',
    summary: 'Hub of Earth Caste scientific innovation and advanced munitions. All Pulse and Rapid Fire ranged weapons equipped by units of this Sept increase their maximum Range by 4".',
  },
  'ke\'lshan': {
    title: "Ke'lshan Sept",
    category: 'Codex Special Rule',
    summary: 'Pragmatic, stubborn survivors of endless hostile alien incursions. Units gain the Stubborn special rule and re-roll failed Armor Penetration rolls against enemy Vehicles.',
  },
  'farsight enclaves': {
    title: 'Farsight Enclaves',
    category: 'Codex Special Rule',
    summary: 'The breakaway enclaves led by Commander O\'Shovah. Units may re-roll wound rolls of 1 with ranged and melee attacks when targeting enemy units within 6".',
  },

  // T'au Codex Special Rules
  'bonding knife ritual': {
    title: 'Bonding Knife Ritual',
    category: 'Codex Special Rule',
    summary: 'A unit with this special rule must take 50% casualties before taking a Panic test in the Shooting Phase instead of 25%.',
  },
  'supporting fire': {
    title: 'Supporting Fire',
    category: 'Codex Special Rule',
    summary: 'All Drone models in a unit always count as having set to Overwatch even if they fired in the shooting phase. If charged, Drones may fire Overwatch even if the rest of the unit did not set to Overwatch.',
  },
  'drone port': {
    title: 'Drone Port',
    category: 'Codex Special Rule',
    summary: 'Transports up to 2 Drone models docked during deployment. Embarked Drones fire and fight as Assault Vehicles. Disembarking Drones maintain coherency or form an independent unit if the vehicle is destroyed.',
  },
  'devour, grow stronger': {
    title: 'Devour, Grow Stronger',
    category: 'Codex Special Rule',
    summary: 'Units gain Preferred Enemy (Infantry, Monster & Cavalry) and Monster Hunter special rules.',
  },
  'multi-spectral eyes': {
    title: 'Multi-spectral Eyes',
    category: 'Codex Special Rule',
    summary: 'Vespid units gain Night Vision, ignore all negative modifiers to Ballistic Skill (BS), and make all Snap Shots at full Ballistic Skill.',
  },
  'multi spectral eyes': {
    title: 'Multi-spectral Eyes',
    category: 'Codex Special Rule',
    summary: 'Vespid units gain Night Vision, ignore all negative modifiers to Ballistic Skill (BS), and make all Snap Shots at full Ballistic Skill.',
  },
  'markerlight': {
    title: 'Markerlight',
    category: 'Weapon Special Rule',
    summary: 'Hit units gain Markerlight counters: 1 Counter = +1 BS against target; 2 Counters = -1 to target\'s Cover Saves; 3 Counters = Seeker Missiles / Destroyer units may fire at BS 5 without visibility.',
  },

  // T'au Systems & Wargear
  'blacksun filter': {
    title: 'Blacksun Filter',
    category: 'Wargear & Armour',
    summary: 'Gains the Night Vision special rule and is immune to the Blind special rule.',
  },
  'advanced targeting system': {
    title: 'Advanced Targeting System',
    category: 'Wargear & Armour',
    summary: 'Equipped model gains Firing Protocol (3) on all ranged weapons.',
  },
  'velocity tracker': {
    title: 'Velocity Tracker',
    category: 'Wargear & Armour',
    summary: 'All ranged weapons gain the Skyfire special rule when targeting Aircraft type units.',
  },
  'drone controller': {
    title: 'Drone Controller',
    category: 'Wargear & Armour',
    summary: 'Any Drones attached to the unit use the equipped model\'s Ballistic Skill (BS) characteristic instead of their own.',
  },
  'shield generator': {
    title: 'Shield Generator',
    category: 'Wargear & Armour',
    summary: 'Model gains a 4+ Invulnerable save.',
  },
  'stealth field': {
    title: 'Stealth Field',
    category: 'Wargear & Armour',
    summary: 'Always counts as gaining Light Cover (or Heavy Cover if already in Light Cover).',
  },
  'decoy launchers': {
    title: 'Decoy Launchers',
    category: 'Wargear & Armour',
    summary: 'Can choose to Deploy Decoys instead of setting to Overwatch to gain a 4+ Cover Save until the start of next turn.',
  },
  'disruption pods': {
    title: 'Disruption Pods',
    category: 'Wargear & Armour',
    summary: 'Model always gains the benefit of Light Cover (or Heavy Cover if already in Light Cover).',
  },
  'flechette launchers': {
    title: 'Flechette Launchers',
    category: 'Wargear & Armour',
    summary: 'Increases the number of Hammer of Wrath attacks made by the model by +1.',
  },
  'sensor spines': {
    title: 'Sensor Spines',
    category: 'Wargear & Armour',
    summary: 'Unit gains the Move Through Cover special rule.',
  },
  'homing beacon': {
    title: 'Homing Beacon',
    category: 'Wargear & Armour',
    summary: 'Friendly T\'au units Deep Striking wholly within 12" do not roll to scatter and arrive on target.',
  },
  'structural analyzer': {
    title: 'Structural Analyzer',
    category: 'Wargear & Armour',
    summary: 'Model and any attached unit gain the Siege Attacker and Tank Hunter special rules.',
  },
  'guardian shield': {
    title: 'Guardian Shield',
    category: 'Wargear & Armour',
    summary: 'Model and any attached unit have a 5+ Invulnerable save.',
  },
  'pulse accelerator': {
    title: 'Pulse Accelerator',
    category: 'Wargear & Armour',
    summary: 'Attached unit gains +6" to the range of all Pulse weapons.',
  },
  'grav pulse wave': {
    title: 'Grav Pulse Wave',
    category: 'Wargear & Armour',
    summary: 'Enemy units have -2 to charge rolls when attempting to charge a unit with this model.',
  },
  'command uplink': {
    title: 'Command Uplink',
    category: 'Wargear & Armour',
    summary: 'While alive, you may select 1 friendly fleeing T\'au unit at the start of your movement phase; that unit automatically rallies.',
  },
  'repair tool': {
    title: 'Repair Tool',
    category: 'Wargear & Armour',
    summary: 'Start of Movement: on 5+, heals 1 wound to a friendly Battlesuit within 3", or repairs a destroyed primary weapon or immobilized status on a Vehicle.',
  },
  'prey hook': {
    title: 'Prey Hook',
    category: 'Wargear & Armour',
    summary: 'Unit and any attached unit gain the Crusader special rule.',
  },
  'tri blade': {
    title: 'Tri Blade',
    category: 'Wargear & Armour',
    summary: 'Model gains the Hammer of Wrath (3) special rule.',
  },
  'neocapacitor shield': {
    title: 'Neocapacitor Shield',
    category: 'Wargear & Armour',
    summary: 'Gains 4+ Invulnerable save. Enemy shooting weapons targeting this unit resolve attacks as having Gets Hot!.',
  },
  'ghostkeel electronic warfare suite': {
    title: 'Ghostkeel Electronic Warfare Suite',
    category: 'Wargear & Armour',
    summary: 'While on the board, enemy units suffer -1 to their reserve rolls when arriving via Outflank or Deep Strike.',
  },
  'photon casters': {
    title: 'Photon Casters',
    category: 'Wargear & Armour',
    summary: 'Start of Combat Phase: roll a D6. On a 5+, all enemy units Engaged with this unit are Blinded.',
  },
  'hazard strike': {
    title: 'Hazard Strike',
    category: 'Codex Special Rule',
    summary: 'Unit ranged weapons gain the Melee type and Range while within 3" of an enemy unit in the Combat Phase.',
  },
  'nova reactor': {
    title: 'Nova Reactor',
    category: 'Codex Special Rule',
    summary: 'Start of turn activation: weapons gain Gets Hot!, and Riptide Shield Generator invulnerable save improves to 3+.',
  },
  'ry-type nova reactor': {
    title: 'Ry-type Nova Reactor',
    category: 'Codex Special Rule',
    summary: 'Start of turn activation: weapons gain Gets Hot!, and Pulse Submunition Cannons gain Blast (Large) & Barrage (2).',
  },
  'yv-type nova reactor': {
    title: 'Yv-type Nova Reactor',
    category: 'Codex Special Rule',
    summary: 'Start of turn activation: weapons gain Gets Hot!, and unit may move 12" after completing a Shooting Attack.',
  },
  'deploy anchors': {
    title: 'Deploy Anchors',
    category: 'Codex Special Rule',
    summary: 'May only attack with Pulse Blastcannon or Pulse Driver Cannon if the unit remained stationary during the previous movement phase.',
  },
  'vigilus defense system': {
    title: 'Vigilus Defense System',
    category: 'Codex Special Rule',
    summary: 'May always set to Overwatch even if firing in the shooting phase (Overwatch attacks limited to Smart Missile Systems and Linked Burst Cannons).',
  },
  'duality of paradox': {
    title: 'Duality of Paradox',
    category: 'Codex Special Rule',
    summary: 'Aun\'va has an Invulnerable save equal to the AP of the weapon inflicting the wound (e.g. AP1 = 1++, AP4 = 4++).',
  },
  'for the greater good': {
    title: 'For the Greater Good',
    category: 'Universal Special Rule',
    summary: 'Core doctrine of the T\'au Empire: units coordinate markerlight fire, tactical drones, and combined arms into a synchronized fighting force.',
  },
  'chameleonic': {
    title: 'Chameleonic',
    category: 'Codex Special Rule',
    summary: 'This unit may not be targeted in the Shooting Phase for attacks unless it is the closest eligible target.',
  },
  'crisis suit bodyguards': {
    title: 'Crisis Suit Bodyguards',
    category: 'Codex Special Rule',
    summary: 'This Character can only join units of Crisis Suit Teams.',
  },
  'fire warrior bodyguards': {
    title: 'Fire Warrior Bodyguards',
    category: 'Codex Special Rule',
    summary: 'This Character can only join Fire Warrior Teams.',
  },
  'fire warrior leader': {
    title: 'Fire Warrior Leader',
    category: 'Codex Special Rule',
    summary: 'This Character can only join Fire Warrior Teams or Pathfinder Teams.',
  },
  'pathfinder leader': {
    title: 'Pathfinder Leader',
    category: 'Codex Special Rule',
    summary: 'This Character can only join Pathfinder Teams.',
  },
  'pack leader': {
    title: 'Pack Leader',
    category: 'Codex Special Rule',
    summary: 'This Character can only join units with the Kroot keyword.',
  },
  'strain lead': {
    title: 'Strain Lead',
    category: 'Codex Special Rule',
    summary: 'You may field 1 Vespid Strain Leader without taking up a Force Organization Slot per 1 unit of Vespid Stingwings included in your army.',
  },
  'tactical turret': {
    title: 'Tactical Turret',
    category: 'Codex Special Rule',
    summary: 'You may include one DS8 Tactical Support Turret for every Fire Warrior Team in your army without taking up a Fortification Slot. This model has a Movement (M) of 0".',
  },
  'helpless': {
    title: 'Helpless',
    category: 'Codex Special Rule',
    summary: 'If this unit is successfully charged, it is immediately removed from play and counts as having been slain.',
  },
  'garrison': {
    title: 'Garrison',
    category: 'Universal Special Rule',
    summary: 'Up to 10 Infantry models may embark in this fortification. Embarked Infantry can shoot and fight in the Shooting and Combat Phases as if the fortification had Assault Vehicle.',
  },
  'sensor relay': {
    title: 'Sensor Relay',
    category: 'Codex Special Rule',
    summary: 'Enemy units may not arrive within 18" of this fortification via Outflank or Deep Strike.',
  },
  'icon of the greater good': {
    title: 'Icon of the Greater Good',
    category: 'Codex Special Rule',
    summary: 'Revered spiritual presence: if this unit is slain, your opponent gains 1 Victory Point.',
  },
  'inspiring figure': {
    title: 'Inspiring Figure',
    category: 'Codex Special Rule',
    summary: 'Friendly non-Auxiliary T\'au units with visibility to this unit gain the Stubborn special rule.',
  },
  'advanced thrusters': {
    title: 'Advanced Thrusters',
    category: 'Codex Special Rule',
    summary: 'Model has Movement 20-30". Enemy shooting attacks targeting this model are resolved as Snap Shots.',
  },
  'grenade launcher': {
    title: 'Grenade Launcher',
    category: 'Wargear & Armour',
    summary: 'When the equipped model attacks with a Grenade weapon in the Shooting Phase, the weapon has a range of 20" instead of its normal range.',
  },
  'neuroweb system jammer': {
    title: 'Neuroweb System Jammer',
    category: 'Wargear & Armour',
    summary: 'Once per game in the Shooting Phase, declare activation to cause enemy shooting attacks against this unit to suffer -1 to wound.',
  },
  'neuroweb jammer': {
    title: 'Neuroweb System Jammer',
    category: 'Wargear & Armour',
    summary: 'Once per game in the Shooting Phase, declare activation to cause enemy shooting attacks against this unit to suffer -1 to wound.',
  },
  'hover drone': {
    title: 'Hover Drone',
    category: 'Wargear & Armour',
    summary: 'Anti-grav personal platform: equipped model has a Movement (M) characteristic of 8" and gains the Fly special rule.',
  },
  'eclipse shield generator': {
    title: 'Eclipse Shield Generator',
    category: 'Wargear & Armour',
    summary: 'Advanced distortion field generator: confers a 4+ Cover save to the unit.',
  },
  'heavy shield generator': {
    title: 'Heavy Shield Generator',
    category: 'Wargear & Armour',
    summary: 'Reinforced personal forcefield: confers a 3+ Invulnerable save to the unit.',
  },
  'riptide shield generator': {
    title: 'Riptide Shield Generator',
    category: 'Wargear & Armour',
    summary: 'Heavy reactor-linked shield emitter: confers a 5+ Invulnerable save (improves to 3+ Invulnerable when Nova Reactor is activated).',
  },
  'kroot combat weapon': {
    title: 'Kroot Melee Weapon',
    category: 'Weapon Profile',
    summary: 'Melee | Range: Melee | Str: User | AP: -',
    detail: 'Standard Kroot blades and bludgeons used in close-quarters skirmishing.',
  },
  'kroot melee weapon': {
    title: 'Kroot Melee Weapon',
    category: 'Weapon Profile',
    summary: 'Melee | Range: Melee | Str: User | AP: -',
    detail: 'Standard Kroot blades and bludgeons used in close-quarters skirmishing.',
  },
  'kroot close combat weapon': {
    title: 'Kroot Close Combat Weapon',
    category: 'Weapon Profile',
    summary: 'Melee | Range: Melee | Str: User | AP: -',
    detail: 'Standard Kroot blades and bludgeons used in close-quarters skirmishing.',
  },
  'flesh cutters': {
    title: 'Kroot Cutter Blades',
    category: 'Weapon Profile',
    summary: 'Melee | Range: Melee | Str: +1 | AP: 6',
    detail: 'Rules: Swift Strike',
  },
  'kroot cutter blades': {
    title: 'Kroot Cutter Blades',
    category: 'Weapon Profile',
    summary: 'Melee | Range: Melee | Str: +1 | AP: 6',
    detail: 'Rules: Swift Strike',
  },
  'kroot cutter blade': {
    title: 'Kroot Cutter Blades',
    category: 'Weapon Profile',
    summary: 'Melee | Range: Melee | Str: +1 | AP: 6',
    detail: 'Rules: Swift Strike',
  },
  'shas\'o': {
    title: 'Shas\'o Upgrade',
    category: 'Buyable Upgrade',
    summary: 'Senior High Commander promotion: increases characteristics by +1 WS, +1 W, +1 A.',
  },
  'shas’o': {
    title: 'Shas\'o Upgrade',
    category: 'Buyable Upgrade',
    summary: 'Senior High Commander promotion: increases characteristics by +1 WS, +1 W, +1 A.',
  },
  'shas\'vre': {
    title: 'Shas\'vre Upgrade',
    category: 'Buyable Upgrade',
    summary: 'Veteran battlesuit pilot promotion: increases characteristics by +1 WS, +1 Ld, +1 A.',
  },
  'shas’vre': {
    title: 'Shas\'vre Upgrade',
    category: 'Buyable Upgrade',
    summary: 'Veteran battlesuit pilot promotion: increases characteristics by +1 WS, +1 Ld, +1 A.',
  },
  'war shaper': {
    title: 'War Shaper Upgrade',
    category: 'Buyable Upgrade',
    summary: 'Supreme Kroot martial leader: increases characteristics by +1 W, +1 A, +1 Ld, and grants the Stubborn special rule.',
  },
  'flesh shaper': {
    title: 'Flesh Shaper Upgrade',
    category: 'Buyable Upgrade',
    summary: 'Genetic evolution master: during deployment, choose 1 enemy unit; friendly Kroot units re-roll failed hit and wound rolls against that target.',
  },
  'trail shaper': {
    title: 'Trail Shaper Upgrade',
    category: 'Buyable Upgrade',
    summary: 'Scout tactician: +1 BS, gains Outflank, and allows re-rolling which board edge outflanking units arrive from.',
  },
  'spiritual will of the t\'au empire': {
    title: 'Spiritual Will of the T\'au Empire',
    category: 'Warlord Trait',
    summary: 'Aun\'va Warlord Trait: Any attached Fire Warrior Team unit gains the Fearless and Hatred special rules.',
  },
  'martial legacy': {
    title: 'Martial Legacy',
    category: 'Warlord Trait',
    summary: 'Aun\'shi Warlord Trait: All Fire Warrior units in your army gain +1 to their Weapon Skill (WS) and Attacks (A) characteristics.',
  },
  'xv85 enforcer crisis suit': {
    title: 'XV85 Enforcer Crisis Suit',
    category: 'Wargear & Armour',
    summary: 'Heavily reinforced Battlesuit upgrade: M: 8", WS: 3, BS: 5, S: 4, T: 5, W: 4, A: 3, I: 3, Ld: 8, Sv: 3+, Fly, Deep Strike.',
  },
  'xv85 enforcer': {
    title: 'XV85 Enforcer Crisis Suit',
    category: 'Wargear & Armour',
    summary: 'Heavily reinforced Battlesuit upgrade: M: 8", WS: 3, BS: 5, S: 4, T: 5, W: 4, A: 3, I: 3, Ld: 8, Sv: 3+, Fly, Deep Strike.',
  },
  'xv86 cold star suit': {
    title: 'XV86 Cold Star Suit',
    category: 'Wargear & Armour',
    summary: 'Aerospace commander battlesuit upgrade: M: 12", WS: 3, BS: 5, S: 4, T: 5, W: 4, A: 3, I: 3, Ld: 8, Sv: 3+, Fly, Deep Strike (cannot take Drones).',
  },
  'xv86 coldstar suit': {
    title: 'XV86 Cold Star Suit',
    category: 'Wargear & Armour',
    summary: 'Aerospace commander battlesuit upgrade: M: 12", WS: 3, BS: 5, S: 4, T: 5, W: 4, A: 3, I: 3, Ld: 8, Sv: 3+, Fly, Deep Strike (cannot take Drones).',
  },
  'xv86 cold star': {
    title: 'XV86 Cold Star Suit',
    category: 'Wargear & Armour',
    summary: 'Aerospace commander battlesuit upgrade: M: 12", WS: 3, BS: 5, S: 4, T: 5, W: 4, A: 3, I: 3, Ld: 8, Sv: 3+, Fly, Deep Strike (cannot take Drones).',
  },
  'quil grenade': {
    title: 'Quil Grenades',
    category: 'Weapon Profile',
    summary: 'Grenade 1 | Range: 12" | Str: 4 | AP: 5',
    detail: 'Rules: Blast (Small)',
  },
  'quil grenades': {
    title: 'Quil Grenades',
    category: 'Weapon Profile',
    summary: 'Grenade 1 | Range: 12" | Str: 4 | AP: 5',
    detail: 'Rules: Blast (Small)',
  },
  'seeker missile': {
    title: 'Seeker Missile',
    category: 'Weapon Profile',
    summary: 'Heavy 1 | Range: 72" | Str: 8 | AP: 2',
    detail: 'Rules: Ammo (1). Can be guided by 3 Markerlight tokens to fire at BS 5 without visibility.',
  },
  'seeker missiles': {
    title: 'Seeker Missiles',
    category: 'Weapon Profile',
    summary: 'Heavy 1 | Range: 72" | Str: 8 | AP: 2',
    detail: 'Rules: Ammo (1). Can be guided by 3 Markerlight tokens to fire at BS 5 without visibility.',
  },

  // Drones
  'shield drone': {
    title: 'Shield Drone',
    category: 'Wargear & Armour',
    summary: 'Tough tactical drone fitted with a Shield Generator (4+ Invulnerable save) and 4+ Armour save.',
  },
  'gun drone': {
    title: 'Gun Drone',
    category: 'Wargear & Armour',
    summary: 'Tactical fire support drone equipped with Twin/Linked Pulse Carbines and Fly.',
  },
  'marker drone': {
    title: 'Marker Drone',
    category: 'Wargear & Armour',
    summary: 'Target designation drone equipped with a high-accuracy Markerlight.',
  },
  'markerlight drone': {
    title: 'Markerlight Drone',
    category: 'Wargear & Armour',
    summary: 'Target designation drone equipped with a high-accuracy Markerlight.',
  },
  'sniper drone': {
    title: 'Sniper Drone',
    category: 'Wargear & Armour',
    summary: 'Long-range assassination drone carrying a Longshot Pulse Rifle (Precision Hits, Rending 4+).',
  },
  'missile drone': {
    title: 'Missile Drone',
    category: 'Wargear & Armour',
    summary: 'Heavy fire-support drone equipped with an underslung Missile Pod.',
  },
  'missile shield drone': {
    title: 'Missile Shield Drone',
    category: 'Wargear & Armour',
    summary: 'Heavy Riptide companion drone combining a Shield Generator (4+ Invuln) and a Missile Pod.',
  },
  'stealth drone': {
    title: 'Stealth Drone',
    category: 'Wargear & Armour',
    summary: 'Specialised Ghostkeel escort drone projecting an active Stealth Field distortion matrix.',
  },
  'guardian drone': {
    title: 'Guardian Drone',
    category: 'Wargear & Armour',
    summary: 'Force field projector drone conferring a 5+ Invulnerable save to itself and its attached unit.',
  },
  'recon drone': {
    title: 'MB3 Recon Drone',
    category: 'Wargear & Armour',
    summary: 'Scout drone mounting a Burst Cannon and Homing Beacon for pinpoint friendly Deep Strikes.',
  },
  'grav-inhibitor drone': {
    title: 'MV33 Grav-Inhibitor Drone',
    category: 'Wargear & Armour',
    summary: 'Gravity wave projector drone imposing -2 to enemy charge rolls attempting to assault the unit.',
  },
  'pulse accelerator drone': {
    title: 'MV31 Pulse Accelerator Drone',
    category: 'Wargear & Armour',
    summary: 'Pulse booster drone extending the range of all Pulse weapons in the attached unit by +6".',
  },
  'interceptor drone': {
    title: 'Interceptor Drone',
    category: 'Wargear & Armour',
    summary: 'High-speed aerial fighter drone deployed from Sun Shark Bombers armed with Linked Ion Rifles.',
  },
  'command uplink drone': {
    title: 'Command Uplink Drone',
    category: 'Wargear & Armour',
    summary: 'Communications networking drone enabling an automatic rally of a fleeing friendly unit each turn.',
  },
  'technical drone': {
    title: 'DX-4 Technical Drone',
    category: 'Wargear & Armour',
    summary: 'Field combat engineer drone equipped with repair tools (heals Battlesuit wounds or repairs vehicles on 5+).',
  },

  // T'au Armours & Mobility Systems
  'combat armour': {
    title: 'Combat Armour',
    category: 'Wargear & Armour',
    summary: 'Standard high-performance Fire Warrior body armour. Confers a 4+ Armour save.',
  },
  'recon armour': {
    title: 'Recon Armour',
    category: 'Wargear & Armour',
    summary: 'Stripped-down, lightweight combat armour designed for scout mobility. Confers a 5+ Armour save.',
  },
  'kroot hide': {
    title: 'Kroot Hide',
    category: 'Wargear & Armour',
    summary: 'Tough leathery alien hide. Confers a 6+ Armour save (5+ if Beast or Cavalry, 4+ if Monster).',
  },
  'vespid carapace': {
    title: 'Vespid Carapace',
    category: 'Wargear & Armour',
    summary: 'Hardened natural insectoid chitin carapace. Confers a 4+ Armour save.',
  },
  'heavy plate': {
    title: 'Heavy Plate',
    category: 'Wargear & Armour',
    summary: 'Hardened armour plating found on Battlesuits and light skimmers. Confers a 3+ Armour save.',
  },
  'super heavy plate': {
    title: 'Super Heavy Plate',
    category: 'Wargear & Armour',
    summary: 'Massive hardened armour plating found on large Battlesuits. Confers a 2+ Armour save.',
  },
  'xv8-02 iridium suit': {
    title: 'XV8-02 Iridium Suit',
    category: 'Wargear & Armour',
    summary: 'Dense nanocrystalline armour plate upgrade for Crisis Suit leaders. Confers a 2+ Armour save.',
  },
  'xv8-02 iridium crisis suit': {
    title: 'XV8-02 Iridium Crisis Suit',
    category: 'Wargear & Armour',
    summary: 'Dense nanocrystalline armour plate upgrade for Crisis Suit leaders. Confers a 2+ Armour save.',
  },
  'iridium suit': {
    title: 'XV8-02 Iridium Suit',
    category: 'Wargear & Armour',
    summary: 'Dense nanocrystalline armour plate upgrade for Crisis Suit leaders. Confers a 2+ Armour save.',
  },
  'iridium crisis suit': {
    title: 'XV8-02 Iridium Crisis Suit',
    category: 'Wargear & Armour',
    summary: 'Dense nanocrystalline armour plate upgrade for Crisis Suit leaders. Confers a 2+ Armour save.',
  },
  'stealth generator': {
    title: 'Stealth Generator',
    category: 'Wargear & Armour',
    summary: 'Advanced distortion field generator: always counts as gaining Light Cover (or Heavy Cover if already in Light Cover).',
  },

  // Tyranid Rules & Wargear
  'synapse': {
    title: 'Synapse',
    category: 'Codex Special Rule',
    summary: 'Friendly Tyranid units within 12" gain Stubborn, set Ld to 10 (unless higher), and auto-rally at the start of their Movement Phase. Outside 12", units gain Frenzy and use base Ld. Also grants the unit Deny the Witch, Adamantium Will, and the Synapse keyword.',
  },
  'the swarm descends': {
    title: 'The Swarm Descends',
    category: 'Codex Special Rule',
    summary: 'Units instead of setting to Overwatch may set to Counter-charge. At the end of the opponent\'s Charge Phase after all charges are resolved, units set to Counter-charge may declare a charge at -2 to the charge roll.',
  },
  'brood cluster': {
    title: 'Brood Cluster',
    category: 'Codex Special Rule',
    summary: 'During deployment, each model in a unit with this special rule is treated as an individual unit for all purposes.',
  },
  'tail weapon': {
    title: 'Tail Weapon',
    category: 'Codex Special Rule',
    summary: 'Makes 1 Attack at Initiative step 0 of the Combat Phase before resolving combat and determining the winner. Wounds inflicted count for combat resolution.',
  },
  'adaptive physiology': {
    title: 'Adaptive Physiology',
    category: 'Codex Special Rule',
    summary: 'When mustering your force, pick 1 Adaptation (Adrenal Glands, Toxin Sacs, or Caustic Blood). All units with this rule gain the benefit of that Adaptation for the rest of the game.',
  },
  'adaptive physiology: adrenal glands': {
    title: 'Adaptive Physiology: Adrenal Glands',
    category: 'Codex Special Rule',
    summary: 'Gains the Sprint (1) special rule. If the unit already has Sprint (x), increases the value of (x) by 1.',
  },
  'adaptive physiology: toxin sacs': {
    title: 'Adaptive Physiology: Toxin Sacs',
    category: 'Codex Special Rule',
    summary: 'Gains the Poison (4+) special rule on all weapons. If the unit already has Poison (x), increases the value by 1 to a maximum of Poison (3+).',
  },
  'adaptive physiology: caustic blood': {
    title: 'Adaptive Physiology: Caustic Blood',
    category: 'Codex Special Rule',
    summary: 'When the unit is slain and the last model is removed from play, all enemy units within 6" take D3+(Wounds) automatic hits at Strength equal to unit Toughness, AP5.',
  },
  'adrenal glands': {
    title: 'Adrenal Glands',
    category: 'Wargear & Armour',
    summary: 'Gains the Sprint (1) special rule. If the unit already has Sprint (x), increases the value of (x) by 1.',
  },
  'toxin sacs': {
    title: 'Toxin Sacs',
    category: 'Wargear & Armour',
    summary: 'Gains the Poison (4+) special rule on all weapons. If already equipped with Poison (x), increases value by 1 to a maximum of Poison (3+).',
  },
  'caustic blood': {
    title: 'Caustic Blood',
    category: 'Codex Special Rule',
    summary: 'When the unit is destroyed and last model removed, all enemy units within 6" suffer D3+(Wounds) hits at Strength equal to unit Toughness, AP5.',
  },
  'chitin': {
    title: 'Chitin',
    category: 'Wargear & Armour',
    summary: 'Tough leathery hides and thin armoured bone plates affording protection against small arms fire. Confers a 6+ Armour save.',
  },
  'reinforced chitin': {
    title: 'Reinforced Chitin',
    category: 'Wargear & Armour',
    summary: 'Plates exuding a constant resin-like substance that hardens into an ablative layer. Confers a 5+ Armour save.',
  },
  'hardened carapace': {
    title: 'Hardened Carapace',
    category: 'Wargear & Armour',
    summary: 'Thicker hardened chitin resistant to impacts and far denser. Confers a 4+ Armour save.',
  },
  'bonded exoskeleton': {
    title: 'Bonded Exoskeleton',
    category: 'Wargear & Armour',
    summary: 'Bone plates and chitin fused with internal bones into a virtually impenetrable sheath. Confers a 3+ Armour save.',
  },
  'armoured shell': {
    title: 'Armoured Shell',
    category: 'Wargear & Armour',
    summary: 'Armoured shells with consistency of armoured ceramite that absorb impacts and heat. Confers a 2+ Armour save.',
  },
  'extended carapace': {
    title: 'Extended Carapace',
    category: 'Wargear & Armour',
    summary: 'A model with Extended Carapace has a 4+ Armour save.',
  },
  'desiccator larva': {
    title: 'Desiccator Larva',
    category: 'Wargear & Armour',
    summary: 'Select a unit equipped with Fleshborer or Fleshborer Hive to receive this wargear; it gains the Monster Hunter special rule.',
  },
  'scorch bugs': {
    title: 'Scorch Bugs',
    category: 'Wargear & Armour',
    summary: 'Models with this wargear that have Fleshborers gain the Rending (6+) special rule. Fleshborer Hives also gain Rending (6+).',
  },
  'electroshock grubs': {
    title: 'ElectroShock Grubs',
    category: 'Wargear & Armour',
    summary: 'Models with this wargear that have Fleshborers gain the Haywire (6+) special rule. Fleshborer Hives also gain Haywire (6+).',
  },
  'electro shock grubs': {
    title: 'ElectroShock Grubs',
    category: 'Wargear & Armour',
    summary: 'Models with this wargear that have Fleshborers gain the Haywire (6+) special rule. Fleshborer Hives also gain Haywire (6+).',
  },
  'flesh hooks': {
    title: 'Flesh Hooks',
    category: 'Wargear & Armour',
    summary: 'If a unit includes 1 or more models equipped with this wargear, the unit ignores the penalties for Charging through Difficult Terrain.',
  },
  'fleshhooks': {
    title: 'Flesh Hooks',
    category: 'Wargear & Armour',
    summary: 'If a unit includes 1 or more models equipped with this wargear, the unit ignores the penalties for Charging through Difficult Terrain.',
  },
  'acid maw': {
    title: 'Acid Maw',
    category: 'Wargear & Armour',
    summary: 'A model with this wargear gains the Sunder special rule on all Melee type weapons they are equipped with.',
  },
  'bio plasma': {
    title: 'Bio Plasma',
    category: 'Wargear & Armour',
    summary: 'Makes D3 Hammer of Wrath (x) attacks instead of (x). If base value is greater than 1, makes D3+1 Hammer of Wrath attacks.',
  },
  'bio-plasma': {
    title: 'Bio Plasma',
    category: 'Wargear & Armour',
    summary: 'Makes D3 Hammer of Wrath (x) attacks instead of (x). If base value is greater than 1, makes D3+1 Hammer of Wrath attacks.',
  },
  'bioplasma': {
    title: 'Bio Plasma',
    category: 'Wargear & Armour',
    summary: 'Makes D3 Hammer of Wrath (x) attacks instead of (x). If base value is greater than 1, makes D3+1 Hammer of Wrath attacks.',
  },
  'spine banks': {
    title: 'Spine Banks',
    category: 'Wargear & Armour',
    summary: 'Gains +1 to the number of Hammer of Wrath attacks it has.',
  },
  'spinebanks': {
    title: 'Spine Banks',
    category: 'Wargear & Armour',
    summary: 'Gains +1 to the number of Hammer of Wrath attacks it has.',
  },
  'enhanced senses': {
    title: 'Enhanced Senses',
    category: 'Wargear & Armour',
    summary: 'A model with this wargear gains +1 to its Ballistic Skill (BS) characteristic and the Firing Protocol (All) special rule.',
  },
  'tusks': {
    title: 'Tusks',
    category: 'Wargear & Armour',
    summary: 'A model equipped with Tusks may re-roll Hammer of Wrath attacks.',
  },
  'spore cysts': {
    title: 'Spore Cysts',
    category: 'Wargear & Armour',
    summary: 'Always gains the benefit of Light Cover; if already benefiting from Light Cover, gains Heavy Cover instead.',
  },
  'sporecysts': {
    title: 'Spore Cysts',
    category: 'Wargear & Armour',
    summary: 'Always gains the benefit of Light Cover; if already benefiting from Light Cover, gains Heavy Cover instead.',
  },
  'behemoth': {
    title: 'Allegiance: Behemoth',
    category: 'Codex Special Rule',
    summary: 'Hyper Aggression: Behemoth units gain the Rage special rule. Overwhelming Ferocity: Army must have at least 1 Heavy Support choice for every 1000pts.',
  },
  'kraken': {
    title: 'Allegiance: Kraken',
    category: 'Codex Special Rule',
    summary: 'Questing Tendrils: Kraken units gain the Crusader special rule. Speedy Consumption: Army must include more Fast Attack choices than Heavy Support choices.',
  },
  'leviathan': {
    title: 'Allegiance: Leviathan',
    category: 'Codex Special Rule',
    summary: 'Synaptic Focus: Leviathan units in Synapse gain Preferred Enemy. Synaptic Chain: If a Synapse unit is slain, units within 6" not in Synapse must immediately take a Pinning test.',
  },
  'jormangandr': {
    title: 'Allegiance: Jourmangandr',
    category: 'Codex Special Rule',
    summary: 'Burrow Ambush: Monster & Infantry units without Wings gain Deep Strike and gain Sudden Strike the turn they arrive. The Enemy Below: Army must have more Elite choices than Heavy Support choices.',
  },
  'jourmangandr': {
    title: 'Allegiance: Jourmangandr',
    category: 'Codex Special Rule',
    summary: 'Burrow Ambush: Monster & Infantry units without Wings gain Deep Strike and gain Sudden Strike the turn they arrive. The Enemy Below: Army must have more Elite choices than Heavy Support choices.',
  },
  'hydra': {
    title: 'Allegiance: Hydra',
    category: 'Codex Special Rule',
    summary: 'The Swarm: At Init 10, if a Hormagaunt, Ripper Swarm, or Termagant unit has more models than all engaged enemy models, gains +1 WS (Rippers count as 4 models). The Many Headed Beast: Army must have 3 Troops for every 1000pts.',
  },
  'gorgon': {
    title: 'Allegiance: Gorgon',
    category: 'Codex Special Rule',
    summary: 'Hyper Adaptive Biology: Once per game at start of Battle Round, may change army\'s Adaptive Physiology. Sustainable Consumption: If your army does not slay more units than the opponent by game end, lose 1 VP.',
  },
  'kronos': {
    title: 'Allegiance: Kronos',
    category: 'Codex Special Rule',
    summary: 'The Deepest Shadow: Kronos units gain Adamantium Will and Indomitable Spirit (4+). The Shadow Hunt: Must attempt to charge Psyker units if eligible unless another unit is closer.',
  },
  'dominion': {
    title: 'Dominion',
    category: 'Codex Special Rule',
    summary: 'Psychic Power (0 pts): When cast, all friendly Tyranids on the battlefield count as being in Synapse until the start of your next Shooting Phase.',
  },
  'catalyst': {
    title: 'Catalyst',
    category: 'Codex Special Rule',
    summary: 'Psychic Power (25 pts): Select 1 friendly unit within 24"; it gains Feel No Pain (5+) until the start of your next Shooting Phase.',
  },
  'paroxysm': {
    title: 'Paroxysm',
    category: 'Codex Special Rule',
    summary: 'Psychic Power (15 pts): Select 1 enemy unit within 18"; it halves its Initiative (I) characteristic until the start of your next Shooting Phase.',
  },
  'psychic scream': {
    title: 'Psychic Scream',
    category: 'Codex Special Rule',
    summary: 'Psychic Power (15 pts): Each enemy unit within 12" takes D6 Strength User, AP 5 Pinning automatic hits.',
  },
  'the horror': {
    title: 'The Horror',
    category: 'Codex Special Rule',
    summary: 'Psychic Power (5 pts): Select 1 enemy unit within 18"; that unit immediately takes a Pinning Test with -2 to its Leadership (Ld).',
  },
  'onslaught': {
    title: 'Onslaught',
    category: 'Codex Special Rule',
    summary: 'Psychic Power (10 pts): Select 1 friendly unit within 12"; it may Advance in Movement and Shoot in Shooting with -1 to hit rolls.',
  },
  'vanguard wave': {
    title: 'Rite of War: Vanguard Wave',
    category: 'Codex Special Rule',
    summary: 'May take Von Ryan\'s Leapers as Troops choices. Genestealer Broods gain Deep Strike. May include 1 Lictor without taking a Force Org slot for each Troops choice in army.',
  },
  'assault wave': {
    title: 'Rite of War: Assault Wave',
    category: 'Codex Special Rule',
    summary: 'Start of each Movement Phase, Hormagaunt units regain D3 lost models. Tyranid Monster units gain Outflank. Once per game, summon 1 Spore Mine or Mucolid Spore unit arriving via Deep Strike with no deviation.',
  },
  'feeder wave': {
    title: 'Rite of War: Feeder Wave',
    category: 'Codex Special Rule',
    summary: '+1 Fortification slot per 1000pts. Malanthropes may be fielded as HQ choices. Hive Guard may be fielded as Troops choices. Sporocysts may deploy outside your deployment zone.',
  },
  'chitinous armoured spearhead': {
    title: 'Rite of War: Chitinous Armoured Spearhead',
    category: 'Codex Special Rule',
    summary: 'Carnifex Broods may be fielded as Troops choices. Maleceptors, Toxicrenes, and Haruspexes may be fielded as Elites choices.',
  },
  'subterranean attack wave': {
    title: 'Rite of War: Subterranean Attack Wave',
    category: 'Codex Special Rule',
    summary: 'Trygon units with Trygon Prime upgrade are HQ choices. Trygons may be fielded as Elites. Trygon, Mawloc, or Ravener units arriving from Deep Strike gain a 4+ Cover Save until start of next turn.',
  },
  'sky swarm assault': {
    title: 'Rite of War: Sky Swarm Assault',
    category: 'Codex Special Rule',
    summary: 'Night Fighting rules are automatically in effect (select Dawn or Dusk). Harpy Broods may be fielded as Heavy Support. Gargoyle Broods may be fielded as Troops choices.',
  },
  'synaptic nexus': {
    title: 'Rite of War: Synaptic Nexus',
    category: 'Codex Special Rule',
    summary: 'Zoanthropes may be fielded as Troops choices. Maleceptors may be fielded as Elites. Neurotyrants in your army gain Warp Blast (Assault 1, 18", Str 8, AP 2, Lance, Psychic Weapon).',
  },
  'the resonance barb': {
    title: 'The Resonance Barb',
    category: 'Wargear & Armour',
    summary: 'Relic (15 pts): Bearer gains Psyker (1) or increases Psyker (x) by 1. In addition, when casting a Psychic Power, re-roll 1 D6 on the Psychic test.',
  },
  'resonance barb': {
    title: 'The Resonance Barb',
    category: 'Wargear & Armour',
    summary: 'Relic (15 pts): Bearer gains Psyker (1) or increases Psyker (x) by 1. In addition, when casting a Psychic Power, re-roll 1 D6 on the Psychic test.',
  },
  'the scythes of tyran': {
    title: 'The Scythes of Tyran',
    category: 'Weapon Profile',
    summary: 'Relic (10 pts): Replaces Scything Talons / Monstrous Scything Talons. Melee | Range: Melee | Str: +2 | AP: 2 | Rules: Master-Crafted, Sweeping (2).',
  },
  'scythes of tyran': {
    title: 'The Scythes of Tyran',
    category: 'Weapon Profile',
    summary: 'Relic (10 pts): Replaces Scything Talons / Monstrous Scything Talons. Melee | Range: Melee | Str: +2 | AP: 2 | Rules: Master-Crafted, Sweeping (2).',
  },
  'the norn crown': {
    title: 'The Norn Crown',
    category: 'Wargear & Armour',
    summary: 'Relic (10 pts): Bearer gains Synapse, or adds +6" to Synapse range if already possessing Synapse.',
  },
  'norn crown': {
    title: 'The Norn Crown',
    category: 'Wargear & Armour',
    summary: 'Relic (10 pts): Bearer gains Synapse, or adds +6" to Synapse range if already possessing Synapse.',
  },
  'the maw-claws of thyrax': {
    title: 'The Maw-Claws of Thyrax',
    category: 'Wargear & Armour',
    summary: 'Relic (20 pts): End of each Combat Phase, if bearer inflicted an unsaved Wound on an enemy model, it heals 1 Wound.',
  },
  'maw-claws of thyrax': {
    title: 'The Maw-Claws of Thyrax',
    category: 'Wargear & Armour',
    summary: 'Relic (20 pts): End of each Combat Phase, if bearer inflicted an unsaved Wound on an enemy model, it heals 1 Wound.',
  },
  'the miasma cannon': {
    title: 'The Miasma Cannon',
    category: 'Weapon Profile',
    summary: 'Relic (10 pts): Replaces Venom Cannon / Heavy Venom Cannon. Spray: 12", Str 7, AP 3, Master-Crafted, Spray, Variable. Glob: 18", Str 7, AP 3, Master-Crafted, Blast (Small), Variable.',
  },
  'miasma cannon': {
    title: 'The Miasma Cannon',
    category: 'Weapon Profile',
    summary: 'Relic (10 pts): Replaces Venom Cannon / Heavy Venom Cannon. Spray: 12", Str 7, AP 3, Master-Crafted, Spray, Variable. Glob: 18", Str 7, AP 3, Master-Crafted, Blast (Small), Variable.',
  },
  'gestation sac': {
    title: 'Gestation Sac',
    category: 'Wargear & Armour',
    summary: 'Relic (30 pts): Once per battle, bearer can summon 1 unit of Ripper Swarms anywhere on the battlefield within 3" of this unit.',
  },
  'the reaper of obliterax': {
    title: 'The Reaper of Obliterax',
    category: 'Weapon Profile',
    summary: 'Relic (15 pts): Replaces Bone Sword / Monstrous Bone Sword. Melee | Range: Melee | Str: +1 | AP: 2 | Rules: Master-Crafted, Murderous Strike (4+).',
  },
  'reaper of obliterax': {
    title: 'The Reaper of Obliterax',
    category: 'Weapon Profile',
    summary: 'Relic (15 pts): Replaces Bone Sword / Monstrous Bone Sword. Melee | Range: Melee | Str: +1 | AP: 2 | Rules: Master-Crafted, Murderous Strike (4+).',
  },
  'alien cunning': {
    title: 'Alien Cunning',
    category: 'Warlord Trait',
    summary: 'Warlord Trait: If your army includes a model with this trait, select up to 2 friendly Tyranid units before deployment; they gain the Scout special rule.',
  },
  'synaptic linchpin': {
    title: 'Synaptic Linchpin',
    category: 'Warlord Trait',
    summary: 'Warlord Trait: Extend the range of Synapse on this model by +6". If the model does not have Synapse, it gains the Synapse special rule.',
  },
  'heightened senses': {
    title: 'Heightened Senses',
    category: 'Warlord Trait',
    summary: 'Warlord Trait: Can always set to Overwatch, even if making shooting attacks in the shooting phase. In addition, the unit gains Night Vision.',
  },
  'horrific knight': {
    title: 'Horrific Knight',
    category: 'Warlord Trait',
    summary: 'The Nephilim King Warlord Trait: If this unit is in your army and is your Warlord, its Synapse special rule affects the entire battlefield.',
  },
  'psychic absorption': {
    title: 'Psychic Absorption',
    category: 'Warlord Trait',
    summary: 'Doom of Malan\'tai Warlord Trait: If this unit is your Warlord, each time it kills an enemy model with a Psychic Power, it heals 1 wound (stacks with Spirit Leech). If it kills a Psyker, it learns all Psychic Powers and Weapons known by that Psyker.',
  },
  'invisible stalker': {
    title: 'Invisible Stalker',
    category: 'Warlord Trait',
    summary: 'Deathleaper Warlord Trait: If this unit is your Warlord, all attacks made against the Deathleaper are made at Ballistic Skill (BS) 1 and Weapon Skill (WS) 1.',
  },
  'swarmlord': {
    title: 'The Swarmlord',
    category: 'Buyable Upgrade',
    summary: 'Hive Tyrant upgrade (140 pts): Increases Psyker (x) by 1, exchanges 2 Monstrous Scything Talons for 2 Bone Sabres, gains Battle-Hardened, +1 Wounds and +1 Attacks. Gains Unique keyword (cannot take Relics or Warlord Traits).',
  },
  'brood guard': {
    title: 'Brood Guard',
    category: 'Codex Special Rule',
    summary: 'May join units of Tyrant Guard even though they do not have the Monster type. If equipped with Wings, cannot join Tyrant Guard but may join Gargoyle units instead.',
  },
  'lightning-fast reaction': {
    title: 'Lightning-Fast Reaction',
    category: 'Codex Special Rule',
    summary: 'This unit has a 5+ Invulnerable save.',
  },
  'lightning-fast reactions': {
    title: 'Lightning-Fast Reaction',
    category: 'Codex Special Rule',
    summary: 'This unit has a 5+ Invulnerable save.',
  },
  'brood telepathy': {
    title: 'Brood Telepathy',
    category: 'Codex Special Rule',
    summary: 'This unit can only join units of Genestealer Broods.',
  },
  'brood progenitor': {
    title: 'Brood Progenitor',
    category: 'Codex Special Rule',
    summary: 'This unit may join units of Termagants even though it does not have the Infantry type.',
  },
  'spawn termagants': {
    title: 'Spawn Termagants',
    category: 'Codex Special Rule',
    summary: 'At start of Movement Phase, attached Termagants unit regains D3+1 models. Instead of setting to Overwatch, Tervigon may set to spawn; at end of opponent\'s Charge Phase, select 1 Termagant unit within 12" or attached to regain D3+1 models.',
  },
  'synapse conduit': {
    title: 'Synapse Conduit',
    category: 'Codex Special Rule',
    summary: 'This unit has a Synapse range of 18” instead of 12”.',
  },
  'synapse nodes': {
    title: 'Synapse Nodes',
    category: 'Codex Special Rule',
    summary: 'Each time this unit suffers Perils of the Warp, you may remove a Neuroloid model instead. Neuroloids cannot cast Psychic Powers and do not count for majority WS and T.',
  },
  'hyper warp field': {
    title: 'Hyper Warp Field',
    category: 'Codex Special Rule',
    summary: 'This unit has a 3+ Invulnerable save.',
  },
  'spirit leech': {
    title: 'Spirit Leech',
    category: 'Codex Special Rule',
    summary: 'If this unit slays an enemy model with a psychic power or Psychic weapon, select 1 friendly Tyranid model within 18” to heal 1 wound (max 1 wound per Phase).',
  },
  'warp siphon': {
    title: 'Warp Siphon',
    category: 'Codex Special Rule',
    summary: 'Start of Shooting Phase: select 1 friendly Tyranid within 18” with Psyker (x). Target cannot cast powers/weapons this phase; this unit gains +6” range and +2 Strength to its Warp Blast.',
  },
  'alpha creature': {
    title: 'Alpha Creature',
    category: 'Codex Special Rule',
    summary: 'Even if this unit is not your Warlord, it may take 1 Warlord trait from the Warlord traits section. This unit has no set Warlord trait if it is your Warlord.',
  },
  'the parasite': {
    title: 'The Parasite',
    category: 'Codex Special Rule',
    summary: 'In Combat Phase, after resolving attacks, if inflicted at least 1 wound, summon 1 unit of Ripper Swarms within 3”. Once per game at start of Movement Phase, summon 1 unit of Ripper Swarms within 3” and >3” from enemy models.',
  },
  'pheromone trail': {
    title: 'Pheromone Trail',
    category: 'Codex Special Rule',
    summary: 'While this unit is on the board, friendly Tyranid units placed in reserves via Outflank have +1 to the roll to arrive.',
  },
  'swallow whole': {
    title: 'Swallow Whole',
    category: 'Codex Special Rule',
    summary: 'At initiative step 0, select 1 enemy Infantry model within 1" of a Red Terror model. Target rolls D6: if result > target Toughness (T), model is slain and removed (counts as Instant Death); otherwise nothing happens.',
  },
  'terror from the deep': {
    title: 'Terror from the Deep',
    category: 'Codex Special Rule',
    summary: 'This unit does not Scatter when arriving via Deep Strike.',
  },
  'tunnelling horror': {
    title: 'Tunnelling Horror',
    category: 'Codex Special Rule',
    summary: 'At end of your Movement Phase, if on the board, may remove unit from play and place into Deep Strike Reserves (cannot leave battlefield the same turn it arrives).',
  },
  'neurogaunts': {
    title: 'Neurogaunts',
    category: 'Buyable Upgrade',
    summary: 'Hormagaunts unit upgrade (5 pts): Unit gains the Synapse special rule, but has -1 to its Strength (S) and Toughness (T) characteristics.',
  },
  'neurothrope': {
    title: 'Neurothrope',
    category: 'Buyable Upgrade',
    summary: 'Zoanthrope upgrade: gains +1 Strength and +1 Toughness, and gains the Spirit Leech and Warp Siphon special rules.',
  },
  'neuro-lictor': {
    title: 'Neuro-Lictor',
    category: 'Buyable Upgrade',
    summary: 'Lictor upgrade (30 pts): Model gains Psyker (1), Deny the Witch, and Indomitable Spirit (5+) special rules.',
  },
  'neurolictor': {
    title: 'Neuro-Lictor',
    category: 'Buyable Upgrade',
    summary: 'Lictor upgrade (30 pts): Model gains Psyker (1), Deny the Witch, and Indomitable Spirit (5+) special rules.',
  },
  'felltalon strain': {
    title: 'Felltalon Strain',
    category: 'Buyable Upgrade',
    summary: 'Ravener upgrade (10 pts/model): Gains Poison (4+) on all equipped Melee weapons.',
  },
  'tremorscythe strain': {
    title: 'Tremorscythe Strain',
    category: 'Buyable Upgrade',
    summary: 'Ravener upgrade (5 pts/model): Enemy units may not arrive from reserves within 12” of a model with this upgrade.',
  },
  'wrecker strain': {
    title: 'Wrecker Strain',
    category: 'Buyable Upgrade',
    summary: 'Ravener upgrade (5 pts/model): Model has a 3+ Armour Save.',
  },
  'venomspitter strain': {
    title: 'Venomspitter Strain',
    category: 'Buyable Upgrade',
    summary: 'Ravener upgrade (5 pts/model): Gains Choking Spores bio-weapon (Assault 1, 12", Str 3, AP 6, Blast (Small), Shred, Poison (4+)).',
  },
  'shrouding spores': {
    title: 'Shrouding Spores',
    category: 'Codex Special Rule',
    summary: 'This unit and any unit within 12” gain Light Cover. If already gaining Light Cover, gains Heavy Cover instead. (Hierophant Bio-Titan: enemy attacks have -1 to hit this unit in shooting).',
  },
  'toxic miasma': {
    title: 'Toxic Miasma',
    category: 'Codex Special Rule',
    summary: 'Enemy units within 3” of this unit reduce their Toughness (T) characteristic by 1.',
  },
  'hyper toxic miasma': {
    title: 'Hyper-Toxic Miasma',
    category: 'Codex Special Rule',
    summary: 'Enemy units within 3” reduce Toughness (T) by 1. At end of each Charge Phase, each enemy unit within 12” takes D6 Automatic Wounds (saves allowed as normal, except Cover).',
  },
  'psychoclastic torrent': {
    title: 'Psychoclastic Torrent',
    category: 'Codex Special Rule',
    summary: 'Model and any friendly Tyranid unit within 12” may not be targeted by enemy Psychic Powers or Psychic Weapons. Unit always gains Light Cover (or Heavy Cover if already in Light Cover).',
  },
  'symbiotic targeting': {
    title: 'Symbiotic Targeting',
    category: 'Codex Special Rule',
    summary: 'If this unit remained stationary in the previous Movement Phase, improve its Ballistic Skill (BS) characteristic by 1 (to 4) in the following Shooting Phase.',
  },
  'will of the hive mind': {
    title: 'Will of the Hive Mind',
    category: 'Codex Special Rule',
    summary: 'Friendly Tyranid units that can draw visibility to this unit can re-roll failed Pinning and Panic tests.',
  },
  'singular purpose': {
    title: 'Singular Purpose',
    category: 'Codex Special Rule',
    summary: 'Re-roll failed hit rolls of 1 against enemy Warlord. If enemy Warlord is slain by this unit, gain 1 VP; if this unit is slain, lose 1 VP.',
  },
  'prey grasp': {
    title: 'Prey Grasp',
    category: 'Codex Special Rule',
    summary: 'Enemy units within 3” may not make Retreat moves in Movement Phase. If a unit in combat fails a Panic test at end of Combat Phase, it does not move and instead takes 1 automatic wound. +1 to Charge roll against units hit by Toxinjector Harpoon.',
  },
  'spore mine cysts': {
    title: 'Spore Mine Cysts',
    category: 'Codex Special Rule',
    summary: 'Once per game at start of Shooting Phase, this unit can summon 1 unit of Spore Mines within 12” of it.',
  },
  'living ammunition': {
    title: 'Living Ammunition',
    category: 'Codex Special Rule',
    summary: 'This unit cannot contest objectives or count for scoring VP. Models in this unit have a 3” Movement (M) characteristic.',
  },
  'living explosive': {
    title: 'Living Explosive',
    category: 'Weapon Profile',
    summary: 'Melee | Range: Melee | Str: 4 (Spore Mine) / 6 (Mucolid) | AP: 6 / 5 | Rules: Suicidal Explosive.',
  },
  'suicidal explosive': {
    title: 'Suicidal Explosive',
    category: 'Codex Special Rule',
    summary: 'When attacking with this weapon, place a Blast marker over the attacker; hits each model within 2". After resolving the attack, remove the equipped model as slain.',
  },
  'trygon prime': {
    title: 'Trygon Prime',
    category: 'Buyable Upgrade',
    summary: 'Trygon upgrade (20 pts): Model gains the Synapse special rule and a 5+ Invulnerable Save.',
  },
  'titanic strides': {
    title: 'Titanic Strides',
    category: 'Codex Special Rule',
    summary: 'May Retreat in Movement Phase and still shoot and charge at full BS. Engaged if enemy within 3” of legs (models directly under do not count as engaged unless controlling player wishes). May move over enemy units.',
  },
  'soft underbelly': {
    title: 'Soft Underbelly',
    category: 'Codex Special Rule',
    summary: 'If a unit directly under the Bio Titan attacks it in shooting or combat, attacks are resolved as if the Bio Titan had an armour save of ‘-’.',
  },
  'gargantuan': {
    title: 'Gargantuan Bio-Form',
    category: 'Codex Special Rule',
    summary: 'If this unit suffers a wound from a weapon with Force that is an Instant Death wound, it takes 3 wounds instead.',
  },
  'circling span': {
    title: 'Circling Span',
    category: 'Codex Special Rule',
    summary: 'The Harridan unit may Retreat in the Movement Phase and Charge in the Charge Phase.',
  },
  'burrowed bio form': {
    title: 'Burrowed Bio-Form',
    category: 'Codex Special Rule',
    summary: 'Cannot perform Movement actions in Movement Phase and cannot declare Charges. Cannot Panic from losing combat and cannot perform Fall Back moves.',
  },
  'burrowed bio-form': {
    title: 'Burrowed Bio-Form',
    category: 'Codex Special Rule',
    summary: 'Cannot perform Movement actions in Movement Phase and cannot declare Charges. Cannot Panic from losing combat and cannot perform Fall Back moves.',
  },
  'red terror': {
    title: 'The Red Terror',
    category: 'Buyable Upgrade',
    summary: 'Ravener character upgrade (35 pts): M 6", WS 5, BS 3, S 5, T 5, W 4, A 5, I 5, Ld 8, Sv 5+. Gains Deep Strike, Swallow Whole, Terror from the Deep, Tunnelling Horror, Sprint (2), Fleet, Scout.',
  },
  'old one eye': {
    title: 'Old One Eye',
    category: 'Buyable Upgrade',
    summary: 'Legendary Carnifex character: M 8", WS 5, BS 3, S 6, T 7, W 5, A 5, I 4, Ld 8, Sv 2+. Monstrous Crushing Claws, Reaper Scythe, Armoured Shell. Has Hatred (Ultramarines), Alpha Creature, Hammer of Wrath (3), Regeneration.',
  },
  'deathleaper': {
    title: 'Deathleaper',
    category: 'Buyable Upgrade',
    summary: 'Legendary Lictor character: M 6", WS 6, BS 5, S 6, T 5, W 3, A 3, I 6, Ld 9, Sv 5+. Infiltrate, Outflank, Fear (2), Hatred (Infantry), Preferred Enemy (Infantry), Pheromone Trail, Chameleonic, and Invisible Stalker Warlord Trait.',
  },
  'the doom of malan\'tai': {
    title: 'The Doom of Malan\'tai',
    category: 'Buyable Upgrade',
    summary: 'Legendary Zoanthrope character: M 6", WS 5, BS 6, S 5, T 5, W 3, A 3, I 5, Ld 10, Sv 5+. Psyker (2), Hyper Warp Field (3++), Spirit Leech, Warp Siphon, Warp Blast, and Psychic Absorption Warlord Trait.',
  },
  'doom of malan\'tai': {
    title: 'The Doom of Malan\'tai',
    category: 'Buyable Upgrade',
    summary: 'Legendary Zoanthrope character: M 6", WS 5, BS 6, S 5, T 5, W 3, A 3, I 5, Ld 10, Sv 5+. Psyker (2), Hyper Warp Field (3++), Spirit Leech, Warp Siphon, Warp Blast, and Psychic Absorption Warlord Trait.',
  },
  'doom of malantai': {
    title: 'The Doom of Malan\'tai',
    category: 'Buyable Upgrade',
    summary: 'Legendary Zoanthrope character: M 6", WS 5, BS 6, S 5, T 5, W 3, A 3, I 5, Ld 10, Sv 5+. Psyker (2), Hyper Warp Field (3++), Spirit Leech, Warp Siphon, Warp Blast, and Psychic Absorption Warlord Trait.',
  },
  'psychic barrier': {
    title: 'Psychic Barrier',
    category: 'Codex Special Rule',
    summary: 'This unit has a 4+ Invulnerable save.',
  },
  'bio titan leader': {
    title: 'Bio Titan Leader',
    category: 'Codex Special Rule',
    summary: 'Friendly Tyranid Behemoth Monsters within 12” of this unit can re-roll hit rolls of a 1.',
  },
  'sonic screech': {
    title: 'Sonic Screech',
    category: 'Codex Special Rule',
    summary: 'At start of Fight Sequence, roll D6. On a 3+, all enemy units in the combat are reduced to Initiative 1.',
  },
  'strangleweb': {
    title: 'Strangleweb',
    category: 'Weapon Profile',
    summary: 'Assault 1 | Range: 24" | Str: 2 | AP: - | Rules: Pinning.',
  },
  'stranglewebs': {
    title: 'Stranglewebs',
    category: 'Weapon Profile',
    summary: 'Assault 1 | Range: 24" | Str: 2 | AP: - | Rules: Pinning.',
  },
  'spinefist': {
    title: 'Spine Fists',
    category: 'Weapon Profile',
    summary: 'Pistol X | Range: 12" | Str: 3 | AP: - | Rules: Spine Launcher (attacks equal to model\'s Attacks (A) characteristic).',
  },
  'spine fists': {
    title: 'Spine Fists',
    category: 'Weapon Profile',
    summary: 'Pistol X | Range: 12" | Str: 3 | AP: - | Rules: Spine Launcher (attacks equal to model\'s Attacks (A) characteristic).',
  },
  'spine launcher': {
    title: 'Spine Launcher',
    category: 'Weapon Profile',
    summary: 'The number of attacks this weapon has under X is equal to the Attack (A) characteristic of the equipped model.',
  },
  'toxic spike': {
    title: 'Toxin Spike',
    category: 'Weapon Profile',
    summary: 'Melee | Range: Melee | Str: 1 | AP: 6 | Rules: Poison (2+), Tail Weapon.',
  },
  'toxin spike': {
    title: 'Toxin Spike',
    category: 'Weapon Profile',
    summary: 'Melee | Range: Melee | Str: 1 | AP: 6 | Rules: Poison (2+), Tail Weapon.',
  },
  'let the galaxy burn': {
    title: 'Let the Galaxy Burn',
    category: 'Codex Special Rule',
    summary: '+1 to charge roll against charge target for each condition met (Pinned, Blind, Concussive, Falling Back, lower Ld, outnumbering) up to max +4.',
  },
  'lord of damnation': {
    title: 'Lord of Damnation',
    category: 'Codex Special Rule',
    summary: 'Limit: 1 per army. If included in your army, this model must be your Warlord.',
  },
  'greater daemon': {
    title: 'Greater Daemon',
    category: 'Codex Special Rule',
    summary: 'Confers a 4+ Invulnerable save and Battle-Hardened special rule.',
  },
  'daemonic instability': {
    title: 'Daemonic Instability',
    category: 'Codex Special Rule',
    summary: 'When failing a Panic test, suffers D3 wounds with no saves or mitigation rolls allowed instead of Falling Back, then continues as normal.',
  },
  'warp surge': {
    title: 'Warp Surge',
    category: 'Codex Special Rule',
    summary: 'Roll 2D6 at start of each Battle round on Warp Surge table. If Greater Daemon present, can modify roll by 1.',
  },
  'human shields': {
    title: 'Human Shields',
    category: 'Codex Special Rule',
    summary: 'When a friendly non-Knight/Titan R&H unit within 6" would suffer a wound, roll D6: on 6+ (5+ if 11+ models) allocate wound to this unit instead (no saves/FnP allowed).',
  },
  'ion shield': {
    title: 'Ion Shield',
    category: 'Codex Special Rule',
    summary: '4+ Invulnerable save against all Shooting attacks resolved against Front Armour. Unlocks Rotate Ion Shields Reaction.',
  },
  'dark overlord': {
    title: 'Dark Overlord',
    category: 'Codex Special Rule',
    summary: 'A model with this special rule included in your army must be your Warlord.',
  },
  'chaos boons': {
    title: 'Chaos Boons',
    category: 'Codex Special Rule',
    summary: 'At start of each Battle Round, select 1 CSM unit to roll 2D6 on Chaos Boon table for permanent stat/rule bonuses.',
  },
  'squad tactics': {
    title: 'Squad Tactics',
    category: 'Codex Special Rule',
    summary: 'Traitor Command units choose 1 tactic each turn: Las Overcharge, Grenade Volley, Breaching Move, Bayonet Wall, or Suppressive Fire.',
  },
  'mark of chaos undivided': {
    title: 'Mark of Chaos Undivided',
    category: 'Wargear & Armour',
    summary: 'Gains Undivided keyword, Fear (1). On failed Panic, takes D3 wounds instead of falling back. Unlocks psychic lores.',
  },
  'mark of khorne': {
    title: 'Mark of Khorne',
    category: 'Wargear & Armour',
    summary: 'Gains Khorne keyword, Furious Charge (+1 Attack if already had). Psykers cannot take.',
  },
  'mark of nurgle': {
    title: 'Mark of Nurgle',
    category: 'Wargear & Armour',
    summary: 'Gains Nurgle keyword, Feel no Pain (5+) or Heavy Cover if no Wounds characteristic.',
  },
  'mark of slaanesh': {
    title: 'Mark of Slaanesh',
    category: 'Wargear & Armour',
    summary: 'Gains Slaanesh keyword, +1 Initiative, and Sudden Strike.',
  },
  'mark of tzeentch': {
    title: 'Mark of Tzeentch',
    category: 'Wargear & Armour',
    summary: 'Gains Tzeentch keyword, +1 to Invulnerable save (or 6++ if none), re-roll 1 dice on Psychic Tests.',
  },
  'sky predator': {
    title: 'Sky Predator',
    category: 'Codex Special Rule',
    summary: 'When making shooting attacks against Aircraft or Flying models, this model may re-roll failed hit rolls of 1 and ignores penalties for targeting airborne units.',
  },
  'air superiority craft': {
    title: 'Air Superiority craft',
    category: 'Codex Special Rule',
    summary: 'This aircraft gains +1 to its Ballistic Skill (BS) characteristic when targeting other Aircraft or Fly units in the Shooting Phase.',
  },
  'warp flame assault': {
    title: 'Warp Flame Assault',
    category: 'Codex Special Rule',
    summary: 'When this unit arrives via Deep Strike, every enemy unit within 6" suffers D3 Strength 4, AP5 hits with the Blind and Soul Blaze special rules.',
  },
  'aura of chaos': {
    title: 'Aura of Chaos',
    category: 'Codex Special Rule',
    summary: 'Friendly Chaos models within 12” gain a 6+ Invulnerable save.',
  },
  'gun fighter': {
    title: 'Gun Fighter',
    category: 'Codex Special Rule',
    summary: 'This model may fire all Pistol weapons it is equipped with in each of its Shooting Phases, including in Overwatch and reactions.',
  },
  'escape': {
    title: 'Escape',
    category: 'Codex Special Rule',
    summary: 'If this model would be slain or captured, roll a D6. On a 2+, remove the model from play and place it in Reserves instead. It awards no victory points.',
  },
  'mysterious protection': {
    title: 'Mysterious Protection',
    category: 'Codex Special Rule',
    summary: 'This model has a 4+ Invulnerable save and any wound rolls made against it of 1-3 always fail regardless of Strength.',
  },
  'rogue agent': {
    title: 'Rogue Agent',
    category: 'Codex Special Rule',
    summary: 'This model may never be the army Warlord and cannot be joined by friendly models, nor can it join other units.',
  },
  'reliable machine spirit': {
    title: 'Reliable Machine Spirit',
    category: 'Codex Special Rule',
    summary: 'This vehicle may fire 1 additional weapon at its full Ballistic Skill even if it moved at Cruising Speed, or fire 1 weapon as a Snap Shot if it moved Flat Out.',
  },
  'heat blast': {
    title: 'Heat Blast',
    category: 'Codex Special Rule',
    summary: 'When this vehicle lands via Deep Strike, all units within 6" suffer D6 Strength 6, AP4 hits.',
  },
  'dreadclaw drop pod assault': {
    title: 'Dreadclaw Drop Pod Assault',
    category: 'Codex Special Rule',
    summary: 'This vehicle must begin the game in Reserves and always arrives on Turn 1 via Deep Strike without scattering.',
  },
  'assault claw drop pod assault': {
    title: 'Assault Claw Drop Pod Assault',
    category: 'Codex Special Rule',
    summary: 'This super-heavy drop pod arrives on Turn 1 via Deep Strike without scattering and may disembark its passengers immediately into combat.',
  },
  'master churgen': {
    title: 'Master Churgen',
    category: 'Codex Special Rule',
    summary: 'Fabius Bile may re-roll Feel No Pain and Regeneration rolls of 1 for himself and any attached unit.',
  },
  'renegade master': {
    title: 'Renegade Master',
    category: 'Codex Special Rule',
    summary: 'You may include 1 unit of Cultist Mob per 1,000pts from Codex - Renegades & Heretics in your army if it includes Huron Blackheart.',
  },
  'master of fleets': {
    title: 'Master of Fleets',
    category: 'Codex Special Rule',
    summary: 'If this unit includes Captain Sargotta, all units in your army may re-roll the dice roll for Outflank and Deep Strike rolls while the model is alive and on the battlefield.',
  },
  'grim headsmen': {
    title: 'Grim Headsmen',
    category: 'Codex Special Rule',
    summary: 'If this unit includes Katar Garrix, the unit always counts as scoring 3 additional Wounds for the purpose of determining who won combat while the model is alive and on the battlefield.',
  },
  'the soul eater': {
    title: 'The Soul Eater',
    category: 'Codex Special Rule',
    summary: 'If this unit includes Garlon the Soul Eater, it gains the Psyker (2) special rule while the model is alive and on the battlefield. The unit is considered to have the Mark of Chaos Undivided for purpose of purchasing Psychic Powers.',
  },
  'war master of chaos': {
    title: 'War Master of Chaos',
    category: 'Codex Special Rule',
    summary: 'All friendly Chaos Space Marines which can draw visibility to this model may re-roll Pinning and Panic tests.',
  },
  'the bringers of despair': {
    title: 'The Bringers of Despair',
    category: 'Codex Special Rule',
    summary: 'If Abaddon is in your army, you can select 1 unit of Chosen in your army with the Terminator Keyword to be the Bringers of Despair. That unit gains +1 to their Weapon Skill (WS) and Leadership (LD) characteristics and does not take up a Force Organization Slot.',
  },
  'siege attacker': {
    title: 'Siege Attacker',
    category: 'Codex Special Rule',
    summary: 'This unit re-rolls failed Armour Penetration rolls against Buildings, Fortifications, and stationary Vehicles, and deals +1 damage on penetrating hits.',
  },
  'locus of khorne': {
    title: 'Locus of Khorne',
    category: 'Codex Special Rule',
    summary: 'Friendly Khorne Daemon units within 6" gain the Hatred special rule and add +1 to charge rolls.',
  },
  'locus of nurgle': {
    title: 'Locus of Nurgle',
    category: 'Codex Special Rule',
    summary: 'Friendly Nurgle Daemon units within 6" improve their Feel No Pain roll by 1 (to a maximum of 4+).',
  },
  'locus of slaanesh': {
    title: 'Locus of Slaanesh',
    category: 'Codex Special Rule',
    summary: 'Friendly Slaanesh Daemon units within 6" gain the Fleet and Swift Strike special rules.',
  },
  'locus of tzeentch': {
    title: 'Locus of Tzeentch',
    category: 'Codex Special Rule',
    summary: 'Friendly Tzeentch Daemon units within 6" may re-roll failed psychic tests and improve Invulnerable saves against ranged attacks by 1 (to a max of 3+).',
  },
  'fanged maw': {
    title: 'Fanged Maw',
    category: 'Codex Special Rule',
    summary: 'In combat, Rotigus can make 2 additional attacks at Initiative 1 with Strength User, AP2, Poison (3+).',
  },
  'foresight': {
    title: 'Foresight',
    category: 'Codex Special Rule',
    summary: 'Kairos Fateweaver allows you to re-roll one single D6 roll per turn (including Seize the Initiative, Reserves, or saves).',
  },
  'shadow form': {
    title: 'Shadow Form',
    category: 'Codex Special Rule',
    summary: 'Be\'lakor always benefits from a 4+ Cover save, which cannot be ignored by weapons with Ignores Cover.',
  },
  'prince of the ruinstorm': {
    title: 'Prince of the Ruinstorm',
    category: 'Codex Special Rule',
    summary: 'Enemy units within 12" of Samus suffer -1 to their Leadership and Fear tests against Samus are made at -2.',
  },
  'tide of flesh': {
    title: 'Tide of Flesh',
    category: 'Codex Special Rule',
    summary: 'Cor\'bax Utterblight gains +1 Attack for every 5 enemy models within 6" in combat (to a maximum of +4 Attacks).',
  },
  'tally of pestilence': {
    title: 'Tally of Pestilence',
    category: 'Codex Special Rule / Warlord Trait',
    summary: 'Epidemius keeps a tally of enemy units destroyed. At 2+: +1 Toughness to Nurgle Daemons; at 4+: +1 Strength; at 6+: Poison (2+) on all Nurgle weapons. When Epidemius is Warlord, tally gains +1 extra tier count per unit killed within 12".',
  },
  'graceful acrobatics': {
    title: 'Graceful Acrobatics',
    category: 'Codex Special Rule',
    summary: 'The Masque of Slaanesh has a 3+ Invulnerable save against melee attacks and can fall back from combat automatically at the end of any fight phase.',
  },
  'the master of illusions': {
    title: 'The Master of Illusions',
    category: 'Codex Special Rule',
    summary: 'Enemy units shooting at The Changeling must pass a Leadership test or shoot at another target or Snap Fire.',
  },
  'splitting horrors': {
    title: 'Splitting Horrors',
    category: 'Codex Special Rule',
    summary: 'When a Pink Horror model is slain, roll a D6. On a 4+, place 2 Blue Horrors in the unit.',
  },
  'swallow energy': {
    title: 'Swallow Energy',
    category: 'Codex Special Rule',
    summary: 'Whenever an enemy psyker within 12" manifests a psychic power or suffers Perils of the Warp, this model gains +1 Wound (up to its starting maximum).',
  },
  'gift of power': {
    title: 'Gift of Power',
    category: 'Codex Special Rule',
    summary: 'Friendly Slaanesh and Tzeentch psykers within 9" add +1 to their psychic test rolls.',
  },
  'roar of hunter': {
    title: 'Roar of Hunter',
    category: 'Codex Special Rule',
    summary: 'Once per battle, Karanak can roar: all enemy units within 18" must immediately take a Pinning test at -2 Leadership.',
  },
  'slime trail of nurgle': {
    title: 'Slime Trail of Nurgle',
    category: 'Codex Special Rule',
    summary: 'Enemy units charging this model or moving within 3" treat all terrain as Dangerous Terrain and do not gain bonus attacks from charging.',
  },
  'gardner of nurgle': {
    title: 'Gardner of Nurgle',
    category: 'Codex Special Rule',
    summary: 'Horticulous Slimux can plant a Feculent Gnarlmawe within 6" during deployment or movement, granting friendly Nurgle Daemons 5+ Cover and +1 Attack.',
  },
  'arcane magic unleashed': {
    title: 'Arcane Magic Unleashed',
    category: 'Codex Special Rule',
    summary: 'The Blue Scribes can generate 1 random Psychic Power from any psychic discipline at the start of each of their Psychic Phases.',
  },
  'soporific musk': {
    title: 'Soporific Musk',
    category: 'Codex Special Rule',
    summary: 'Enemy models in engagement range suffer -1 to their Attacks characteristic (to a minimum of 1) and -1 to Initiative.',
  },
  'exalted chariot': {
    title: 'Exalted Chariot',
    category: 'Codex Special Rule',
    summary: 'This chariot inflicts D6+3 Hammer of Wrath attacks at Strength 5 AP- upon a successful charge.',
  },
  'focal point': {
    title: 'Focal Point',
    category: 'Codex Special Rule',
    summary: 'Friendly Daemon units within 12" of the Nexus of Power improve their Invulnerable save by 1 (to a max of 4+) and re-roll 1s on Warp Surge rolls.',
  },
  'overburdened engine': {
    title: 'Overburdened Engine',
    category: 'Codex Special Rule',
    summary: 'When this unit suffers a Crew Injured result, instead of halving this model\'s Movement (M) characteristic, it is instead reduced to 2”.',
  },
  'mind control': {
    title: 'Mind Control',
    category: 'Codex Special Rule',
    summary: 'At the start of the Shooting Phase, target 1 enemy model within 18". The target must pass a Leadership test or the Enslaver player may immediately shoot or fight with that model as if it were friendly.',
  },
  'levitation': {
    title: 'Levitation',
    category: 'Codex Special Rule',
    summary: 'This unit ignores all difficult and dangerous terrain and cannot be slowed by obstacles or walls lower than 3".',
  },
  'locus of entropy': {
    title: 'Locus of Entropy',
    category: 'Codex Special Rule',
    summary: 'Enemy units within 6" of this model suffer -1 to their Armour saves (to a minimum of 6+).',
  },
  'symbol of the cult': {
    title: 'Symbol of the Cult',
    category: 'Codex Special Rule',
    summary: 'Friendly Renegades & Heretics units within 12" may use this model\'s Leadership characteristic and re-roll failed Panic tests.',
  },
  'scrap code': {
    title: 'Scrap Code',
    category: 'Codex Special Rule',
    summary: 'In the Shooting Phase, target 1 enemy vehicle or walker within 18". On a 4+, the vehicle is Stunned and cannot fire any weapons until the end of its next turn.',
  },
  'disciplined commander': {
    title: 'Disciplined Commander',
    category: 'Codex Special Rule',
    summary: 'During deployment, you may select a single friendly unit to gain the Scout or Outflank special rules.',
  },
  'the blood armour': {
    title: 'The Blood Armour',
    category: 'Wargear & Armour',
    summary: 'This wargear grants a 2+ Armour save. Enemy units which make attacks against this unit in the Combat Phase while it is not attached to a friendly unit gain the Gets Hot! special rule on all Melee weapons they are equipped with.',
  },
  'plague furnace': {
    title: 'Plague Furnace',
    category: 'Codex Special Rule',
    summary: 'Any model that begins or ends its move within 3" of this vehicle suffers a Strength 4 AP5 hit with Poison (4+).',
  },
  'abominable outcasts': {
    title: 'Abominable Outcasts',
    category: 'Codex Special Rule',
    summary: 'This unit cannot be joined by any Character models that are not also Accursed Cultists.',
  },
  'mutant rabble': {
    title: 'Mutant Rabble',
    category: 'Codex Special Rule',
    summary: 'This unit regains D3 slain Mutants at the start of each of your Movement Phases if it contains at least 1 Torment model.',
  },
  'mindless': {
    title: 'Mindless',
    category: 'Codex Special Rule',
    summary: 'This unit automatically passes all Pinning tests. When this unit fails a Panic test, it takes D3 automatic wounds instead of performing a Fall Back move. Saves may be made as normal against these wounds.',
  },
  'infectious': {
    title: 'Infectious',
    category: 'Codex Special Rule',
    summary: 'All Melee weapons this unit is equipped with gain the Poison (4+) special rule.',
  },
  'putrid explosion': {
    title: 'Putrid Explosion',
    category: 'Codex Special Rule',
    summary: 'When a Plague Ogryn model in this unit is slain and removed from play in any phase, all units within 6” that do not have the Nurgle Keyword take D6+2 Strength 5 automatic hits resolved at AP-.',
  },
  'gory demise': {
    title: 'Gory Demise',
    category: 'Codex Special Rule',
    summary: 'When a model with this special rule is slain in the combat phase and removed from play, enemy units within 3” take 2 Strength 5, AP5 automatic hits. Wound rolls and save rolls are made as normal.',
  },
  'extreme mutations': {
    title: 'Extreme Mutations',
    category: 'Codex Special Rule',
    summary: 'At the start of the battle, roll D3: 1: Crushing (5+) on mutations; 2: 3+ Armor save; 3: Fly.',
  },
  'daemonic lightning rod': {
    title: 'Daemonic Lightning Rod',
    category: 'Codex Special Rule',
    summary: 'When a model in this unit is slain as a result of Perils of the Warp, before removing the model, summon 1 Herald of Nurgle, Khorne, Slaanesh or Tzeentch within 3”.',
  },
  'unsanctioned': {
    title: 'Unsanctioned',
    category: 'Codex Special Rule',
    summary: 'This unit always suffers a Perils of the Warp result on any result of a doubles when attempting to cast Psychic Powers or Psychic Weapons.',
  },
  'cabal': {
    title: 'Cabal',
    category: 'Codex Special Rule',
    summary: 'If this unit includes more than 1 model, it may be deployed as a single unit or each model in the unit may be treated as a separate unit for the rest of the game with the Character special rule.',
  },
  'sword masters': {
    title: 'Sword Masters',
    category: 'Codex Special Rule',
    summary: 'A unit with this special rule gains the Parry special rule on all Melee weapons it is equipped with.',
  },
  'execution': {
    title: 'Execution',
    category: 'Codex Special Rule',
    summary: 'When any attached unit would fail a Pinning or Panic test, you can opt to slay 1 friendly model from the attached unit. That unit is considered to have passed the test.',
  },
  'morale officer': {
    title: 'Morale Officer',
    category: 'Codex Special Rule',
    summary: 'This unit and any attached unit have the Stubborn special rule and count as scoring 1 additional wound in the Combat Phase when determining who won combat.',
  },
  'ogryn muscle': {
    title: 'Ogryn Muscle',
    category: 'Codex Special Rule',
    summary: 'The unit gains Bulky (4), Relentless, Hammer of Wrath (1), Frenzy, and Feel no Pain (6+) while it includes an Ogryn Muscle model.',
  },
  'gore tanks': {
    title: 'Gore Tanks',
    category: 'Codex Special Rule',
    summary: 'In combat, select: +1 Attack until end of phase, or once per game summon 1 unit of Bloodletters within 8” into combat (and the Gore Monger unit is slain).',
  },
  'skewered': {
    title: 'Skewered',
    category: 'Weapon Special Rule',
    summary: 'After resolving a shooting attack, the bearer may move D6” towards the target (may enter Engagement Range). Monsters, Walkers, Automata, Knights, and Titans wounded by it cannot make Retreat moves in their next Movement Phase.',
  },
  'field piece': {
    title: 'Field Piece',
    category: 'Codex Special Rule',
    summary: 'This unit may only embark on the Centaur Light Carrier and may only do so if the unit size is 1 model.',
  },
  'lasgun array': {
    title: 'Lasgun Array',
    category: 'Codex Special Rule',
    summary: 'If this unit is transporting Embarked models, it may make an additional 6 Attacks in the Combat Phase at its normal initiative with its Cult Crew Weapons.',
  },
  'infernal knight': {
    title: 'Infernal Knight',
    category: 'Codex Special Rule',
    summary: 'This unit may be taken as the only option in an Allied Detachment and fills all requirements of the Allied Detachment Force Organization Chart.',
  },
  'icarus defences': {
    title: 'Icarus Defences',
    category: 'Codex Special Rule',
    summary: 'Any Linked Autocannon or Linked Lascannon that the Bastion is equipped with gains the Skyfire special rule.',
  },
  'scrap code roar': {
    title: 'Scrap Code Roar',
    category: 'Codex Special Rule',
    summary: 'Enemy vehicles and automata within 12" of Vashtorr suffer -1 to their Ballistic Skill and cannot fire Defensive Weapons.',
  },
  // Grenades & Infantry Defensive Gear
  'frag grenades': {
    title: 'Frag Grenades',
    category: 'Wargear & Armour',
    summary: 'Grenade 1, Range 12", Str 3, AP 6, Blast (Small). Assaulting models strike at normal Initiative instead of I1 when charging through cover.',
  },
  'frag grenade': {
    title: 'Frag Grenades',
    category: 'Wargear & Armour',
    summary: 'Grenade 1, Range 12", Str 3, AP 6, Blast (Small). Assaulting models strike at normal Initiative instead of I1 when charging through cover.',
  },
  'krak grenades': {
    title: 'Krak Grenades',
    category: 'Wargear & Armour',
    summary: 'Grenade 1, Range 12", Str 6, AP 3. Concentrated anti-armour demolition charges.',
  },
  'krak grenade': {
    title: 'Krak Grenades',
    category: 'Wargear & Armour',
    summary: 'Grenade 1, Range 12", Str 6, AP 3. Concentrated anti-armour demolition charges.',
  },
  'melta bomb': {
    title: 'Melta Bomb',
    category: 'Wargear & Armour',
    summary: 'Grenade 1, Range 4", Str 8, AP 1, Melta, Armourbane. High-yield thermal demolition charge.',
  },
  'melta bombs': {
    title: 'Melta Bombs',
    category: 'Wargear & Armour',
    summary: 'Grenade 1, Range 4", Str 8, AP 1, Melta, Armourbane. High-yield thermal demolition charge.',
  },
  'indomitus terminator armour': {
    title: 'Indomitus Terminator Armour',
    category: 'Wargear & Armour',
    summary: 'Heavy Tactical Dreadnought armour conferring a 2+ Armour Save, 5+ Invulnerable save, Relentless, and Bulky (2).',
  },
  'dreadnought plate': {
    title: 'Dreadnought Plate',
    category: 'Wargear & Armour',
    summary: 'Ancient mechanised warsuit sarcophagus plating providing heavy armoured protection and damage resilience.',
  },
  'atomantic shielding': {
    title: 'Atomantic Shielding',
    category: 'Wargear & Armour',
    summary: 'Confers a 5+ Invulnerable save. When destroyed and exploding, increases explosion blast radius by +2".',
  },
  'void shields': {
    title: 'Void Shields',
    category: 'Wargear & Armour',
    summary: 'Energy barrier absorbing incoming ranged hits (AV12). Each glance or penetrating hit collapses 1 shield.',
  },
  'search lights': {
    title: 'Search Lights',
    category: 'Wargear & Armour',
    summary: 'Equipped vehicle gains Night Vision. In Shooting Phase, can illuminate target unit removing benefits of Night Fighting.',
  },
  'searchlight': {
    title: 'Searchlight',
    category: 'Wargear & Armour',
    summary: 'Equipped vehicle gains Night Vision. In Shooting Phase, can illuminate target unit removing benefits of Night Fighting.',
  },
  'smoke launcher': {
    title: 'Smoke Launchers',
    category: 'Wargear & Armour',
    summary: 'Can pop smoke instead of Overwatching, conferring Shrouded (5+) until start of next player turn.',
  },
  'smoke launchers': {
    title: 'Smoke Launchers',
    category: 'Wargear & Armour',
    summary: 'Can pop smoke instead of Overwatching, conferring Shrouded (5+) until start of next player turn.',
  },
  'chemical rebreathers': {
    title: 'Chemical Rebreathers',
    category: 'Wargear & Armour',
    summary: 'Sealed respiratory system granting immunity to Gas and Poison effects, and re-rolling failed Toughness tests against environmental hazards.',
  },
  'voltaghiest field': {
    title: 'Voltaghiest Field',
    category: 'Wargear & Armour',
    summary: 'Confers a 5+ Invulnerable save and Hammer of Wrath (1). First time unit wins Combat, Invulnerable save increases to 4+.',
  },
  'disc of tzeentch': {
    title: 'Disc of Tzeentch',
    category: 'Wargear & Armour',
    summary: 'Daemon mount conferring Movement 12", Fly, Hammer of Wrath (1), and +1 Attack.',
  },
  'hamadrya': {
    title: 'Hamadrya',
    category: 'Wargear & Armour',
    summary: 'Familiar: When an enemy Psyker within 24" tests, pick 1 die rolled for their Psychic Test to be re-rolled.',
  },
  'shining aegis': {
    title: 'Shining Aegis',
    category: 'Wargear & Armour',
    summary: 'Unit gains a 4+ Armour save and enemy units suffer -1 to hit this unit in the Shooting Phase.',
  },
  'cloak of constrictions': {
    title: 'Cloak of Constrictions',
    category: 'Wargear & Armour',
    summary: 'At Initiative step 9 of Combat Phase, choose an enemy unit in base contact: it suffers -1 to its Initiative characteristic for the phase.',
  },
  'sinistrious hand': {
    title: 'Sinistrious Hand',
    category: 'Wargear & Armour',
    summary: 'If attacks made by this model slay an enemy model in Combat, this unit heals 1 wound at the end of the phase.',
  },
  'icon of corruption': {
    title: 'Icon of Corruption',
    category: 'Wargear & Armour',
    summary: 'Friendly Renegades & Heretics units within 12" re-roll Pinning and Panic tests, and score +1 wound for combat resolution.',
  },
  // Special Rules & Codex Abilities
  'firing points': {
    title: 'Firing Points (X)',
    category: 'Universal Special Rule',
    summary: 'Up to X models embarked in this transport vehicle may shoot their weapons from inside the vehicle.',
  },
  'machine spirit': {
    title: 'Machine Spirit',
    category: 'Universal Special Rule',
    summary: 'This vehicle may always set to Overwatch even if it shot in the Shooting phase, firing one equipped weapon.',
  },
  'chaos allegiance: khorne': {
    title: 'Chaos Allegiance: Khorne',
    category: 'Codex Special Rule',
    summary: 'Gains Khorne keyword, Furious Charge, and +1 Attack on turns the unit charges.',
  },
  'chaos allegiance: nurgle': {
    title: 'Chaos Allegiance: Nurgle',
    category: 'Codex Special Rule',
    summary: 'Gains Nurgle keyword and Feel no Pain (5+).',
  },
  'chaos allegiance: tzeentch': {
    title: 'Chaos Allegiance: Tzeentch',
    category: 'Codex Special Rule',
    summary: 'Gains Tzeentch keyword and a 6+ Invulnerable save (or +1 to existing Invulnerable save, max 3+).',
  },
  'chaos allegiance: slaanesh': {
    title: 'Chaos Allegiance: Slaanesh',
    category: 'Codex Special Rule',
    summary: 'Gains Slaanesh keyword, +1 Initiative, and Sudden Strike.',
  },
  'path of ascension': {
    title: 'Path of Ascension',
    category: 'Codex Special Rule',
    summary: 'Once per game, if this model slays the enemy Warlord, replace this model with a Daemon Prince.',
  },
  'corrupted blood': {
    title: 'Corrupted Blood',
    category: 'Codex Special Rule',
    summary: 'When slain, before removal, all enemy units in base contact suffer hits equal to Wounds + 3 at Strength equal to model Toughness, AP6.',
  },
  'breach the veil': {
    title: 'Breach the Veil',
    category: 'Codex Special Rule',
    summary: 'Psychic Power: Tear the boundary of reality to bolster friendly Psykers or curse enemy forces with warp energy.',
  },
  'dark rebirth': {
    title: 'Dark Rebirth',
    category: 'Codex Special Rule',
    summary: 'When slain, roll D6. On 4+, restored to life with 1 wound remaining in base contact with friendly unit models.',
  },
  'blasphemous oracle': {
    title: 'Blasphemous Oracle',
    category: 'Buyable Upgrade',
    summary: 'Champion gains Priest (1) special rule while alive, inspiring cultists with dark sermons.',
  },
  'witch': {
    title: 'Witch',
    category: 'Buyable Upgrade',
    summary: 'Champion gains Psyker (1) and unit gains Psyker keyword while the Champion is alive.',
  },
  'techno-heretic': {
    title: 'Techno-Heretic',
    category: 'Buyable Upgrade',
    summary: 'Champion gains Battle Smith (1) special rule to repair daemon engines and vehicles while alive.',
  },
  'possessed champion': {
    title: 'Possessed Champion',
    category: 'Buyable Upgrade',
    summary: 'Champion gains +1 Strength, +1 Wounds, and the Daemon special rule.',
  },
  'infectious diseases': {
    title: 'Infectious Diseases',
    category: 'Buyable Upgrade',
    summary: 'Requires Mark of Nurgle: Enemy units in base contact suffer -1 to their Toughness (T) characteristic.',
  },
  'cocktail of excess': {
    title: 'Cocktail of Excess',
    category: 'Buyable Upgrade',
    summary: 'Requires Mark of Slaanesh: Unit gains the Sprint (1) and Sudden Strike (1) special rules.',
  },
  'cocktails of excess': {
    title: 'Cocktails of Excess',
    category: 'Buyable Upgrade',
    summary: 'Requires Mark of Slaanesh: Unit gains the Sprint (1) and Sudden Strike (1) special rules.',
  },
  'poison weapons': {
    title: 'Poison Weapons',
    category: 'Buyable Upgrade',
    summary: 'All melee weapons equipped by models in this unit gain the Poison (4+) special rule.',
  },
  'chaos hound': {
    title: 'Chaos Hound',
    category: 'Buyable Upgrade',
    summary: 'Adds a vicious warp beast companion: +2 Attacks in close combat and grants the Fleet special rule.',
  },
  'infravision goggles': {
    title: 'Infravision Goggles',
    category: 'Wargear & Armour',
    summary: 'Night-vision sensory optics granting the unit the Night Vision special rule.',
  },
  'gas bombs': {
    title: 'Gas Bombs',
    category: 'Wargear & Armour',
    summary: 'Toxic canisters: Grenade 1, Range 12", Str 3, AP 6, Blast (Small), Poison (4+).',
  },
  'hidden entrances': {
    title: 'Hidden Entrances',
    category: 'Buyable Upgrade',
    summary: 'Fortification secret tunnels: Embarked units may deploy or disembark from any terrain piece within 6" of the Bastion.',
  },
  'daemonic infusion': {
    title: 'Daemonic Infusion',
    category: 'Buyable Upgrade',
    summary: 'Possessed blades infuse weapons with unholy power, granting Rending (5+) and Daemonic attacks.',
  },
  'digital weapons': {
    title: 'Digital Weapons',
    category: 'Wargear & Armour',
    summary: 'Miniaturised finger-mounted weapons allowing the bearer to re-roll 1 failed wound roll in each Combat Phase.',
  },
  'banner of the apostate': {
    title: 'Banner of the Apostate',
    category: 'Wargear & Armour',
    summary: 'Heretical standard granting the unit Stubborn and re-rolling failed Panic tests within 12".',
  },
  'fire brand': {
    title: 'Fire Brand Cultist',
    category: 'Buyable Upgrade',
    summary: 'Upgrades a cultist into an ardent pyromaniac equipped with a Flamer.',
  },
  'fire brand cultist': {
    title: 'Fire Brand Cultist',
    category: 'Buyable Upgrade',
    summary: 'Upgrades a cultist into an ardent pyromaniac equipped with a Flamer.',
  },
  'cultist brute': {
    title: 'Cultist Brute',
    category: 'Buyable Upgrade',
    summary: 'Massive hulking cultist with +1 S, +1 T, +1 W, equipped with heavy improvised weaponry.',
  },
  'nightmare hulk': {
    title: 'Nightmare Hulk',
    category: 'Buyable Upgrade',
    summary: 'Mutated monstrosity with S: 5, T: 5, W: 4, A: 3, armed with brutal mutated claws.',
  },
  'plague swarm': {
    title: 'Plague Swarm',
    category: 'Buyable Upgrade',
    summary: 'Dense swarm of rot-flies and daemon gnats conferring Shrouded (5+) and Poison (5+) attacks.',
  },
  'beastman shaman': {
    title: 'Beastman Shaman',
    category: 'Buyable Upgrade',
    summary: 'Bray-shaman conferring Psyker (1) and access to psychic blessings for the herd.',
  },
  'rogue psyker': {
    title: 'Rogue Psyker',
    category: 'Buyable Upgrade',
    summary: 'Warp-touched mortal witch channeling uncontrolled psychic lightning and shields.',
  },
  'exalted daemon': {
    title: 'Exalted Daemon',
    category: 'Buyable Upgrade',
    summary: 'Greater Daemon ascension: +1 WS, +1 S, +1 T, +1 A, and +1 Ld.',
  },
  // Character Promotions
  'sorcerer lord': {
    title: 'Sorcerer Lord Upgrade',
    category: 'Buyable Upgrade',
    summary: 'Chaos Lord sorcery promotion: Gains Psyker (2), Force Weapon, and access to Chaos psychic disciplines.',
  },
  'master of possessions': {
    title: 'Master of Possessions Upgrade',
    category: 'Buyable Upgrade',
    summary: 'Daemon-whisperer promotion: Gains Psyker (2), Staff of Possession, and buffs friendly Daemonkin units.',
  },
  'lord discordant': {
    title: 'Lord Discordant Upgrade',
    category: 'Buyable Upgrade',
    summary: 'Daemon engine rider: Mounts a Helstalker with M: 12", T: 6, W: 8, A: 6, Chainglaive and Techno-virus Injector.',
  },
  'sorcerer': {
    title: 'Sorcerer Upgrade',
    category: 'Buyable Upgrade',
    summary: 'Champion sorcery promotion: Gains Psyker (1), Force Weapon, and access to Chaos psychic powers.',
  },
  'dark apostle': {
    title: 'Dark Apostle Upgrade',
    category: 'Buyable Upgrade',
    summary: 'Zealot priest: Gains Priest (1), Accursed Crozius, Demagogue aura (+1 Ld and Zealot to unit).',
  },
  'warp smith': {
    title: 'Warp Smith Upgrade',
    category: 'Buyable Upgrade',
    summary: 'Heretek master: Gains Battle Smith (2), Mechadendrite Harness, Flamer, Meltagun, and Power Axe.',
  },
  'master of executions': {
    title: 'Master of Executions Upgrade',
    category: 'Buyable Upgrade',
    summary: 'Head-hunter specialist: Equipped with Axe of Dismemberment, gains Murderous Strike and Trophy Taker.',
  },
  'hellbrute': {
    title: 'Hellbrute Upgrade',
    category: 'Buyable Upgrade',
    summary: 'Twisted dreadnought mutation: Gains Frenzy, Crazed, and Daemon Engine durability enhancements.',
  },
  'sloppity bilepiper': {
    title: 'Sloppity Bilepiper Upgrade',
    category: 'Buyable Upgrade',
    summary: 'Herald promotion: Equipped with Marotter (CCW), gains Crusader and Jolly Gutpipes aura, loses Psyker (1).',
  },
  'spoilpox scribbler': {
    title: 'Spoilpox Scribbler Upgrade',
    category: 'Buyable Upgrade',
    summary: 'Herald promotion: Equipped with Plaguespur Quill, gains Zealot and Disgusting Order aura, loses Psyker (1).',
  },
  'infernal enrapturess': {
    title: 'Infernal Enrapturess Upgrade',
    category: 'Buyable Upgrade',
    summary: 'Herald promotion: Equipped with Heartstring Lyre (Assault 3/Sonic weapon) and Harmonic Alignment aura.',
  },
  // Standard Rulebook Warlord Traits (Command Traits)
  'target priority': {
    title: 'Target Priority',
    category: 'Warlord Trait',
    summary: 'Command Trait: Friendly units within 12" of the Warlord re-roll To Hit rolls of 1 when shooting.',
  },
  'coordinated assault': {
    title: 'Coordinated Assault',
    category: 'Warlord Trait',
    summary: 'Command Trait: Friendly units within 12" of the Warlord add +1 to their Charge distance rolls.',
  },
  'lead by example': {
    title: 'Lead by Example',
    category: 'Warlord Trait',
    summary: "Command Trait: Friendly units within 12\" may use the Warlord's unmodified Leadership for Morale and Pinning tests.",
  },
  'commanding presence': {
    title: 'Commanding Presence',
    category: 'Warlord Trait',
    summary: 'Command Trait: The Warlord and all friendly units within 12" have the Stubborn special rule.',
  },
  'voice of command': {
    title: 'Voice of Command',
    category: 'Warlord Trait',
    summary: 'Command Trait: The Warlord and all friendly units within 12" cannot be Pinned and automatically pass Fear tests.',
  },
  'hold the line!': {
    title: 'Hold the Line!',
    category: 'Warlord Trait',
    summary: 'Command Trait: Friendly units within 12" of the Warlord gain the Counter-attack special rule.',
  },
  // Personal Traits
  'legendary fighter': {
    title: 'Legendary Fighter',
    category: 'Warlord Trait',
    summary: "Personal Trait: The Warlord's army earns 1 additional Victory Point for every enemy Character the Warlord slays in a challenge.",
  },
  'frightening presence': {
    title: 'Frightening Presence',
    category: 'Warlord Trait',
    summary: 'Personal Trait: The Warlord and their unit have the Fear special rule.',
  },
  'master of defence': {
    title: 'Master of Defence',
    category: 'Warlord Trait',
    summary: 'Personal Trait: The Warlord and their unit gain Counter-attack while within their own deployment zone.',
  },
  'mind of metal': {
    title: 'Mind of Metal',
    category: 'Warlord Trait',
    summary: 'Personal Trait: The Warlord has Feel No Pain (5+), or adds +1 to existing Feel No Pain rolls.',
  },
  'master of offence': {
    title: 'Master of Offence',
    category: 'Warlord Trait',
    summary: 'Personal Trait: The Warlord and their unit have the Furious Charge special rule.',
  },
  'champion of the gods': {
    title: 'Champion of the Gods',
    category: 'Warlord Trait',
    summary: 'Personal Trait: In challenges, the Warlord re-rolls failed To Wound rolls of 1.',
  },
  // Strategic Traits
  'master of ambush': {
    title: 'Master of Ambush',
    category: 'Warlord Trait',
    summary: 'Strategic Trait: The Warlord and up to 3 non-vehicle units in the army gain the Infiltrate special rule.',
  },
  'master of vanguard': {
    title: 'Master of Vanguard',
    category: 'Warlord Trait',
    summary: 'Strategic Trait: The Warlord and all friendly units add +1" to their Run and Charge moves.',
  },
  'master of the city': {
    title: 'Master of the City',
    category: 'Warlord Trait',
    summary: 'Strategic Trait: The Warlord and their unit have Move Through Cover (Ruins) and Stealth (Ruins).',
  },
  'nightfighter': {
    title: 'Nightfighter',
    category: 'Warlord Trait',
    summary: 'Strategic Trait: The Warlord and all friendly units have Night Vision. You can force Night Fighting on Turn 1.',
  },
  'master of maneuver': {
    title: 'Master of Maneuver',
    category: 'Warlord Trait',
    summary: 'Strategic Trait: The Warlord and friendly units within 12" may re-roll Run distance and Outflank arrival rolls.',
  },
  'divide and conquer': {
    title: 'Divide and Conquer',
    category: 'Warlord Trait',
    summary: 'Strategic Trait: If the enemy army contains reserves, you impose a -1 modifier to all enemy reserve rolls.',
  },
  'cryptek retinue': {
    title: 'Cryptek Retinue',
    category: 'Codex Special Rule',
    summary: 'If your army includes a Cryptek, you may include a unit with this special rule in your army without taking up a Force Organization slot.',
  },
  'lord of terror': {
    title: 'Lord of Terror',
    category: 'Warlord Trait',
    summary: 'Enemy units within 6" of the Warlord must roll an extra D6 and discard the lowest when taking Leadership, Pinning, and Fear tests.',
  },
  'veteran raider': {
    title: 'Veteran Raider',
    category: 'Warlord Trait',
    summary: 'Haarken Worldclaimer and any attached unit may Charge on the turn they arrive from Deep Strike without suffering Disordered Charge penalties.',
  },
  'lord of terror & veteran raider': {
    title: 'Warlord Traits: Lord of Terror & Veteran Raider',
    category: 'Warlord Trait',
    summary: 'Haarken Worldclaimer possesses both The Lord of Terror (imposing Leadership penalties within 6") and Veteran Raider.',
  },
  // Chaos Space Marines Legion Allegiances
  'black legion': {
    title: 'Allegiance: Black Legion',
    category: 'Allegiance Doctrine',
    summary: 'Black Crusaders: Gain Hatred (Imperium); units arriving via Deep Strike gain Linked on all shooting weapons until next turn. 10,000 Years of Hatred: Play +1 Battle Round vs Imperium; Abaddon must be Warlord if included.',
  },
  'red corsairs': {
    title: 'Allegiance: Red Corsairs',
    category: 'Allegiance Doctrine',
    summary: 'Piratical Raiders: Gain Sprint (1) (or +1 to existing Sprint). Tyrants of Badab: Cannot take Rapier Battery or Arquitor Bombards; Huron Blackheart must be Warlord if included.',
  },
  'creations of bile': {
    title: 'Allegiance: Creations of Bile',
    category: 'Allegiance Doctrine',
    summary: 'Genomic Perfection: Gain Hammer of Wrath (1) (or +1 to existing Hammer of Wrath). Faith is for fools: Cannot take Daemon units or Marks of Chaos; Fabius Bile must be Warlord if included.',
  },
  'word bearers': {
    title: 'Allegiance: Word Bearers',
    category: 'Allegiance Doctrine',
    summary: 'Warriors of Faith: Units add +1 to Leadership (max 10) and may re-roll failed Moral/Pinning tests if within 12" of a Priest. First in Devotion: Units must take a Mark of Chaos (or True Undivided) and gain access to Dark Apostle prayers and Word Bearers Rites/Relics.',
  },
  'iron warriors': {
    title: 'Allegiance: Iron Warriors',
    category: 'Allegiance Doctrine',
    summary: 'Iron Within, Iron Without: Units may re-roll 1 dice when taking Pinning Tests in the Shooting Phase and Vehicles/Artillery gain Siege Attackers. Abhor Mutation: Non-Psyker models may not purchase Marks of Chaos; Daemon units require Obliterator Cult or Engine Horde.',
  },
  'night lords': {
    title: 'Allegiance: Night Lords',
    category: 'Allegiance Doctrine',
    summary: 'In Midnight Clad: Units gain Fear (1) and Night Vision, imposing -1 Ld in combat if outnumbering targets. Marauding Cowards: Units suffer -1 Ld if outnumbered, may only purchase Undivided Marks, and gain Terror-focused Rites and Relics.',
  },
  'alpha legion': {
    title: 'Allegiance: Alpha Legion',
    category: 'Allegiance Doctrine',
    summary: 'We are Legion: Warlord Traits & Sabotage actions; Infantry may adapt tactics (Infiltrate/Scout/Counter-Attack). Shadow Operations: Army must contain more Infantry units than Vehicle units, cannot purchase Marks of Chaos, and unlocks Coils of the Hydra.',
  },
  'world eaters': {
    title: 'Allegiance: World Eaters',
    category: 'Allegiance Doctrine',
    summary: 'The Butchers Nails: Immune to Panic tests in Combat Phase; units gain Frenzy (+1 A, -1 WS) and Blood Hungry. Servants of Slaughter: All models must have Mark of Khorne (if eligible), Psykers cannot be fielded, and Warlords may buy a Secondary Warlord Trait (+15 pts).',
  },
  'death guard': {
    title: 'Allegiance: Death Guard',
    category: 'Allegiance Doctrine',
    summary: 'Inexorable: Units gain Relentless and Feel No Pain (5+) (or improve FNP) and suffer no negative Charge modifiers from terrain. Plague Fathers Chosen: Eligible models must take Mark of Nurgle; Bikes/Jetpacks/Jump Packs are restricted outside Daemon Engines.',
  },
  'thousand sons': {
    title: 'Allegiance: Thousand Sons',
    category: 'Allegiance Doctrine',
    summary: 'Brotherhood of Sorcerers: Psykers gain +1 Mastery or improved psychic tests and All is Dust (Automata/Rubricae durability). Servants of Fate: Eligible models must take Mark of Tzeentch and every Character must have the Psyker special rule.',
  },
  "emperor's children": {
    title: "Allegiance: Emperor's Children",
    category: 'Allegiance Doctrine',
    summary: 'Thrill Seekers: Units gain +1 Initiative (I) and Sudden Strike, and always fight in Challenge duels when available. Servants of Excess: Eligible models must take Mark of Slaanesh and gain access to Sonic Weaponry and Combat Drugs (Pleasurekin).',
  },
  // Supplement Unit, Weapon & Upgrade Special Rules
  'firing protocol': {
    title: 'Firing Protocols (X)',
    category: 'Universal Special Rule',
    summary: 'Model may fire up to X Ranged weapons per Shooting Phase instead of 1 (All = every equipped ranged weapon).',
  },
  'conversion': {
    title: 'Conversion',
    category: 'Weapon Special Rule',
    summary: 'Attacks gain increased Strength and AP potency at long range as the energy beam intensifies over distance.',
  },
  'large blast': {
    title: 'Blast (Large)',
    category: 'Weapon Special Rule',
    summary: 'Uses the Large 5" Blast template. Scatters D6" - BS on miss (min 0"). Models under template suffer hits.',
  },
  'distorted perfection': {
    title: 'Distorted Perfection',
    category: 'Weapon Special Rule',
    summary: 'Weapon fired at extreme sonic intensity; enhances hit/wound lethality with Slaaneshi perfection.',
  },
  'soulburn': {
    title: 'Soulburn',
    category: 'Weapon Special Rule',
    summary: 'In Shooting Phase, unit may pass a Psychic Test (instead of casting a power) to grant all Soulburn weapons Shred until end of phase.',
  },
  'inferno shells': {
    title: 'Inferno Shells',
    category: 'Weapon Special Rule',
    summary: 'In Shooting Phase, unit may pass a Psychic Test (instead of casting a power) to treat all Inferno Shells weapons as AP3 until the start of your next Shooting Phase.',
  },
  'master of damnation': {
    title: 'Master of Damnation',
    category: 'Codex Special Rule',
    summary: 'Daemon Primarch mastery: Supreme Chaos Warlord presence commanding Mortal and Daemonic warbands.',
  },
  'master of the living dead': {
    title: 'Master of the Living Dead',
    category: 'Codex Special Rule',
    summary: 'Typhus may include 1 Pox Walker unit from Codex Renegades & Heretics in the Primary Detachment without taking up a Force Organization slot.',
  },
  'necromantic power': {
    title: 'Necromantic Power',
    category: 'Psychic Power',
    summary: 'Cast in your Movement Phase: summons 1 unit of Pox Walkers from Codex Renegades & Heretics wholly within 12" of this unit.',
  },
  'shadow of death': {
    title: 'Shadow of Death',
    category: 'Codex Special Rule',
    summary: 'Once per game in your Movement Phase, Mortarion may be removed from the board and redeployed anywhere more than 9" from enemy models (cannot charge that turn).',
  },
  'host of plagues': {
    title: 'Host of Plagues',
    category: 'Codex Special Rule',
    summary: 'At the end of the Combat Phase, counts as having inflicted D3 additional wounds for determining Combat Resolution.',
  },
  'aura of entropy': {
    title: 'Aura of Entropy',
    category: 'Codex Special Rule',
    summary: 'All enemy units within 3" of this unit suffer -1 to their Armour Save (Sv) characteristic.',
  },
  'the auric hammer': {
    title: 'The Auric Hammer',
    category: 'Codex Special Rule',
    summary: 'At this model\'s Initiative step in Combat, may make a single Killing Blow (1 automatic hit & wound from Glory Aeterna treated as Instant Death).',
  },
  'perfect form': {
    title: 'Perfect Form',
    category: 'Codex Special Rule',
    summary: 'At Initiative Step 10, choose stance: The Perfect Guard (Feel No Pain 5+) or The Perfect Strike (Precision Hits on all Melee attacks).',
  },
  'trails of screaming fire': {
    title: 'Trails of Screaming Fire',
    category: 'Codex Special Rule',
    summary: 'When moving over an enemy unit in the Movement Phase, that enemy unit suffers 2D6 Strength 3 AP6 automatic hits.',
  },
  'excess of speed': {
    title: 'Excess of Speed',
    category: 'Codex Special Rule',
    summary: 'Must always attempt Hit & Run when locked in combat and can never Remain Stationary in the Movement Phase.',
  },
  'enthralling hypnosis': {
    title: 'Enthralling Hypnosis',
    category: 'Codex Special Rule',
    summary: 'At start of each Combat Phase in which Fulgrim is engaged, engaged enemy units must pass a Leadership Test or halve their Attacks (A) characteristic (min 1).',
  },
  'grand tyrant': {
    title: 'Grand Tyrant',
    category: 'Codex Special Rule',
    summary: 'This unit and any attached unit may re-roll 1 dice when making a Pinning Test in the Shooting Phase.',
  },
  'aegis defence line': {
    title: 'Aegis Defence Line',
    category: 'Codex Special Rule',
    summary: 'Linear fortified barricade granting Cover Saves to friendly Infantry models within base contact behind the wall.',
  },
  'blood hungry': {
    title: 'Blood Hungry',
    category: 'Codex Special Rule',
    summary: 'While a unit with this special rule is affected by the Frenzy special rule, it gains the Sprint (1) special rule.',
  },
  'the betrayer': {
    title: 'The Betrayer',
    category: 'Codex Special Rule',
    summary: 'When Kharn suffers a wound from Gets Hot!, that wound may be allocated to any friendly World Eaters unit within 3" with no saves allowed.',
  },
  'raving madmen': {
    title: 'Raving Madmen',
    category: 'Codex Special Rule',
    summary: 'Unit cannot make Reactions, gains Last Stand, +1 WS when attacking at its Initiative step, and during Combat takes unmitigable frenzy risk.',
  },
  'too angry to die': {
    title: 'Too Angry to Die',
    category: 'Codex Special Rule',
    summary: 'When this unit is slain and removed from play, select 1 enemy unit within 3" to suffer D6+4 Strength 5 AP3 automatic hits.',
  },
  'storming charge': {
    title: 'Storming Charge',
    category: 'Codex Special Rule',
    summary: 'This unit makes D3 additional Hammer of Wrath attacks at Initiative Step 10.',
  },
  'the red angel': {
    title: 'The Red Angel',
    category: 'Codex Special Rule',
    summary: 'Once per game, when Angron would be slain and removed from play, he instead remains in play with 3 Wounds remaining and ignores further wounds that Phase.',
  },
  'exalted eightbound': {
    title: 'Exalted Eightbound',
    category: 'Codex Special Rule',
    summary: 'Upgraded Eightbound unit gains the Battle-Hardened special rule and enhanced Daemonic armaments.',
  },
  'no survivors': {
    title: 'No Survivors',
    category: 'Codex Special Rule',
    summary: 'If not slain by the end of Battle Round 4, in Battle Round 5 this unit is treated as an enemy unit and placed under your opponent\'s control.',
  },
  'knowledge seeker': {
    title: 'Knowledge Seeker',
    category: 'Codex Special Rule',
    summary: 'Ahriman automatically knows all Psychic Powers from the Lore of Tzeentch.',
  },
  'firestorm of tzeentch': {
    title: 'Firestorm of Tzeentch',
    category: 'Codex Special Rule',
    summary: 'Each time this unit passes a Psychic Test, all enemy units within 12" take D6 Strength 5 AP4 automatic hits.',
  },
  'all is dust': {
    title: 'All is Dust',
    category: 'Codex Special Rule',
    summary: 'Ignores Automata/slow targeting restrictions while Aspiring Sorcerer lives or Thousand Sons Character is attached; may only cast powers as specified.',
  },
  'runes of obfuscation': {
    title: 'Runes of Obfuscation',
    category: 'Codex Special Rule',
    summary: 'If this unit is not joined by a Character during deployment, it gains the Infiltrate special rule.',
  },
  'psi-control matrix': {
    title: 'Psi-Control Matrix',
    category: 'Codex Special Rule',
    summary: 'A friendly Thousand Sons Psyker in Shooting/Charge phase may forfeit casting powers to control this unit, ignoring Automata targeting restrictions.',
  },
  'psychic anchor point': {
    title: 'Psychic Anchor Point',
    category: 'Codex Special Rule',
    summary: 'When a friendly Psyker within 12" suffers Perils of the Warp, any wounds or Instant Death inflicted may be allocated to this unit instead.',
  },
  'true undivided': {
    title: 'True Undivided',
    category: 'Codex Special Rule',
    summary: 'During Deployment, select which Mark of Chaos this model has for the duration of the battle.',
  },
  'rivals in faith': {
    title: 'Rivals in Faith',
    category: 'Codex Special Rule',
    summary: 'Erebus and Kor Phaeron cannot both be included in the same army (even via allied detachments). Confers Hatred against the rival.',
  },
  'chosen of chaos': {
    title: 'Chosen of Chaos',
    category: 'Codex Special Rule',
    summary: 'Elevated champions bearing direct blessings of the Dark Gods and enhanced Warp resilience.',
  },
  'shadow of self': {
    title: 'Shadow of Self',
    category: 'Codex Special Rule',
    summary: 'At start of each Battle Round, test Ld: if passed, Vandred gains Indomitable Spirit (4+); if failed, the Daemon takes control with a Daemon Weapon of Tzeentch.',
  },
  "disregard of the primarch's vision": {
    title: "Disregard of the Primarch's Vision",
    category: 'Codex Special Rule',
    summary: 'Embraces chaotic daemonic mutation scorned by Konrad Curze.',
  },
  'prophet of night': {
    title: 'Prophet of Night',
    category: 'Psychic Power',
    summary: 'Cast to grant Decimus and his attached unit one prophetic Night Lords buff until your next Shooting Phase (e.g. re-roll failed Hit/Wound/Save rolls).',
  },
  'former apothecary': {
    title: 'Former Apothecary',
    category: 'Codex Special Rule',
    summary: 'Talos Valcoran and any attached unit gain the Feel No Pain (6+) special rule.',
  },
  'prey on the weak': {
    title: 'Prey on the Weak',
    category: 'Codex Special Rule',
    summary: 'When this unit wins combat, the defeated enemy unit suffers D6 automatic wounds (saves as normal) before Falling Back.',
  },
  'lone killer': {
    title: 'Lone Killer',
    category: 'Codex Special Rule',
    summary: 'Cannot be Warlord unless no other Character is in the army; cannot join units; cannot be targeted by shooting unless the closest visible enemy model.',
  },
  "assassin's eye": {
    title: "Assassin's Eye",
    category: 'Codex Special Rule',
    summary: 'This model is never affected by any modifiers to its Shooting Attacks, including Snap Shots, Psychic Powers, or special rules modifying Hit rolls.',
  },
  'forward agent': {
    title: 'Forward Agent',
    category: 'Codex Special Rule',
    summary: 'May deploy anywhere outside 3" of enemy models; cannot be targeted by attacks, Psychic Powers, or Charges until it attacks or charges.',
  },
  'sabotage': {
    title: 'Sabotage (X)',
    category: 'Codex Special Rule',
    summary: 'In Shooting Phase, pass Ld tests to perform up to X Sabotage Actions (Vox Disruption, Sabotaged Munitions, Poisoned Rations) on an enemy unit within 12".',
  },
  'vox disruption': {
    title: 'Vox Disruption',
    category: 'Sabotage Action',
    summary: 'Sabotage Action (12"): Affected enemy unit must pass a Leadership Test before acting in Movement, Shooting, or Charge phases until your next Shooting Phase.',
  },
  'sabotaged munitions': {
    title: 'Sabotaged Munitions',
    category: 'Sabotage Action',
    summary: 'Sabotage Action (12"): Affected enemy unit gains the Gets Hot! special rule on all equipped Shooting Weapons until your next Shooting Phase.',
  },
  'poisoned rations': {
    title: 'Poisoned Rations',
    category: 'Sabotage Action',
    summary: 'Sabotage Action (12"): Target enemy unit suffers -1 to its Strength (S) characteristic until the start of your next Shooting Phase.',
  },
  'secondary warlord trait': {
    title: 'Secondary Warlord Trait',
    category: 'Codex Special Rule',
    summary: 'World Eaters Warlords may purchase a second non-preset Warlord Trait for +15 pts.',
  },
  'sigil of corruption': {
    title: 'Sigil of Corruption',
    category: 'Wargear & Armour',
    summary: 'Chaos Sigil relic/wargear conferring a 4+ Invulnerable Save.',
  },
  'wisping bolts': {
    title: 'Wisping Bolts',
    category: 'Wargear & Armour',
    summary: 'Tzeentchian Scarab Occult rune-scribed ammunition empowering their Inferno weapons and Warp-infused salvos.',
  },
};

// Build master weapons list from codices and relics
const ALL_WEAPONS: WeaponProfile[] = [];
const seenWeaponNames = new Set<string>();

DEFAULT_CODICES.forEach((cdx: any) => {
  Object.values(cdx.weapons || {}).forEach((wList: any) => {
    (wList as WeaponProfile[]).forEach((w: WeaponProfile) => {
      if (!seenWeaponNames.has(w.name.toLowerCase())) {
        seenWeaponNames.add(w.name.toLowerCase());
        ALL_WEAPONS.push(w);
      }
    });
  });

  cdx.relics?.forEach((r: any) => {
    if (r.weapon && !seenWeaponNames.has(r.weapon.name.toLowerCase())) {
      seenWeaponNames.add(r.weapon.name.toLowerCase());
      ALL_WEAPONS.push(r.weapon);
    }
  });
});

// Common alias and variant additions
const EXTRA_WEAPONS: WeaponProfile[] = [
  { name: 'Blast Pistol', type: 'Pistol 1', range: '12"', strength: 9, ap: 2, rules: [] },
  { name: 'Agoniser', type: 'Melee', range: 'Melee', strength: 'User', ap: 2, rules: ['Reach', 'Poison (4+)'] },
  { name: 'Shard Net & Impaler', type: 'Melee', range: 'Melee', strength: '+1', ap: 5, rules: ['Precision Hits', 'Netted'] },
  { name: 'Shard Net and Impaler', type: 'Melee', range: 'Melee', strength: '+1', ap: 5, rules: ['Precision Hits', 'Netted'] },
  { name: 'Hex Rifle', type: 'Heavy 1', range: '36"', strength: 6, ap: 4, rules: ['Precision Hits'] },
  { name: 'Hexrifle', type: 'Heavy 1', range: '36"', strength: 6, ap: 4, rules: ['Precision Hits'] },
  { name: 'Bale Blast', type: 'Assault 1', range: '18"', strength: 'User', ap: 3, rules: [] },
  { name: 'Baleblast', type: 'Assault 1', range: '18"', strength: 'User', ap: 3, rules: [] },
  { name: 'Disintegrator Cannon', type: 'Heavy 3', range: '36"', strength: 5, ap: 2, rules: [] },
  { name: 'Disintegrator', type: 'Heavy 3', range: '36"', strength: 5, ap: 2, rules: [] },
  { name: 'Demi-Klaives', type: 'Melee', range: 'Melee', strength: '+1 / User', ap: '2 / 3', rules: ['Two-Handed', 'Shred', 'Variable'] },
  { name: 'Razor Flail', type: 'Melee', range: 'Melee', strength: 'User', ap: 4, rules: ['Sweeping (2)', 'Reach', 'Specialist Weapon'] },
  { name: 'Macro Scalpel', type: 'Melee', range: 'Melee', strength: '+1', ap: 4, rules: ['Rending (5+)'] },
  { name: 'Macro-Scalpel', type: 'Melee', range: 'Melee', strength: '+1', ap: 4, rules: ['Rending (5+)'] },
  { name: 'Liquifier Gun', type: 'Assault 1', range: '8"', strength: 4, ap: 4, rules: ['Spray'] },
  { name: 'Liquefier Gun', type: 'Assault 1', range: '8"', strength: 4, ap: 4, rules: ['Spray'] },
  { name: 'Scissor Hands', type: 'Melee', range: 'Melee', strength: 'User', ap: 4, rules: ['Shred', 'Specialist Weapon'] },
  { name: 'Scissorhand', type: 'Melee', range: 'Melee', strength: 'User', ap: 4, rules: ['Shred', 'Specialist Weapon'] },
  { name: 'Mind Phase Gauntlet', type: 'Melee', range: 'Melee', strength: 'User', ap: 5, rules: ['Rending (5+)', 'Specialist Weapon'] },
  { name: 'Mindphase Gauntlet', type: 'Melee', range: 'Melee', strength: 'User', ap: 5, rules: ['Rending (5+)', 'Specialist Weapon'] },
  { name: 'Electro Corrosive Whip', type: 'Melee', range: 'Melee', strength: 'User', ap: 4, rules: ['Poison (4+)', 'Arcing (6+)', 'Reach', 'Swift Strike'] },
  { name: 'Electrocorrosive Whip', type: 'Melee', range: 'Melee', strength: 'User', ap: 4, rules: ['Poison (4+)', 'Arcing (6+)', 'Reach', 'Swift Strike'] },
  { name: 'Hell Glaive', type: 'Melee', range: 'Melee', strength: '+1', ap: 5, rules: ['Two-Handed', 'Reach'] },
  { name: 'Stun Claw', type: 'Melee', range: 'Melee', strength: '+1', ap: 6, rules: ['Concussive'] },
  { name: 'Blade Vanes', type: 'Melee', range: 'Melee', strength: 4, ap: 4, rules: [] },
  { name: 'Bladevanes', type: 'Melee', range: 'Melee', strength: 4, ap: 4, rules: [] },
  { name: 'Haywire Grenade', type: 'Grenade 1', range: '12"', strength: 6, ap: 5, rules: ['Haywire (4+)'] },
  { name: 'Haywire Grenades', type: 'Grenade 1', range: '12"', strength: 6, ap: 5, rules: ['Haywire (4+)'] },
  { name: 'Phantasm Grenade', type: 'Grenade 1', range: '12"', strength: '-', ap: '-', rules: ['Pinning'] },
  { name: 'Phantasm Grenades', type: 'Grenade 1', range: '12"', strength: '-', ap: '-', rules: ['Pinning'] },
  { name: 'Hekatarii Blade', type: 'Melee', range: 'Melee', strength: 'User', ap: 6, rules: ['Parry'] },
  { name: 'Hekatarii Blades', type: 'Melee', range: 'Melee', strength: 'User', ap: 6, rules: ['Parry'] },
  { name: 'Hekatarri Blades', type: 'Melee', range: 'Melee', strength: 'User', ap: 6, rules: ['Parry'] },
  { name: 'Chain Flail', type: 'Melee', range: 'Melee', strength: 'User', ap: 4, rules: ['Sweeping (2)', 'Specialist Weapon'] },
  { name: 'Spirit Syphon', type: 'Assault 1', range: '12"', strength: 5, ap: 4, rules: ['Spray', 'Bane'] },
  { name: 'Spirit Siphon', type: 'Assault 1', range: '12"', strength: 5, ap: 4, rules: ['Spray', 'Bane'] },
  { name: 'Close Combat Weapon', type: 'Melee', range: 'Melee', strength: 'User', ap: '-', rules: [] },
  { name: 'CCW', type: 'Melee', range: 'Melee', strength: 'User', ap: '-', rules: [] },
  { name: '2 CCW', type: 'Melee', range: 'Melee', strength: 'User', ap: '-', rules: [] },
  { name: 'Kroot Combat Weapon', type: 'Melee', range: 'Melee', strength: 'User', ap: '-', rules: [] },
  { name: 'Kroot Close Combat Weapon', type: 'Melee', range: 'Melee', strength: 'User', ap: '-', rules: [] },
  { name: 'Kroot Melee Weapon', type: 'Melee', range: 'Melee', strength: 'User', ap: '-', rules: [] },
  { name: 'Quil Grenade', type: 'Grenade 1', range: '12"', strength: 4, ap: 5, rules: ['Blast (Small)'] },
  { name: 'Seeker Missile', type: 'Heavy 1', range: '72"', strength: 8, ap: 2, rules: ['Ammo (1)'] },
  { name: 'Flesh Cutters', type: 'Melee', range: 'Melee', strength: '+1', ap: 6, rules: ['Swift Strike'] },
  { name: 'Pulse Blast Cannon', type: 'Heavy 2', range: '30"', strength: 12, ap: 4, rules: ['Macro'] },
  { name: 'Pulse Ordnance Multi-Driver', type: 'Heavy 1', range: '120"', strength: 12, ap: 3, rules: ['Blast (Large)', 'Macro', 'Ordnance'] },
  { name: 'Tri Axis Ion Cannon', type: 'Heavy 6', range: '60"', strength: 7, ap: 3, rules: ['Linked'] },
  // Chaos Space Marines, Daemons, and Renegades weapons
  { name: 'Havoc Launcher', type: 'Heavy 1', range: '48"', strength: 5, ap: 5, rules: ['Blast (Small)'] },
  { name: 'Sabre Missiles', type: 'Assault 1', range: '48"', strength: 7, ap: 3, rules: ['Ammo (4)', 'Linked'] },
  { name: 'Volkite Saker', type: 'Heavy 6', range: '36"', strength: 6, ap: 6, rules: ['Deflagrate'] },
  { name: 'Excruciator Cannon', type: 'Heavy 4', range: '36"', strength: 7, ap: 3, rules: ['Concussive'] },
  { name: 'Fire Sweep', type: 'Heavy 1', range: 'Bombing Run', strength: 6, ap: 5, rules: ['Bombing Run', 'Blast (Large)', 'Ignores Cover', 'Gets Hot!'] },
  { name: 'Infernal Bombs', type: 'Heavy 1', range: 'Bombing Run', strength: 5, ap: 5, rules: ['Bombing Run', 'Blast (Large)'] },
  { name: 'Vengeance Launcher', type: 'Heavy 2', range: '48"', strength: 7, ap: 4, rules: ['Blast (Small)'] },
  { name: 'Dreadhammer Siege Cannon', type: 'Heavy 1', range: '24"', strength: 10, ap: 1, rules: ['Blast (Large)', 'Ordnance', 'Sunder', 'Macro'] },
  { name: 'Morbus Bombard', type: 'Heavy 1', range: '12-72"', strength: 10, ap: 3, rules: ['Blast (Large)', 'Pinning', 'Indirect Fire'] },
  { name: 'Neutron Pulse Array', type: 'Heavy 2', range: '36"', strength: 14, ap: 1, rules: ['Linked', 'Macro'] },
  { name: 'Apocalypse Launcher', type: 'Heavy 1', range: '24-72"', strength: 7, ap: 4, rules: ['Ordnance', 'Blast (Large)'] },
  { name: 'Siege Breaker Cannon', type: 'Heavy 2', range: '36"', strength: 7, ap: 3, rules: ['Linked'] },
  { name: 'Thundercoil Harpoon', type: 'Heavy 1', range: '18"', strength: 12, ap: 2, rules: ['Sunder'] },
  { name: 'Grav Flux Bombards', type: 'Heavy 1', range: '24"', strength: 8, ap: 2, rules: ['Blast (Large)', 'Concussive'] },
  { name: 'Grav Flux Bombard', type: 'Heavy 1', range: '24"', strength: 8, ap: 2, rules: ['Blast (Large)', 'Concussive'] },
  { name: 'Shield Breaker Missiles', type: 'Heavy 1', range: '48"', strength: 6, ap: 3, rules: ['Ignores Cover'] },
  { name: 'Shield Breaker Missile', type: 'Heavy 1', range: '48"', strength: 6, ap: 3, rules: ['Ignores Cover'] },
  { name: 'Accelerator Cannon', type: 'Heavy 1', range: '48"', strength: 8, ap: 3, rules: ['Blast (Small)'] },
  { name: 'Acheron Flame Cannon', type: 'Assault 1', range: 'Template', strength: 7, ap: 4, rules: ['Spray', 'Ignores Cover'] },
  { name: 'Thunderhawk Cluster Bombs', type: 'Heavy 1', range: 'Bombing Run', strength: 6, ap: 4, rules: ['Bombing Run', 'Blast (Large)'] },
  { name: 'Thunderhawk Heavy Cannon', type: 'Heavy 2', range: '72"', strength: 10, ap: 2, rules: ['Blast (Large)', 'Ordnance'] },
  { name: 'Siege Melta Array', type: 'Heavy 4', range: '24"', strength: 9, ap: 1, rules: ['Melta'] },
  { name: 'Laser Volley Cannon', type: 'Heavy 4', range: '36"', strength: 9, ap: 2, rules: ['Ordnance', 'Sunder'] },
  { name: 'Contagion Spray', type: 'Assault 1', range: 'Template', strength: 5, ap: 4, rules: ['Spray', 'Linked', 'Poison (2+)'] },
  { name: 'Knight Stomps', type: 'Melee', range: 'Melee', strength: 'User', ap: 2, rules: ['Crushing (4+)', 'Unwieldy', 'Cumbersome'] },
  { name: 'Hades Gatling Cannon', type: 'Heavy 10', range: '48"', strength: 8, ap: 4, rules: ['Pinning'] },
  { name: 'Gorestorm Cannon', type: 'Heavy 1', range: '36"', strength: 8, ap: 3, rules: ['Blast (Large)'] },
  { name: 'Skull Hurler', type: 'Heavy 1', range: '36"', strength: 9, ap: 3, rules: ['Blast (Large)', 'Pinning'] },
  { name: 'Vortex Maw', type: 'Melee', range: 'Melee', strength: 'User', ap: 2, rules: ['Bane'] },
  { name: 'Hell Crusher Claws', type: 'Melee', range: 'Melee', strength: '+3', ap: 2, rules: ['Armourbane', 'Crushing (4+)'] },
  { name: 'Hammer of the Soul Forges', type: 'Melee', range: 'Melee', strength: '+4', ap: 2, rules: ['Concussive', 'Unwieldy'] },
  { name: 'Lightning Arcs', type: 'Assault 3', range: '18"', strength: 5, ap: 5, rules: ['Arcing (5+)', 'Haywire (5+)'] },
  { name: 'Bayonet', type: 'Melee', range: 'Melee', strength: '+1', ap: 6, rules: ['Two-Handed'] },
  { name: 'Chainpike', type: 'Melee', range: 'Melee', strength: '+1', ap: 5, rules: ['Shred', 'Reach'] },
  { name: 'Electro Goad', type: 'Melee', range: 'Melee', strength: '+1', ap: 3, rules: ['Reach', 'Arcing (5+)', 'Haywire (5+)'] },
  { name: 'Commune Staff', type: 'Melee', range: 'Melee', strength: '+1', ap: '-', rules: ['Reach'] },
  { name: 'Ensorcelled Blades', type: 'Melee', range: 'Melee', strength: 'User', ap: 3, rules: ['Master-Crafted'] },
  { name: 'Ensorcelled Bow', type: 'Rapid Fire 1', range: '24"', strength: 'User', ap: 2, rules: ['Precision Hits'] },
  { name: 'Ensorcelled Bows', type: 'Rapid Fire 1', range: '24"', strength: 'User', ap: 2, rules: ['Precision Hits'] },
  { name: 'Ensorcelled Weapon', type: 'Melee', range: 'Melee', strength: '+1', ap: 2, rules: ['Master-Crafted'] },
  { name: 'Talon of Horus', type: 'Melee', range: 'Melee', strength: '+1', ap: 2, rules: ['Shred', 'Master-Crafted', 'Specialist Weapon'] },
  { name: 'Drach\'nyen', type: 'Melee', range: 'Melee', strength: 'User', ap: 1, rules: ['Bane', 'Master-Crafted', 'Gets Hot!'] },
  { name: 'Drach’nyen', type: 'Melee', range: 'Melee', strength: 'User', ap: 1, rules: ['Bane', 'Master-Crafted', 'Gets Hot!'] },
  { name: 'Tyrant\'s Claw', type: 'Melee', range: 'Melee', strength: 'User', ap: 3, rules: ['Shred', 'Master-Crafted'] },
  { name: 'Tyrant’s Claw', type: 'Melee', range: 'Melee', strength: 'User', ap: 3, rules: ['Shred', 'Master-Crafted'] },
  { name: 'Herald\'s Talon', type: 'Melee', range: 'Melee', strength: 'User', ap: 3, rules: ['Master-Crafted', 'Shred', 'Specialist Weapon'] },
  { name: 'Herald’s Talon', type: 'Melee', range: 'Melee', strength: 'User', ap: 3, rules: ['Master-Crafted', 'Shred', 'Specialist Weapon'] },
  { name: 'Helspear', type: 'Melee', range: 'Melee', strength: '+1', ap: 3, rules: ['Master-Crafted', 'Reach'] },
  { name: 'Xyclos Needler', type: 'Pistol 3', range: '12"', strength: 2, ap: '-', rules: ['Poison (2+)', 'Precision Hits'] },
  { name: 'Eviscerating Claws', type: 'Melee', range: 'Melee', strength: '+1', ap: 3, rules: ['Shred'] },
  { name: 'Punisher Gatling Cannon', type: 'Heavy 18', range: '36"', strength: 6, ap: 4, rules: ['Pinning'] },
  { name: 'Vulcan Mega-Bolter', type: 'Heavy 15', range: '60"', strength: 6, ap: 3, rules: ['Pinning'] },
  { name: 'Vulcan Mega Bolter', type: 'Heavy 15', range: '60"', strength: 6, ap: 3, rules: ['Pinning'] },
  { name: 'Volcano Cannon', type: 'Heavy 1', range: '120"', strength: 14, ap: 1, rules: ['Blast (Massive)', 'Macro'] },
  { name: 'Tremor Cannon', type: 'Heavy 1', range: '60"', strength: 9, ap: 3, rules: ['Blast (Large)', 'Concussive'] },
  { name: 'Storm Sword Siege Cannon', type: 'Heavy 1', range: '36"', strength: 10, ap: 1, rules: ['Blast (Massive)', 'Macro'] },
  { name: 'Magma Cannon', type: 'Heavy 1', range: '48"', strength: 10, ap: 1, rules: ['Blast (Large)', 'Melta', 'Macro'] },
  { name: 'Avenger Gatling Cannon', type: 'Heavy 12', range: '36"', strength: 6, ap: 3, rules: ['Rending (6+)'] },
  { name: 'Thermal Cannon', type: 'Heavy 1', range: '36"', strength: 9, ap: 1, rules: ['Blast (Large)', 'Melta'] },
  { name: 'Thunderstrike Gauntlet', type: 'Melee', range: 'Melee', strength: 'x2', ap: 1, rules: ['Concussive'] },
  { name: 'Volkite Combustor', type: 'Heavy 4', range: '30"', strength: 8, ap: 4, rules: ['Deflagrate'] },
  { name: 'Darkflame Lance', type: 'Heavy 1', range: '36"', strength: 8, ap: 2, rules: ['Lance', 'Soulblaze'] },
  { name: 'Fellbore', type: 'Heavy 1', range: '48"', strength: 9, ap: 2, rules: ['Armourbane', 'Sunder'] },
  { name: 'Las Impulsor', type: 'Heavy 2', range: '36"', strength: 8, ap: 2, rules: ['Blast (Small)'] },
  { name: 'Ironstorm Rocket Pod', type: 'Heavy 1', range: '72"', strength: 5, ap: 4, rules: ['Blast (Large)', 'Indirect Fire'] },
  { name: 'Stormspear Rocket Pod', type: 'Heavy 3', range: '48"', strength: 8, ap: 3, rules: [] },
  { name: 'Multi-Laser', type: 'Heavy 3', range: '36"', strength: 6, ap: 6, rules: [] },
  { name: 'Multi-laser', type: 'Heavy 3', range: '36"', strength: 6, ap: 6, rules: [] },
  { name: 'Inferno Cannon', type: 'Heavy 1', range: 'Template', strength: 6, ap: 4, rules: ['Spray', 'Ignores Cover'] },
  { name: 'Chem Cannon', type: 'Heavy 1', range: 'Template', strength: 1, ap: 3, rules: ['Spray', 'Poison (2+)'] },
  { name: 'Blade of Magnus', type: 'Melee', range: 'Melee', strength: '+1', ap: 3, rules: ['Master-Crafted', 'Reach', 'Force'] },
];

EXTRA_WEAPONS.forEach((w) => {
  if (!seenWeaponNames.has(w.name.toLowerCase())) {
    seenWeaponNames.add(w.name.toLowerCase());
    ALL_WEAPONS.push(w);
  }
});

export function normalizeWeaponKey(str: string): string {
  return str
    .toLowerCase()
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/\s*\([ps]\)$/i, '')
    .replace(/\s*\((?:primary|secondary)\)$/i, '')
    .replace(/\s*\([^)]*\)/g, '')
    .replace(/^(?:sybarite|hekatrix|acothyst|dracon|syren|solarite|arena champion|helliarch|heliarch|ur-ghul|sslyth|medusae|lhaemian|shas'ui|shas'vre|shas'el|shas'o|shaper|war shaper|flesh shaper|trail shaper|kroot shaper|fireblade|ethereal|tyranid prime|broodlord|neurothrope|trygon prime|alpha|swarmlord|champion|enforcer|unit):\s*/i, '')
    .replace(/^(?:exchange|replace)\s+.*?\s+(?:for|with)\s+/i, '')
    .replace(/^(?:take|equip|purchase|upgrade\s+to|upgrade)\s+/i, '')
    .replace(/^(?:an?|\d+)\s+/i, '')
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]/g, '')
    .replace(/z/g, 's')
    .replace(/hekatarr/g, 'hekatari')
    .replace(/hekatarii/g, 'hekatari')
    .replace(/syphon/g, 'siphon')
    .replace(/^2?ccw$/, 'closecombatweapon')
    .replace(/pistols?$/, 'pistol')
    .replace(/rifles?$/, 'rifle')
    .replace(/cannons?$/, 'cannon')
    .replace(/blasters?$/, 'blaster')
    .replace(/lances?$/, 'lance')
    .replace(/gauntlets?$/, 'gauntlet')
    .replace(/blades?$/, 'blade')
    .replace(/swords?$/, 'sword')
    .replace(/claws?$/, 'claw')
    .replace(/talons?$/, 'talon')
    .replace(/threshers?$/, 'thresher')
    .replace(/flails?$/, 'flail');
}

export function extractAcquiredItem(optionName: string): string {
  if (!optionName) return '';
  let cleaned = optionName.replace(/[\u2018\u2019]/g, "'").trim();

  // Strip leader prefixes like "Sybarite: ", "Shas'ui: ", "Shas'vre: ", "Allegiance: ", "Champion: ", "Enforcer: ", etc.
  cleaned = cleaned.replace(/^(?:allegiance|dynasty|hive fleet|sybarite|hekatrix|acothyst|dracon|syren|solarite|arena champion|helliarch|heliarch|ur-ghul|sslyth|medusae|lhaemian|necron lord|royal warden|cryptek|skorpekh|lokhust|shas'ui|shas'vre|shas'el|shas'o|shaper|war shaper|flesh shaper|trail shaper|kroot shaper|fireblade|ethereal|tyranid prime|broodlord|neurothrope|trygon prime|alpha|swarmlord|champion|enforcer|unit):\s*/i, '').trim();
  cleaned = cleaned.replace(/^(?:psychic\s+power|machine\s+rite|prayer|war\s+hymn|rite)[\s:-]+/i, '').trim();

  // Strip trailing cost expressions
  cleaned = cleaned.replace(/\s+(?:for\s*)?(?:\d+\s*pts?(?:\s*(?:per\s+model|each))?|\d+pts?\.?)\.?$/i, '');
  cleaned = cleaned.replace(/\s*for\s*\d+pts?\.?$/i, '');
  cleaned = cleaned.replace(/\s*for\s*0pts?\.?$/i, '');

  // Strip leading sentence frames common in options
  cleaned = cleaned.replace(/^(?:the\s+entire\s+unit\s+may\s+(?:be\s+equipped\s+with|take|purchase)|the\s+unit\s+may\s+(?:take|purchase|include|be\s+equipped\s+with)|you\s+may\s+include|this\s+unit\s+may\s+purchase|the\s+champion\s+may\s+take|the\s+bastion\s+may\s+take|a\s+dreadnought\s+may\s+be\s+upgraded\s+to\s+be|a\s+model\s+may\s+exchange\s+.*?\s+for|a\s+model\s+in\s+every\s+\d+\s+.*?\s+may\s+exchange\s+.*?\s+for|this\s+model\s+may\s+purchase)\s+/i, '');
  cleaned = cleaned.replace(/^if\s+this\s+unit\s+has\s+the\s+mark\s+of\s+\w+,\s+it\s+may\s+take\s+/i, '');
  cleaned = cleaned.replace(/^\d+\s+(?:cultist\s+|in\s+every\s+\d+\s+\w+\s+)?models?\s+may\s+(?:purchase|take|exchange\s+.*?\s+for)\s+(?:an?\s+)?/i, '');
  cleaned = cleaned.replace(/^all\s+models\s+in\s+the\s+unit\s+may\s+exchange\s+their\s+.*?\s+for\s+/i, '');
  cleaned = cleaned.replace(/^(?:a\s+baneblade\s+.*?|the\s+lord\s+of\s+skulls\s+.*?|\d+\s+model\s+in\s+every\s+\d+\s+.*?\s+)may\s+exchange\s+(?:their|its)?\s*.*?\s+for\s+(?:an?\s+)?/i, '');
  cleaned = cleaned.replace(/(?:exchange|replace)\s+.*?\s+(?:for|with)\s+(?:an?\s+)?/i, '');
  cleaned = cleaned.replace(/\s+special\s+rule$/i, '');
  cleaned = cleaned.replace(/^the\s+mark\s+of\s+/i, 'Mark of ');
  cleaned = cleaned.replace(/^the\s+mark\s+/i, 'Mark of ');

  // Strip parenthetical restrictions and annotations, preserving rule counters like (1), (2), (4+), (All), (Large), (Small), (D6), (Infantry), etc.
  cleaned = cleaned.replace(/\s*\((?:\d+\s+in\s+\d+|up to\s+\+\d+|[ps]|primary|secondary|commander|champion|acolyte|bodyguards?|1 per\s+\w+|cannot target[^)]*|2 pieces[^)]*|Outflank arrives[^)]*|\d+pts?(?:\s*per\s*model)?)\)/gi, '').trim();

  // If format is "Take <Item>" or "Equip <Item>" or "Upgrade to <Item>" or "Equip entire unit with <Item>"
  const takeMatch = cleaned.match(/^(?:take|equip|purchase|upgrade\s+(?:unit\s+to|model\s+to|to)|upgrade|include)\s+(?:(?:an?|\d+|entire\s+unit|unit|one\s+model\s+to|one\s+model)\s+)?(?:with\s+)?(.*)/i);
  if (takeMatch) {
    let item = takeMatch[1].trim();
    item = item.replace(/\s+models?$/i, '');
    return item.replace(/^(?:an?)\s+/i, '').trim();
  }

  // Strip leading numbers or articles like "2 Hekatrix Blades" -> "Hekatrix Blades", "5 Combat Armour" -> "Combat Armour", "A Melta Bomb" -> "Melta Bomb"
  cleaned = cleaned.replace(/^(?:an?|\d+)\s+/, '').trim();
  cleaned = cleaned.replace(/\s+models?$/i, '').trim();

  return cleaned;
}

export const RuleGlossaryService = {
  findWeapon(inputName: string): WeaponProfile | undefined {
    if (!inputName) return undefined;
    const raw = inputName.trim().replace(/[\u2018\u2019]/g, "'");
    const extracted = extractAcquiredItem(raw);
    const normRaw = normalizeWeaponKey(raw);
    const normExtracted = normalizeWeaponKey(extracted);

    // 1. Direct match on exact name or extracted name
    for (const w of ALL_WEAPONS) {
      const wName = w.name.toLowerCase().replace(/[\u2018\u2019]/g, "'");
      if (wName === raw.toLowerCase() || wName === extracted.toLowerCase()) {
        return w;
      }
    }

    // 2. Normalized match
    for (const w of ALL_WEAPONS) {
      const normW = normalizeWeaponKey(w.name);
      if (normW === normExtracted || normW === normRaw) {
        return w;
      }
    }

    // 3. Substring match (e.g., "Twin Splinter Rifle" contains "Splinter Rifle")
    for (const w of ALL_WEAPONS) {
      const normW = normalizeWeaponKey(w.name);
      if (normW.length >= 4 && (normExtracted.includes(normW) || normRaw.includes(normW))) {
        return w;
      }
    }

    return undefined;
  },

  getEntry(name: string): GlossaryEntry {
    const rawClean = name.trim().toLowerCase().replace(/[\u2018\u2019]/g, "'");
    const extracted = extractAcquiredItem(name);
    const cleanKey = extracted.toLowerCase().trim().replace(/[\u2018\u2019]/g, "'");
    const normExtracted = normalizeWeaponKey(extracted);
    const normRaw = normalizeWeaponKey(name);

    // 0. Check Warlord Traits from Codex JSON files (by ID, Name, or Trait prefix)
    const allWarlordTraits = DEFAULT_CODICES.flatMap((c) => c.warlordTraits || []);

    const cleanWl = cleanKey
      .replace(/^(?:warlord\s+trait|preset\s+warlord\s+trait|preset\s+trait|preset|trait|warlord)[\s:-]+/i, '')
      .trim();

    const wt = allWarlordTraits.find((t) => {
      const tid = t.id.toLowerCase();
      const tn = t.name.toLowerCase().replace(/[\u2018\u2019]/g, "'");
      return (
        tid === cleanKey ||
        tid === rawClean ||
        tid === cleanWl ||
        tn === cleanKey ||
        tn === rawClean ||
        tn === cleanWl ||
        cleanKey.endsWith(tid) ||
        cleanKey.endsWith(tn)
      );
    });

    if (wt) {
      return {
        title: wt.name,
        category: 'Warlord Trait',
        summary: wt.effect,
        detail: wt.lore || undefined,
      };
    }

    // 0b. Check Psychic Powers across all codices
    const allPsychicPowers = DEFAULT_CODICES.flatMap((c) => c.psychicPowers || []);

    const cleanPower = cleanKey
      .replace(/^(?:psychic\s+power|power)[\s:-]+/i, '')
      .trim();

    const matchedPower = allPsychicPowers.find((p: any) => {
      const pName = (p.name || '').toLowerCase().replace(/[\u2018\u2019]/g, "'");
      return (
        pName === cleanKey ||
        pName === rawClean ||
        pName === cleanPower ||
        cleanKey.endsWith(pName) ||
        rawClean.endsWith(pName)
      );
    });

    if (matchedPower) {
      return {
        title: matchedPower.name,
        category: 'Psychic Power',
        summary: matchedPower.description || (matchedPower as any).effect || 'Codex psychic power.',
        detail: matchedPower.cost !== undefined ? `Power Cost: ${matchedPower.cost} pts` : undefined,
      };
    }

    // 0c. Check Machine Rites across all codices
    const allMachineRites = DEFAULT_CODICES.flatMap((c) => c.machineRites || []);

    const cleanRite = cleanKey
      .replace(/^(?:machine\s+rite|rite)[\s:-]+/i, '')
      .trim();

    const matchedRite = allMachineRites.find((r: any) => {
      const rName = (r.name || '').toLowerCase().replace(/[\u2018\u2019]/g, "'");
      return (
        rName === cleanKey ||
        rName === rawClean ||
        rName === cleanRite ||
        cleanKey.endsWith(rName) ||
        rawClean.endsWith(rName)
      );
    });

    if (matchedRite) {
      return {
        title: matchedRite.name,
        category: 'Machine Rite',
        summary: matchedRite.description || (matchedRite as any).effect || 'Battle Smith machine rite.',
        detail: matchedRite.cost !== undefined ? `Machine Rite Cost: ${matchedRite.cost} pts` : undefined,
      };
    }

    // 0d. Check Prayers across all codices
    const allPrayers = DEFAULT_CODICES.flatMap((c) => c.prayers || []);

    const cleanPrayer = cleanKey
      .replace(/^(?:prayer|war\s+hymn|hymn|litany)[\s:-]+/i, '')
      .trim();

    const matchedPrayer = allPrayers.find((pr: any) => {
      const prName = (pr.name || '').toLowerCase().replace(/[\u2018\u2019]/g, "'");
      return (
        prName === cleanKey ||
        prName === rawClean ||
        prName === cleanPrayer ||
        cleanKey.endsWith(prName) ||
        rawClean.endsWith(prName)
      );
    });

    if (matchedPrayer) {
      return {
        title: matchedPrayer.name,
        category: 'Prayer / War Hymn',
        summary: matchedPrayer.description || (matchedPrayer as any).effect || 'Priest prayer or war hymn.',
        detail: matchedPrayer.cost !== undefined ? `Prayer Cost: ${matchedPrayer.cost} pts` : undefined,
      };
    }

    // 0e. Check Army Special Rules across all codices (skipping generic Allegiance wrappers handled in GLOSSARY_MAP)
    const allArmySpecialRules = DEFAULT_CODICES.flatMap((c) =>
      (c.armySpecialRules || []).map((r) => ({ ...r, faction: c.faction }))
    );
    const matchedArmyRule = allArmySpecialRules.find((r) => {
      const rName = r.name.toLowerCase().replace(/[\u2018\u2019]/g, "'");
      if (rName.startsWith('allegiance:')) return false;
      return rName === cleanKey || rName === rawClean;
    });
    if (matchedArmyRule) {
      return {
        title: matchedArmyRule.name,
        category: `${matchedArmyRule.faction} Rule`,
        summary: matchedArmyRule.description,
        detail: matchedArmyRule.detail || undefined,
      };
    }

    // 0f. Check Rites of War across all codices
    const allRitesOfWar = DEFAULT_CODICES.flatMap((c) =>
      (c.ritesOfWar || []).map((row) => ({ ...row, faction: c.faction }))
    );
    const matchedRiteOfWar = allRitesOfWar.find((row) => {
      const rName = row.name.toLowerCase().replace(/[\u2018\u2019]/g, "'");
      return rName === cleanKey || rName === rawClean || row.id.toLowerCase() === cleanKey;
    });
    if (matchedRiteOfWar) {
      const benefitsText = (matchedRiteOfWar.benefits || []).join(' ');
      const restrictionsText = (matchedRiteOfWar.restrictions || []).join(' ');
      return {
        title: matchedRiteOfWar.name,
        category: `${matchedRiteOfWar.faction} Rite of War`,
        summary: (matchedRiteOfWar as any).description || benefitsText || matchedRiteOfWar.lore || 'Detachment Rite of War.',
        detail: [benefitsText ? `Benefits: ${benefitsText}` : '', restrictionsText ? `Restrictions: ${restrictionsText}` : '']
          .filter(Boolean)
          .join(' | ') || undefined,
      };
    }

    // 1. Direct glossary match
    if (GLOSSARY_MAP[cleanKey]) {
      return GLOSSARY_MAP[cleanKey];
    }
    if (GLOSSARY_MAP[rawClean]) {
      return GLOSSARY_MAP[rawClean];
    }

    // 1b. Base rule match (e.g. "Poison (4+)" -> "poison", "Gets Hot!" -> "gets hot", "Blast (Large)" -> "blast", "Super-Heavy (0)" -> "super heavy")
    const baseRuleKey = cleanKey.replace(/\s*\([^)]*\)$/, '').replace(/[!]/g, '').trim();
    if (GLOSSARY_MAP[baseRuleKey]) {
      const baseEntry = GLOSSARY_MAP[baseRuleKey];
      return {
        ...baseEntry,
        title: name.trim(),
      };
    }
    const normBaseRuleKey = normalizeWeaponKey(baseRuleKey);
    if (normBaseRuleKey) {
      for (const [k, entry] of Object.entries(GLOSSARY_MAP)) {
        if (normalizeWeaponKey(k) === normBaseRuleKey) {
          return {
            ...entry,
            title: name.trim(),
          };
        }
      }
    }

    // 2. Check weapon
    const weapon = this.findWeapon(name);
    if (weapon) {
      return {
        title: weapon.name,
        category: 'Weapon Profile',
        summary: `${weapon.type} | Range: ${weapon.range} | Str: ${weapon.strength} | AP: ${weapon.ap}`,
        detail: weapon.description || undefined,
        rules: weapon.rules && weapon.rules.length > 0 ? weapon.rules : undefined,
      };
    }

    // 3. Normalized glossary match (handling & vs and, punctuation)
    for (const [k, entry] of Object.entries(GLOSSARY_MAP)) {
      const normK = normalizeWeaponKey(k);
      if (normK === normExtracted || normK === normRaw) {
        return entry;
      }
    }

    // 4. Partial match in glossary
    const partialGlossaryKey = Object.keys(GLOSSARY_MAP).find(
      (k) => cleanKey === k || cleanKey.startsWith(k) || k.startsWith(cleanKey)
    );
    if (partialGlossaryKey) {
      return GLOSSARY_MAP[partialGlossaryKey];
    }

    // 5. Check if option adds models (e.g. "Add 5 additional Kabalite models", "Include additional Broadside Shas'ui model", "Include additional Gun Drone")
    const addMatch = name.match(/^(?:add|include|purchase)\s+(?:(?:an?\s+)?(?:additional\s+)?(\d+)\s+additional\s+|additional\s+|an?\s+additional\s+)?(.*?)(?:\s+models?)?(?:\s*\(up to \+(\d+)\))?$/i);
    if (addMatch) {
      const count = addMatch[1] || '1';
      const modelName = addMatch[2].trim();
      const maxExtra = addMatch[3];
      const courtModel = ['ur-ghul', 'sslyth', 'medusae', 'lhaemian'].find((m) => modelName.toLowerCase().includes(m));
      if (courtModel && GLOSSARY_MAP[courtModel]) {
        return {
          title: `Add ${GLOSSARY_MAP[courtModel].title}`,
          category: 'Buyable Upgrade',
          summary: `Adds a ${GLOSSARY_MAP[courtModel].title} model to the Court retinue. ${GLOSSARY_MAP[courtModel].summary}`,
        };
      }
      const cleanDroneKey = modelName.toLowerCase().replace(/models?$/i, '').trim();
      if (GLOSSARY_MAP[cleanDroneKey]) {
        return {
          title: `Include ${GLOSSARY_MAP[cleanDroneKey].title}`,
          category: 'Buyable Upgrade',
          summary: `Adds ${count !== '1' ? count + ' ' : 'a '}${GLOSSARY_MAP[cleanDroneKey].title} model to the unit. ${GLOSSARY_MAP[cleanDroneKey].summary}`,
        };
      }
      return {
        title: `Add ${modelName} Model${count !== '1' ? 's' : ''}`,
        category: 'Buyable Upgrade',
        summary: `Increases unit size by adding ${count} ${modelName} model${count !== '1' ? 's' : ''}${maxExtra ? ` (up to +${maxExtra} max)` : ''}, expanding squad durability and combat attacks.`,
      };
    }

    // 6. Check Character specific promotions & suit upgrades
    if (cleanKey.includes('haemonculus ancient')) {
      return {
        title: 'Haemonculus Ancient Upgrade',
        category: 'Buyable Upgrade',
        summary: 'Master flesh-sculptor promotion: increases characteristics by +1 WS, +1 T, +1 W, +1 A, and grants the Battle-Hardened special rule.',
      };
    }
    if (cleanKey.includes('necron overlord')) {
      return {
        title: 'Necron Overlord Upgrade',
        category: 'Buyable Upgrade',
        summary: 'Nobility promotion: +1 WS, +1 W, +1 A, +1 Ld, gains a Tachyon Arrow and the Battle-Hardened special rule.',
      };
    }
    if (cleanKey.includes('catacomb command barge')) {
      return {
        title: 'Catacomb Command Barge',
        category: 'Wargear & Armour',
        summary: 'Command platform upgrade: M: 12", T: 6, W: 5, A: 5. Becomes Cavalry type, gains Fly and equipped with a Gauss Cannon.',
      };
    }
    if (cleanKey.includes('shas\'o') || cleanKey.includes('shas’o')) {
      return {
        title: 'Shas\'o Upgrade',
        category: 'Buyable Upgrade',
        summary: 'Senior High Commander promotion: increases characteristics by +1 WS, +1 W, +1 A.',
      };
    }
    if (cleanKey.includes('shas\'vre') || cleanKey.includes('shas’vre')) {
      return {
        title: 'Shas\'vre Upgrade',
        category: 'Buyable Upgrade',
        summary: 'Veteran battlesuit pilot promotion: increases characteristics by +1 WS, +1 Ld, +1 A.',
      };
    }
    if (cleanKey.includes('war shaper')) {
      return {
        title: 'War Shaper Upgrade',
        category: 'Buyable Upgrade',
        summary: 'Supreme Kroot martial leader: increases characteristics by +1 W, +1 A, +1 Ld, and grants the Stubborn special rule.',
      };
    }
    if (cleanKey.includes('flesh shaper')) {
      return {
        title: 'Flesh Shaper Upgrade',
        category: 'Buyable Upgrade',
        summary: 'Genetic evolution master: during deployment, choose 1 enemy unit; friendly Kroot units re-roll failed hit and wound rolls against that target.',
      };
    }
    if (cleanKey.includes('trail shaper')) {
      return {
        title: 'Trail Shaper Upgrade',
        category: 'Buyable Upgrade',
        summary: 'Scout tactician: +1 BS, gains Outflank, and allows re-rolling which board edge outflanking units arrive from.',
      };
    }
    if (cleanKey.includes('enforcer')) {
      return {
        title: 'XV85 Enforcer Crisis Suit',
        category: 'Wargear & Armour',
        summary: 'Heavily reinforced Battlesuit upgrade: M: 8", WS: 3, BS: 5, S: 4, T: 5, W: 4, A: 3, I: 3, Ld: 8, Sv: 3+, Fly, Deep Strike.',
      };
    }
    if (cleanKey.includes('cold star') || cleanKey.includes('coldstar')) {
      return {
        title: 'XV86 Cold Star Suit',
        category: 'Wargear & Armour',
        summary: 'Aerospace commander battlesuit upgrade: M: 12", WS: 3, BS: 5, S: 4, T: 5, W: 4, A: 3, I: 3, Ld: 8, Sv: 3+, Fly, Deep Strike (cannot take Drones).',
      };
    }
    if (cleanKey.includes('swarmlord')) {
      return {
        title: 'The Swarmlord Upgrade',
        category: 'Buyable Upgrade',
        summary: 'Apex Hive Tyrant character upgrade: M: 9", WS: 9, BS: 4, S: 6, T: 6, W: 6, A: 6, I: 6, Ld: 10, Sv: 3+, Bone Sabres (Instant Death), Catalyst psychic power, 4++ invulnerable save.',
      };
    }
    if (cleanKey.includes('old one eye')) {
      return {
        title: 'Old One Eye Upgrade',
        category: 'Buyable Upgrade',
        summary: 'Legendary Carnifex leader upgrade: WS: 6, W: 5, A: 4. Grants Alpha Leader (+1 WS to Carnifex broods within 12"), Regeneration (5+), and Crushing Claws.',
      };
    }
    if (cleanKey.includes('deathleaper')) {
      return {
        title: 'Deathleaper Upgrade',
        category: 'Buyable Upgrade',
        summary: 'Legendary Lictor assassin upgrade: WS: 9, BS: 4, A: 5, I: 8, Ld: 10. Where Is It? (-2 to enemy shooting hit rolls), -2 Ld aura to selected enemy character, Flesh Hooks and Rending Claws.',
      };
    }
    if (cleanKey.includes('red terror')) {
      return {
        title: 'The Red Terror Upgrade',
        category: 'Buyable Upgrade',
        summary: 'Gargantuan Ravener terror upgrade: S: 6, T: 5, W: 5, A: 6. Gains Swallow Whole (instantly slays infantry on 2+ hits) and Deep Strike without scatter.',
      };
    }
    if (cleanKey.includes('doom of malan\'tai') || cleanKey.includes('doom of malantai')) {
      return {
        title: 'The Doom of Malan\'tai Upgrade',
        category: 'Buyable Upgrade',
        summary: 'Legendary Zoanthrope psychic nightmare upgrade: Spirit Leech aura within 12" drains enemy wounds to boost Strength and Wounds (up to 10), and unleashes Cataclysm of Despair.',
      };
    }
    if (cleanKey.includes('trygon prime')) {
      return {
        title: 'Trygon Prime Upgrade',
        category: 'Buyable Upgrade',
        summary: 'Synaptic subterranean alpha upgrade: increases Attacks to 6, gains Synapse (12"), Shadow in the Warp, and Containment Spines.',
      };
    }
    if (cleanKey.includes('neurothrope')) {
      return {
        title: 'Neurothrope Upgrade',
        category: 'Buyable Upgrade',
        summary: 'Zoanthrope brood leader upgrade: gains +1 Mastery Level, Spirit Leech healing for Zoanthropes, and Warp Siphon.',
      };
    }
    if (cleanKey.includes('tyranid prime')) {
      return {
        title: 'Tyranid Prime Upgrade',
        category: 'Buyable Upgrade',
        summary: 'Warrior alpha upgrade: WS: 6, BS: 5, S: 5, T: 5, W: 3, I: 5, A: 4, Ld: 10, Sv: 3+. Grants Alpha Warrior (+1 WS/BS to friendly Warrior broods).',
      };
    }

    // 7. Check Armours across all codices
    const allArmours = DEFAULT_CODICES.flatMap((c) => c.armours || []);
    const matchedArmour = allArmours.find(
      (a) =>
        a.name.toLowerCase() === cleanKey ||
        normalizeWeaponKey(a.name) === normExtracted ||
        normalizeWeaponKey(a.name) === normRaw
    );
    if (matchedArmour) {
      return {
        title: matchedArmour.name,
        category: 'Wargear & Armour',
        summary: `Confers a ${matchedArmour.save} Armour Save. ${matchedArmour.description}`,
      };
    }

    // Check Codex Wargear across all codices
    const allCodexWargear = DEFAULT_CODICES.flatMap((c) => c.wargear || []);
    const matchedWargear = allCodexWargear.find(
      (w) =>
        w.name.toLowerCase() === cleanKey ||
        normalizeWeaponKey(w.name) === normExtracted ||
        normalizeWeaponKey(w.name) === normRaw
    );
    if (matchedWargear) {
      return {
        title: matchedWargear.name,
        category: 'Wargear & Armour',
        summary: matchedWargear.description,
      };
    }

    // Check Relics across all codices
    const allRelics = DEFAULT_CODICES.flatMap((c) => c.relics || []);
    const matchedRelic = allRelics.find((r: any) => {
      const rName = r.name.toLowerCase().replace(/[\u2018\u2019]/g, "'");
      return (
        rName === cleanKey ||
        rName === rawClean ||
        normalizeWeaponKey(rName) === normExtracted ||
        normalizeWeaponKey(rName) === normRaw
      );
    });
    if (matchedRelic) {
      return {
        title: matchedRelic.name,
        category: 'Wargear & Armour',
        summary: matchedRelic.description,
        detail: matchedRelic.cost ? `Relic Cost: ${matchedRelic.cost} pts` : undefined,
      };
    }

    // Special retinue characters & sub-datasheets
    if (cleanKey.includes('gaerron the corpse master')) {
      return {
        title: 'Gaerron the Corpse Master',
        category: 'Buyable Upgrade',
        summary: 'M: 6" | WS: 5 | BS: 4 | S: 4 | T: 4 | W: 2 | I: 4 | A: 2 | Ld: 8 | Sv: 3+. Apothecary retinue character equipped with Narthecium (Feel No Pain 5+), Power Armour, Bolt Pistol, and CCW.',
      };
    }
    if (cleanKey.includes('katar garrix')) {
      return {
        title: 'Katar Garrix',
        category: 'Buyable Upgrade',
        summary: 'M: 6" | WS: 6 | BS: 4 | S: 4 | T: 4 | W: 2 | I: 4 | A: 2 | Ld: 8 | Sv: 3+. Headsman executioner retinue character armed with Headsman Axe, Power Armour, and Bolt Pistol.',
      };
    }
    if (cleanKey.includes('garlon soul eater')) {
      return {
        title: 'Garlon Soul Eater',
        category: 'Buyable Upgrade',
        summary: 'M: 6" | WS: 5 | BS: 5 | S: 4 | T: 4 | W: 2 | I: 4 | A: 2 | Ld: 9 | Sv: 3+. Dark champion retinue character armed with Power Weapon, Boltgun, and Power Armour.',
      };
    }
    if (cleanKey.includes('captain sargotta')) {
      return {
        title: 'Captain Sargotta',
        category: 'Buyable Upgrade',
        summary: 'M: 3" | WS: 4 | BS: 3 | S: 3 | T: 2 | W: 2 | I: 4 | A: 2 | Ld: 8 | Sv: 4+. Enforcer commander retinue character armed with Boltgun, Close Combat Weapon, and Carapace Armour.',
      };
    }

    // 9. Check Units in Codex across all codices (for keyword badges or unit profile tags)
    const normUnitKey = (str: string) =>
      str
        .toLowerCase()
        .replace(/absdrubael/g, 'asdrubael')
        .replace(/helions?/g, 'hellion')
        .replace(/kymerae/g, 'khymerae')
        .replace(/pack/g, '')
        .replace(/talos parasite engine/g, 'cronos parasite engine')
        .replace(/[^a-z0-9]/g, '')
        .replace(/s$/, '');

    const allUnits = DEFAULT_CODICES.flatMap((c) => c.units || []);
    const normTarget = normUnitKey(cleanKey);
    const matchedUnit = allUnits.find((u) => {
      const uNorm = normUnitKey(u.name);
      return (
        uNorm === normTarget ||
        (normTarget.length >= 6 && uNorm.includes(normTarget)) ||
        (uNorm.length >= 6 && normTarget.includes(uNorm))
      );
    });
    if (matchedUnit) {
      const st = matchedUnit.stats as any;
      const statsStr = typeof st === 'object' && st && 'WS' in st
        ? `M: ${st.M}" | WS: ${st.WS} | BS: ${st.BS} | S: ${st.S} | T: ${st.T} | W: ${st.W} | I: ${st.I} | A: ${st.A} | Ld: ${st.Ld} | Sv: ${st.Sv}${st.Inv ? ` | Inv: ${st.Inv}` : ''}`
        : 'Retinue composite datasheet';
      return {
        title: matchedUnit.name,
        category: 'Ability',
        summary: `${matchedUnit.role} (${matchedUnit.unitType}) | ${statsStr}`,
        detail: `Base Points: ${matchedUnit.points} pts | Rules: ${matchedUnit.specialRules.join(', ')}`,
      };
    }

    // Fallback
    return {
      title: extracted || name,
      category: 'Ability',
      summary: 'Rules description available in the official codex or core rules reference.',
    };
  },

  findReferencedRules(text?: string, currentTitle?: string): string[] {
    if (!text || typeof text !== 'string') return [];

    const cleanCurrent = (currentTitle || '')
      .toLowerCase()
      .replace(/\s*\([^)]*\)/g, '')
      .trim();

    const results: string[] = [];
    const seen = new Set<string>();

    const KNOWN_RULES: Array<{ name: string; hasParam?: boolean }> = [
      // Universal Special Rules with parameters
      { name: 'Feel no Pain', hasParam: true },
      { name: 'Feel No Pain', hasParam: true },
      { name: 'Hammer of Wrath', hasParam: true },
      { name: 'Fear', hasParam: true },
      { name: 'Bulky', hasParam: true },
      { name: 'Battle Smith', hasParam: true },
      { name: 'Firing Protocols', hasParam: true },
      { name: 'Furious Charge', hasParam: true },
      { name: 'Hatred', hasParam: true },
      { name: 'Preferred Enemy', hasParam: true },
      { name: 'Sprint', hasParam: true },
      { name: 'Psyker', hasParam: true },
      { name: 'Super Heavy', hasParam: true },
      { name: 'Indomitable Spirit', hasParam: true },
      { name: 'Priest', hasParam: true },
      { name: 'Fire Points', hasParam: true },
      { name: 'Firing Points', hasParam: true },
      { name: 'Transport', hasParam: true },
      // Weapon Special Rules with parameters
      { name: 'Poison', hasParam: true },
      { name: 'Rending', hasParam: true },
      { name: 'Haywire', hasParam: true },
      { name: 'Arcing', hasParam: true },
      { name: 'Bane', hasParam: true },
      { name: 'Barrage', hasParam: true },
      { name: 'Blast', hasParam: true },
      { name: 'Crushing', hasParam: true },
      { name: 'Murderous Strike', hasParam: true },
      { name: 'Sweeping', hasParam: true },
      { name: 'Ammo', hasParam: true },
      // Parameter-less USRs & Weapon USRs
      { name: 'Adamantium Will' },
      { name: 'Assault Vehicle' },
      { name: 'Battle-Hardened' },
      { name: 'Character' },
      { name: 'Counter Attack' },
      { name: 'Crusader' },
      { name: 'Deep Strike' },
      { name: 'Deny the Witch' },
      { name: 'Fade & Fire' },
      { name: 'Fade and Fire' },
      { name: 'Fleet' },
      { name: 'Fly' },
      { name: 'Hover' },
      { name: 'Expendable' },
      { name: 'Frenzy' },
      { name: 'Hit & Run' },
      { name: 'Hit and Run' },
      { name: 'Infiltrate' },
      { name: 'Infiltration' },
      { name: 'Last Stand' },
      { name: 'Monster Hunter' },
      { name: 'Move through Cover' },
      { name: 'Move Through Cover' },
      { name: 'Outflank' },
      { name: 'Relentless' },
      { name: 'Scout' },
      { name: 'Slow and Purposeful' },
      { name: 'Stubborn' },
      { name: 'Sudden Strike' },
      { name: 'Night Vision' },
      { name: 'Stealth' },
      { name: 'Shrouded' },
      { name: 'Tank Hunters' },
      { name: 'Tank Hunter' },
      { name: 'Zealot' },
      { name: 'Skirmisher' },
      { name: 'Support Squad' },
      { name: 'Rage' },
      { name: 'Regeneration' },
      { name: 'It Will Not Die' },
      { name: 'Skilled Rider' },
      { name: 'Siege Attackers' },
      { name: 'Piercing' },
      { name: 'Blind' },
      { name: 'Bombing Run' },
      { name: 'Concussive' },
      { name: 'Cumbersome' },
      { name: 'Force' },
      { name: 'Gets Hot!' },
      { name: 'Gets Hot' },
      { name: 'Ignores Cover' },
      { name: 'Lance' },
      { name: 'Master-Crafted' },
      { name: 'Master-crafted' },
      { name: 'Melta' },
      { name: 'Indirect Fire' },
      { name: 'Ordnance' },
      { name: 'Psychic Weapon' },
      { name: 'Precision Hits' },
      { name: 'Precision Strikes' },
      { name: 'Precision Shots' },
      { name: 'Pinning' },
      { name: 'Reach' },
      { name: 'Shred' },
      { name: 'Specialist Weapon' },
      { name: 'Spray' },
      { name: 'Skyfire' },
      { name: 'Sunder' },
      { name: 'Two-Handed' },
      { name: 'Linked' },
      { name: 'Unwieldy' },
      { name: 'Deflagrate' },
      { name: 'Parry' },
      { name: 'Swift Strike' },
      { name: 'Armourbane' },
      { name: 'Fleshbane' },
      { name: 'Instant Death' },
      // Army Special Rules
      { name: 'She Who Thirsts' },
      { name: 'Power from Pain' },
      { name: 'Combat Drugs' },
      { name: 'Reanimation Protocols' },
      { name: 'Living Metal' },
      { name: 'Command Protocols' },
      { name: 'For the Greater Good' },
      { name: 'Markerlight' },
      { name: 'Synapse' },
      { name: 'Shadow in the Warp' },
      { name: 'Instinctive Behaviour' },
      { name: 'Death to the False Emperor' },
      { name: 'Marks of Chaos' },
      { name: 'Daemonic Instability' },
      { name: 'Daemonic Alignment' },
      // Chaos Space Marine Supplement Rules
      { name: 'Skewered' },
      { name: 'Distorted Perfection' },
      { name: 'Soulburn' },
      { name: 'Inferno Shells' },
      { name: 'Conversion' },
      { name: 'Blood Hungry' },
      { name: 'Perfect Form' },
      { name: 'All is Dust' },
      { name: 'Rivals in Faith' },
      { name: 'True Undivided' },
      { name: 'Chosen of Chaos' },
      { name: 'Lone Killer' },
      { name: "Assassin's Eye" },
      { name: 'Forward Agent' },
      { name: 'Sabotage', hasParam: true },
      { name: 'Prey on the Weak' },
      { name: 'Firestorm of Tzeentch' },
      { name: 'Inexorable' },
      { name: 'Thrill Seekers' },
      { name: 'Iron Within, Iron Without' },
      { name: 'Abhor Mutation' },
      { name: 'The Butchers Nails' },
      { name: 'Brotherhood of Sorcerers' },
      { name: 'Warriors of Faith' },
      { name: 'In Midnight Clad' },
      { name: 'We are Legion' },
      { name: 'Shadow Operations' },
    ];

    for (const rule of KNOWN_RULES) {
      const cleanRuleName = rule.name.toLowerCase().replace(/\s*\([^)]*\)/g, '').trim();
      if (cleanCurrent && (cleanCurrent === cleanRuleName || cleanCurrent.includes(cleanRuleName) || cleanRuleName.includes(cleanCurrent))) {
        continue;
      }

      const escaped = rule.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const pattern = rule.hasParam
        ? new RegExp(`\\b${escaped}(?:\\s*\\(([^)]+)\\))?`, 'i')
        : new RegExp(`\\b${escaped}\\b`, 'i');

      const match = text.match(pattern);
      if (match) {
        let fullTitle = rule.name;
        if (rule.hasParam && match[1]) {
          fullTitle = `${rule.name} (${match[1]})`;
        }
        const key = fullTitle.toLowerCase();
        if (!seen.has(key)) {
          seen.add(key);
          results.push(fullTitle);
        }
      }
    }

    return results;
  },
};

