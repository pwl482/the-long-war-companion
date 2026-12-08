import fs from 'fs';

const codexChaosDaemons = {
  id: "codex-chaos-daemons",
  name: "Codex: Chaos Daemons",
  version: "v5.0",
  edition: "v5.0",
  faction: "Chaos Daemons",
  description: "Nightmarish denizens of the Immaterium formed from raw psychic energy and the eternal emotions of mortal souls, pouring into realspace to corrupt and consume all creation.",
  lore: "From the roiling warp they manifest: howling horrors of blood, pestilence, change, and excess. Daemons know neither mortality nor fatigue, sustained by the endless storm of Chaos and bound only by unstable tethers to reality that threaten to dissolve their gruesome forms back into the aether.",
  allegiances: [
    "Daemons Undivided",
    "Khorne",
    "Nurgle",
    "Slaanesh",
    "Tzeentch"
  ],
  armySpecialRules: [
    {
      name: "Daemonic Instability",
      description: "When a unit with this special rule fails a Panic test, instead of falling back the unit begins to flicker out of existence. Instead of Falling Back, the unit suffers D3 wounds with no saves of any kind which cannot be ignored. The unit then continues as normal as if it passed the Panic test."
    },
    {
      name: "Daemon",
      description: "A unit with this rule gains the Daemon Keyword. The Daemon unit has a 5+ Invulnerable save and the Fear (1) special rule. Daemon units have +1\" to their Movement (M) characteristic. (This is included in unit data sheets that have the Daemon special rule by default)."
    },
    {
      name: "Greater Daemon",
      description: "A unit with this special rule gains the Greater Daemon Keyword. A unit with this special rule has a 4+ Invulnerable save and gains the Battle-Hardened special rule."
    },
    {
      name: "Warp Surge",
      description: "At the start of each Battle round, roll 2D6 and consult the chart below. If your Army includes at least 1 unit with the Greater Daemon keyword, after rolling on the Warp Surge table you may modify the result by 1.\n• 2 Flickering tides: All Daemon units in your army worsen their Invulnerable Saves by 1 until the end of the battle round.\n• 3 Unexpected tide: Immediately summon 1 Flesh Hounds, Fiends of Slaanesh, Beast of Nurgle or Screamers of Tzeentch unit wholly within 9\" of a friendly Daemon character via Deep Strike (arrives automatically). No effect if no Character alive.\n• 4 Anchoring Tide: All Daemon units improve their Invulnerable saves by 1 until the end of the battle round (to a max of 3+).\n• 5 Strengthening Tide: All Daemon units gain +1 to their Strength (S) characteristic until the end of the battle round.\n• 6 Dark Prince Ascendant: All Daemon units gain +1 to their Movement (M) characteristic until the end of the round. In addition, all Slaanesh Daemon units gain the Fleet special rule until the end of the Battle Round.\n• 7 Plague Father Ascendant: All Daemon units gain +1 to their Toughness (T) characteristic until the end of the battle round. All Nurgle Daemon units immediately Heal 1 lost wound.\n• 8 Blood God Ascendant: All Daemon units gain +1 to their Attacks (A) characteristic until the end of the battle round. All Khorne Daemon units gain +1 to their Weapon Skill (WS) characteristic until the end of the battle round.\n• 9 Changer of Fate Ascendant: All Daemon gain +1 to their Ballistic Skill (BS) characteristic until the end of the phase. All Tzeentch Daemon units gain the Linked special rule on each Ranged & Psychic weapons until end of phase.\n• 10 Hellfire Rain: Immediately make D3 attacks anywhere on the board with a strength 6, AP4, Blast (Large) weapon that hits on a 4+.\n• 11 Warp Rift: Immediately select 1 Daemon unit on the battlefield. Remove it from play and place it back anywhere more than 9\" away from enemy models.\n• 12 Great Incursion: Immediately summon 1 Bloodletter, Daemonettes, Plaguebearer or Pink Horror unit wholly within 9\" of a friendly Daemon character via Deep Strike (arrives automatically)."
    }
  ],
  wargear: [
    {
      name: "Instruments of Chaos",
      category: "Universal Wargear",
      description: "A unit that includes a model equipped with this wargear gains the Sprint (1) special rule."
    },
    {
      name: "Daemonic Banner",
      category: "Universal Wargear",
      description: "A unit which includes a model equipped with this wargear counts as scoring 1 additional wound for the purposes of combat resolution. In addition, once per game, a unit that includes a model with this wargear may invoke it to return D3 slain models back to the unit in coherency. Further, friendly units which arrive from Deep Strike within 12” of a model equipped with this wargear do not scatter."
    },
    {
      name: "Wings",
      category: "Mobility",
      description: "A model with this wargear increases their Movement (M) characteristic to 12”. It gains the Hammer of Wrath (1), Fly and Deep strike special rules."
    },
    {
      name: "Daemonic Steed",
      category: "Mobility",
      description: "A unit that is equipped with a Daemonic Steed becomes a Cavalry type unit. In addition, it gains +1 Strength (S), Toughness (T) and Wounds (W) Characteristics."
    },
    {
      name: "Daemonic Chariot",
      category: "Mobility",
      description: "A unit with the Daemonic Chariot becomes a Cavalry type unit. In addition, it gains +2 to its Toughness (T), Attacks (A) and Wounds (W) characteristics."
    },
    {
      name: "Mark of Chaos Undivided",
      category: "Chaos Mark",
      description: "Gains Undivided keyword (joins/joined by Undivided, Khorne, Tzeentch, Nurgle, Slaanesh). Gains Fear (1) (or +1 to existing). If failing Panic test, suffers D3 wounds instead of falling back. Unlocks Lore of Slaanesh, Nurgle, and Tzeentch if Psyker."
    },
    {
      name: "Mark of Khorne",
      category: "Chaos Mark",
      description: "Gains Khorne keyword (joins/joined by Khorne or Undivided). Gains Furious Charge (or +1 Attack if already has Furious Charge). Psykers cannot purchase."
    },
    {
      name: "Mark of Tzeentch",
      category: "Chaos Mark",
      description: "Gains Tzeentch keyword (joins/joined by Tzeentch or Undivided). +1 to Invulnerable saves (max 3+), or 6+ Invulnerable save if none. Psykers may re-roll 1 dice on Psychic Tests. Unlocks Lore of Tzeentch."
    },
    {
      name: "Mark of Nurgle",
      category: "Chaos Mark",
      description: "Gains Nurgle keyword (joins/joined by Nurgle or Undivided). Gains Feel no Pain (5+). If no Wounds characteristic, gains Heavy Cover. Unlocks Lore of Nurgle."
    },
    {
      name: "Mark of Slaanesh",
      category: "Chaos Mark",
      description: "Gains Slaanesh keyword (joins/joined by Slaanesh or Undivided). +1 to Initiative (I) characteristic and gains Sudden Strike special rule. Unlocks Lore of Slaanesh."
    }
  ],
  armours: [
    {
      name: "Brass Armour",
      save: "4+",
      description: "Sturdy Brass Armour which comes in many forms. It confers a 4+ Armour Save and the Adamantium Will special rule."
    },
    {
      name: "Warp Scaled Hide",
      save: "4+",
      description: "Shifting warp powered scales. Confers a 4+ Armour save."
    },
    {
      name: "Warp Armour",
      save: "3+",
      description: "Armour forged within the immaterial realm. It confers a 3+ Armour save."
    }
  ],
  relics: [
    {
      name: "Rift Bringer",
      cost: 10,
      description: "One Character unit without Unique and no other Relic. During deployment, place down 1 Rift Marker anywhere on the battlefield."
    },
    {
      name: "Warp Reserve",
      cost: 30,
      description: "One Character unit without Unique and no other Relic. The first time a model with this wargear is slain and removed from play, place it in reserves instead with D3 Wounds remaining. Arrives start of next turn via Deep Strike."
    },
    {
      name: "The Armour of Scorn",
      cost: 15,
      description: "One Character unit with Khorne keyword without Unique and no other Relic. Gains a 3+ Armour Save. Enemy units with lower Leadership suffer -1 to Wound Rolls against the Bearer."
    },
    {
      name: "A'rgath, King of Blades",
      cost: 10,
      description: "One Character unit with Khorne keyword without Unique and no other Relic. May exchange Hellblade, Daemonic Great Weapon or Axe of Khorne for A'rgath, King of Blades.",
      weapon: {
        name: "A'rgath, King of Blades",
        type: "Melee",
        range: "Melee",
        strength: "+1",
        ap: 2,
        rules: ["Master-Crafted", "Swift Strike", "Murderous Strike (5+)", "Parry"]
      }
    },
    {
      name: "Grotti the Nurgling",
      cost: 15,
      description: "One Character unit with Nurgle keyword without Unique and no other Relic. Enemy units within 3” suffer -1 to Toughness (T) characteristic."
    },
    {
      name: "The Doomsday Bell",
      cost: 30,
      description: "One Character unit with Nurgle keyword without Unique and no other Relic. All enemy units on the battlefield suffer -1 to Leadership (LD) while bearer is alive on the battlefield."
    },
    {
      name: "Silvershard",
      cost: 10,
      description: "One Character unit with Slaanesh keyword without Unique and no other Relic. May exchange Daemonic Great Weapon or Witstealer Sword for Silvershard.",
      weapon: {
        name: "Silvershard",
        type: "Melee",
        range: "Melee",
        strength: "User",
        ap: 2,
        rules: ["Master-Crafted", "Swift Strike", "Precision Hits", "Parry"]
      }
    },
    {
      name: "The Slothful Claw",
      cost: 15,
      description: "One Character unit with Slaanesh keyword without Unique and no other Relic. May exchange Malefic Talon, Piercing Claws or Snapping Claws for The Slothful Claw.",
      weapon: {
        name: "The Slothful Claw",
        type: "Melee",
        range: "Melee",
        strength: "+2",
        ap: 2,
        rules: ["Master-Crafted", "Specialist Weapon"]
      }
    },
    {
      name: "The Endless Grimoire",
      cost: 50,
      description: "One Character unit with Tzeentch keyword without Unique and no other Relic. Once per game, can attempt to cast 1 Psychic Power or Psychic Weapon from any codex."
    },
    {
      name: "The Impossible Robe",
      cost: 15,
      description: "One Character unit with Tzeentch keyword without Unique and no other Relic. Re-rolls Invulnerable Save rolls of 1."
    }
  ],
  weapons: {
    "Warp Weapons": [
      { name: "Rift Barb", type: "Assault 2", range: "18\"", strength: "User", ap: 5, rules: ["Rending (6+)"] },
      { name: "Hell Flame", type: "Pistol 1", range: "8\"", strength: "User", ap: 5, rules: [] },
      { name: "Spine Volley", type: "Assault 4", range: "12\"", strength: "User", ap: 6, rules: [] },
      { name: "Close Combat Weapon", type: "Melee", range: "Melee", strength: "User", ap: "-", rules: [] },
      { name: "Daemonic Great Weapon", type: "Melee", range: "Melee", strength: "+2", ap: 2, rules: ["Two-Handed", "Crushing (6+)"] },
      { name: "Harvester Cannon", type: "Heavy 3", range: "48\"", strength: 7, ap: 5, rules: ["Crushing (5+)"] },
      { name: "Phlegm Bombardment", type: "Heavy 1", range: "36\"", strength: 8, ap: 4, rules: ["Blast (Large)"] },
      { name: "Iron Claw", type: "Melee", range: "Melee", strength: "+4", ap: 2, rules: ["Crushing (4+)", "Unwieldy"] },
      { name: "Warp Sword", type: "Melee", range: "Melee", strength: "User", ap: 2, rules: ["Sweeping (2)"] },
      { name: "Warp Claw", type: "Melee", range: "Melee", strength: "+4", ap: 2, rules: ["Concussive", "Crushing (5+)", "Force"] },
      { name: "Hellfire", type: "Assault 1", range: "12\"", strength: 5, ap: 4, rules: ["Spray"] },
      { name: "Malefic Talon", type: "Melee", range: "Melee", strength: "User", ap: 4, rules: ["Shred"] },
      { name: "Warp Bolter", type: "Rapid Fire 1", range: "24\"", strength: 4, ap: 4, rules: [] }
    ],
    "Khornate Weapons": [
      { name: "Great Axe of Khorne", type: "Melee", range: "Melee", strength: "+2", ap: 1, rules: ["Two-Handed", "Sweeping (2)", "Reach"] },
      { name: "Axe of Khorne", type: "Melee", range: "Melee", strength: "+1", ap: 2, rules: ["Unwieldy"] },
      { name: "Lash of Khorne", type: "Melee", range: "Melee", strength: "User", ap: 5, rules: ["Swift Strike"] },
      { name: "Blood Flail", type: "Melee", range: "Melee", strength: "X2", ap: 3, rules: ["Crushing (4+)", "Unwieldy"] },
      { name: "Hellblade", type: "Melee", range: "Melee", strength: "User", ap: 3, rules: ["Murderous Strike (6+)"] },
      { name: "Skull Cannon", type: "Heavy 1", range: "48\"", strength: 8, ap: 4, rules: ["Blast (Small)"] },
      { name: "Slaughter & Carnage", type: "Melee", range: "Melee", strength: "+1", ap: 3, rules: ["Specialist Weapon", "Master-Crafted"] },
      { name: "Slaughtering Blade", type: "Melee", range: "Melee", strength: "User", ap: 2, rules: ["Master-Crafted", "Arcing (5+)"] },
      { name: "The Executioners Axe", type: "Melee", range: "Melee", strength: "+2", ap: 2, rules: ["Master-Crafted", "Unwieldy", "Crushing (6+)"] },
      { name: "The Slayer Sword", type: "Melee", range: "Melee", strength: "+1", ap: 2, rules: ["Precision Hits", "Murderous Strike (5+)", "Master-Crafted"] },
      { name: "Soul Rending Claws", type: "Melee", range: "Melee", strength: "User", ap: 3, rules: ["Shred"] }
    ],
    "Nurglite Weapons": [
      { name: "Bile Blade", type: "Melee", range: "Melee", strength: "User", ap: 3, rules: ["Poison (3+)", "Sacrificial"] },
      { name: "Bilesword", type: "Melee", range: "Melee", strength: "User", ap: 3, rules: ["Poison (3+)"] },
      { name: "Doomsday Bell", type: "Melee", range: "Melee", strength: "+2", ap: 2, rules: ["Crushing (4+)", "Concussive"] },
      { name: "Plague Flail", type: "Melee", range: "Melee", strength: "X2", ap: 3, rules: ["Crushing (5+)", "Poison (4+)", "Unwieldy"] },
      { name: "Bale Sword", type: "Melee", range: "Melee", strength: "User", ap: 3, rules: ["Poison (4+)"] },
      { name: "Plaguesword", type: "Melee", range: "Melee", strength: "User", ap: 6, rules: ["Poison (4+)"] },
      { name: "Putrid Appendages", type: "Melee", range: "Melee", strength: "User", ap: 5, rules: ["Poison (4+)"] },
      { name: "Prehensile Proboscis", type: "Melee", range: "Melee", strength: "+1", ap: 4, rules: ["Rending (6+)", "Poison (4+)"] },
      { name: "Death Heads", type: "Grenade 1", range: "12\"", strength: 1, ap: "-", rules: ["Poison (4+)", "Blast (Small)"] },
      { name: "Gnarlrod", type: "Melee", range: "Melee", strength: "+1", ap: 3, rules: ["Master-Crafted", "Force (4+)", "Poison (4+)"] },
      { name: "Streams of Brackish Filth", type: "Assault 1", range: "12\"", strength: 3, ap: "-", rules: ["Spray", "Poison (4+)"] },
      { name: "Gaping Maw", type: "Melee", range: "Melee", strength: "User", ap: 4, rules: ["Crushing (4+)"] },
      { name: "Lopping Sheers", type: "Melee", range: "Melee", strength: "+1", ap: 4, rules: ["Precision Strikes", "Poison (4+)"] },
      { name: "Mulch's Acid Maw", type: "Melee", range: "Melee", strength: "User", ap: 3, rules: ["Poison (4+)"] }
    ],
    "Slaaneshi Weapons": [
      { name: "Ritual Knife", type: "Melee", range: "Melee", strength: "User", ap: 3, rules: ["Sacrificial"] },
      { name: "Witstealer Sword", type: "Melee", range: "Melee", strength: "+1", ap: 3, rules: ["Precision Hits", "Parry"] },
      { name: "Snapping Claws", type: "Melee", range: "Melee", strength: "User", ap: 3, rules: ["Rending (5+)"] },
      { name: "Living Whip", type: "Melee", range: "Melee", strength: "User", ap: 6, rules: ["Swift Strike", "Reach"] },
      { name: "Piercing Claws", type: "Melee", range: "Melee", strength: "User", ap: 5, rules: ["Rending (6+)"] },
      { name: "Lashes of Torment", type: "Melee", range: "Melee", strength: "User", ap: 6, rules: ["Blind", "Concussive", "Reach"] },
      { name: "Dissecting Claws", type: "Melee", range: "Melee", strength: "User", ap: 5, rules: ["Rending (5+)"] },
      { name: "Barbed Tail", type: "Melee", range: "Melee", strength: "User", ap: 3, rules: [] },
      { name: "Heartstring Lyre (Cacophonous Melody)", type: "Heavy 6", range: "24\"", strength: 4, ap: 5, rules: ["Variable", "Ignores Cover"] },
      { name: "Heartstring Lyre (Euphonic Blast)", type: "Heavy 1", range: "30\"", strength: 8, ap: 3, rules: ["Variable", "Blast (Small)", "Barrage (2)", "Ignores Cover"] },
      { name: "Coiled Tentacles", type: "Melee", range: "Melee", strength: "User", ap: 4, rules: ["Sweeping (2)"] },
      { name: "Bladed Axle", type: "Melee", range: "Melee", strength: "User", ap: 5, rules: ["Sweeping (2)", "Piercing"] },
      { name: "Soul Piercer", type: "Melee", range: "Melee", strength: "+1", ap: 2, rules: ["Master-Crafted", "Precision Hits", "Reach"] },
      { name: "The Blade of Shadows", type: "Melee", range: "Melee", strength: "User", ap: 1, rules: ["Master-Crafted", "Bane"] }
    ],
    "Tzeentchian Weapons": [
      { name: "Staff of Tzeentch (Melee)", type: "Melee", range: "Melee", strength: "User", ap: 4, rules: ["Force"] },
      { name: "Baleful Sword", type: "Melee", range: "Melee", strength: "User", ap: 3, rules: ["Master-Crafted", "Force"] },
      { name: "Rod of Sorcery", type: "Assault 3", range: "30\"", strength: 6, ap: 3, rules: [] },
      { name: "Coruscating Flames", type: "Assault 2", range: "18\"", strength: "User", ap: 5, rules: [] },
      { name: "Staff of Change", type: "Melee", range: "Melee", strength: "+1", ap: 4, rules: ["Force"] },
      { name: "Lamprey Bites", type: "Melee", range: "Melee", strength: "+2", ap: 4, rules: [] },
      { name: "Flickering Flames (Shooting)", type: "Assault 1", range: "8\"", strength: 5, ap: 4, rules: ["Spray"] },
      { name: "Flickering Flames (Melee)", type: "Melee", range: "Melee", strength: "User", ap: 5, rules: ["Shred"] },
      { name: "Fire of Tzeentch", type: "Assault 2", range: "18\"", strength: 8, ap: 1, rules: ["Melta"] },
      { name: "Staff of Tomorrow", type: "Melee", range: "Melee", strength: "+1", ap: 3, rules: ["Master-Crafted", "Force", "Reach"] },
      { name: "The Tricksters Staff", type: "Melee", range: "Melee", strength: "*", ap: "*", rules: ["Morphing Form"] }
    ],
    "Psychic Powers & Weapons": [
      { name: "Plague Wind", type: "Assault 1", range: "18\"", strength: 1, ap: "-", rules: ["Blast (Large)", "Poison (4+)", "Deflagrate", "Psychic Weapon"] },
      { name: "Sonic Shockwave", type: "Assault D6+2", range: "12\"", strength: 5, ap: 4, rules: ["Ignores Cover", "Psychic Weapon"] },
      { name: "Sensory Overload", type: "Assault 4", range: "24\"", strength: 2, ap: "-", rules: ["Blind", "Concussive", "Pinning", "Psychic Weapon"] },
      { name: "Bolt of Change", type: "Heavy 1", range: "18\"", strength: "+2", ap: 2, rules: ["Psychic Weapon"] }
    ]
  },
  warlordTraits: [
    {
      id: "wt-rage-incarnate",
      category: "Khorne",
      name: "Rage Incarnate",
      lore: "The fury with which this Daemon hurls itself at the enemy serves as a beacon of wrath to its like-minded minions.",
      effect: "Friendly Khorne Daemon units attached to a model with this warlord trait or within 12” of a Greater Daemon model with this Warlord trait gain the Frenzy special rule."
    },
    {
      id: "wt-devastating-blow",
      category: "Khorne",
      name: "Devastating Blow",
      lore: "The Blood God has granted this Daemon the strength to fell even the greatest enemies with a single, almighty blow.",
      effect: "Any to wound roll of an unmodified 6 with a melee weapon this Warlord is equipped with is treated as an Instant Death Wound even if the Strength of the attackers weapon is not double the Toughness (T) characteristic of the target."
    },
    {
      id: "wt-oblivious-to-pain",
      category: "Khorne",
      name: "Oblivious to Pain",
      lore: "Nothing will keep this Daemon from the slaughter; not even injury will slow his advance, and only serves to stoke its anger.",
      effect: "A model with this Warlord trait gains the Feel no Pain (6+) special rule and may re-roll Regeneration rolls of 1."
    },
    {
      id: "wt-blessed-with-corpulence",
      category: "Nurgle",
      name: "Blessed with Corpulence",
      lore: "Nurgle’s blessing upon this Daemon is plain to see, for his frame is hideously bloated and riddled with corruption.",
      effect: "A model with this Warlord trait increases its Wounds (W) characteristic by 1."
    },
    {
      id: "wt-virulent-touch",
      category: "Nurgle",
      name: "Virulent Touch",
      lore: "So saturated with noxious toxins and vile poisons is this Daemon that its merest touch ensures a gruesome and deadly demise.",
      effect: "A model with this Warlord trait gains the Shred special rule on any weapons it is equipped with that have the Poison (x) special rule."
    },
    {
      id: "wt-plaguefly-hive",
      category: "Nurgle",
      name: "Plaguefly Hive",
      lore: "This Daemon’s pockmarked hide conceals a colony of plagueflies that swarm forth to bite and bedevil the foe should they get too close.",
      effect: "Enemy units engaged in combat with a model with this Warlord trait suffer -1 to their Initiative (I) and Weapon Skill (WS) characteristics."
    },
    {
      id: "wt-celerity-of-slaanesh",
      category: "Slaanesh",
      name: "Celerity of Slaanesh",
      lore: "This Daemon is possessed of an incredible swiftness and is able to close upon its prey with impossible speed.",
      effect: "A model with this Warlord Trait increases its Movement (M) characteristic by 6”."
    },
    {
      id: "wt-bewitching-aura",
      category: "Slaanesh",
      name: "Bewitching Aura",
      lore: "Even the most disciplined warriors can succumb to this Daemon’s beguilements, all thoughts of fighting lost as they stand slack-jawed in a haze of hallucinatory desire.",
      effect: "At the start of each Combat Phase, select a single enemy model within 3” of the model with this Warlord trait. The target unit must make a Leadership (LD) test. On a pass, nothing happens. On a fail, the unit is reduced to Initiative (I) 1 this Combat Phase."
    },
    {
      id: "wt-quicksilver-duellist",
      category: "Slaanesh",
      name: "Quicksilver Duellist",
      lore: "This Daemon fights with phenomenal skill and grace when confronted by another champion.",
      effect: "A Warlord with this trait gains the Preferred Enemy (Infantry) special rule and Precision Hits special on all Melee weapons it is equipped with."
    },
    {
      id: "wt-warp-tether",
      category: "Tzeentch",
      name: "Warp Tether",
      lore: "This Daemon is blessed with an iron grip on the mortal world, and is able to sustain its minions with the power of the warp.",
      effect: "Friendly Daemon units wholly within 12” of a model with this Warlord trait can re-roll failed Pinning and Panic tests."
    },
    {
      id: "wt-lorekeeper-of-tzeentch",
      category: "Tzeentch",
      name: "Lorekeeper of Tzeentch",
      lore: "Tzeentch has gifted this Daemon with stewardship of the Hidden Library within the Impossible Fortress.",
      effect: "A model with this Warlord trait may roll 3D6 when attempting to cast a Psychic Power and take any result they wish. The Warlord gains the Firing Protocols (2) special rule."
    },
    {
      id: "wt-born-of-sorcery",
      category: "Tzeentch",
      name: "Born of Sorcery",
      lore: "Tapping into the infinite power of the warp comes as easily to this daemon as breathing air does to a mortal.",
      effect: "When a model with this Warlord trait would suffer a Perils of the Warp, do not roll on the table. The result is always treated as if you rolled 5."
    }
  ],
  ritesOfWar: [
    {
      id: "row-warp-incursion",
      name: "Warp Incursion",
      lore: "As the fabric of reality gives way, the neverborn tear their way into the material realm to sow misery, death and anarchy.",
      restrictions: [
        "Your army must include at least 1 Herald unit.",
        "Your army must include at least 1 Greater Daemon unit.",
        "Either a Greater Daemon, Daemon Prince or a Herald must be your Warlord."
      ],
      benefits: [
        "Place on the board 3 Warp Portal Markers during deployment. Daemon units that arrive via Deep Strike wholly within 12\" of a Warp Portal Marker never scatter.",
        "You may include 1 additional HQ, Troops, Fast Attack, Elites and Heavy Support choice for every 1000pts.",
        "You may field Daemon Brutes as Troops choices."
      ]
    },
    {
      id: "row-brass-stampede",
      name: "Brass Stampede",
      lore: "Howling as they tear their way through the fabric of reality, the minions of Khorne stampede with a guttural war cry.",
      restrictions: [
        "Your army may only include units with the Khorne keyword.",
        "Your army must include at least 1 unit of Bloodcrushers.",
        "Your army must include at least 1 Herald or Greater Daemon."
      ],
      benefits: [
        "You may field Bloodcrushers as Troops choices.",
        "Bloodthirsters are now Limit: 3 per Detachment instead of 1.",
        "You may include 1 additional Troops, Fast Attack, and Elite slot per 1000pts."
      ]
    },
    {
      id: "row-tallyband",
      name: "Tallyband",
      lore: "When the Cohorts of Nurgle emerge from the plague-ridden warp scape into the material world, it is often as Tallybands.",
      restrictions: [
        "Your army may only include units with the Nurgle Keyword.",
        "Your army must include either Epidemius or a Spoilpox Scrivener.",
        "Your army must include at least 1 Herald or Greater Daemon."
      ],
      benefits: [
        "You may field Plague Drones as Troops choices.",
        "Great Unclean Ones are Limited: 3 per detachment instead of 1.",
        "You may include 1 additional Troops, Fast Attack and Elites slot per 1000pts."
      ]
    },
    {
      id: "row-court-of-excess",
      name: "Court of Excess",
      lore: "The Daemons of Slaanesh gather into courts around those who have achieved the greatest of perversions and excess.",
      restrictions: [
        "Your army may only include units with the Slaanesh Keyword.",
        "Your army must include at least 1 Greater Daemon.",
        "Your army must not include Soul Grinders or Chaos Spawn."
      ],
      benefits: [
        "You may field Hellflayer Chariots units as Heavy Support choices.",
        "Keepers of Secrets are now Limited: 3 instead of 1.",
        "You may field Seekers as Troop choices."
      ]
    },
    {
      id: "row-warp-flux-conclave",
      name: "Warp Flux Conclave",
      lore: "Within the twisting landscapes of the warp governed by the great changer, cabals and conclaves gather to plot and scheme.",
      restrictions: [
        "Your army may only include units with the Tzeentch Keyword.",
        "Your army must include at least 2 units of Pink Horrors.",
        "Your army must include at least 1 unit of Screamers of Tzeentch."
      ],
      benefits: [
        "You may field Screamers of Tzeentch as Troops choices.",
        "Lord of Change are now Limited: 3 per detachment instead of 1.",
        "You may include 1 additional Troopers, Fast Attack and Elites slot in your army per 1000pts."
      ]
    }
  ],
  units: [
  {
    "id": "unit-cd-daemon-prince",
    "name": "Daemon Prince",
    "role": "HQ",
    "points": 135,
    "unitType": "Monster",
    "modelsCount": 1,
    "stats": {
      "Daemon Prince": {
        "M": "9\"",
        "WS": 6,
        "BS": 6,
        "S": 6,
        "T": 6,
        "W": 4,
        "A": 4,
        "I": 6,
        "Ld": 10,
        "Sv": "-"
      }
    },
    "defaultWargear": [
      "2 Malefic Talon"
    ],
    "specialRules": [
      "Daemon",
      "Warp Surge",
      "Daemonic Instability",
      "Deep Strike",
      "Regeneration",
      "Move Through Cover",
      "Hammer of Wrath (1)",
      "Character",
      "Limit: 1 Per Detachment"
    ],
    "keywords": [
      "Chaos",
      "Chaos Daemons",
      "Daemon",
      "Daemon Prince"
    ],
    "options": [
      {
        "id": "opt-cd-dp-khorne",
        "name": "The Mark of Khorne",
        "cost": 10,
        "type": "purchase_wargear"
      },
      {
        "id": "opt-cd-dp-nurgle",
        "name": "The Mark of Nurgle",
        "cost": 10,
        "type": "purchase_wargear"
      },
      {
        "id": "opt-cd-dp-slaanesh",
        "name": "The Mark of Slaanesh",
        "cost": 10,
        "type": "purchase_wargear"
      },
      {
        "id": "opt-cd-dp-tzeentch",
        "name": "The Mark of Tzeentch",
        "cost": 10,
        "type": "purchase_wargear"
      },
      {
        "id": "opt-cd-dp-wings",
        "name": "Wings",
        "cost": 15,
        "type": "purchase_wargear"
      },
      {
        "id": "opt-cd-dp-armour",
        "name": "Warp Armour",
        "cost": 20,
        "type": "purchase_wargear"
      },
      {
        "id": "opt-cd-dp-greatweapon",
        "name": "Exchange 1 Malefic Talon for Daemonic Great Weapon",
        "cost": 15,
        "type": "exchange_weapon"
      },
      {
        "id": "opt-cd-dp-psyker1",
        "name": "Psyker (1) (if not Khorne)",
        "cost": 10,
        "type": "upgrade_character"
      },
      {
        "id": "opt-cd-dp-psyker2",
        "name": "Psyker (2) (if Tzeentch)",
        "cost": 10,
        "type": "upgrade_character"
      },
      {
        "id": "opt-cd-dp-warp-bolter",
        "name": "Warp Bolter",
        "cost": 1,
        "type": "purchase_wargear"
      },
      {
        "id": "opt-cd-dp-rift-barb",
        "name": "Rift Barb",
        "cost": 2,
        "type": "purchase_wargear"
      },
      {
        "id": "opt-cd-dp-hell-flame",
        "name": "Hell Flame",
        "cost": 2,
        "type": "purchase_wargear"
      },
      {
        "id": "opt-cd-dp-spine-volley",
        "name": "Spine Volley",
        "cost": 3,
        "type": "purchase_wargear"
      },
      {
        "id": "opt-cd-dp-hellfire",
        "name": "Hellfire",
        "cost": 5,
        "type": "purchase_wargear"
      }
    ]
  },
  {
    "id": "unit-cd-bloodthirster",
    "name": "Bloodthirster",
    "role": "HQ",
    "points": 220,
    "unitType": "Monster",
    "modelsCount": 1,
    "stats": {
      "Bloodthirster": {
        "M": "13\"",
        "WS": 6,
        "BS": 6,
        "S": 7,
        "T": 7,
        "W": 6,
        "A": 8,
        "I": 6,
        "Ld": 10,
        "Sv": "4+"
      }
    },
    "defaultWargear": [
      "Mark of Khorne",
      "Brass Armour",
      "Great Axe of Khorne",
      "Wings"
    ],
    "specialRules": [
      "Daemon",
      "Greater Daemon",
      "Daemonic Instability",
      "Warp Surge",
      "Deep Strike",
      "Regeneration",
      "Move Through Cover",
      "Hammer of Wrath (1)",
      "Fly",
      "Adamantium Will",
      "Furious Charge",
      "Character",
      "Limit: 1 Per Detachment"
    ],
    "keywords": [
      "Chaos",
      "Chaos Daemons",
      "Daemon",
      "Greater Daemon",
      "Khorne",
      "Bloodthirster"
    ],
    "options": [
      {
        "id": "opt-cd-bt-exalted",
        "name": "Upgrade to Exalted Daemon (+1 WS, S, T, A, Ld)",
        "cost": 40,
        "type": "upgrade_character"
      },
      {
        "id": "opt-cd-bt-axe-flail",
        "name": "Exchange Great Axe for Axe of Khorne and Blood Flail",
        "cost": 15,
        "type": "exchange_weapon"
      },
      {
        "id": "opt-cd-bt-axe-lash",
        "name": "Exchange Great Axe for Axe of Khorne and Lash of Khorne",
        "cost": 10,
        "type": "exchange_weapon"
      },
      {
        "id": "opt-cd-bt-riftbarbs",
        "name": "Riftbarbs",
        "cost": 2,
        "type": "purchase_wargear"
      },
      {
        "id": "opt-cd-bt-hellflame",
        "name": "Hell Flame",
        "cost": 2,
        "type": "purchase_wargear"
      },
      {
        "id": "opt-cd-bt-spinevolley",
        "name": "Spine Volley",
        "cost": 3,
        "type": "purchase_wargear"
      },
      {
        "id": "opt-cd-bt-hellfire",
        "name": "Hellfire",
        "cost": 5,
        "type": "purchase_wargear"
      }
    ]
  },
  {
    "id": "unit-cd-great-unclean-one",
    "name": "Great Unclean One",
    "role": "HQ",
    "points": 210,
    "unitType": "Monster",
    "modelsCount": 1,
    "stats": {
      "Great Unclean One": {
        "M": "9\"",
        "WS": 6,
        "BS": 6,
        "S": 7,
        "T": 8,
        "W": 6,
        "A": 6,
        "I": 6,
        "Ld": 10,
        "Sv": "-"
      }
    },
    "defaultWargear": [
      "Mark of Nurgle",
      "Plague Flail",
      "Bilesword"
    ],
    "specialRules": [
      "Daemon",
      "Greater Daemon",
      "Daemonic Instability",
      "Warp Surge",
      "Deep Strike",
      "Regeneration",
      "Move Through Cover",
      "Hammer of Wrath (1)",
      "Psyker (1)",
      "Feel No Pain (5+)",
      "Character",
      "Limit: 1 Per Detachment"
    ],
    "keywords": [
      "Chaos",
      "Chaos Daemons",
      "Daemon",
      "Greater Daemon",
      "Psyker",
      "Nurgle",
      "Great Unclean One"
    ],
    "options": [
      {
        "id": "opt-cd-guo-exalted",
        "name": "Upgrade to Exalted Daemon (+1 WS, S, T, A, Ld)",
        "cost": 40,
        "type": "upgrade_character"
      },
      {
        "id": "opt-cd-guo-doomsday-bell",
        "name": "Exchange Bilesword for Doomsday Bell",
        "cost": 20,
        "type": "exchange_weapon"
      },
      {
        "id": "opt-cd-guo-bile-blade",
        "name": "Exchange Plague Flail for Bile Blade",
        "cost": 5,
        "type": "exchange_weapon"
      }
    ]
  },
  {
    "id": "unit-cd-keeper-of-secrets",
    "name": "Keeper of Secrets",
    "role": "HQ",
    "points": 225,
    "unitType": "Monster",
    "modelsCount": 1,
    "stats": {
      "Keeper of Secrets": {
        "M": "9\"",
        "WS": 8,
        "BS": 6,
        "S": 7,
        "T": 7,
        "W": 6,
        "A": 6,
        "I": 7,
        "Ld": 10,
        "Sv": "-"
      }
    },
    "defaultWargear": [
      "Mark of Slaanesh",
      "Snapping Claws",
      "Witstealer Sword",
      "Ritual Knife"
    ],
    "specialRules": [
      "Daemon",
      "Greater Daemon",
      "Daemonic Instability",
      "Warp Surge",
      "Deep Strike",
      "Regeneration",
      "Move Through Cover",
      "Hammer of Wrath (1)",
      "Psyker (1)",
      "Sudden Strike",
      "Character",
      "Limit: 1 Per Detachment"
    ],
    "keywords": [
      "Chaos",
      "Chaos Daemons",
      "Daemon",
      "Greater Daemon",
      "Psyker",
      "Slaanesh",
      "Keeper of Secrets"
    ],
    "options": [
      {
        "id": "opt-cd-kos-exalted",
        "name": "Upgrade to Exalted Daemon (+1 WS, S, T, A, Ld)",
        "cost": 40,
        "type": "upgrade_character"
      },
      {
        "id": "opt-cd-kos-living-whip",
        "name": "Exchange Ritual Knife for Living Whip",
        "cost": 0,
        "type": "exchange_weapon"
      },
      {
        "id": "opt-cd-kos-sinistrious-hand",
        "name": "Exchange Ritual Knife for Sinistrious Hand",
        "cost": 0,
        "type": "exchange_weapon"
      },
      {
        "id": "opt-cd-kos-shining-aegis",
        "name": "Exchange Ritual Knife for Shining Aegis",
        "cost": 5,
        "type": "exchange_weapon"
      }
    ]
  },
  {
    "id": "unit-cd-lord-of-change",
    "name": "Lord of Change",
    "role": "HQ",
    "points": 205,
    "unitType": "Monster",
    "modelsCount": 1,
    "stats": {
      "Lord of Change": {
        "M": "13\"",
        "WS": 6,
        "BS": 8,
        "S": 7,
        "T": 7,
        "W": 6,
        "A": 6,
        "I": 6,
        "Ld": 10,
        "Sv": "-"
      }
    },
    "defaultWargear": [
      "Mark of Tzeentch",
      "Staff of Tzeentch",
      "Wings"
    ],
    "specialRules": [
      "Daemon",
      "Greater Daemon",
      "Daemonic Instability",
      "Warp Surge",
      "Deep Strike",
      "Regeneration",
      "Move Through Cover",
      "Hammer of Wrath (1)",
      "Fly",
      "Psyker (3)",
      "Firing Protocols (2)",
      "Character",
      "Limit: 1 Per Detachment"
    ],
    "keywords": [
      "Chaos",
      "Chaos Daemons",
      "Daemon",
      "Greater Daemon",
      "Psyker",
      "Tzeentch",
      "Lord of Change"
    ],
    "options": [
      {
        "id": "opt-cd-loc-exalted",
        "name": "Upgrade to Exalted Daemon (+1 WS, S, T, A, Ld)",
        "cost": 10,
        "type": "upgrade_character"
      },
      {
        "id": "opt-cd-loc-rod-sorcery",
        "name": "Rod of Sorcery",
        "cost": 5,
        "type": "purchase_wargear"
      },
      {
        "id": "opt-cd-loc-baleful-sword",
        "name": "Baleful Sword",
        "cost": 5,
        "type": "purchase_wargear"
      }
    ]
  },
  {
    "id": "unit-cd-herald-of-khorne",
    "name": "Herald of Khorne",
    "role": "HQ",
    "points": 65,
    "unitType": "Infantry",
    "modelsCount": 1,
    "stats": {
      "Herald of Khorne": {
        "M": "7\"",
        "WS": 5,
        "BS": 5,
        "S": 4,
        "T": 4,
        "W": 3,
        "A": 3,
        "I": 4,
        "Ld": 10,
        "Sv": "-"
      },
      "Herald of Khorne on Daemonic Steed": {
        "M": "13\"",
        "WS": 5,
        "BS": 5,
        "S": 5,
        "T": 5,
        "W": 4,
        "A": 3,
        "I": 4,
        "Ld": 10,
        "Sv": "-"
      },
      "Herald of Khorne on Daemonic Chariot": {
        "M": "13\"",
        "WS": 5,
        "BS": 5,
        "S": 4,
        "T": 6,
        "W": 5,
        "A": 5,
        "I": 4,
        "Ld": 10,
        "Sv": "-"
      }
    },
    "defaultWargear": [
      "Mark of Khorne",
      "Hellblade"
    ],
    "specialRules": [
      "Daemon",
      "Warp Surge",
      "Daemonic Instability",
      "Deep Strike",
      "Furious Charge",
      "Character",
      "Locus of Khorne"
    ],
    "keywords": [
      "Chaos",
      "Chaos Daemons",
      "Daemon",
      "Khorne",
      "Herald of Khorne"
    ],
    "options": [
      {
        "id": "opt-cd-hok-steed",
        "name": "Daemonic Steed (Cavalry, +1 S/T/W)",
        "cost": 10,
        "type": "purchase_wargear"
      },
      {
        "id": "opt-cd-hok-chariot",
        "name": "Daemonic Chariot (Cavalry, +2 T/A/W)",
        "cost": 30,
        "type": "purchase_wargear"
      },
      {
        "id": "opt-cd-hok-riftbarbs",
        "name": "Riftbarbs",
        "cost": 2,
        "type": "purchase_wargear"
      },
      {
        "id": "opt-cd-hok-hellflame",
        "name": "Hell Flame",
        "cost": 2,
        "type": "purchase_wargear"
      },
      {
        "id": "opt-cd-hok-spinevolley",
        "name": "Spine Volley",
        "cost": 3,
        "type": "purchase_wargear"
      },
      {
        "id": "opt-cd-hok-hellfire",
        "name": "Hellfire",
        "cost": 5,
        "type": "purchase_wargear"
      },
      {
        "id": "opt-cd-hok-brass-armour",
        "name": "Brass Armour (4+ Sv, Adamantium Will)",
        "cost": 10,
        "type": "purchase_wargear"
      }
    ]
  },
  {
    "id": "unit-cd-herald-of-nurgle",
    "name": "Herald of Nurgle",
    "role": "HQ",
    "points": 75,
    "unitType": "Infantry",
    "modelsCount": 1,
    "stats": {
      "Herald of Nurgle": {
        "M": "7\"",
        "WS": 5,
        "BS": 5,
        "S": 4,
        "T": 4,
        "W": 3,
        "A": 3,
        "I": 4,
        "Ld": 10,
        "Sv": "-"
      }
    },
    "defaultWargear": [
      "Mark of Nurgle",
      "Bale Sword"
    ],
    "specialRules": [
      "Chaos Allegiance: Nurgle",
      "Daemon",
      "Warp Surge",
      "Daemonic Instability",
      "Deep Strike",
      "Psyker (1)",
      "Feel no Pain (5+)",
      "Character",
      "Locus of Nurgle"
    ],
    "keywords": [
      "Chaos",
      "Chaos Daemons",
      "Daemon",
      "Nurgle",
      "Herald of Nurgle",
      "Psyker"
    ],
    "options": [
      {
        "id": "opt-cd-hon-sloppity",
        "name": "Sloppity Bilepiper Upgrade (Close Combat Weapon, Crusader, loses Psyker (1))",
        "cost": 0,
        "type": "upgrade_character"
      },
      {
        "id": "opt-cd-hon-spoilpox",
        "name": "Spoilpox Scribbler Upgrade (Close Combat Weapon, Zealot, loses Psyker (1))",
        "cost": 0,
        "type": "upgrade_character"
      }
    ]
  },
  {
    "id": "unit-cd-herald-of-slaanesh",
    "name": "Herald of Slaanesh",
    "role": "HQ",
    "points": 75,
    "unitType": "Infantry",
    "modelsCount": 1,
    "stats": {
      "Herald of Slaanesh": {
        "M": "7\"",
        "WS": 5,
        "BS": 5,
        "S": 4,
        "T": 4,
        "W": 3,
        "A": 3,
        "I": 6,
        "Ld": 10,
        "Sv": "-"
      },
      "Herald of Slaanesh on Daemonic Steed": {
        "M": "13\"",
        "WS": 5,
        "BS": 5,
        "S": 5,
        "T": 5,
        "W": 4,
        "A": 3,
        "I": 6,
        "Ld": 10,
        "Sv": "-"
      },
      "Herald of Slaanesh on Daemonic Chariot": {
        "M": "13\"",
        "WS": 5,
        "BS": 5,
        "S": 4,
        "T": 6,
        "W": 5,
        "A": 5,
        "I": 6,
        "Ld": 10,
        "Sv": "-"
      }
    },
    "defaultWargear": [
      "Mark of Slaanesh",
      "Piercing Claws"
    ],
    "specialRules": [
      "Daemon",
      "Warp Surge",
      "Daemonic Instability",
      "Deep Strike",
      "Psyker (1)",
      "Sudden Strike",
      "Character",
      "Locus of Slaanesh"
    ],
    "keywords": [
      "Chaos",
      "Chaos Daemons",
      "Daemon",
      "Slaanesh",
      "Herald of Slaanesh",
      "Psyker"
    ],
    "options": [
      {
        "id": "opt-cd-hos-enrapturess",
        "name": "Infernal Enrapturess Upgrade (Heartstring Lyre)",
        "cost": 10,
        "type": "upgrade_character"
      },
      {
        "id": "opt-cd-hos-steed",
        "name": "Daemonic Steed (Cavalry, +1 S/T/W)",
        "cost": 10,
        "type": "purchase_wargear"
      },
      {
        "id": "opt-cd-hos-chariot",
        "name": "Daemonic Chariot (Cavalry, +2 T/A/W)",
        "cost": 30,
        "type": "purchase_wargear"
      },
      {
        "id": "opt-cd-hos-riftbarbs",
        "name": "Riftbarbs",
        "cost": 2,
        "type": "purchase_wargear"
      },
      {
        "id": "opt-cd-hos-spinevolley",
        "name": "Spine Volley",
        "cost": 3,
        "type": "purchase_wargear"
      }
    ]
  },
  {
    "id": "unit-cd-herald-of-tzeentch",
    "name": "Herald of Tzeentch",
    "role": "HQ",
    "points": 85,
    "unitType": "Infantry",
    "modelsCount": 1,
    "stats": {
      "Herald of Tzeentch": {
        "M": "7\"",
        "WS": 5,
        "BS": 6,
        "S": 4,
        "T": 4,
        "W": 3,
        "A": 3,
        "I": 5,
        "Ld": 10,
        "Sv": "-"
      },
      "Herald of Tzeentch on Disc": {
        "M": "13\"",
        "WS": 5,
        "BS": 6,
        "S": 4,
        "T": 4,
        "W": 3,
        "A": 3,
        "I": 5,
        "Ld": 10,
        "Sv": "-"
      },
      "Herald of Tzeentch on Daemonic Chariot": {
        "M": "13\"",
        "WS": 5,
        "BS": 6,
        "S": 4,
        "T": 6,
        "W": 5,
        "A": 5,
        "I": 5,
        "Ld": 10,
        "Sv": "-"
      }
    },
    "defaultWargear": [
      "Mark of Tzeentch",
      "Coruscating Flames",
      "Close Combat Weapon"
    ],
    "specialRules": [
      "Daemon",
      "Warp Surge",
      "Daemonic Instability",
      "Deep Strike",
      "Psyker (1)",
      "Character",
      "Locus of Tzeentch"
    ],
    "keywords": [
      "Chaos",
      "Chaos Daemons",
      "Daemon",
      "Tzeentch",
      "Herald of Tzeentch",
      "Psyker"
    ],
    "options": [
      {
        "id": "opt-cd-hot-disc",
        "name": "Disc (Fly, M13\", Hammer of Wrath (1))",
        "cost": 5,
        "type": "purchase_wargear"
      },
      {
        "id": "opt-cd-hot-chariot",
        "name": "Daemonic Chariot (Cavalry, +2 T/A/W)",
        "cost": 30,
        "type": "purchase_wargear"
      },
      {
        "id": "opt-cd-hot-riftbarbs",
        "name": "Riftbarbs",
        "cost": 2,
        "type": "purchase_wargear"
      },
      {
        "id": "opt-cd-hot-spinevolley",
        "name": "Spine Volley",
        "cost": 3,
        "type": "purchase_wargear"
      },
      {
        "id": "opt-cd-hot-staff-change",
        "name": "Staff of Change",
        "cost": 2,
        "type": "exchange_weapon"
      },
      {
        "id": "opt-cd-hot-chanting-horrors",
        "name": "Chanting Horrors (Deny the Witch, requires Chariot)",
        "cost": 5,
        "type": "purchase_wargear"
      }
    ]
  },
  {
    "id": "unit-cd-skarbrand",
    "name": "Skarbrand",
    "role": "HQ",
    "points": 230,
    "unitType": "Monster",
    "modelsCount": 1,
    "isUnique": true,
    "limitPerArmy": 1,
    "presetWarlordTrait": "Burning Rage",
    "stats": {
      "Skarbrand": {
        "M": "9\"",
        "WS": 8,
        "BS": 6,
        "S": 7,
        "T": 7,
        "W": 7,
        "A": 8,
        "I": 6,
        "Ld": 10,
        "Sv": "4+"
      }
    },
    "defaultWargear": [
      "Mark of Khorne",
      "Brass Armour",
      "Slaughter & Carnage"
    ],
    "specialRules": [
      "Daemon",
      "Greater Daemon",
      "Warp Surge",
      "Daemonic Instability",
      "Deep Strike",
      "Regeneration",
      "Move Through Cover",
      "Hammer of Wrath (1)",
      "Rage",
      "Frenzy",
      "Furious Charge",
      "Character",
      "Limit: 1 Per Army"
    ],
    "keywords": [
      "Chaos",
      "Chaos Daemons",
      "Daemon",
      "Greater Daemon",
      "Khorne",
      "Skarbrand",
      "Unique"
    ],
    "options": []
  },
  {
    "id": "unit-cd-rotigus",
    "name": "Rotigus Rain Father",
    "role": "HQ",
    "points": 265,
    "unitType": "Monster",
    "modelsCount": 1,
    "isUnique": true,
    "limitPerArmy": 1,
    "presetWarlordTrait": "Deluge of Nurgle",
    "stats": {
      "Rotigus Rain Father": {
        "M": "9\"",
        "WS": 6,
        "BS": 6,
        "S": 7,
        "T": 8,
        "W": 7,
        "A": 7,
        "I": 6,
        "Ld": 10,
        "Sv": "-"
      }
    },
    "defaultWargear": [
      "Mark of Nurgle",
      "Gnarlrod",
      "Streams of Brackish Filth"
    ],
    "specialRules": [
      "Daemon",
      "Greater Daemon",
      "Warp Surge",
      "Daemonic Instability",
      "Deep Strike",
      "Regeneration",
      "Move Through Cover",
      "Hammer of Wrath (1)",
      "Psyker (2)",
      "Feel no Pain (5+)",
      "Fanged Maw",
      "Character",
      "Limit: 1 Per Army"
    ],
    "keywords": [
      "Chaos",
      "Chaos Daemons",
      "Daemon",
      "Greater Daemon",
      "Psyker",
      "Nurgle",
      "Rotigus Rain Father",
      "Unique"
    ],
    "options": []
  },
  {
    "id": "unit-cd-shelaxi",
    "name": "Shelaxi Hellbane",
    "role": "HQ",
    "points": 255,
    "unitType": "Monster",
    "modelsCount": 1,
    "isUnique": true,
    "limitPerArmy": 1,
    "presetWarlordTrait": "Challenge of the Duel",
    "stats": {
      "Shelaxi Hellbane": {
        "M": "9\"",
        "WS": 8,
        "BS": 6,
        "S": 7,
        "T": 7,
        "W": 7,
        "A": 7,
        "I": 7,
        "Ld": 10,
        "Sv": "4+"
      }
    },
    "defaultWargear": [
      "Mark of Slaanesh",
      "Snapping Claws",
      "Living Whip",
      "Soul Piercer",
      "Shining Aegis",
      "Cloak of Constrictions"
    ],
    "specialRules": [
      "Daemon",
      "Greater Daemon",
      "Warp Surge",
      "Daemonic Instability",
      "Deep Strike",
      "Regeneration",
      "Move Through Cover",
      "Hammer of Wrath (1)",
      "Psyker (1)",
      "Sudden Strike",
      "Character",
      "Limit: 1 Per Army"
    ],
    "keywords": [
      "Chaos",
      "Chaos Daemons",
      "Daemon",
      "Greater Daemon",
      "Psyker",
      "Slaanesh",
      "Shelaxi Hellbane",
      "Keeper of Secrets",
      "Unique"
    ],
    "options": []
  },
  {
    "id": "unit-cd-kairos",
    "name": "Kairos Fateweaver",
    "role": "HQ",
    "points": 250,
    "unitType": "Monster",
    "modelsCount": 1,
    "isUnique": true,
    "limitPerArmy": 1,
    "presetWarlordTrait": "Past and Future at once",
    "stats": {
      "Kairos Fateweaver": {
        "M": "13\"",
        "WS": 6,
        "BS": 8,
        "S": 7,
        "T": 7,
        "W": 7,
        "A": 7,
        "I": 6,
        "Ld": 10,
        "Sv": "-"
      }
    },
    "defaultWargear": [
      "Mark of Tzeentch",
      "Staff of Tomorrow",
      "Wings"
    ],
    "specialRules": [
      "Daemon",
      "Greater Daemon",
      "Warp Surge",
      "Daemonic Instability",
      "Deep Strike",
      "Regeneration",
      "Move Through Cover",
      "Hammer of Wrath (1)",
      "Fly",
      "Psyker (3)",
      "Firing Protocols (2)",
      "Foresight",
      "Character",
      "Limit: 1 Per Army"
    ],
    "keywords": [
      "Chaos",
      "Chaos Daemons",
      "Daemon",
      "Greater Daemon",
      "Psyker",
      "Tzeentch",
      "Kairos Fateweaver",
      "Unique"
    ],
    "options": []
  },
  {
    "id": "unit-cd-belakor",
    "name": "Be'lakor",
    "role": "HQ",
    "points": 260,
    "unitType": "Monster",
    "modelsCount": 1,
    "isUnique": true,
    "limitPerArmy": 1,
    "presetWarlordTrait": "The First Favoured",
    "stats": {
      "Be'lakor": {
        "M": "13\"",
        "WS": 6,
        "BS": 6,
        "S": 6,
        "T": 6,
        "W": 5,
        "A": 5,
        "I": 7,
        "Ld": 10,
        "Sv": "-"
      }
    },
    "defaultWargear": [
      "Mark of Chaos Undivided",
      "The Blade of Shadows",
      "Wings"
    ],
    "specialRules": [
      "Daemon",
      "Warp Surge",
      "Daemonic Instability",
      "Deep Strike",
      "Regeneration",
      "Move Through Cover",
      "Hammer of Wrath (1)",
      "Fly",
      "Psyker (1)",
      "Shadow Form",
      "Character",
      "Limit: 1 Per Army"
    ],
    "keywords": [
      "Chaos",
      "Chaos Daemons",
      "Daemon",
      "Daemon Prince",
      "Psyker",
      "Khorne",
      "Slaanesh",
      "Nurgle",
      "Tzeentch",
      "Be'lakor",
      "Unique"
    ],
    "options": []
  },
  {
    "id": "unit-cd-samus",
    "name": "Samus",
    "role": "HQ",
    "points": 180,
    "unitType": "Monster",
    "modelsCount": 1,
    "isUnique": true,
    "limitPerArmy": 1,
    "presetWarlordTrait": "Whispers of Madness",
    "stats": {
      "Samus": {
        "M": "9\"",
        "WS": 6,
        "BS": 6,
        "S": 6,
        "T": 6,
        "W": 5,
        "A": 5,
        "I": 6,
        "Ld": 10,
        "Sv": "-"
      }
    },
    "defaultWargear": [
      "Mark of Khorne",
      "Slaughtering Blade"
    ],
    "specialRules": [
      "Daemon",
      "Warp Surge",
      "Daemonic Instability",
      "Deep Strike",
      "Regeneration",
      "Move Through Cover",
      "Hammer of Wrath (1)",
      "Furious Charge",
      "Prince of the Ruinstorm",
      "Character",
      "Limit: 1 Per Army"
    ],
    "keywords": [
      "Chaos",
      "Chaos Daemons",
      "Daemon",
      "Daemon Prince",
      "Samus",
      "Khorne",
      "Unique"
    ],
    "options": []
  },
  {
    "id": "unit-cd-uraka",
    "name": "Uraka the Warfiend",
    "role": "HQ",
    "points": 170,
    "unitType": "Monster",
    "modelsCount": 1,
    "isUnique": true,
    "limitPerArmy": 1,
    "presetWarlordTrait": "The Warfiend",
    "stats": {
      "Uraka the Warfiend": {
        "M": "9\"",
        "WS": 6,
        "BS": 6,
        "S": 6,
        "T": 6,
        "W": 5,
        "A": 5,
        "I": 6,
        "Ld": 10,
        "Sv": "4+"
      }
    },
    "defaultWargear": [
      "Mark of Khorne",
      "The Executioners Axe",
      "Brass Armour"
    ],
    "specialRules": [
      "Daemon",
      "Warp Surge",
      "Daemonic Instability",
      "Deep Strike",
      "Regeneration",
      "Move Through Cover",
      "Hammer of Wrath (1)",
      "Furious Charge",
      "Adamantium Will",
      "Monster Hunter",
      "Deny the Witch",
      "Character",
      "Limit: 1 Per Army"
    ],
    "keywords": [
      "Chaos",
      "Chaos Daemons",
      "Daemon",
      "Daemon Prince",
      "Uraka the Warfiend",
      "Khorne",
      "Unique"
    ],
    "options": []
  },
  {
    "id": "unit-cd-corbax",
    "name": "Cor'bax Utterblight",
    "role": "HQ",
    "points": 195,
    "unitType": "Monster",
    "modelsCount": 1,
    "isUnique": true,
    "limitPerArmy": 1,
    "presetWarlordTrait": "Virulent Touch",
    "stats": {
      "Cor'bax Utterblight": {
        "M": "9\"",
        "WS": 6,
        "BS": 6,
        "S": 6,
        "T": 6,
        "W": 5,
        "A": 5,
        "I": 6,
        "Ld": 10,
        "Sv": "4+"
      }
    },
    "defaultWargear": [
      "Mark of Nurgle",
      "Gaping Maw"
    ],
    "specialRules": [
      "Daemon",
      "Warp Surge",
      "Daemonic Instability",
      "Deep Strike",
      "Regeneration",
      "Move Through Cover",
      "Hammer of Wrath (1)",
      "Psyker (1)",
      "Feel no Pain (5+)",
      "Fear (3)",
      "Tide of Flesh",
      "Character",
      "Limit: 1 Per Army"
    ],
    "keywords": [
      "Chaos",
      "Chaos Daemons",
      "Daemon",
      "Daemon Prince",
      "Cor'bax Utterblight",
      "Nurgle",
      "Unique"
    ],
    "options": []
  },
  {
    "id": "unit-cd-skulltaker",
    "name": "Skulltaker",
    "role": "HQ",
    "points": 85,
    "unitType": "Infantry",
    "modelsCount": 1,
    "isUnique": true,
    "limitPerArmy": 1,
    "presetWarlordTrait": "Worthy Trophies",
    "stats": {
      "Skulltaker": {
        "M": "7\"",
        "WS": 5,
        "BS": 5,
        "S": 4,
        "T": 4,
        "W": 4,
        "A": 4,
        "I": 4,
        "Ld": 10,
        "Sv": "-"
      }
    },
    "defaultWargear": [
      "Mark of Khorne",
      "The Slayer Sword"
    ],
    "specialRules": [
      "Daemon",
      "Warp Surge",
      "Daemonic Instability",
      "Deep Strike",
      "Furious Charge",
      "Hatred (Infantry)",
      "Character",
      "Limit: 1 Per Army",
      "Locus of Khorne"
    ],
    "keywords": [
      "Chaos",
      "Chaos Daemons",
      "Daemon",
      "Khorne",
      "Herald of Khorne",
      "Skulltaker",
      "Unique"
    ],
    "options": []
  },
  {
    "id": "unit-cd-epidemius",
    "name": "Epidemius",
    "role": "HQ",
    "points": 100,
    "unitType": "Infantry",
    "modelsCount": 1,
    "isUnique": true,
    "limitPerArmy": 1,
    "presetWarlordTrait": "Tally of Pestilence",
    "stats": {
      "Epidemius": {
        "M": "7\"",
        "WS": 5,
        "BS": 5,
        "S": 4,
        "T": 5,
        "W": 4,
        "A": 4,
        "I": 4,
        "Ld": 10,
        "Sv": "-"
      }
    },
    "defaultWargear": [
      "Mark of Nurgle",
      "Bale Sword",
      "Close Combat Weapon"
    ],
    "specialRules": [
      "Daemon",
      "Warp Surge",
      "Daemonic Instability",
      "Deep Strike",
      "Psyker (1)",
      "Feel no Pain (5+)",
      "Tally of Pestilence",
      "Character",
      "Limit: 1 Per Army",
      "Locus of Nurgle"
    ],
    "keywords": [
      "Chaos",
      "Chaos Daemons",
      "Daemon",
      "Nurgle",
      "Herald of Nurgle",
      "Psyker",
      "Epidemius",
      "Unique"
    ],
    "options": []
  },
  {
    "id": "unit-cd-masque",
    "name": "The Masque of Slaanesh",
    "role": "HQ",
    "points": 100,
    "unitType": "Infantry",
    "modelsCount": 1,
    "isUnique": true,
    "limitPerDetachment": 1,
    "presetWarlordTrait": "The Eternal Dance",
    "stats": {
      "The Masque of Slaanesh": {
        "M": "7\"",
        "WS": 5,
        "BS": 5,
        "S": 4,
        "T": 4,
        "W": 4,
        "A": 4,
        "I": 6,
        "Ld": 10,
        "Sv": "-"
      }
    },
    "defaultWargear": [
      "Mark of Slaanesh",
      "Piercing Claws"
    ],
    "specialRules": [
      "Daemon",
      "Warp Surge",
      "Daemonic Instability",
      "Deep Strike",
      "Psyker (1)",
      "Sudden Strike",
      "Graceful Acrobatics",
      "Character",
      "Limit: 1 Per Detachment",
      "Locus of Slaanesh"
    ],
    "keywords": [
      "Chaos",
      "Chaos Daemons",
      "Daemon",
      "Slaanesh",
      "Herald of Slaanesh",
      "Psyker",
      "Masque of Slaanesh",
      "Unique"
    ],
    "options": []
  },
  {
    "id": "unit-cd-changeling",
    "name": "The Changeling",
    "role": "HQ",
    "points": 135,
    "unitType": "Infantry",
    "modelsCount": 1,
    "isUnique": true,
    "limitPerArmy": 1,
    "presetWarlordTrait": "Warp Tether",
    "stats": {
      "The Changeling": {
        "M": "7\"",
        "WS": 5,
        "BS": 6,
        "S": 4,
        "T": 4,
        "W": 4,
        "A": 4,
        "I": 5,
        "Ld": 10,
        "Sv": "-"
      }
    },
    "defaultWargear": [
      "The Tricksters Staff"
    ],
    "specialRules": [
      "Chaos Allegiance: Tzeentch",
      "Daemon",
      "Warp Surge",
      "Daemonic Instability",
      "Deep Strike",
      "Psyker (1)",
      "Infiltrate",
      "The Master of Illusions",
      "Character",
      "Limit: 1 Per Army",
      "Locus of Tzeentch"
    ],
    "keywords": [
      "Chaos",
      "Chaos Daemons",
      "Daemon",
      "Tzeentch",
      "Herald of Tzeentch",
      "Psyker",
      "The Changeling",
      "Unique"
    ],
    "options": []
  },
  {
    "id": "unit-cd-furies",
    "name": "Chaos Furies",
    "role": "Troops",
    "points": 80,
    "unitType": "Infantry",
    "modelsCount": 5,
    "maxModelsCount": 15,
    "perModelCost": 17,
    "stats": {
      "Chaos Furies": {
        "M": "13\"",
        "WS": 4,
        "BS": 4,
        "S": 4,
        "T": 4,
        "W": 1,
        "A": 1,
        "I": 4,
        "Ld": 10,
        "Sv": "-"
      }
    },
    "defaultWargear": [
      "Hell Flame",
      "Close Combat Weapon",
      "Wings"
    ],
    "specialRules": [
      "Daemon",
      "Warp Surge",
      "Daemonic Instability",
      "Deep Strike",
      "Hammer of Wrath (1)",
      "Fly"
    ],
    "keywords": [
      "Chaos",
      "Chaos Daemons",
      "Daemon",
      "Furies"
    ],
    "options": [
      {
        "id": "opt-cd-furies-khorne",
        "name": "The Mark of Khorne",
        "cost": 10,
        "type": "purchase_wargear"
      },
      {
        "id": "opt-cd-furies-nurgle",
        "name": "The Mark of Nurgle",
        "cost": 10,
        "type": "purchase_wargear"
      },
      {
        "id": "opt-cd-furies-tzeentch",
        "name": "The Mark of Tzeentch",
        "cost": 10,
        "type": "purchase_wargear"
      },
      {
        "id": "opt-cd-furies-slaanesh",
        "name": "The Mark of Slaanesh",
        "cost": 10,
        "type": "purchase_wargear"
      }
    ]
  },
  {
    "id": "unit-cd-bloodletters",
    "name": "Bloodletters",
    "role": "Troops",
    "points": 80,
    "unitType": "Infantry",
    "modelsCount": 5,
    "maxModelsCount": 20,
    "perModelCost": 19,
    "stats": {
      "Bloodletters": {
        "M": "7\"",
        "WS": 4,
        "BS": 4,
        "S": 4,
        "T": 4,
        "W": 1,
        "A": 2,
        "I": 4,
        "Ld": 10,
        "Sv": "-"
      }
    },
    "defaultWargear": [
      "Mark of Khorne",
      "Hellblade"
    ],
    "specialRules": [
      "Daemon",
      "Warp Surge",
      "Daemonic Instability",
      "Deep Strike",
      "Furious Charge"
    ],
    "keywords": [
      "Chaos",
      "Chaos Daemons",
      "Daemon",
      "Khorne",
      "Bloodletters"
    ],
    "options": [
      {
        "id": "opt-cd-bl-riftbarbs",
        "name": "Riftbarbs (per model)",
        "cost": 2,
        "type": "purchase_wargear",
        "maxCount": 20
      },
      {
        "id": "opt-cd-bl-hellflame",
        "name": "Hell Flame (per model)",
        "cost": 2,
        "type": "purchase_wargear",
        "maxCount": 20
      },
      {
        "id": "opt-cd-bl-spinevolley",
        "name": "Spine Volley (per model)",
        "cost": 3,
        "type": "purchase_wargear",
        "maxCount": 20
      },
      {
        "id": "opt-cd-bl-instruments",
        "name": "Instruments of Chaos (2 in 5 models)",
        "cost": 5,
        "type": "purchase_wargear",
        "maxCount": 8
      },
      {
        "id": "opt-cd-bl-banner",
        "name": "Daemonic Banner (2 in 5 models)",
        "cost": 10,
        "type": "purchase_wargear",
        "maxCount": 8
      }
    ]
  },
  {
    "id": "unit-cd-plaguebearers",
    "name": "Plaguebearers",
    "role": "Troops",
    "points": 80,
    "unitType": "Infantry",
    "modelsCount": 5,
    "maxModelsCount": 20,
    "perModelCost": 14,
    "stats": {
      "Plaguebearers": {
        "M": "7\"",
        "WS": 4,
        "BS": 4,
        "S": 4,
        "T": 4,
        "W": 1,
        "A": 2,
        "I": 4,
        "Ld": 10,
        "Sv": "-"
      }
    },
    "defaultWargear": [
      "Mark of Nurgle",
      "Plaguesword"
    ],
    "specialRules": [
      "Daemon",
      "Warp Surge",
      "Daemonic Instability",
      "Deep Strike",
      "Feel no Pain (5+)"
    ],
    "keywords": [
      "Chaos",
      "Chaos Daemons",
      "Daemon",
      "Nurgle",
      "Plaguebearers"
    ],
    "options": [
      {
        "id": "opt-cd-pb-instruments",
        "name": "Instruments of Chaos (2 in 5 models)",
        "cost": 5,
        "type": "purchase_wargear",
        "maxCount": 8
      },
      {
        "id": "opt-cd-pb-banner",
        "name": "Daemonic Banner (2 in 5 models)",
        "cost": 10,
        "type": "purchase_wargear",
        "maxCount": 8
      }
    ]
  },
  {
    "id": "unit-cd-nurglings",
    "name": "Nurglings",
    "role": "Troops",
    "points": 45,
    "unitType": "Swarm",
    "modelsCount": 3,
    "maxModelsCount": 9,
    "perModelCost": 15,
    "stats": {
      "Nurglings": {
        "M": "9\"",
        "WS": 2,
        "BS": 2,
        "S": 2,
        "T": 2,
        "W": 4,
        "A": 4,
        "I": 2,
        "Ld": 10,
        "Sv": "-"
      }
    },
    "defaultWargear": [
      "Mark of Nurgle",
      "Close Combat Weapon"
    ],
    "specialRules": [
      "Daemon",
      "Warp Surge",
      "Daemonic Instability",
      "Deep Strike",
      "Feel no Pain (5+)",
      "Infiltrate",
      "Regeneration",
      "Hit & Run",
      "Support Squad"
    ],
    "keywords": [
      "Chaos",
      "Chaos Daemons",
      "Daemon",
      "Nurgle",
      "Nurglings"
    ],
    "options": []
  },
  {
    "id": "unit-cd-daemonettes",
    "name": "Daemonettes",
    "role": "Troops",
    "points": 80,
    "unitType": "Infantry",
    "modelsCount": 5,
    "maxModelsCount": 20,
    "perModelCost": 14,
    "stats": {
      "Daemonettes": {
        "M": "7\"",
        "WS": 4,
        "BS": 4,
        "S": 4,
        "T": 4,
        "W": 1,
        "A": 2,
        "I": 5,
        "Ld": 10,
        "Sv": "-"
      }
    },
    "defaultWargear": [
      "Mark of Slaanesh",
      "2 Piercing Claws"
    ],
    "specialRules": [
      "Daemon",
      "Warp Surge",
      "Daemonic Instability",
      "Deep Strike",
      "Sudden Strike"
    ],
    "keywords": [
      "Chaos",
      "Chaos Daemons",
      "Daemon",
      "Slaanesh",
      "Daemonettes"
    ],
    "options": [
      {
        "id": "opt-cd-dnet-riftbarbs",
        "name": "Riftbarbs (per model)",
        "cost": 2,
        "type": "purchase_wargear",
        "maxCount": 20
      },
      {
        "id": "opt-cd-dnet-hellflame",
        "name": "Hell Flame (per model)",
        "cost": 2,
        "type": "purchase_wargear",
        "maxCount": 20
      },
      {
        "id": "opt-cd-dnet-spinevolley",
        "name": "Spine Volley (per model)",
        "cost": 3,
        "type": "purchase_wargear",
        "maxCount": 20
      },
      {
        "id": "opt-cd-dnet-instruments",
        "name": "Instruments of Chaos (2 in 5 models)",
        "cost": 5,
        "type": "purchase_wargear",
        "maxCount": 8
      },
      {
        "id": "opt-cd-dnet-banner",
        "name": "Daemonic Banner (2 in 5 models)",
        "cost": 10,
        "type": "purchase_wargear",
        "maxCount": 8
      }
    ]
  },
  {
    "id": "unit-cd-pink-horrors",
    "name": "Pink Horrors",
    "role": "Troops",
    "points": 80,
    "unitType": "Infantry",
    "modelsCount": 5,
    "maxModelsCount": 20,
    "perModelCost": 14,
    "stats": {
      "Pink Horrors": {
        "M": "7\"",
        "WS": 4,
        "BS": 4,
        "S": 4,
        "T": 4,
        "W": 1,
        "A": 2,
        "I": 4,
        "Ld": 10,
        "Sv": "-"
      },
      "Blue Horrors": {
        "M": "7\"",
        "WS": 3,
        "BS": 3,
        "S": 3,
        "T": 3,
        "W": 1,
        "A": 1,
        "I": 3,
        "Ld": 10,
        "Sv": "-"
      },
      "Brimstone Horrors": {
        "M": "7\"",
        "WS": 2,
        "BS": 2,
        "S": 2,
        "T": 2,
        "W": 1,
        "A": 1,
        "I": 2,
        "Ld": 10,
        "Sv": "-"
      }
    },
    "defaultWargear": [
      "Mark of Tzeentch",
      "Coruscating Flames",
      "Close Combat Weapons"
    ],
    "specialRules": [
      "Daemon",
      "Warp Surge",
      "Daemonic Instability",
      "Deep Strike",
      "Splitting Horrors"
    ],
    "keywords": [
      "Chaos",
      "Chaos Daemons",
      "Daemon",
      "Tzeentch",
      "Pink Horrors",
      "Blue Horrors",
      "Brimstone Horrors"
    ],
    "options": [
      {
        "id": "opt-cd-horrors-instruments",
        "name": "Instruments of Chaos (2 in 5 models)",
        "cost": 5,
        "type": "purchase_wargear",
        "maxCount": 8
      },
      {
        "id": "opt-cd-horrors-banner",
        "name": "Daemonic Banner (2 in 5 models)",
        "cost": 10,
        "type": "purchase_wargear",
        "maxCount": 8
      }
    ]
  },
  {
    "id": "unit-cd-daemon-brutes",
    "name": "Daemon Brutes",
    "role": "Elite",
    "points": 100,
    "unitType": "Infantry",
    "modelsCount": 3,
    "maxModelsCount": 9,
    "perModelCost": 33,
    "stats": {
      "Daemon Brute": {
        "M": "7\"",
        "WS": 5,
        "BS": 4,
        "S": 5,
        "T": 5,
        "W": 2,
        "A": 3,
        "I": 4,
        "Ld": 10,
        "Sv": "-"
      }
    },
    "defaultWargear": [
      "Daemonic Great Weapon"
    ],
    "specialRules": [
      "Daemon",
      "Warp Surge",
      "Daemonic Instability",
      "Deep Strike",
      "Hammer of Wrath (1)"
    ],
    "keywords": [
      "Chaos",
      "Chaos Daemons",
      "Daemon",
      "Daemon Brutes"
    ],
    "options": [
      {
        "id": "opt-cd-brutes-khorne",
        "name": "The Mark of Khorne",
        "cost": 10,
        "type": "purchase_wargear"
      },
      {
        "id": "opt-cd-brutes-nurgle",
        "name": "The Mark of Nurgle",
        "cost": 10,
        "type": "purchase_wargear"
      },
      {
        "id": "opt-cd-brutes-slaanesh",
        "name": "The Mark of Slaanesh",
        "cost": 10,
        "type": "purchase_wargear"
      },
      {
        "id": "opt-cd-brutes-tzeentch",
        "name": "The Mark of Tzeentch",
        "cost": 10,
        "type": "purchase_wargear"
      },
      {
        "id": "opt-cd-brutes-riftbarbs",
        "name": "Riftbarbs (per model)",
        "cost": 2,
        "type": "purchase_wargear",
        "maxCount": 9
      },
      {
        "id": "opt-cd-brutes-hellflame",
        "name": "Hell Flame (per model)",
        "cost": 2,
        "type": "purchase_wargear",
        "maxCount": 9
      },
      {
        "id": "opt-cd-brutes-spinevolley",
        "name": "Spine Volley (per model)",
        "cost": 3,
        "type": "purchase_wargear",
        "maxCount": 9
      }
    ]
  },
  {
    "id": "unit-cd-blood-crushers",
    "name": "Blood Crushers",
    "role": "Elite",
    "points": 85,
    "unitType": "Cavalry",
    "modelsCount": 3,
    "maxModelsCount": 10,
    "perModelCost": 29,
    "stats": {
      "Blood Crusher": {
        "M": "13\"",
        "WS": 4,
        "BS": 4,
        "S": 5,
        "T": 5,
        "W": 2,
        "A": 2,
        "I": 4,
        "Ld": 10,
        "Sv": "4+"
      }
    },
    "defaultWargear": [
      "Mark of Khorne",
      "Hellblade",
      "Brass Armour",
      "Daemonic Steed"
    ],
    "specialRules": [
      "Chaos Allegiance: Khorne",
      "Daemon",
      "Warp Surge",
      "Daemonic Instability",
      "Deep Strike",
      "Furious Charge",
      "Adamantium Will",
      "Hammer of Wrath (1)",
      "Fleet",
      "Fade & Fire",
      "Outflank",
      "Relentless"
    ],
    "keywords": [
      "Chaos",
      "Chaos Daemons",
      "Daemon",
      "Khorne",
      "Blood Crushers"
    ],
    "options": [
      {
        "id": "opt-cd-bc-riftbarbs",
        "name": "Riftbarbs (per model)",
        "cost": 2,
        "type": "purchase_wargear",
        "maxCount": 10
      },
      {
        "id": "opt-cd-bc-hellflame",
        "name": "Hell Flame (per model)",
        "cost": 2,
        "type": "purchase_wargear",
        "maxCount": 10
      },
      {
        "id": "opt-cd-bc-spinevolley",
        "name": "Spine Volley (per model)",
        "cost": 3,
        "type": "purchase_wargear",
        "maxCount": 10
      },
      {
        "id": "opt-cd-bc-instruments",
        "name": "Instruments of Chaos (2 in 3 models)",
        "cost": 5,
        "type": "purchase_wargear",
        "maxCount": 6
      },
      {
        "id": "opt-cd-bc-banner",
        "name": "Daemonic Banner (2 in 3 models)",
        "cost": 10,
        "type": "purchase_wargear",
        "maxCount": 6
      }
    ]
  },
  {
    "id": "unit-cd-plague-drones",
    "name": "Plague Drones",
    "role": "Elite",
    "points": 70,
    "unitType": "Cavalry",
    "modelsCount": 3,
    "maxModelsCount": 10,
    "perModelCost": 24,
    "stats": {
      "Plague Drones": {
        "M": "13\"",
        "WS": 4,
        "BS": 4,
        "S": 5,
        "T": 5,
        "W": 2,
        "A": 2,
        "I": 4,
        "Ld": 10,
        "Sv": "-"
      }
    },
    "defaultWargear": [
      "Mark of Nurgle",
      "Plaguesword",
      "Death Heads",
      "Prehensile Proboscis",
      "Daemonic Steed"
    ],
    "specialRules": [
      "Daemon",
      "Warp Surge",
      "Daemonic Instability",
      "Deep Strike",
      "Feel no Pain (5+)",
      "Hammer of Wrath (1)",
      "Fly",
      "Fleet",
      "Fade & Fire",
      "Outflank",
      "Relentless"
    ],
    "keywords": [
      "Chaos",
      "Chaos Daemons",
      "Daemon",
      "Nurgle",
      "Plague Drones"
    ],
    "options": [
      {
        "id": "opt-cd-pd-instruments",
        "name": "Instruments of Chaos (2 in 3 models)",
        "cost": 5,
        "type": "purchase_wargear",
        "maxCount": 6
      },
      {
        "id": "opt-cd-pd-banner",
        "name": "Daemonic Banner (2 in 3 models)",
        "cost": 10,
        "type": "purchase_wargear",
        "maxCount": 6
      }
    ]
  },
  {
    "id": "unit-cd-seekers-slaanesh",
    "name": "Seekers of Slaanesh",
    "role": "Elite",
    "points": 70,
    "unitType": "Cavalry",
    "modelsCount": 3,
    "maxModelsCount": 10,
    "perModelCost": 24,
    "stats": {
      "Seekers of Slaanesh": {
        "M": "13\"",
        "WS": 4,
        "BS": 4,
        "S": 5,
        "T": 5,
        "W": 2,
        "A": 2,
        "I": 5,
        "Ld": 10,
        "Sv": "-"
      }
    },
    "defaultWargear": [
      "Mark of Slaanesh",
      "Piercing Claws",
      "Close Combat Weapon",
      "Daemonic Steed"
    ],
    "specialRules": [
      "Daemon",
      "Warp Surge",
      "Daemonic Instability",
      "Deep Strike",
      "Sudden Strike",
      "Hammer of Wrath (1)",
      "Fleet",
      "Fade & Fire",
      "Outflank",
      "Relentless"
    ],
    "keywords": [
      "Chaos",
      "Chaos Daemons",
      "Daemon",
      "Slaanesh",
      "Seekers of Slaanesh"
    ],
    "options": [
      {
        "id": "opt-cd-seekers-riftbarbs",
        "name": "Riftbarbs (per model)",
        "cost": 2,
        "type": "purchase_wargear",
        "maxCount": 10
      },
      {
        "id": "opt-cd-seekers-hellflame",
        "name": "Hell Flame (per model)",
        "cost": 2,
        "type": "purchase_wargear",
        "maxCount": 10
      },
      {
        "id": "opt-cd-seekers-spinevolley",
        "name": "Spine Volley (per model)",
        "cost": 3,
        "type": "purchase_wargear",
        "maxCount": 10
      },
      {
        "id": "opt-cd-seekers-instruments",
        "name": "Instruments of Chaos (2 in 3 models)",
        "cost": 5,
        "type": "purchase_wargear",
        "maxCount": 6
      },
      {
        "id": "opt-cd-seekers-banner",
        "name": "Daemonic Banner (2 in 3 models)",
        "cost": 10,
        "type": "purchase_wargear",
        "maxCount": 6
      }
    ]
  },
  {
    "id": "unit-cd-contorted-epitome",
    "name": "Contorted Epitome",
    "role": "Elite",
    "points": 65,
    "unitType": "Infantry",
    "modelsCount": 1,
    "stats": {
      "Contorted Epitome": {
        "M": "7\"",
        "WS": 4,
        "BS": 4,
        "S": 5,
        "T": 5,
        "W": 4,
        "A": 4,
        "I": 5,
        "Ld": 10,
        "Sv": "-"
      }
    },
    "defaultWargear": [
      "Mark of Slaanesh",
      "Piercing Claws",
      "Close Combat Weapon",
      "Coiled Tentacles"
    ],
    "specialRules": [
      "Daemon",
      "Warp Surge",
      "Daemonic Instability",
      "Deep Strike",
      "Sudden Strike",
      "Psyker (1)",
      "Swallow Energy",
      "Gift of Power",
      "Character"
    ],
    "keywords": [
      "Chaos",
      "Chaos Daemons",
      "Daemon",
      "Slaanesh",
      "Psyker",
      "Contorted Epitome",
      "Character"
    ],
    "options": []
  },
  {
    "id": "unit-cd-flamers-tzeentch",
    "name": "Flamers of Tzeentch",
    "role": "Elite",
    "points": 85,
    "unitType": "Infantry",
    "modelsCount": 3,
    "maxModelsCount": 9,
    "perModelCost": 29,
    "stats": {
      "Flamer": {
        "M": "7\"",
        "WS": 4,
        "BS": 4,
        "S": 4,
        "T": 4,
        "W": 2,
        "A": 2,
        "I": 4,
        "Ld": 10,
        "Sv": "-"
      },
      "Exalted Flamer": {
        "M": "7\"",
        "WS": 4,
        "BS": 5,
        "S": 4,
        "T": 4,
        "W": 2,
        "A": 3,
        "I": 4,
        "Ld": 10,
        "Sv": "-"
      }
    },
    "defaultWargear": [
      "Mark of Tzeentch",
      "Flickering Flames"
    ],
    "specialRules": [
      "Daemon",
      "Warp Surge",
      "Daemonic Instability",
      "Deep Strike",
      "Fly"
    ],
    "keywords": [
      "Chaos",
      "Chaos Daemons",
      "Daemon",
      "Tzeentch",
      "Flamers of Tzeentch"
    ],
    "options": [
      {
        "id": "opt-cd-flamers-exalted",
        "name": "Include 1 Exalted Flamer (Fire of Tzeentch) for every 3 Flamers",
        "cost": 45,
        "type": "add_model",
        "maxCount": 3
      }
    ]
  },
  {
    "id": "unit-cd-karanak",
    "name": "Karanak",
    "role": "Elite",
    "points": 45,
    "unitType": "Beast",
    "modelsCount": 1,
    "isUnique": true,
    "limitPerArmy": 1,
    "stats": {
      "Karanak": {
        "M": "11\"",
        "WS": 5,
        "BS": 1,
        "S": 4,
        "T": 4,
        "W": 2,
        "A": 3,
        "I": 4,
        "Ld": 10,
        "Sv": "4+"
      }
    },
    "defaultWargear": [
      "Mark of Khorne",
      "Brass Armour",
      "Soul Rending Claws"
    ],
    "specialRules": [
      "Daemon",
      "Warp Surge",
      "Daemonic Instability",
      "Deep Strike",
      "Furious Charge",
      "Adamantium Will",
      "Hammer of Wrath (1)",
      "Sprint (1)",
      "Fleet",
      "Move Through Cover",
      "Preferred Enemy (Psykers)",
      "Roar of Hunter",
      "Character"
    ],
    "keywords": [
      "Chaos",
      "Chaos Daemons",
      "Daemon",
      "Khorne",
      "Karanak",
      "Unique"
    ],
    "options": []
  },
  {
    "id": "unit-cd-horticulous",
    "name": "Horticulous Slimux",
    "role": "Elite",
    "points": 85,
    "unitType": "Cavalry",
    "modelsCount": 1,
    "isUnique": true,
    "limitPerArmy": 1,
    "stats": {
      "Horticulous Slimux on Mulch": {
        "M": "13\"",
        "WS": 5,
        "BS": 1,
        "S": 5,
        "T": 6,
        "W": 4,
        "A": 4,
        "I": 4,
        "Ld": 10,
        "Sv": "-"
      }
    },
    "defaultWargear": [
      "Mark of Nurgle",
      "Lopping Sheers",
      "Mulch's Acid Maw"
    ],
    "specialRules": [
      "Daemon",
      "Warp Surge",
      "Daemonic Instability",
      "Deep Strike",
      "Feel no Pain (5+)",
      "Hammer of Wrath (1)",
      "Fleet",
      "Fade & Fire",
      "Outflank",
      "Relentless",
      "Slime Trail of Nurgle",
      "Gardner of Nurgle",
      "Character"
    ],
    "keywords": [
      "Chaos",
      "Chaos Daemons",
      "Daemon",
      "Nurgle",
      "Horticulous Slimux",
      "Unique"
    ],
    "options": []
  },
  {
    "id": "unit-cd-blue-scribes",
    "name": "The Blue Scribes",
    "role": "Elite",
    "points": 45,
    "unitType": "Infantry",
    "modelsCount": 1,
    "isUnique": true,
    "limitPerArmy": 1,
    "stats": {
      "The Blue Scribes on Disk": {
        "M": "13\"",
        "WS": 4,
        "BS": 4,
        "S": 3,
        "T": 3,
        "W": 2,
        "A": 2,
        "I": 4,
        "Ld": 10,
        "Sv": "-"
      }
    },
    "defaultWargear": [
      "The Mark of Tzeentch",
      "Close Combat Weapon",
      "Disc"
    ],
    "specialRules": [
      "Allegiance: Tzeentch",
      "Daemon",
      "Warp Surge",
      "Daemonic Instability",
      "Deep Strike",
      "Hammer of Wrath (1)",
      "Fly",
      "Psyker (1)",
      "Arcane Magic Unleashed",
      "Character"
    ],
    "keywords": [
      "Chaos",
      "Chaos Daemons",
      "Daemon",
      "Tzeentch",
      "The Blue Scribes",
      "Character",
      "Unique"
    ],
    "options": []
  },
  {
    "id": "unit-cd-flesh-hounds",
    "name": "Flesh Hounds",
    "role": "Fast Attack",
    "points": 70,
    "unitType": "Beast",
    "modelsCount": 5,
    "maxModelsCount": 20,
    "perModelCost": 14,
    "stats": {
      "Flesh Hounds": {
        "M": "11\"",
        "WS": 4,
        "BS": 1,
        "S": 4,
        "T": 4,
        "W": 1,
        "A": 2,
        "I": 4,
        "Ld": 10,
        "Sv": "4+"
      },
      "Gore Hound": {
        "M": "11\"",
        "WS": 4,
        "BS": 1,
        "S": 4,
        "T": 4,
        "W": 1,
        "A": 2,
        "I": 4,
        "Ld": 10,
        "Sv": "4+"
      }
    },
    "defaultWargear": [
      "Mark of Khorne",
      "Brass Armour",
      "Close Combat Weapons",
      "Hellfire (Gore Hound)"
    ],
    "specialRules": [
      "Daemon",
      "Warp Surge",
      "Daemonic Instability",
      "Deep Strike",
      "Furious Charge",
      "Adamantium Will",
      "Hammer of Wrath (1)",
      "Sprint (1)",
      "Fleet",
      "Move Through Cover",
      "Deny the Witch"
    ],
    "keywords": [
      "Chaos",
      "Chaos Daemons",
      "Daemon",
      "Khorne",
      "Flesh Hounds"
    ],
    "options": [
      {
        "id": "opt-cd-fh-riftbarbs",
        "name": "Riftbarbs (per model)",
        "cost": 2,
        "type": "purchase_wargear",
        "maxCount": 20
      },
      {
        "id": "opt-cd-fh-hellflame",
        "name": "Hell Flame (per model)",
        "cost": 2,
        "type": "purchase_wargear",
        "maxCount": 20
      },
      {
        "id": "opt-cd-fh-spinevolley",
        "name": "Spine Volley (per model)",
        "cost": 3,
        "type": "purchase_wargear",
        "maxCount": 20
      }
    ]
  },
  {
    "id": "unit-cd-beasts-nurgle",
    "name": "Beasts of Nurgle",
    "role": "Fast Attack",
    "points": 40,
    "unitType": "Beast",
    "modelsCount": 1,
    "maxModelsCount": 3,
    "perModelCost": 40,
    "stats": {
      "Beast of Nurgle": {
        "M": "11\"",
        "WS": 4,
        "BS": 1,
        "S": 5,
        "T": 6,
        "W": 3,
        "A": 3,
        "I": 4,
        "Ld": 10,
        "Sv": "-"
      }
    },
    "defaultWargear": [
      "Mark of Nurgle",
      "Putrid Appendages"
    ],
    "specialRules": [
      "Daemon",
      "Warp Surge",
      "Daemonic Instability",
      "Deep Strike",
      "Feel no Pain (5+)",
      "Hammer of Wrath (1)",
      "Sprint (1)",
      "Fleet",
      "Move through Cover",
      "Slime Trail of Nurgle"
    ],
    "keywords": [
      "Chaos",
      "Chaos Daemons",
      "Daemon",
      "Nurgle",
      "Beasts of Nurgle"
    ],
    "options": [
      {
        "id": "opt-cd-bon-riftbarbs",
        "name": "Riftbarbs (per model)",
        "cost": 2,
        "type": "purchase_wargear",
        "maxCount": 3
      },
      {
        "id": "opt-cd-bon-spinevolley",
        "name": "Spine Volley (per model)",
        "cost": 3,
        "type": "purchase_wargear",
        "maxCount": 3
      }
    ]
  },
  {
    "id": "unit-cd-fiends-slaanesh",
    "name": "Fiends of Slaanesh",
    "role": "Fast Attack",
    "points": 40,
    "unitType": "Beast",
    "modelsCount": 1,
    "maxModelsCount": 3,
    "perModelCost": 40,
    "stats": {
      "Fiends of Slaanesh": {
        "M": "11\"",
        "WS": 4,
        "BS": 1,
        "S": 5,
        "T": 6,
        "W": 3,
        "A": 3,
        "I": 5,
        "Ld": 10,
        "Sv": "-"
      }
    },
    "defaultWargear": [
      "Mark of Slaanesh",
      "Dissecting Claws",
      "Barbed Tails"
    ],
    "specialRules": [
      "Daemon",
      "Warp Surge",
      "Daemonic Instability",
      "Deep Strike",
      "Sudden Strike",
      "Hammer of Wrath (1)",
      "Sprint (1)",
      "Fleet",
      "Move through Cover",
      "Soporific Musk"
    ],
    "keywords": [
      "Chaos",
      "Chaos Daemons",
      "Daemon",
      "Slaanesh",
      "Fiends of Slaanesh"
    ],
    "options": [
      {
        "id": "opt-cd-fos-riftbarbs",
        "name": "Riftbarbs (per model)",
        "cost": 2,
        "type": "purchase_wargear",
        "maxCount": 3
      },
      {
        "id": "opt-cd-fos-spinevolley",
        "name": "Spine Volley (per model)",
        "cost": 3,
        "type": "purchase_wargear",
        "maxCount": 3
      }
    ]
  },
  {
    "id": "unit-cd-seeker-chariot",
    "name": "Seeker Chariot",
    "role": "Fast Attack",
    "points": 50,
    "unitType": "Cavalry",
    "modelsCount": 1,
    "maxModelsCount": 3,
    "perModelCost": 48,
    "stats": {
      "Seeker Chariot": {
        "M": "13\"",
        "WS": 4,
        "BS": 4,
        "S": 5,
        "T": 6,
        "W": 4,
        "A": 4,
        "I": 5,
        "Ld": 10,
        "Sv": "-"
      },
      "Exalted Chariot": {
        "M": "13\"",
        "WS": 4,
        "BS": 4,
        "S": 5,
        "T": 6,
        "W": 5,
        "A": 4,
        "I": 5,
        "Ld": 10,
        "Sv": "-"
      }
    },
    "defaultWargear": [
      "Mark of Slaanesh",
      "Piercing Claws",
      "Close Combat Weapon",
      "Lashes of Torment"
    ],
    "specialRules": [
      "Daemon",
      "Warp Surge",
      "Daemonic Instability",
      "Deep Strike",
      "Sudden Strike",
      "Hammer of Wrath (1)",
      "Fleet",
      "Fade & Fire",
      "Outflank",
      "Relentless",
      "Exalted Chariot"
    ],
    "keywords": [
      "Chaos",
      "Chaos Daemons",
      "Daemon",
      "Slaanesh",
      "Seeker Chariot"
    ],
    "options": [
      {
        "id": "opt-cd-sc-exalted",
        "name": "Upgrade 1 Seeker Chariot to Exalted Seeker Chariot (Hammer of Wrath (2), 2 Grinding Axle, +1 W)",
        "cost": 20,
        "type": "upgrade_character"
      },
      {
        "id": "opt-cd-sc-riftbarbs",
        "name": "Riftbarbs (per model)",
        "cost": 2,
        "type": "purchase_wargear",
        "maxCount": 3
      },
      {
        "id": "opt-cd-sc-hellflame",
        "name": "Hell Flame (per model)",
        "cost": 2,
        "type": "purchase_wargear",
        "maxCount": 3
      },
      {
        "id": "opt-cd-sc-spinevolley",
        "name": "Spine Volley (per model)",
        "cost": 3,
        "type": "purchase_wargear",
        "maxCount": 3
      }
    ]
  },
  {
    "id": "unit-cd-screamers",
    "name": "Screamers of Tzeentch",
    "role": "Fast Attack",
    "points": 65,
    "unitType": "Beast",
    "modelsCount": 3,
    "maxModelsCount": 5,
    "perModelCost": 21,
    "stats": {
      "Screamers of Tzeentch": {
        "M": "11\"",
        "WS": 4,
        "BS": 1,
        "S": 4,
        "T": 4,
        "W": 2,
        "A": 2,
        "I": 4,
        "Ld": 10,
        "Sv": "-"
      }
    },
    "defaultWargear": [
      "Mark of Tzeentch",
      "Lamprey Bites"
    ],
    "specialRules": [
      "Daemon",
      "Warp Surge",
      "Daemonic Instability",
      "Deep Strike",
      "Hammer of Wrath (1)",
      "Fly",
      "Sprint (1)",
      "Fleet",
      "Move through Cover"
    ],
    "keywords": [
      "Chaos",
      "Chaos Daemons",
      "Daemon",
      "Tzeentch",
      "Screamers of Tzeentch"
    ],
    "options": [
      {
        "id": "opt-cd-scr-riftbarbs",
        "name": "Riftbarbs (per model)",
        "cost": 2,
        "type": "purchase_wargear",
        "maxCount": 5
      },
      {
        "id": "opt-cd-scr-spinevolley",
        "name": "Spine Volley (per model)",
        "cost": 3,
        "type": "purchase_wargear",
        "maxCount": 5
      }
    ]
  },
  {
    "id": "unit-cd-soul-grinder",
    "name": "Soul Grinder",
    "role": "Heavy Support",
    "points": 145,
    "unitType": "Monster",
    "modelsCount": 1,
    "stats": {
      "Soul Grinder": {
        "M": "9\"",
        "WS": 4,
        "BS": 4,
        "S": 6,
        "T": 7,
        "W": 4,
        "A": 3,
        "I": 4,
        "Ld": 10,
        "Sv": "3+"
      }
    },
    "defaultWargear": [
      "Warp Scaled Hide",
      "Phlegm Bombardment",
      "Iron Claw",
      "Warp Sword",
      "Harvester Cannon"
    ],
    "specialRules": [
      "Daemon",
      "Warp Surge",
      "Daemonic Instability",
      "Deep Strike",
      "Regeneration",
      "Move Through Cover",
      "Hammer of Wrath (1)"
    ],
    "keywords": [
      "Chaos",
      "Chaos Daemons",
      "Daemon",
      "Daemon Engine",
      "Soul Grinder"
    ],
    "options": [
      {
        "id": "opt-cd-sg-khorne",
        "name": "The Mark of Khorne",
        "cost": 10,
        "type": "purchase_wargear"
      },
      {
        "id": "opt-cd-sg-nurgle",
        "name": "The Mark of Nurgle",
        "cost": 10,
        "type": "purchase_wargear"
      },
      {
        "id": "opt-cd-sg-slaanesh",
        "name": "The Mark of Slaanesh",
        "cost": 10,
        "type": "purchase_wargear"
      },
      {
        "id": "opt-cd-sg-tzeentch",
        "name": "The Mark of Tzeentch",
        "cost": 10,
        "type": "purchase_wargear"
      },
      {
        "id": "opt-cd-sg-warpclaw",
        "name": "Exchange Warp Sword for Warp Claw",
        "cost": 5,
        "type": "exchange_weapon"
      }
    ]
  },
  {
    "id": "unit-cd-skull-cannon",
    "name": "Skull Cannon",
    "role": "Heavy Support",
    "points": 85,
    "unitType": "Cavalry",
    "modelsCount": 1,
    "stats": {
      "Skull Cannon": {
        "M": "13\"",
        "WS": 4,
        "BS": 4,
        "S": 4,
        "T": 6,
        "W": 4,
        "A": 4,
        "I": 4,
        "Ld": 10,
        "Sv": "4+"
      }
    },
    "defaultWargear": [
      "Mark of Khorne",
      "Hellblade",
      "Skull Cannon",
      "Brass Armour"
    ],
    "specialRules": [
      "Daemon",
      "Warp Surge",
      "Daemonic Instability",
      "Deep Strike",
      "Furious Charge",
      "Adamantium Will",
      "Hammer of Wrath (1)",
      "Fleet",
      "Fade & Fire",
      "Outflank",
      "Relentless"
    ],
    "keywords": [
      "Chaos",
      "Chaos Daemons",
      "Daemon",
      "Khorne",
      "Skull Cannon"
    ],
    "options": [
      {
        "id": "opt-cd-skc-riftbarbs",
        "name": "Riftbarbs (per model)",
        "cost": 2,
        "type": "purchase_wargear",
        "maxCount": 1
      },
      {
        "id": "opt-cd-skc-hellflame",
        "name": "Hell Flame (per model)",
        "cost": 2,
        "type": "purchase_wargear",
        "maxCount": 1
      },
      {
        "id": "opt-cd-skc-spinevolley",
        "name": "Spine Volley (per model)",
        "cost": 3,
        "type": "purchase_wargear",
        "maxCount": 1
      }
    ]
  },
  {
    "id": "unit-cd-hellflayer",
    "name": "Hellflayer Chariot",
    "role": "Heavy Support",
    "points": 85,
    "unitType": "Cavalry",
    "modelsCount": 1,
    "stats": {
      "Hellflayer Chariot": {
        "M": "13\"",
        "WS": 4,
        "BS": 4,
        "S": 4,
        "T": 6,
        "W": 5,
        "A": 5,
        "I": 5,
        "Ld": 10,
        "Sv": "-"
      }
    },
    "defaultWargear": [
      "Mark of Slaanesh",
      "Piercing Claws",
      "Close Combat Weapon",
      "Lashes of Torment",
      "Bladed Axle"
    ],
    "specialRules": [
      "Daemon",
      "Warp Surge",
      "Daemonic Instability",
      "Deep Strike",
      "Sudden Strike",
      "Hammer of Wrath (1)",
      "Fleet",
      "Fade & Fire",
      "Outflank",
      "Relentless"
    ],
    "keywords": [
      "Chaos",
      "Chaos Daemons",
      "Daemon",
      "Slaanesh",
      "Hellflayer Chariot"
    ],
    "options": [
      {
        "id": "opt-cd-hf-riftbarbs",
        "name": "Riftbarbs (per model)",
        "cost": 2,
        "type": "purchase_wargear",
        "maxCount": 1
      },
      {
        "id": "opt-cd-hf-hellflame",
        "name": "Hell Flame (per model)",
        "cost": 2,
        "type": "purchase_wargear",
        "maxCount": 1
      },
      {
        "id": "opt-cd-hf-spinevolley",
        "name": "Spine Volley (per model)",
        "cost": 3,
        "type": "purchase_wargear",
        "maxCount": 1
      }
    ]
  },
  {
    "id": "unit-cd-burning-chariot",
    "name": "Burning Chariot",
    "role": "Heavy Support",
    "points": 75,
    "unitType": "Cavalry",
    "modelsCount": 1,
    "stats": {
      "Burning Chariot": {
        "M": "13\"",
        "WS": 4,
        "BS": 5,
        "S": 4,
        "T": 6,
        "W": 4,
        "A": 5,
        "I": 4,
        "Ld": 10,
        "Sv": "-"
      }
    },
    "defaultWargear": [
      "Mark of Tzeentch",
      "Flickering Flames",
      "Fire of Tzeentch",
      "Lamprey Bites"
    ],
    "specialRules": [
      "Daemon",
      "Warp Surge",
      "Daemonic Instability",
      "Deep Strike",
      "Hammer of Wrath (1)",
      "Fleet",
      "Fade & Fire",
      "Outflank",
      "Relentless"
    ],
    "keywords": [
      "Chaos",
      "Chaos Daemons",
      "Daemon",
      "Tzeentch",
      "Burning Chariot"
    ],
    "options": []
  },
  {
    "id": "unit-cd-nexus-power",
    "name": "Nexus of Power",
    "role": "Fortification",
    "points": 45,
    "unitType": "Fortification",
    "modelsCount": 1,
    "stats": {
      "Nexus of Power": {
        "M": "0\"",
        "WS": 0,
        "BS": 0,
        "S": 0,
        "Front": 10,
        "Side": 10,
        "Rear": 10,
        "A": 0,
        "I": 0,
        "Ld": 8,
        "Sv": "-",
        "Capacity": 0
      }
    },
    "defaultWargear": [],
    "specialRules": [
      "Focal Point"
    ],
    "keywords": [
      "Chaos",
      "Chaos Daemons",
      "Nexus of Power"
    ],
    "options": []
  }
]
};

console.log("Base Daemons codex skeleton created");

fs.writeFileSync("src/data/codexChaosDaemons.json", JSON.stringify(codexChaosDaemons, null, 2));
console.log("Saved src/data/codexChaosDaemons.json with", codexChaosDaemons.units.length, "units!");
