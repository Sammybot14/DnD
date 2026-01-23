#!/usr/bin/env python3
# Script to create the complete game.js file

game_js_content = '''// ==================== AI DUNGEON-STYLE D&D GAME ====================
// Epic Adventures - Interactive Storytelling Game

let gameState = {
    player: null,
    scenario: null,
    storyHistory: [],
    inCombat: false,
    enemy: null,
    turnCount: 0
};

// Character Class
class Character {
    constructor(name, race, charClass) {
        this.name = name;
        this.race = race;
        this.charClass = charClass;
        this.level = 1;
        this.hp = 100;
        this.maxHp = 100;
        this.energy = 100;
        this.maxEnergy = 100;
        this.attack = 10;
        this.defense = 5;
        this.gold = 50;
        this.experience = 0;
        this.expToLevel = 100;
        this.inventory = ['Health Potion', 'Traveler\\'s Map'];
        this.abilities = [];
        this.skills = [];
        this.traits = [];
        this.racialTraits = [];
        this.classFeatures = [];
    }
    
    applyRaceAndClass(raceData, classData) {
        // Apply racial bonuses
        if (raceData.abilityBonuses) {
            this.maxHp += (raceData.abilityBonuses.constitution || 0) * 5;
            this.hp = this.maxHp;
            this.attack += (raceData.abilityBonuses.strength || 0) + (raceData.abilityBonuses.dexterity || 0);
            this.defense += (raceData.abilityBonuses.constitution || 0);
            this.maxEnergy += (raceData.abilityBonuses.intelligence || 0) * 10;
            this.energy = this.maxEnergy;
        }
        if (raceData.traits) this.racialTraits = [...raceData.traits];
        
        // Apply class features
        if (classData.hitDie) {
            this.maxHp = classData.hitDie + (raceData.abilityBonuses?.constitution || 0) * 5;
            this.hp = this.maxHp;
        }
        if (classData.stats) {
            this.attack += classData.stats.attack || 0;
            this.defense += classData.stats.defense || 0;
            this.maxEnergy += classData.stats.energy || 0;
            this.energy = this.maxEnergy;
        }
        if (classData.startingEquipment) {
            this.inventory = [...classData.startingEquipment];
        }
        if (classData.features) this.classFeatures = [...classData.features];
        if (classData.abilities) this.abilities = [...classData.abilities];
        if (classData.startingGold) this.gold = classData.startingGold;
    }
    
    applyScenarioSetup(scenarioData) {
        if (scenarioData.characterClass) this.charClass = scenarioData.characterClass;
        if (scenarioData.stats) {
            Object.assign(this, scenarioData.stats);
        }
        if (scenarioData.inventory) {
            this.inventory = [...scenarioData.inventory];
        }
        if (scenarioData.abilities) {
            this.abilities = [...scenarioData.abilities];
        }
        if (scenarioData.gold) {
            this.gold = scenarioData.gold;
        }
    }

    takeDamage(damage) {
        const actualDamage = Math.max(0, damage - this.defense);
        this.hp -= actualDamage;
        return actualDamage;
    }

    heal(amount) {
        const healed = Math.min(amount, this.maxHp - this.hp);
        this.hp = Math.min(this.maxHp, this.hp + amount);
        return healed;
    }

    gainExperience(exp) {
        this.experience += exp;
        if (this.experience >= this.expToLevel) {
            this.levelUp();
        }
    }

    levelUp() {
        this.level++;
        this.experience -= this.expToLevel;
        this.expToLevel = Math.floor(this.expToLevel * 1.5);
        this.maxHp += 20;
        this.hp = this.maxHp;
        this.maxEnergy += 15;
        this.energy = this.maxEnergy;
        this.attack += 3;
        this.defense += 2;
        
        addStory(`🎉 **Level Up! You are now Level ${this.level}!**\\n\\nYour powers grow stronger.`, 'narrator');
        updateStats();
    }
}

// D&D Races Database
const RACES = {
    human: {
        name: 'Human',
        description: 'Humans are the most adaptable and ambitious people. They are diverse in appearance, culture, and outlook.',
        abilityBonuses: { strength: 1, dexterity: 1, constitution: 1, intelligence: 1, wisdom: 1, charisma: 1 },
        traits: ['Extra Skill Proficiency', 'Versatile', 'Ambitious'],
        size: 'Medium',
        speed: 30,
        languages: ['Common', 'One extra language']
    },
    elf: {
        name: 'Elf',
        description: 'Elves are magical people of grace and beauty, living in harmony with nature for centuries.',
        abilityBonuses: { dexterity: 2, intelligence: 1 },
        traits: ['Darkvision', 'Keen Senses', 'Fey Ancestry', 'Trance'],
        size: 'Medium',
        speed: 30,
        languages: ['Common', 'Elvish']
    },
    dwarf: {
        name: 'Dwarf',
        description: 'Dwarves are stout, hardy folk known for their skill in warfare, mining, and metalworking.',
        abilityBonuses: { constitution: 2, strength: 1 },
        traits: ['Darkvision', 'Dwarven Resilience', 'Stonecunning', 'Dwarven Combat Training'],
        size: 'Medium',
        speed: 25,
        languages: ['Common', 'Dwarvish']
    },
    halfling: {
        name: 'Halfling',
        description: 'Halflings are small, nimble folk known for their luck and their love of comfort and good food.',
        abilityBonuses: { dexterity: 2, charisma: 1 },
        traits: ['Lucky', 'Brave', 'Halfling Nimbleness', 'Small Size Advantage'],
        size: 'Small',
        speed: 25,
        languages: ['Common', 'Halfling']
    },
    dragonborn: {
        name: 'Dragonborn',
        description: 'Dragonborn are proud warriors with draconic heritage, walking upright with scales and claws.',
        abilityBonuses: { strength: 2, charisma: 1 },
        traits: ['Draconic Ancestry', 'Breath Weapon', 'Damage Resistance'],
        size: 'Medium',
        speed: 30,
        languages: ['Common', 'Draconic']
    },
    gnome: {
        name: 'Gnome',
        description: 'Gnomes are small, inventive people with a zest for life and an endless curiosity.',
        abilityBonuses: { intelligence: 2, dexterity: 1 },
        traits: ['Darkvision', 'Gnome Cunning', 'Small and Clever', 'Natural Illusionist'],
        size: 'Small',
        speed: 25,
        languages: ['Common', 'Gnomish']
    },
    'half-elf': {
        name: 'Half-Elf',
        description: 'Half-elves combine human ambition with elven grace, walking between two worlds.',
        abilityBonuses: { charisma: 2, dexterity: 1, intelligence: 1 },
        traits: ['Darkvision', 'Fey Ancestry', 'Skill Versatility', 'Diplomatic'],
        size: 'Medium',
        speed: 30,
        languages: ['Common', 'Elvish', 'One extra']
    },
    'half-orc': {
        name: 'Half-Orc',
        description: 'Half-orcs combine orcish strength with human tenacity, often struggling for acceptance.',
        abilityBonuses: { strength: 2, constitution: 1 },
        traits: ['Darkvision', 'Relentless Endurance', 'Savage Attacks', 'Intimidating'],
        size: 'Medium',
        speed: 30,
        languages: ['Common', 'Orc']
    },
    tiefling: {
        name: 'Tiefling',
        description: 'Tieflings bear infernal heritage, marked by horns, tail, and supernatural abilities.',
        abilityBonuses: { charisma: 2, intelligence: 1 },
        traits: ['Darkvision', 'Hellish Resistance', 'Infernal Legacy', 'Fire Resistance'],
        size: 'Medium',
        speed: 30,
        languages: ['Common', 'Infernal']
    }
};

// D&D Classes Database
const CLASSES = {
    fighter: {
        name: 'Fighter',
        description: 'Masters of martial combat, skilled with weapons and armor. Fighters are versatile combatants.',
        hitDie: 120,
        primaryAbility: 'Strength or Dexterity',
        stats: { attack: 5, defense: 4, energy: 20 },
        features: ['Fighting Style', 'Second Wind', 'Action Surge'],
        abilities: ['Power Strike', 'Defensive Stance', 'Weapon Master'],
        startingEquipment: ['Longsword', 'Shield', 'Chain Mail', 'Health Potion x2'],
        startingGold: 150,
        proficiencies: ['All Armor', 'All Weapons', 'Athletics']
    },
    wizard: {
        name: 'Wizard',
        description: 'Scholarly magic-users who manipulate arcane forces through study and practice.',
        hitDie: 70,
        primaryAbility: 'Intelligence',
        stats: { attack: 8, defense: 1, energy: 150 },
        features: ['Spellcasting', 'Arcane Recovery', 'Spell Mastery'],
        abilities: ['Fireball', 'Magic Missile', 'Shield Spell', 'Detect Magic'],
        startingEquipment: ['Spellbook', 'Wand', 'Robes', 'Mana Potion x3'],
        startingGold: 80,
        proficiencies: ['Light Armor', 'Simple Weapons', 'Arcana', 'Investigation']
    },
    rogue: {
        name: 'Rogue',
        description: 'Cunning and quick, rogues excel at stealth, deception, and exploiting weaknesses.',
        hitDie: 90,
        primaryAbility: 'Dexterity',
        stats: { attack: 4, defense: 2, energy: 80 },
        features: ['Sneak Attack', 'Cunning Action', 'Evasion'],
        abilities: ['Backstab', 'Hide in Shadows', 'Lockpicking', 'Poison Strike'],
        startingEquipment: ['Daggers x2', 'Thieves Tools', 'Leather Armor', 'Lockpicks'],
        startingGold: 120,
        proficiencies: ['Light Armor', 'Simple Weapons', 'Stealth', 'Sleight of Hand']
    },
    cleric: {
        name: 'Cleric',
        description: 'Divine spellcasters who channel the power of their deity to heal and protect.',
        hitDie: 100,
        primaryAbility: 'Wisdom',
        stats: { attack: 3, defense: 4, energy: 120 },
        features: ['Divine Domain', 'Channel Divinity', 'Blessed Healer'],
        abilities: ['Heal', 'Sacred Flame', 'Bless', 'Turn Undead'],
        startingEquipment: ['Mace', 'Holy Symbol', 'Scale Mail', 'Healing Potions x3'],
        startingGold: 100,
        proficiencies: ['Medium Armor', 'Shields', 'Simple Weapons', 'Medicine', 'Religion']
    },
    ranger: {
        name: 'Ranger',
        description: 'Warriors of the wilderness, skilled with bow and blade, masters of tracking and survival.',
        hitDie: 110,
        primaryAbility: 'Dexterity & Wisdom',
        stats: { attack: 4, defense: 3, energy: 60 },
        features: ['Favored Enemy', 'Natural Explorer', 'Hunters Mark'],
        abilities: ['Precise Shot', 'Track Prey', 'Animal Companion', 'Camouflage'],
        startingEquipment: ['Longbow', 'Arrows x20', 'Shortsword', 'Leather Armor'],
        startingGold: 110,
        proficiencies: ['Light Armor', 'Medium Armor', 'Simple & Martial Weapons', 'Survival']
    },
    paladin: {
        name: 'Paladin',
        description: 'Holy warriors bound by sacred oaths, combining martial prowess with divine magic.',
        hitDie: 115,
        primaryAbility: 'Strength & Charisma',
        stats: { attack: 4, defense: 5, energy: 80 },
        features: ['Divine Smite', 'Lay on Hands', 'Aura of Protection'],
        abilities: ['Holy Strike', 'Healing Hands', 'Divine Shield', 'Smite Evil'],
        startingEquipment: ['Longsword', 'Shield', 'Plate Armor', 'Holy Symbol'],
        startingGold: 140,
        proficiencies: ['All Armor', 'All Weapons', 'Medicine', 'Persuasion']
    },
    barbarian: {
        name: 'Barbarian',
        description: 'Fierce warriors who channel primal fury into devastating combat prowess.',
        hitDie: 130,
        primaryAbility: 'Strength',
        stats: { attack: 6, defense: 3, energy: 40 },
        features: ['Rage', 'Unarmored Defense', 'Reckless Attack'],
        abilities: ['Rage', 'Brutal Strike', 'Intimidating Presence', 'Danger Sense'],
        startingEquipment: ['Greataxe', 'Javelins x2', 'Leather Armor'],
        startingGold: 90,
        proficiencies: ['Light & Medium Armor', 'Simple & Martial Weapons', 'Athletics', 'Intimidation']
    },
    warlock: {
        name: 'Warlock',
        description: 'Seekers of forbidden knowledge who forge pacts with powerful otherworldly beings.',
        hitDie: 85,
        primaryAbility: 'Charisma',
        stats: { attack: 5, defense: 2, energy: 100 },
        features: ['Eldritch Invocations', 'Pact Magic', 'Otherworldly Patron'],
        abilities: ['Eldritch Blast', 'Hex', 'Dark Pact', 'Summon Familiar'],
        startingEquipment: ['Wand', 'Grimoire', 'Leather Armor', 'Arcane Focus'],
        startingGold: 95,
        proficiencies: ['Light Armor', 'Simple Weapons', 'Arcana', 'Deception']
    },
    monk: {
        name: 'Monk',
        description: 'Masters of martial arts who harness ki energy, fighting without armor or weapons.',
        hitDie: 95,
        primaryAbility: 'Dexterity & Wisdom',
        stats: { attack: 3, defense: 3, energy: 100 },
        features: ['Martial Arts', 'Ki', 'Unarmored Defense', 'Stunning Strike'],
        abilities: ['Flurry of Blows', 'Patient Defense', 'Stunning Strike', 'Deflect Missiles'],
        startingEquipment: ['Quarterstaff', 'Darts x10', 'Robes', 'Ki Focus'],
        startingGold: 60,
        proficiencies: ['Simple Weapons', 'Shortswords', 'Acrobatics', 'Stealth']
    },
    druid: {
        name: 'Druid',
        description: 'Guardians of nature who can shapeshift and command primal magic.',
        hitDie: 95,
        primaryAbility: 'Wisdom',
        stats: { attack: 3, defense: 3, energy: 130 },
        features: ['Wild Shape', 'Druidic', 'Natural Spellcasting'],
        abilities: ['Wild Shape', 'Entangle', 'Healing Word', 'Call Lightning'],
        startingEquipment: ['Wooden Staff', 'Leather Armor', 'Druidic Focus', 'Herbalism Kit'],
        startingGold: 85,
        proficiencies: ['Light & Medium Armor', 'Shields', 'Simple Weapons', 'Nature', 'Survival']
    },
    bard: {
        name: 'Bard',
        description: 'Inspiring performers who weave magic through music, charm, and wit.',
        hitDie: 90,
        primaryAbility: 'Charisma',
        stats: { attack: 2, defense: 2, energy: 110 },
        features: ['Bardic Inspiration', 'Jack of All Trades', 'Song of Rest'],
        abilities: ['Inspire Courage', 'Vicious Mockery', 'Healing Song', 'Charm Person'],
        startingEquipment: ['Rapier', 'Lute', 'Leather Armor', 'Performance Outfit'],
        startingGold: 100,
        proficiencies: ['Light Armor', 'Simple Weapons', 'Performance', 'Persuasion']
    },
    sorcerer: {
        name: 'Sorcerer',
        description: 'Natural spellcasters with innate magical power flowing through their veins.',
        hitDie: 75,
        primaryAbility: 'Charisma',
        stats: { attack: 6, defense: 1, energy: 140 },
        features: ['Metamagic', 'Sorcery Points', 'Font of Magic'],
        abilities: ['Chaos Bolt', 'Quickened Spell', 'Twinned Spell', 'Empowered Magic'],
        startingEquipment: ['Arcane Focus', 'Dagger x2', 'Robes', 'Component Pouch'],
        startingGold: 75,
        proficiencies: ['Daggers', 'Darts', 'Light Crossbows', 'Arcana', 'Intimidation']
    }
};

// Scenarios Database with Character Setup
const SCENARIOS = {
    'dragon-quest': {
        title: 'The Dragon\\'s Awakening',
        characterClass: 'Dragon Slayer',
        intro: `🐉 **THE DRAGON'S AWAKENING**\n\n*The sky bleeds crimson. Smoke rises from burning villages. The ancient dragon Valdrath has awakened from centuries of slumber, and his fury knows no bounds.*\n\n**WHO YOU ARE:**\nYou are a legendary Dragon Slayer - one of the last of your order. Your Dragonslayer Sword was forged in dragonfire and quenched in the blood of wyrms. Your Shield of Ages has protected you through countless battles. Heavy armor bears the scars of talon strikes. You've trained your entire life for this moment.\n\n**YOUR MISSION:**\nDestroy Valdrath before he reduces the kingdom to ash. Find his lair in the Scorched Mountains and end his reign of terror. The fate of thousands rests on your blade.\n\n**THE SITUATION:**\nYou stand at the edge of Scorched Valley. The dragon's roar shakes the mountains. Smoke billows from his lair above. Three paths lie before you:\n\n📍 **Mountain Pass** - The direct route. Treacherous cliffs lead straight to the dragon's lair. Fast but deadly.\n📍 **Ancient Forest** - Home of Sage Thornwick, who studied dragons for decades. He may know Valdrath's weakness.\n📍 **Ruined Temple** - Whispers speak of sacred dragonslayer weapons blessed by ancient gods, hidden in these ruins.\n\nThe sun sets. Valdrath grows stronger at night. Time is running out.\n\n**What do you do?**`,
        actions: ['Take the mountain pass', 'Seek the sage', 'Search the temple', 'Examine your gear'],
        stats: { maxHp: 140, hp: 140, maxEnergy: 80, energy: 80, attack: 14, defense: 9 },
        inventory: ['Dragonslayer Sword', 'Health Potion', 'Shield of Ages', 'Dragon Scale Amulet'],
        abilities: ['Power Strike', 'Shield Block', 'Battle Fury'],
        gold: 150
    },
    'dark-dungeon': {
        title: 'Curse of the Lost Kingdom',
        characterClass: 'Shadow Hunter',
        intro: `🌑 **CURSE OF THE LOST KINGDOM**\n\n*Fifty years ago, the prosperous Kingdom of Aethermoor fell to darkness. A terrible curse transformed its people into shadows. Now the curse spreads beyond the borders, consuming everything in its path.*\n\n**WHO YOU ARE:**\nYou are a Shadow Hunter - trained by the Order of Twilight to combat supernatural evil. Your Blessed Crossbow fires bolts that burn shadow creatures. Your Sacred Lantern reveals what darkness hides. You walk the line between light and dark, immune to corruption but not to death.\n\n**YOUR MISSION:**\nFind the Crown of Eternal Light hidden deep within the cursed palace. It's the only artifact powerful enough to break the curse. But there's more - your sister Elena was taken by the shadow plague three days ago. If you don't reach the Crown soon, she'll be lost forever.\n\n**THE SITUATION:**\nYou stand before Aethermoor's broken gates. The city is a graveyard of shadows - buildings stand intact but empty, streets echo with phantom whispers. Shadow creatures prowl in the darkness.\n\n📍 **Cursed Palace** (North) - Where King Aldric fell. The Crown lies in the throne room, guarded by the Shadow King.\n📍 **Survivor Camp** (East) - Torchlight flickers. A handful of refugees cling to life. They might have information.\n📍 **Ancient Library** (West) - The tower still stands. Records might reveal the curse's origin and weaknesses.\n\nYour Sacred Lantern flickers. Shadows gather. Elena's time runs short.\n\n**What do you do?**`,
        actions: ['Head to the palace', 'Check the survivor camp', 'Visit the library', 'Search nearby homes'],
        stats: { maxHp: 110, hp: 110, maxEnergy: 100, energy: 100, attack: 11, defense: 6 },
        inventory: ['Blessed Crossbow', 'Sacred Lantern', 'Health Potion', 'Holy Water', 'Protective Charm'],
        abilities: ['Shadow Strike', 'Detect Evil', 'Banishing Light'],
        gold: 100
    },
    'rogue-path': {
        title: 'Thieves\\' Guild Uprising',
        characterClass: 'Master Thief',
        intro: `🗡️ **THIEVES' GUILD UPRISING**\n\n*Last night, Corvin the Shadowmaster - Guildmaster and your mentor - was found dead in his locked chambers. No signs of forced entry. No witnesses. The Thieves' Guild erupts into chaos as three factions clash for control.*\n\n**WHO YOU ARE:**\nYou are Corvin's chosen apprentice - the best thief in the city. Your Twin Daggers have ended contracts worth thousands. Your lockpicks have opened every vault from the palace to the merchant quarter. You move through shadows like smoke, strike like lightning, and vanish before guards blink.\n\n**YOUR MISSION:**\nUncover who murdered Corvin and why. He was untouchable - his death means something bigger is happening. In his hand, you found a blood-smeared note: "Trust no one. The real treasure isn't gold." What did he discover? What got him killed?\n\n**THE SITUATION:**\nThe Guild safehouse is in chaos. Three factions war for control:\n\n⚔️ **Kara the Knife** - Corvin's lieutenant. Brutal, loyal, demands you choose her side immediately.\n🌙 **Midnight** - Mysterious assassin. Works from shadows. Whispers: "We should talk. Privately."\n💰 **The Coin Masters** - Want to turn the Guild into a business. Offering gold for your support.\n\nCorvin's chambers are sealed by the city guard. Evidence could be destroyed. Bodies pile up as factions clash. The Guild teeters on the edge of destruction.\n\nTime to choose: Investigate the murder, pick a side, or forge your own path?\n\n**What do you do?**`,
        actions: ['Investigate the murder', 'Talk to Kara', 'Meet Midnight', 'Search for the treasure'],
        stats: { maxHp: 100, hp: 100, maxEnergy: 110, energy: 110, attack: 13, defense: 5 },
        inventory: ['Twin Daggers', 'Lockpick Set', 'Poison Vials', 'Smoke Bombs', 'Grappling Hook'],
        abilities: ['Backstab', 'Stealth', 'Poison Strike', 'Lockpicking'],
        gold: 200
    },
    'mystic-journey': {
        title: 'Arcane Awakening',
        characterClass: 'Awakened Mage',
        intro: `✨ **ARCANE AWAKENING**\n\n*Yesterday morning you were normal. By noon, you accidentally levitated your entire house. By evening, Magistra Elara appeared at your door with an urgent offer: "Come to the Celestial Academy. Now. Before you kill someone - or worse, yourself."*\n\n**WHO YOU ARE:**\nYou are Newly Awakened - born with dormant magic that just ignited. Raw arcane power flows through you, untrained and dangerous. Energy crackles visibly around your hands. A Mystic Grimoire materialized when you first cast. You can feel magic everywhere - living auras, ley lines, enchantments. Your potential is terrifying and limitless.\n\n**YOUR MISSION:**\nLearn to control your power before it consumes you. Untrained mages either burn out, go mad, or accidentally destroy everything they love. The Academy can teach you mastery - but at what cost? And why does everyone seem so nervous around you?\n\n**THE SITUATION:**\nYou stand in the Grand Courtyard of the Celestial Academy. Crystal spires pierce the clouds. Hundreds of mages-in-training hurry between classes. Your magical aura is visible - a glowing nimbus that marks you as awakened. Students whisper and point. Some look awed. Others look afraid.\n\n📍 **Talk to Students** - They're whispering about you. Some seem friendly. Others hostile. What do they know?\n📍 **Shadowy Alcove** - Someone frantically gestures for you to come over. They keep looking around nervously.\n📍 **Explore the Academy** - Massive library, training halls, forbidden sections. So much to discover.\n📍 **Test Your Magic** - You can feel the power building. What are you truly capable of?\n\nMagistra Elara vanished after bringing you here. Your aura pulses stronger. Something feels wrong.\n\n**What do you do?**`,
        actions: ['Talk to students', 'Check the alcove', 'Explore the academy', 'Try your magic'],
        stats: { maxHp: 85, hp: 85, maxEnergy: 150, energy: 150, attack: 16, defense: 3 },
        inventory: ['Mystic Grimoire', 'Mana Crystals', 'Enchanted Robes', 'Staff of Focus'],
        abilities: ['Fireball', 'Arcane Shield', 'Telekinesis', 'Mana Burst'],
        gold: 80
    },
    'survival': {
        title: 'Wilderness Survival',
        characterClass: 'Survivor',
        intro: `🏕️ **WILDERNESS SURVIVAL**\n\n*Three days ago, the airship Skybreaker exploded in mid-flight. You watched everyone else die as you fell through the canopy. Somehow, you survived. Now you're alone in uncharted wilderness, injured, and running out of supplies.*\n\n**WHO YOU ARE:**\nYou are a Seasoned Explorer - you've survived frozen tundras, scorching deserts, and monster-infested swamps. Your Survival Knife has saved your life countless times. You've fashioned a Makeshift Spear from wreckage. You know which plants are edible, how to track game, how to fight when cornered. But this wilderness is different. Wrong.\n\n**YOUR MISSION:**\nSurvive. Find civilization or make contact. The crash site's emergency beacon might still work - if you can repair it. But first: find food, clean water, shelter. Treat your wounds. And figure out what's making those sounds at night.\n\n**THE SITUATION:**\nYou're wounded (health not at max), exhausted (energy low), and nearly out of supplies. The crash site still smolders behind you. Dense forest surrounds you. Mountains loom to the north. You hear running water to the east.\n\nLast night, you heard howls unlike any wolf. This morning, you found tracks near your camp - six-toed, clawed, massive. Something is hunting in these woods. And it knows you're here.\n\n📍 **Follow Tracks to River** - Water means life. The tracks lead that direction. Risky but necessary.\n📍 **Search Crash Site** - The emergency beacon might work. Maybe salvage food, medical supplies, weapons.\n📍 **Build Signal Fire** - If anyone's searching, smoke could save you. But it'll also attract attention.\n📍 **Hunt for Food** - Your supplies won't last another day. Time to track game. Carefully.\n\nThe sun sets in a few hours. You do NOT want to be unprepared when darkness falls.\n\n**What do you do?**`,
        actions: ['Follow tracks to river', 'Search crash site', 'Build signal fire', 'Hunt for food'],
        stats: { maxHp: 120, hp: 95, maxEnergy: 90, energy: 70, attack: 10, defense: 7 },
        inventory: ['Survival Knife', 'Makeshift Spear', 'Flint & Steel', 'Rope', 'Bandages'],
        abilities: ['Tracking', 'Crafting', 'Foraging', 'Trap Setting'],
        gold: 30
    },
    'custom': {
        title: 'Your Custom Adventure',
        characterClass: 'Adventurer',
        intro: `Welcome! This is your story to tell.\\n\\nDescribe who you are, where you are, what you're doing. What adventure calls you?\\n\\nThe world is yours to shape.\\n\\nWho are you?`,
        actions: ['A wandering knight', 'A scholar of magic', 'A cunning mercenary', 'Something unique'],
        stats: { maxHp: 100, hp: 100, maxEnergy: 100, energy: 100, attack: 10, defense: 5 },
        inventory: ['Health Potion', 'Traveler\\'s Map', 'Basic Weapon', 'Supplies'],
        abilities: ['Quick Strike', 'Focus'],
        gold: 100
    }
};

// Story Generation
const ENEMIES = ['Goblin Warrior', 'Shadow Beast', 'Corrupted Knight', 'Wild Troll', 'Dark Sorcerer', 'Ice Wraith'];

import json

# Load D&D Knowledge Base
with open('dnd_knowledge_base.json', 'r') as f:
    dnd_knowledge = json.load(f)

def get_knowledge(category, name):
    """Retrieve information from the D&D knowledge base."""
    return dnd_knowledge.get(category, {}).get(name, "Unknown item.")

function generateResponse(action) {
    const input = action.toLowerCase();
    const player = gameState.player;

    let response = '';

    if (input.includes('attack')) {
        response = handleCombat(action);
    } else if (input.includes('spell')) {
        const spellName = input.split(' ')[1];
        const spellInfo = get_knowledge('spells', spellName);
        response = `You inquire about the spell **${spellName}**: ${spellInfo.get('description', 'No description available.')}`;
    } else if (input.includes('weapon')) {
        const weaponName = input.split(' ')[1];
        const weaponInfo = get_knowledge('weapons', weaponName);
        response = `You examine the weapon **${weaponName}**: ${weaponInfo.get('damage', 'No damage info available.')}`;
    } else {
        response = `You try to ${action}, but nothing interesting happens.`;
    }

    response += '\n\n*What would you like to do next?*';
    return response;
}

function handleCombat(action) {
    const player = gameState.player;
    const enemy = gameState.enemy;

    if (!gameState.inCombat || !enemy) {
        return `There's no enemy to fight! Perhaps you should explore more.`;
    }

    let response = `**${player.name}** engages in combat with the **${enemy.name}**!\n\n`;

    // Player attack
    const playerDamage = Math.floor(Math.random() * player.attack) + 5;
    enemy.hp -= playerDamage;
    response += `⚔️ You strike the ${enemy.name}, dealing **${playerDamage} damage**!\n`;

    if (enemy.hp <= 0) {
        response += `🎉 The ${enemy.name} is defeated! You gain **${enemy.gold} gold** and **${enemy.exp} experience**.`;
        player.gold += enemy.gold;
        player.exp += enemy.exp;
        gameState.inCombat = false;
        gameState.enemy = null;
        return response;
    }

    // Enemy attack
    const enemyDamage = Math.floor(Math.random() * enemy.attack) + 3;
    player.hp -= enemyDamage;
    response += `🔥 The ${enemy.name} retaliates, dealing **${enemyDamage} damage** to you!\n`;

    if (player.hp <= 0) {
        response += `💀 You have been defeated by the ${enemy.name}. Game over.`;
        gameState.inCombat = false;
        return response;
    }

    response += `\n**Your HP:** ${player.hp}/${player.maxHp}\n**Enemy HP:** ${enemy.hp}/${enemy.maxHp}`;
    return response;
}

function handleMovement(action) {
    const player = gameState.player;
    const race = RACES[player.race];
    const charClass = CLASSES[player.charClass];
    const scenario = gameState.scenario;
    
    let response = `**${player.name}** moves forward`;
    
    // Add race-specific movement flavor
    if (race.name === 'Elf') {
        response += `, moving with elvish grace through the terrain`;
    } else if (race.name === 'Dwarf') {
        response += `, your dwarven endurance keeping you steady`;
    } else if (race.name === 'Halfling') {
        response += `, nimble and quick despite your small stature`;
    } else if (race.name === 'Dragonborn') {
        response += `, your draconic presence commanding respect`;
    }
    
    response += `.\\n\\n`;
    
    if (Math.random() < 0.35) {
        response += `⚠️ Danger lurks ahead!`;
        setTimeout(() => addStory(initiateCombat(), 'combat'), 1000);
    } else if (Math.random() < 0.4) {
        const discoveries = [
            `As a ${charClass.name}, you notice tactical advantages in the terrain ahead.`,
            `Your ${race.name} heritage helps you spot ancient markings on the walls.`,
            `You discover a hidden path that few would notice.`,
            `Signs of recent activity catch your trained eye.`,
            `The way forward reveals itself through your expertise.`
        ];
        response += discoveries[Math.floor(Math.random() * discoveries.length)];
    } else {
        response += `You press onward, your ${charClass.name} training guiding each step. The adventure continues...`;
    }
    
    return response;
}

function handleSearch(action) {
    const player = gameState.player;
    const race = RACES[player.race];
    const charClass = CLASSES[player.charClass];
    
    let response = `**${player.name}** searches the area`;
    
    // Class-specific search bonuses
    if (charClass.name === 'Rogue') {
        response += `, your keen thief's eye spotting what others would miss`;
    } else if (charClass.name === 'Ranger') {
        response += `, using your wilderness expertise`;
    } else if (charClass.name === 'Wizard') {
        response += `, detecting magical auras with your arcane senses`;
    }
    
    response += `.\\n\\n`;
    
    const findings = [
        { item: 'ancient artifact', value: 75, magic: true },
        { item: 'hidden cache of supplies', value: 50, magic: false },
        { item: 'mysterious scroll', value: 100, magic: true },
        { item: 'valuable gemstone', value: 80, magic: false },
        { item: 'enchanted trinket', value: 60, magic: true }
    ];
    
    const finding = findings[Math.floor(Math.random() * findings.length)];
    
    response += `🔍 You discover **${finding.item}**!\\n\\n`;
    
    if (finding.magic && (charClass.name === 'Wizard' || charClass.name === 'Sorcerer' || charClass.name === 'Warlock')) {
        response += `As a ${charClass.name}, you sense its magical properties immediately.\\n`;
        finding.value += 25;
    }
    
    const gold = finding.value + Math.floor(Math.random() * 30);
    player.gold += gold;
    response += `💰 +${gold} gold!`;
    updateStats();
    
    return response;
}

function handleTalk(action) {
    const player = gameState.player;
    const race = RACES[player.race];
    const charClass = CLASSES[player.charClass];
    
    let response = '';
    
    // Charisma-based classes get better dialogue
    if (charClass.name === 'Bard' || charClass.name === 'Paladin' || charClass.name === 'Warlock') {
        response = `Your natural charisma as a ${charClass.name} opens doors that might stay closed to others.\\n\\n`;
        response += `"You're different from other adventurers," they say, studying you carefully. `;
        response += `"A ${race.name} ${charClass.name}... interesting. I'll tell you what I know..."\\n\\n`;
        response += `They reveal crucial information about the path ahead, warning of dangers and hinting at hidden opportunities.`;
    } else {
        response = `You strike up a conversation. As a ${race.name}, your unique perspective catches their attention.\\n\\n`;
        response += `"A ${charClass.name}, eh? We need more like you around here," they say. `;
        response += `"Let me share something useful..."\\n\\n`;
        response += `They provide helpful advice about your journey.`;
    }
    
    // Small reward for talking
    if (Math.random() < 0.4) {
        const reward = 25 + Math.floor(Math.random() * 25);
        player.gold += reward;
        response += `\\n\\n💰 They slip you ${reward} gold as a token of appreciation.`;
        updateStats();
    }
    
    // Add continuation prompt
    response += `\\n\\n*Ask more questions, continue exploring, or part ways?*`;
    
    return response;
}

function handleRest(action) {
    const player = gameState.player;
    const race = RACES[player.race];
    const charClass = CLASSES[player.charClass];
    
    const hpRestored = Math.floor(player.maxHp * 0.5);
    player.heal(hpRestored);
    player.energy = player.maxEnergy;
    
    let response = `**${player.name}** makes camp and rests.\\n\\n`;
    
    // Race-specific rest flavor
    if (race.name === 'Elf') {
        response += `As an elf, your trance meditation restores you quickly.`;
    } else if (race.name === 'Dwarf') {
        response += `Your dwarven constitution helps you recover rapidly.`;
    } else if (race.name === 'Half-Orc') {
        response += `Your relentless endurance kicks in, speeding your recovery.`;
    } else {
        response += `You take time to recover your strength.`;
    }
    
    response += `\\n\\n💚 Restored **${hpRestored} HP** and **full energy**!`;
    
    // Add character reflection with prompt
    response += `\\n\\nAs you rest, you reflect on your journey as a ${race.name} ${charClass.name}...`;
    
    // Random encounter during rest
    if (Math.random() < 0.2) {
        response += `\\n\\n⚠️ Your rest is interrupted! Something approaches...`;
        setTimeout(() => addStory(initiateCombat(), 'combat'), 1500);
    } else {
        response += `\\n\\n*You're refreshed and ready. Continue your adventure, search the area, or rest more?*`;
    }
    
    updateStats();
    return response;
}

function handleAbility(action) {
    const player = gameState.player;
    const charClass = CLASSES[player.charClass];
    
    if (player.abilities.length === 0) {
        return `You haven't learned any special abilities yet. Keep adventuring!`;
    }
    
    let response = `**${player.name}** channels their power!\\n\\n`;
    
    const ability = player.abilities[Math.floor(Math.random() * player.abilities.length)];
    response += `⚡ **${ability}** activated!\\n\\n`;
    
    if (gameState.inCombat && gameState.enemy) {
        const damage = player.attack + 15 + Math.floor(Math.random() * 20);
        gameState.enemy.hp -= damage;
        response += `💥 Your ${charClass.name} ability deals **${damage} damage**!\\n`;
        response += `Enemy HP: ${Math.max(0, gameState.enemy.hp)}/${gameState.enemy.maxHp}`;
        
        if (gameState.enemy.hp <= 0) {
            response += `\\n\\n🎉 The ${gameState.enemy.name} is defeated!`;
            player.gainExperience(gameState.enemy.exp);
            player.gold += gameState.enemy.gold;
            gameState.inCombat = false;
            gameState.enemy = null;
            updateQuickActions();
        }
    } else {
        response += `The power surges through you, enhancing your capabilities. Your ${charClass.name} training serves you well.`;
    }
    
    player.energy = Math.max(0, player.energy - 20);
    updateStats();
    return response;
}

function handleGeneric(action) {
    const player = gameState.player;
    const race = RACES[player.race];
    const charClass = CLASSES[player.charClass];
    
    const outcomes = [
        `**${player.name} the ${race.name} ${charClass.name}** takes action: "${action}"\\n\\nYour unique skills and heritage guide your approach.`,
        `Drawing on your experience as a ${charClass.name}, you ${action.toLowerCase()}.\\n\\nYour ${race.name} instincts prove valuable.`,
        `With determination, **${player.name}** acts: ${action.toLowerCase()}\\n\\nAs a ${race.name} ${charClass.name}, you're well-equipped for whatever comes next.`
    ];
    
    let response = outcomes[Math.floor(Math.random() * outcomes.length)];
    
    // Random outcome - more likely to generate events
    const roll = Math.random();
    
    if (roll < 0.25) {
        // Combat encounter
        response += `\\n\\n⚠️ Suddenly, danger approaches!`;
        setTimeout(() => {
            addStory(initiateCombat(), 'combat');
        }, 1000);
    } else if (roll < 0.5) {
        // Treasure found
        const gold = 20 + Math.floor(Math.random() * 40);
        player.gold += gold;
        response += `\\n\\n💰 You discover a hidden cache! +${gold} gold!`;
        response += `\\n\\n*What do you do next? Continue exploring, rest, or try something else?*`;
        updateStats();
    } else if (roll < 0.7) {
        // Discovery
        const discoveries = [
            'You notice strange markings on the walls. They seem to tell a story...',
            'The path ahead splits in two directions. One leads into darkness, the other toward distant light.',
            'You hear sounds in the distance - voices, movement, something alive.',
            'A mysterious figure watches you from the shadows, then vanishes.',
            'You find clues that someone else passed this way recently.'
        ];
        response += `\\n\\n🔍 ${discoveries[Math.floor(Math.random() * discoveries.length)]}`;
        response += `\\n\\n*How do you respond? The choice is yours.*`;
    } else {
        // Continuation prompt
        response += `\\n\\nThe adventure continues. The path ahead is uncertain.`;
        response += `\\n\\n*What's your next move? Search around, move forward, rest, or something else?*`;
    }
    
    return response;
}

function initiateCombat() {
    const player = gameState.player;
    const scenario = gameState.scenario;
    
    const enemy = {
        name: ENEMIES[Math.floor(Math.random() * ENEMIES.length)],
        hp: 50 + (player.level * 20),
        maxHp: 50 + (player.level * 20),
        attack: 8 + (player.level * 2),
        exp: 30 + (player.level * 15),
        gold: 10 + (player.level * 8)
    };
    
    gameState.enemy = enemy;
    gameState.inCombat = true;
    updateQuickActions();
    
    let response = `⚔️ **COMBAT BEGINS!**\\n\\n`;
    response += `A **${enemy.name}** appears, blocking your path!\\n\\n`;
    response += `As a ${CLASSES[player.charClass].name}, you ready yourself for battle...\\n`;
    response += `Enemy HP: ${enemy.hp}\\n`;
    response += `Your HP: ${player.hp}/${player.maxHp}`;
    
    return response;
}

// UI Functions
function addStory(text, type = 'narrator') {
    const storyContent = document.getElementById('story-content');
    const entry = document.createElement('div');
    entry.className = `story-entry ${type}`;
    
    const p = document.createElement('p');
    entry.appendChild(p);
    storyContent.appendChild(entry);
    
    typeText(p, text);
    storyContent.scrollTop = storyContent.scrollHeight;
}

function typeText(element, text) {
    let index = 0;
    element.textContent = '';
    
    function addChar() {
        if (index < text.length) {
            element.textContent += text[index];
            index++;
            setTimeout(addChar, 15);
        }
    }
    addChar();
}

function updateStats() {
    const player = gameState.player;
    if (!player) return;
    
    const charDisplay = document.getElementById('character-display');
    if (charDisplay) {
        const className = player.charClass || 'Adventurer';
        charDisplay.textContent = `${player.name} - Level ${player.level} ${className}`;
    }
    
    const hpBar = document.getElementById('hp-bar');
    const hpText = document.getElementById('hp-text');
    if (hpBar && hpText) {
        const hpPercent = Math.max(0, (player.hp / player.maxHp) * 100);
        hpBar.style.width = `${hpPercent}%`;
        hpText.textContent = `${Math.max(0, player.hp)}/${player.maxHp}`;
    }
    
    const manaBar = document.getElementById('mana-bar');
    const manaText = document.getElementById('mana-text');
    if (manaBar && manaText) {
        const energyPercent = (player.energy / player.maxEnergy) * 100;
        manaBar.style.width = `${energyPercent}%`;
        manaText.textContent = `${player.energy}/${player.maxEnergy}`;
    }
    
    const attackStat = document.getElementById('attack-stat');
    const defenseStat = document.getElementById('defense-stat');
    const goldStat = document.getElementById('gold-stat');
    const expStat = document.getElementById('exp-stat');
    
    if (attackStat) attackStat.textContent = player.attack;
    if (defenseStat) defenseStat.textContent = player.defense;
    if (goldStat) goldStat.textContent = player.gold;
    if (expStat) expStat.textContent = `${player.experience}/${player.expToLevel}`;
}

function updateInventoryDisplay() {
    const list = document.getElementById('inventory-quick-list');
    if (!list || !gameState.player) return;
    
    list.innerHTML = '';
    
    if (gameState.player.inventory.length === 0) {
        list.innerHTML = '<p style="color: #888; font-size: 0.9em;">Empty</p>';
        return;
    }
    
    gameState.player.inventory.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = 'inventory-quick-item';
        div.textContent = item;
        div.onclick = () => {
            if (item.includes('Health Potion')) {
                const healed = gameState.player.heal(50);
                addStory(`💚 You drink the potion! Restored ${healed} HP.`, 'narrator');
                gameState.player.inventory.splice(index, 1);
                updateInventoryDisplay();
                updateStats();
            }
        };
        list.appendChild(div);
    });
}

function updateQuickActions() {
    const quickActions = document.getElementById('quick-actions');
    if (!quickActions) return;
    
    quickActions.innerHTML = '';
    
    let actions;
    
    if (gameState.inCombat) {
        // Combat actions
        actions = ['⚔️ Attack', '🛡️ Defend', '💨 Use ability', '🎒 Use potion'];
        
        // Add flee option if player is low on health
        if (gameState.player && gameState.player.hp < gameState.player.maxHp * 0.3) {
            actions.push('🏃 Flee');
        }
    } else {
        // Exploration actions - more dynamic
        const player = gameState.player;
        actions = ['🗺️ Move forward', '🔍 Search area', '💬 Look around', '💤 Rest'];
        
        // Add class-specific actions
        if (player) {
            if (player.charClass === 'rogue') {
                actions.push('🔓 Check for traps');
            } else if (player.charClass === 'wizard' || player.charClass === 'sorcerer') {
                actions.push('✨ Sense magic');
            } else if (player.charClass === 'cleric' || player.charClass === 'paladin') {
                actions.push('🙏 Detect evil');
            } else if (player.charClass === 'ranger' || player.charClass === 'druid') {
                actions.push('🌿 Track');
            }
        }
    }
    
    actions.forEach(action => {
        const btn = document.createElement('button');
        btn.className = 'quick-action-btn';
        btn.textContent = action;
        btn.onclick = () => {
            // Remove emoji and trim
            const actionText = action.substring(action.indexOf(' ') + 1);
            document.getElementById('player-input').value = actionText;
            submitAction();
        };
        quickActions.appendChild(btn);
    });
}

function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
}

function gameOver() {
    const gameOverScreen = document.getElementById('game-over');
    const gameOverMsg = document.getElementById('game-over-message');
    const finalStats = document.getElementById('final-stats');
    
    if (gameOverScreen) showScreen('game-over');
    
    if (gameOverMsg && gameState.player) {
        gameOverMsg.textContent = `${gameState.player.name}'s journey has ended...`;
    }
    
    if (finalStats && gameState.player) {
        finalStats.innerHTML = `
            <p>Final Level: ${gameState.player.level}</p>
            <p>Gold: ${gameState.player.gold}</p>
            <p>Experience: ${gameState.player.experience}</p>
        `;
    }
}

// Game Actions
// Game State
let selectedRace = null;
let selectedClass = null;
let characterName = '';

// Initialize Character Creation
function initializeCharacterCreation() {
    const raceSelection = document.getElementById('race-selection');
    const classSelection = document.getElementById('class-selection');
    
    if (!raceSelection || !classSelection) {
        console.error('Race or class selection elements not found!');
        return;
    }
    
    // Populate races
    Object.entries(RACES).forEach(([key, race]) => {
        const card = document.createElement('div');
        card.className = 'race-card';
        card.dataset.race = key;
        card.innerHTML = `
            <h4>${race.name}</h4>
            <p class="race-desc">${race.description}</p>
            <div class="race-traits">
                <h5>Racial Traits:</h5>
                <div class="trait-list">
                    ${race.traits.map(t => `<span class="trait-badge">${t}</span>`).join('')}
                </div>
            </div>
        `;
        card.onclick = () => selectRace(key);
        raceSelection.appendChild(card);
    });
    
    // Populate classes
    Object.entries(CLASSES).forEach(([key, charClass]) => {
        const card = document.createElement('div');
        card.className = 'class-card';
        card.dataset.class = key;
        card.innerHTML = `
            <h4>${charClass.name}</h4>
            <p class="class-desc">${charClass.description}</p>
            <div class="class-features">
                <h5>Class Features:</h5>
                <div class="feature-list">
                    ${charClass.features.map(f => `<span class="feature-badge">${f}</span>`).join('')}
                </div>
            </div>
        `;
        card.onclick = () => selectClass(key);
        classSelection.appendChild(card);
    });
}

function selectRace(raceKey) {
    selectedRace = raceKey;
    document.querySelectorAll('.race-card').forEach(card => {
        card.classList.remove('selected');
    });
    document.querySelector(`[data-race="${raceKey}"]`).classList.add('selected');
    updateCharacterPreview();
}

function selectClass(classKey) {
    selectedClass = classKey;
    document.querySelectorAll('.class-card').forEach(card => {
        card.classList.remove('selected');
    });
    document.querySelector(`[data-class="${classKey}"]`).classList.add('selected');
    updateCharacterPreview();
}

function updateCharacterPreview() {
    const nameInput = document.getElementById('character-name-input');
    if (!nameInput) return;
    
    characterName = nameInput.value.trim() || 'Adventurer';
    
    if (selectedRace && selectedClass) {
        const race = RACES[selectedRace];
        const charClass = CLASSES[selectedClass];
        const preview = document.getElementById('character-preview');
        const content = document.getElementById('character-sheet-content');
        
        if (!preview || !content) return;
        
        // Calculate stats
        let hp = charClass.hitDie + (race.abilityBonuses.constitution || 0) * 5;
        let attack = 10 + (charClass.stats.attack || 0) + (race.abilityBonuses.strength || 0) + (race.abilityBonuses.dexterity || 0);
        let defense = 5 + (charClass.stats.defense || 0) + (race.abilityBonuses.constitution || 0);
        let energy = 100 + (charClass.stats.energy || 0) + (race.abilityBonuses.intelligence || 0) * 10;
        
        content.innerHTML = `
            <div class="char-sheet-section">
                <h4>Character Information</h4>
                <div class="char-sheet-grid">
                    <div class="char-stat-item">
                        <div class="stat-label">Name</div>
                        <div class="stat-value">${characterName}</div>
                    </div>
                    <div class="char-stat-item">
                        <div class="stat-label">Race</div>
                        <div class="stat-value">${race.name}</div>
                    </div>
                    <div class="char-stat-item">
                        <div class="stat-label">Class</div>
                        <div class="stat-value">${charClass.name}</div>
                    </div>
                    <div class="char-stat-item">
                        <div class="stat-label">Level</div>
                        <div class="stat-value">1</div>
                    </div>
                </div>
            </div>
            
            <div class="char-sheet-section">
                <h4>Combat Statistics</h4>
                <div class="char-sheet-grid">
                    <div class="char-stat-item">
                        <div class="stat-label">Hit Points</div>
                        <div class="stat-value">${hp}</div>
                    </div>
                    <div class="char-stat-item">
                        <div class="stat-label">Energy</div>
                        <div class="stat-value">${energy}</div>
                    </div>
                    <div class="char-stat-item">
                        <div class="stat-label">Attack</div>
                        <div class="stat-value">+${attack}</div>
                    </div>
                    <div class="char-stat-item">
                        <div class="stat-label">Defense</div>
                        <div class="stat-value">${defense}</div>
                    </div>
                    <div class="char-stat-item">
                        <div class="stat-label">Gold</div>
                        <div class="stat-value">${charClass.startingGold}</div>
                    </div>
                    <div class="char-stat-item">
                        <div class="stat-label">Speed</div>
                        <div class="stat-value">${race.speed} ft</div>
                    </div>
                </div>
            </div>
            
            <div class="char-sheet-section">
                <h4>Racial Traits</h4>
                <div class="char-list-items">
                    ${race.traits.map(t => `<span class="char-list-item">✨ ${t}</span>`).join('')}
                </div>
            </div>
            
            <div class="char-sheet-section">
                <h4>Class Features</h4>
                <div class="char-list-items">
                    ${charClass.features.map(f => `<span class="char-list-item">⚡ ${f}</span>`).join('')}
                </div>
            </div>
            
            <div class="char-sheet-section">
                <h4>Starting Abilities</h4>
                <div class="char-list-items">
                    ${charClass.abilities.map(a => `<span class="char-list-item">🎯 ${a}</span>`).join('')}
                </div>
            </div>
            
            <div class="char-sheet-section">
                <h4>Starting Equipment</h4>
                <div class="char-list-items">
                    ${charClass.startingEquipment.map(e => `<span class="char-list-item">🎒 ${e}</span>`).join('')}
                </div>
            </div>
            
            <div class="char-sheet-section">
                <h4>Languages</h4>
                <div class="char-list-items">
                    ${race.languages.map(l => `<span class="char-list-item">💬 ${l}</span>`).join('')}
                </div>
            </div>
            
            <div class="char-sheet-section">
                <h4>Proficiencies</h4>
                <div class="char-list-items">
                    ${charClass.proficiencies.map(p => `<span class="char-list-item">📖 ${p}</span>`).join('')}
                </div>
            </div>
        `;
        
        preview.style.display = 'block';
        
        // Enable adventure selection
        const adventureSection = document.getElementById('adventure-section');
        if (adventureSection) {
            adventureSection.style.opacity = '1';
            adventureSection.style.pointerEvents = 'auto';
            console.log('Adventure section enabled - pointer-events set to auto');
            const hint = adventureSection.querySelector('.selection-hint');
            if (hint) {
                hint.textContent = 'Your character is ready! Choose your adventure below:';
                hint.style.color = '#4ade80';
            }
            
            // Double-check buttons are clickable
            const buttons = adventureSection.querySelectorAll('.select-scenario-btn');
            console.log(`Found ${buttons.length} adventure buttons`);
            buttons.forEach((btn, index) => {
                btn.style.pointerEvents = 'auto';
                btn.style.cursor = 'pointer';
                console.log(`Button ${index + 1}: ${btn.dataset.scenario}`);
            });
        }
    }
}

function proceedToScenarios() {
    if (!selectedRace || !selectedClass) {
        alert('Please select both a race and a class!');
        return;
    }
    
    const nameInput = document.getElementById('character-name-input');
    characterName = nameInput.value.trim() || 'Adventurer';
    
    // Scroll to adventure section
    document.getElementById('adventure-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) {
        targetScreen.classList.add('active');
        // Scroll to top when changing screens
        window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
        console.error(`Screen ${screenId} not found!`);
    }
}

function startGame(scenarioKey) {
    if (!selectedRace || !selectedClass) {
        alert('Please create your character first! Select a race and class above.');
        return;
    }
    
    // Ensure character name is set
    const nameInput = document.getElementById('character-name-input');
    if (nameInput) {
        characterName = nameInput.value.trim() || 'Adventurer';
    }
    if (!characterName) {
        characterName = 'Adventurer';
    }
    
    const scenario = SCENARIOS[scenarioKey];
    
    gameState.player = new Character(characterName, selectedRace, selectedClass);
    gameState.player.applyRaceAndClass(RACES[selectedRace], CLASSES[selectedClass]);
    gameState.scenario = scenario;
    
    showScreen('game-screen');
    document.getElementById('story-title').textContent = scenario.title;
    
    updateStats();
    updateInventoryDisplay();
    updateQuickActions();
    
    addStory(`📖 **${scenario.title}**`, 'narrator');
    addStory(`Welcome, ${characterName} the ${RACES[selectedRace].name} ${CLASSES[selectedClass].name}. Your adventure begins...`, 'narrator');
    
    setTimeout(() => {
        addStory(scenario.intro, 'narrator');
        
        setTimeout(() => {
            const actions = document.getElementById('quick-actions');
            actions.innerHTML = '';
            scenario.actions.forEach(action => {
                const btn = document.createElement('button');
                btn.className = 'quick-action-btn';
                btn.textContent = action;
                btn.onclick = () => {
                    document.getElementById('player-input').value = action;
                    submitAction();
                };
                actions.appendChild(btn);
            });
        }, 1000);
    }, 500);
}

function submitAction() {
    const input = document.getElementById('player-input');
    const action = input.value.trim();
    
    if (!action) return;
    
    addStory(`> ${action}`, 'player-action');
    input.value = '';
    
    setTimeout(() => {
        const response = generateResponse(action);
        addStory(response, gameState.inCombat ? 'combat' : 'narrator');
        
        // Always refresh quick actions after processing player input
        setTimeout(() => {
            updateQuickActions();
        }, 100);
    }, 500);
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    // Initialize character creation
    initializeCharacterCreation();
    
    // Character name input listener
    const nameInput = document.getElementById('character-name-input');
    if (nameInput) {
        nameInput.addEventListener('input', updateCharacterPreview);
    }
    
    // Scenario selection buttons
    document.querySelectorAll('.select-scenario-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            startGame(btn.dataset.scenario);
        });
    });
    
    const submitBtn = document.getElementById('submit-action');
    if (submitBtn) submitBtn.addEventListener('click', submitAction);
    
    const input = document.getElementById('player-input');
    if (input) {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                submitAction();
            }
        });
    }
    
    const showStatsBtn = document.getElementById('show-stats-btn');
    if (showStatsBtn) {
        showStatsBtn.addEventListener('click', () => {
            document.getElementById('stats-sidebar').classList.remove('hidden');
        });
    }
    
    const closeStatsBtn = document.getElementById('close-stats');
    if (closeStatsBtn) {
        closeStatsBtn.addEventListener('click', () => {
            document.getElementById('stats-sidebar').classList.add('hidden');
        });
    }
    
    const restartBtn = document.getElementById('restart-btn');
    if (restartBtn) {
        restartBtn.addEventListener('click', () => location.reload());
    }
});
'''
