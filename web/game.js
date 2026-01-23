// ==================== AI DUNGEON-STYLE D&D GAME ====================
// Epic Adventures - Interactive Storytelling Game

// Cleanup function for game state
function cleanupGameState() {
    if (gameState.pendingCombatTimeout) {
        clearTimeout(gameState.pendingCombatTimeout);
        gameState.pendingCombatTimeout = null;
    }
    // Clear all dice roll waiting states
    gameState.waitingForDiceRoll = false;
    gameState.waitingForFleeRoll = false;
    gameState.waitingForNegotiationRoll = false;
    gameState.waitingForTrapRoll = false;
    gameState.waitingForAttackChoice = false;
}

let gameState = {
    player: null,
    scenario: null,
    storyHistory: [],
    inCombat: false,
    enemy: null,
    turnCount: 0,
    pendingCombatTimeout: null,
    waitingForDiceRoll: false,
    waitingForFleeRoll: false,
    waitingForNegotiationRoll: false,
    waitingForTrapRoll: false,
    waitingForAttackChoice: false,
    storyContext: {
        location: 'unknown',
        recentActions: [],
        enemiesDefeated: [],
        npcsMetList: [],
        questHints: [],
        moralityScore: 0, // Track good/evil choices
        discoveredLocations: [],
        keyDecisions: [],
        visitedEvents: [], // Track which story events have been seen
        currentChapter: 1, // Story progression chapter
        chapterProgress: 0, // Progress within current chapter (0-100)
        mainQuestStage: 'beginning', // beginning, rising, climax, resolution
        scenarioKey: null
    },
    narrativeState: {
        tension: 'low', // low, medium, high, critical
        lastEventType: null,
        consecutiveCombats: 0,
        consecutiveExplorations: 0,
        usedEnvironments: [], // Track used environment descriptions
        usedDiscoveries: [] // Track used discovery events
    }
};

// Scenario-specific story events for variety
const STORY_EVENTS = {
    'dragon-quest': {
        chapter1: [
            { id: 'dq_refugees', text: `You encounter a group of refugees fleeing the dragon's path. An elderly woman clutches a scorched doll. "It took everything," she whispers. "Our village, our people... please, you must stop it."`, xp: 20 },
            { id: 'dq_hunter', text: `A seasoned dragon hunter approaches you, scars covering half his face. "Valdrath isn't just a dragon," he warns. "I've hunted wyrms for thirty years. This one... this one thinks. Plans. Be wary of traps."`, xp: 15 },
            { id: 'dq_shrine', text: `You discover a roadside shrine to Bahamut, the Platinum Dragon. Offerings of silver coins surround a statue. The inscription reads: "Only fire can fight fire."`, xp: 10 },
            { id: 'dq_scales', text: `Massive dragon scales litter the ground here - each one large as a shield. The dragon passed this way recently. Claw marks gouge the stone. It was moving fast. Hunting.`, xp: 15 }
        ],
        chapter2: [
            { id: 'dq_lair_entrance', text: `The air grows hot. Sulfur burns your nostrils. Ahead, a massive cavern entrance belches smoke. Dragon bones of lesser wyrms decorate the path - trophies of Valdrath's dominance.`, xp: 25 },
            { id: 'dq_hoard_guardian', text: `A kobold priest blocks your path, trembling but defiant. "Turn back! The Great One does not wish to be disturbed. He offers you this chance to flee!" Behind him, gold glitters.`, xp: 30 },
            { id: 'dq_eggs', text: `You stumble upon a nest of dragon eggs, still warm. This changes everything - Valdrath isn't just rampaging. He's protecting offspring. Do you destroy them, or leave them be?`, xp: 35 }
        ],
        chapter3: [
            { id: 'dq_valdrath_speaks', text: `A thunderous voice echoes in your mind: "DRAGONSLAYER. I HAVE WATCHED YOUR APPROACH. YOU ARE BRAVE... OR FOOLISH. COME. LET US END THIS AS WARRIORS."`, xp: 50 },
            { id: 'dq_final_choice', text: `Valdrath towers before you, scales like molten metal, eyes like ancient stars. But he doesn't attack. "I was awakened by those who would enslave me. The true enemy hides in your kingdom. Shall we parley, or die?"`, xp: 60 }
        ]
    },
    'dark-dungeon': {
        chapter1: [
            { id: 'dd_survivor', text: `A hollow-eyed survivor stumbles toward you. "The shadows... they took my family one by one. First they whisper. Then they touch you. Then..." She stares at her flickering hands. "It's already beginning in me."`, xp: 20 },
            { id: 'dd_journal', text: `You find a journal half-buried in ash. The last entry reads: "Day 47 of the curse. The king tried to break it using the Crown. Instead, he became the Shadow King. The Crown corrupts. But what choice do we have?"`, xp: 15 },
            { id: 'dd_portrait', text: `A family portrait hangs crooked on a wall. As you watch, the painted figures slowly dissolve into shadow, reaching toward you with desperate, painted hands. Your sister looked just like them...`, xp: 15 },
            { id: 'dd_child', text: `A child's laughter echoes from an empty house. When you investigate, you find only shadows... but a small voice whispers: "Are you here to save us? The dark man took us to the palace..."`, xp: 20 }
        ],
        chapter2: [
            { id: 'dd_elena_vision', text: `You see her - Elena, your sister, standing in a doorway of pure shadow. "Brother..." she calls. "Don't trust the Crown. Don't trust the light. Find another way..." Then she dissolves.`, xp: 30 },
            { id: 'dd_shadow_king_offer', text: `The Shadow King's voice slithers through the darkness: "I was once like you. A hero. The Crown promised salvation but delivered only this. Join me, and together we can END the suffering."`, xp: 35 },
            { id: 'dd_resistance', text: `A hidden resistance camp! Survivors who've learned to move between shadows. Their leader, a one-armed knight, nods grimly. "So the outside world finally sent someone. It only took fifty years."`, xp: 25 }
        ],
        chapter3: [
            { id: 'dd_throne_room', text: `The throne room stretches before you - beautiful and terrible. The Shadow King sits wreathed in darkness, Elena kneeling at his feet. The Crown of Eternal Light hovers above the throne, pulsing with captive radiance.`, xp: 50 },
            { id: 'dd_choice', text: `"The Crown will destroy me," the Shadow King says, "but it will also destroy everyone I've consumed. All those souls... trapped forever. Including your sister. There must be another way. FIND IT."`, xp: 60 }
        ]
    },
    'rogue-path': {
        chapter1: [
            { id: 'rp_blood_trail', text: `Blood. Fresh. It leads from Corvin's chambers down a passage only masters know. Someone fled after the murder... or was dragged. The trail ends at a hidden door you've never noticed before.`, xp: 20 },
            { id: 'rp_witness', text: `A terrified pickpocket tugs your sleeve. "I saw someone leave his chambers. Hooded. But I saw their ring - the Coin Masters' sigil. Don't tell anyone I told you. They'll kill me too."`, xp: 15 },
            { id: 'rp_safe', text: `Corvin's hidden safe - you always knew about it, but never the combination. Inside: documents detailing a conspiracy reaching to the royal palace. Names you recognize. Nobles. Merchants. Guards.`, xp: 25 },
            { id: 'rp_midnight_note', text: `A note materializes in your pocket: "Meet me at the Clock Tower at midnight. Come alone. The answer you seek isn't in the Guild. -M" The handwriting is elegant. Expensive ink.`, xp: 15 }
        ],
        chapter2: [
            { id: 'rp_betrayal', text: `The body of a Coin Master lies in an alley, throat cut. In her hand: a list of names. Yours is circled. Below it: "Eliminate before they find the ledger."`, xp: 30 },
            { id: 'rp_kara_truth', text: `Kara corners you, blade drawn. "Someone's setting us up. All of us. Corvin found out about a heist - not gold. Something worse. He was killed to protect a secret. Help me find it."`, xp: 35 },
            { id: 'rp_true_treasure', text: `In a hidden vault, you find what Corvin meant. Not gold. Contracts. Signed agreements between the Crown and the Thieves' Guild. For centuries, the Guild worked FOR the king. Assassinations. Disappeared enemies. The Guild was never free.`, xp: 40 }
        ],
        chapter3: [
            { id: 'rp_mastermind', text: `The pieces fall together. The royal spymaster orchestrated everything - Corvin's murder, the faction war, all to keep the contracts secret. She stands before you now in the palace shadows. "You understand too much."`, xp: 50 },
            { id: 'rp_choice', text: `"Join me," she offers, "and become richer than any thief. Expose this, and watch the Guild burn. Or... we could burn it all. The Guild. The Crown. Start something new. What do you choose?"`, xp: 60 }
        ]
    },
    'mystic-journey': {
        chapter1: [
            { id: 'mj_whispers', text: `Students whisper as you pass. "That's the one... Archon class aura... they say the last one destroyed a city by accident..." A girl approaches, defiant. "Ignore them. I'm Sera. I know what it's like to be different."`, xp: 20 },
            { id: 'mj_professor', text: `A professor stops you mid-step with a wave of his hand. "Fascinating. Your aura pattern matches prophecies from the Age of Sundering. Tell me - have you had dreams of burning towers? A voice calling your name?"`, xp: 15 },
            { id: 'mj_power_surge', text: `It happens without warning. Magic ERUPTS from you - students scatter, furniture flies, cracks spider across the walls. When it stops, you've carved a perfect circle of destruction around yourself. Unharmed. Everyone else... not so much.`, xp: 25 },
            { id: 'mj_secret_meeting', text: `In the shadows, figures in silver masks beckon. "The Academy fears you," one whispers. "They'll try to bind your power. We can teach you to unleash it instead. The Silver Circle sees your true potential."`, xp: 20 }
        ],
        chapter2: [
            { id: 'mj_forbidden', text: `The forbidden section calls to you. Wards that should be impenetrable simply... yield. Inside, you find texts describing beings like you. "Conduits" - born to channel power beyond mortal limits. Most go mad. Some ascend.`, xp: 35 },
            { id: 'mj_elara_truth', text: `Magistra Elara finally appears, exhausted, wounded. "You weren't awakened by chance. Someone triggered you deliberately. There's a war coming between the magical orders. They want you as a weapon."`, xp: 30 },
            { id: 'mj_vision', text: `In meditation, you see it: the Academy in ruins, dark figures collecting students like cattle, and at the center of it all... you. Older. Powerful. Eyes burning with terrible light. Is this prophecy or warning?`, xp: 40 }
        ],
        chapter3: [
            { id: 'mj_attack', text: `The Silver Circle attacks at dawn. They've come for you, killing anyone in their way. Sera falls defending you. The Academy burns. And inside you, power screams for release. Enough power to end this. But at what cost?`, xp: 50 },
            { id: 'mj_choice', text: `"Unleash everything," the Circle's leader commands, "and we'll remake the world. Control it, and watch everyone you love die. Or... find the third path. The one no Conduit has ever survived."`, xp: 60 }
        ]
    },
    'survival': {
        chapter1: [
            { id: 'sv_crash', text: `Returning to the crash, you find it worse than you remembered. Bodies scattered like broken dolls. But wait - one isn't dead. A woman, barely breathing, trapped under debris. "Help... me..."`, xp: 20 },
            { id: 'sv_predator', text: `Something's been following you. You catch glimpses - too large to be normal, too quiet to be animal. At your last camp, you found massive footprints. Whatever it is, it's learning your patterns.`, xp: 15 },
            { id: 'sv_ruins', text: `Ancient ruins emerge from the jungle - but these shouldn't exist. This region was unexplored. Yet here stand temples older than any known civilization, covered in warnings you somehow understand.`, xp: 25 },
            { id: 'sv_signal', text: `Your makeshift radio crackles with a voice: "...survivors... do not... trust the..." Static. Then nothing. But you have a direction now. Someone else is out there.`, xp: 20 }
        ],
        chapter2: [
            { id: 'sv_tribe', text: `They find you first - a tribe of people who shouldn't exist. They speak an ancient tongue but understand you somehow. "The forest chose you to survive," their elder says. "Now it will test you."`, xp: 35 },
            { id: 'sv_truth', text: `The Skybreaker wasn't destroyed by accident. You find the flight recorder in a cave - someone sabotaged it. A passenger. The same one who survived. And now they're hunting other survivors.`, xp: 30 },
            { id: 'sv_beast', text: `You finally see your hunter clearly - and wish you hadn't. Part animal, part something else. It was human once. The tribe confirms your fear: "The forest changes those who stay too long."`, xp: 40 }
        ],
        chapter3: [
            { id: 'sv_confrontation', text: `The saboteur stands at the rescue beacon, already destroyed. "No one can know what this forest contains," they say, pulling a weapon. "I've ensured no one leaves. Including you."`, xp: 50 },
            { id: 'sv_choice', text: `The tribe offers a choice: become one of them, guardian of the forest's secrets, or take the hidden path to civilization - but carry the curse of knowing what sleeps here. Either way, you'll never be the same.`, xp: 60 }
        ]
    }
};

// Function to get story event based on progress
function getStoryEvent() {
    const scenarioKey = gameState.storyContext.scenarioKey;
    if (!scenarioKey || !STORY_EVENTS[scenarioKey]) return null;
    
    const chapter = gameState.storyContext.currentChapter;
    const chapterKey = `chapter${Math.min(chapter, 3)}`;
    const events = STORY_EVENTS[scenarioKey][chapterKey];
    
    if (!events) return null;
    
    // Filter out already seen events
    const unseenEvents = events.filter(e => !gameState.storyContext.visitedEvents.includes(e.id));
    
    if (unseenEvents.length === 0) {
        // All events seen - advance chapter if possible
        if (chapter < 3) {
            gameState.storyContext.currentChapter++;
            gameState.storyContext.chapterProgress = 0;
            return getStoryEvent(); // Try again with new chapter
        }
        return null;
    }
    
    // Pick a random unseen event
    const event = unseenEvents[Math.floor(Math.random() * unseenEvents.length)];
    gameState.storyContext.visitedEvents.push(event.id);
    
    // Update chapter progress
    gameState.storyContext.chapterProgress += 25;
    if (gameState.storyContext.chapterProgress >= 100 && chapter < 3) {
        gameState.storyContext.currentChapter++;
        gameState.storyContext.chapterProgress = 0;
    }
    
    return event;
}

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
        this.ac = 12;  // Armor Class for D&D combat
        this.gold = 50;
        this.experience = 0;
        this.expToLevel = 100;
        this.inventory = ['Health Potion', 'Traveler\'s Map'];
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
            // Set AC based on defense (heavier armor = higher AC)
            this.ac = 10 + this.defense + (classData.stats.defense || 0);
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
        
        addStory(`🎉 **Level Up! You are now Level ${this.level}!**\n\nYour powers grow stronger.`, 'narrator');
        updateStats();
    }
}

// D&D Races Database
const RACES = {
        aarakocra: {
            name: 'Aarakocra',
            description: 'Bird-like people from the Elemental Plane of Air, known for their flight and keen vision.',
            abilityBonuses: { dexterity: 2, wisdom: 1 },
            traits: ['Flight', 'Keen Sight', 'Talons'],
            size: 'Medium',
            // (Removed duplicate tortle, tabaxi, goblin entries)
            speed: 30,
            languages: ['Common', 'Tabaxi']
        },
        kenku: {
            name: 'Kenku',
            description: 'Crow-like humanoids cursed to mimic sounds and voices, masters of stealth and trickery.',
            abilityBonuses: { dexterity: 2, wisdom: 1 },
            traits: ['Mimicry', 'Expert Forgery', 'Stealthy'],
            size: 'Medium',
            speed: 30,
            languages: ['Common', 'Auran']
        },
        firbolg: {
            name: 'Firbolg',
            description: 'Gentle giants with fey ancestry, protectors of forests and nature.',
            abilityBonuses: { wisdom: 2, strength: 1 },
            traits: ['Hidden Step', 'Powerful Build', 'Speech of Beast and Leaf'],
            size: 'Medium',
            speed: 30,
            languages: ['Common', 'Elvish', 'Giant']
        },
        tortle: {
            name: 'Tortle',
            description: 'Turtle-like humanoids with natural armor and a love of exploration.',
            abilityBonuses: { wisdom: 2, strength: 1 },
            traits: ['Shell Defense', 'Hold Breath', 'Survivalist'],
            size: 'Medium',
            speed: 30,
            languages: ['Common', 'Aquan']
        },
        yuan_ti: {
            name: 'Yuan-ti Pureblood',
            description: 'Serpentine people with innate magic and resistance to poison.',
            abilityBonuses: { charisma: 2, intelligence: 1 },
            traits: ['Magic Resistance', 'Poison Immunity', 'Innate Spellcasting'],
            size: 'Medium',
            speed: 30,
            languages: ['Common', 'Abyssal', 'Draconic']
        },
        lizardfolk: {
            name: 'Lizardfolk',
            description: 'Reptilian survivors with natural armor and a pragmatic outlook.',
            abilityBonuses: { constitution: 2, wisdom: 1 },
            traits: ['Bite', 'Cunning Artisan', 'Hold Breath'],
            size: 'Medium',
            speed: 30,
            languages: ['Common', 'Draconic']
        },
        goblin: {
            name: 'Goblin',
            description: 'Small, clever, and quick, goblins are known for their resourcefulness and mischief.',
            abilityBonuses: { dexterity: 2, constitution: 1 },
            traits: ['Fury of the Small', 'Nimble Escape'],
            size: 'Small',
            speed: 30,
            languages: ['Common', 'Goblin']
        },
        kobold: {
            name: 'Kobold',
            description: 'Small, draconic humanoids with a knack for traps and teamwork.',
            abilityBonuses: { dexterity: 2 },
            traits: ['Grovel, Cower, and Beg', 'Pack Tactics', 'Sunlight Sensitivity'],
            size: 'Small',
            speed: 30,
            languages: ['Common', 'Draconic']
        },
        bugbear: {
            name: 'Bugbear',
            description: 'Large, hairy goblinoids with great strength and reach.',
            abilityBonuses: { strength: 2, dexterity: 1 },
            traits: ['Long-Limbed', 'Powerful Build', 'Sneaky'],
            size: 'Medium',
            speed: 30,
            languages: ['Common', 'Goblin']
        },
        minotaur: {
            name: 'Minotaur',
            description: 'Bull-headed warriors with a fierce charge and labyrinthine cunning.',
            abilityBonuses: { strength: 2, constitution: 1 },
            traits: ['Horns', 'Goring Rush', 'Labyrinthine Recall'],
            size: 'Medium',
            speed: 30,
            languages: ['Common', 'Abyssal']
        },
        changeling: {
            name: 'Changeling',
            description: 'Shapeshifters able to alter their appearance at will, masters of disguise.',
            abilityBonuses: { charisma: 2, any: 1 },
            traits: ['Shapechanger', 'Unsettling Visage', 'Doppelganger Instincts'],
            size: 'Medium',
            speed: 30,
            languages: ['Common', 'Two extra']
        },
        warforged: {
            name: 'Warforged',
            description: 'Living constructs built for war, blending organic and inorganic materials.',
            abilityBonuses: { constitution: 2, any: 1 },
            traits: ['Constructed Resilience', 'Sentry’s Rest', 'Integrated Protection'],
            size: 'Medium',
            speed: 30,
            languages: ['Common', 'One extra']
        },
        triton: {
            name: 'Triton',
            description: 'Aquatic guardians from the deep sea, with command over water and cold.',
            abilityBonuses: { strength: 1, constitution: 1, charisma: 1 },
            traits: ['Amphibious', 'Control Air and Water', 'Guardians of the Depths'],
            size: 'Medium',
            speed: 30,
            languages: ['Common', 'Primordial']
        },
        satyr: {
            name: 'Satyr',
            description: 'Fey creatures of revelry and music, known for their charm and agility.',
            abilityBonuses: { charisma: 2, dexterity: 1 },
            traits: ['Magic Resistance', 'Ram', 'Mirthful Leaps'],
            size: 'Medium',
            speed: 35,
            languages: ['Common', 'Sylvan']
        },
        leonin: {
            name: 'Leonin',
            description: 'Lion-like warriors from the plains, proud and powerful.',
            abilityBonuses: { constitution: 2, strength: 1 },
            traits: ['Darkvision', 'Claws', 'Hunter’s Instincts'],
            size: 'Medium',
            speed: 35,
            languages: ['Common', 'Leonin']
        },
        tortle: {
            name: 'Tortle',
            description: 'Turtle-like humanoids with natural armor and a love of exploration.',
            abilityBonuses: { wisdom: 2, strength: 1 },
            traits: ['Shell Defense', 'Hold Breath', 'Survivalist'],
            size: 'Medium',
            speed: 30,
            languages: ['Common', 'Aquan']
        },
        tabaxi: {
            name: 'Tabaxi',
            description: 'Cat-like wanderers driven by curiosity, quick reflexes, and a love of stories.',
            abilityBonuses: { dexterity: 2, charisma: 1 },
            traits: ['Feline Agility', 'Cat’s Claws', 'Cat’s Talent'],
            size: 'Medium',
            speed: 30,
            languages: ['Common', 'Tabaxi']
        },
        loxodon: {
            name: 'Loxodon',
            description: 'Elephantine humanoids with great wisdom and strength, known for their calm and resolve.',
            abilityBonuses: { constitution: 2, wisdom: 1 },
            traits: ['Powerful Build', 'Trunk', 'Natural Armor'],
            size: 'Medium',
            speed: 30,
            languages: ['Common', 'Loxodon']
        },
        simic_hybrid: {
            name: 'Simic Hybrid',
            description: 'Genetically enhanced beings with animal adaptations, products of magical experimentation.',
            abilityBonuses: { constitution: 2, any: 1 },
            traits: ['Animal Enhancement', 'Acid Resistance'],
            size: 'Medium',
            speed: 30,
            languages: ['Common', 'One extra']
        },
        vedalken: {
            name: 'Vedalken',
            description: 'Blue-skinned, logical, and methodical, vedalken are natural inventors and scholars.',
            abilityBonuses: { intelligence: 2, wisdom: 1 },
            traits: ['Tireless Precision', 'Partially Amphibious'],
            size: 'Medium',
            speed: 30,
            languages: ['Common', 'Vedalken']
        },
        goblin: {
            name: 'Goblin',
            description: 'Small, clever, and quick, goblins are known for their resourcefulness and mischief.',
            abilityBonuses: { dexterity: 2, constitution: 1 },
            traits: ['Fury of the Small', 'Nimble Escape'],
            size: 'Small',
            speed: 30,
            languages: ['Common', 'Goblin']
        },
        orc: {
            name: 'Orc',
            description: 'Fierce and powerful, orcs are known for their strength and battle prowess.',
            abilityBonuses: { strength: 2, constitution: 1 },
            traits: ['Aggressive', 'Powerful Build', 'Menacing'],
            size: 'Medium',
            speed: 30,
            languages: ['Common', 'Orc']
        },
        shifter: {
            name: 'Shifter',
            description: 'Descendants of lycanthropes, shifters can temporarily enhance their animalistic features.',
            abilityBonuses: { dexterity: 1, any: 2 },
            traits: ['Shifting', 'Darkvision', 'Animalistic Instincts'],
            size: 'Medium',
            speed: 30,
            languages: ['Common', 'One extra']
        },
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
        artificer: {
            name: 'Artificer',
            description: 'Inventors and magical engineers, artificers blend arcane magic with technology.',
            hitDie: 90,
            primaryAbility: 'Intelligence',
            stats: { attack: 3, defense: 3, energy: 100 },
            features: ['Infuse Item', 'Magical Tinkering', 'Tool Expertise'],
            abilities: ['Arcane Jolt', 'Flash of Genius', 'Replicate Magic Item', 'Steel Defender'],
            startingEquipment: ['Light Hammer', 'Thieves Tools', 'Studded Leather Armor', 'Tinker’s Tools'],
            startingGold: 110,
            proficiencies: ['Light & Medium Armor', 'Shields', 'Simple Weapons', 'Tinker’s Tools', 'Arcana']
        },
        blood_hunter: {
            name: 'Blood Hunter',
            description: 'Warriors who use forbidden blood magic to hunt monsters and abominations.',
            hitDie: 100,
            primaryAbility: 'Strength or Dexterity',
            stats: { attack: 5, defense: 3, energy: 90 },
            features: ['Crimson Rite', 'Blood Maledict', 'Hunter’s Bane'],
            abilities: ['Crimson Rite', 'Blood Curse', 'Brand of Castigation', 'Hunter’s Bane'],
            startingEquipment: ['Greatsword', 'Alchemist’s Supplies', 'Leather Armor', 'Blood Vial'],
            startingGold: 100,
            proficiencies: ['Light & Medium Armor', 'Simple & Martial Weapons', 'Alchemy', 'Survival']
        },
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
    },
    necromancer: {
        name: 'Necromancer',
        description: 'Dark wizards who command the forces of death and undeath, raising and controlling the dead.',
        hitDie: 70,
        primaryAbility: 'Intelligence',
        stats: { attack: 6, defense: 2, energy: 140 },
        features: ['Animate Dead', 'Undead Thralls', 'Grim Harvest'],
        abilities: ['Raise Undead', 'Life Drain', 'Death Touch', 'Soul Harvest'],
        startingEquipment: ['Skull Staff', 'Necromantic Tome', 'Dark Robes', 'Bone Amulet'],
        startingGold: 70,
        proficiencies: ['Daggers', 'Quarterstaffs', 'Arcana', 'Religion', 'History']
    },
    alchemist: {
        name: 'Alchemist',
        description: 'Scientific experimenters who craft powerful potions, elixirs, and explosives.',
        hitDie: 85,
        primaryAbility: 'Intelligence',
        stats: { attack: 3, defense: 2, energy: 110 },
        features: ['Alchemical Crafting', 'Experimental Elixir', 'Chemical Savant'],
        abilities: ['Throw Explosive', 'Healing Elixir', 'Acid Splash', 'Transmute Material'],
        startingEquipment: ["Alchemist's Supplies", 'Crossbow', 'Leather Armor', 'Potion Belt'],
        startingGold: 100,
        proficiencies: ["Light Armor", "Simple Weapons", "Alchemist's Supplies", "Medicine", "Investigation"]
    },
    assassin: {
        name: 'Assassin',
        description: 'Master killers trained in the art of silent death, poisons, and disguise.',
        hitDie: 85,
        primaryAbility: 'Dexterity',
        stats: { attack: 6, defense: 2, energy: 70 },
        features: ['Assassinate', 'Infiltration Expertise', 'Death Strike'],
        abilities: ['Assassinate', 'Poison Master', 'Shadow Step', 'Death From Above'],
        startingEquipment: ['Hidden Blade', 'Poison Vials x3', 'Dark Cloak', 'Disguise Kit'],
        startingGold: 130,
        proficiencies: ["Light Armor", "Simple & Martial Weapons", "Poisoner's Kit", "Disguise Kit", "Stealth"]
    },
    berserker: {
        name: 'Berserker',
        description: 'Frenzied warriors who enter an uncontrollable battle rage, becoming unstoppable forces.',
        hitDie: 140,
        primaryAbility: 'Strength',
        stats: { attack: 7, defense: 2, energy: 30 },
        features: ['Frenzy', 'Mindless Rage', 'Intimidating Presence'],
        abilities: ['Berserk Frenzy', 'Savage Strike', 'Bloodlust', 'Shatter Armor'],
        startingEquipment: ['Two-Handed Axe', 'War Paint', 'Hide Armor', 'Rage Totem'],
        startingGold: 80,
        proficiencies: ['Light & Medium Armor', 'Simple & Martial Weapons', 'Intimidation', 'Athletics']
    },
    summoner: {
        name: 'Summoner',
        description: 'Mystical conjurers who call forth creatures and entities from other planes of existence.',
        hitDie: 80,
        primaryAbility: 'Charisma',
        stats: { attack: 4, defense: 2, energy: 130 },
        features: ['Conjure Ally', 'Bond of Summoning', 'Planar Knowledge'],
        abilities: ['Summon Beast', 'Summon Elemental', 'Summon Demon', 'Empowered Summon'],
        startingEquipment: ['Summoning Staff', 'Binding Chains', 'Robes', 'Summoning Circle'],
        startingGold: 90,
        proficiencies: ['Simple Weapons', 'Arcana', 'Nature', 'Religion']
    },
    spellblade: {
        name: 'Spellblade',
        description: 'Warriors who blend swordplay with magic, channeling spells through their weapons.',
        hitDie: 105,
        primaryAbility: 'Intelligence & Dexterity',
        stats: { attack: 5, defense: 3, energy: 100 },
        features: ['Weapon Bond', 'Spell Strike', 'Arcane Deflection'],
        abilities: ['Flame Blade', 'Frost Strike', 'Lightning Slash', 'Spell Parry'],
        startingEquipment: ['Enchanted Longsword', 'Spellbook', 'Mithril Armor', 'Arcane Focus'],
        startingGold: 125,
        proficiencies: ['Light & Medium Armor', 'Simple & Martial Weapons', 'Arcana', 'Athletics']
    },
    shadowdancer: {
        name: 'Shadowdancer',
        description: 'Mysterious fighters who manipulate shadows and darkness to confuse and strike foes.',
        hitDie: 90,
        primaryAbility: 'Dexterity & Charisma',
        stats: { attack: 4, defense: 2, energy: 90 },
        features: ['Shadow Jump', 'Hide in Plain Sight', 'Shadow Illusion'],
        abilities: ['Shadow Strike', 'Darkness Veil', 'Shadow Clone', 'Umbral Step'],
        startingEquipment: ['Shadow Blade', 'Dark Cloak', 'Leather Armor', 'Shadow Essence'],
        startingGold: 105,
        proficiencies: ['Light Armor', 'Simple Weapons', 'Finesse Weapons', 'Stealth', 'Acrobatics']
    },
    elementalist: {
        name: 'Elementalist',
        description: 'Mages who specialize in controlling the raw forces of fire, water, air, and earth.',
        hitDie: 75,
        primaryAbility: 'Intelligence',
        stats: { attack: 7, defense: 2, energy: 150 },
        features: ['Elemental Affinity', 'Shape Elements', 'Elemental Fury'],
        abilities: ['Inferno', 'Tidal Wave', 'Cyclone', 'Earthquake'],
        startingEquipment: ['Elemental Staff', 'Four Element Crystals', 'Robes', 'Elemental Codex'],
        startingGold: 85,
        proficiencies: ['Simple Weapons', 'Arcana', 'Nature', 'Elementalist Tools']
    },
    inquisitor: {
        name: 'Inquisitor',
        description: 'Divine hunters who root out heresy and evil with righteous judgment and holy power.',
        hitDie: 105,
        primaryAbility: 'Wisdom & Charisma',
        stats: { attack: 4, defense: 4, energy: 100 },
        features: ['Detect Heresy', 'Righteous Judgment', 'Divine Inquisition'],
        abilities: ['Smite Heretic', 'Truth Sense', 'Holy Interrogation', 'Purging Flames'],
        startingEquipment: ["Holy Mace", "Inquisitor's Badge", "Chain Mail", "Sacred Texts"],
        startingGold: 110,
        proficiencies: ["Medium & Heavy Armor", "Simple & Martial Weapons", "Insight", "Religion", "Intimidation"]
    },
    beastmaster: {
        name: 'Beastmaster',
        description: 'Nature warriors with a powerful bond to animals, fighting alongside loyal beast companions.',
        hitDie: 105,
        primaryAbility: 'Wisdom & Dexterity',
        stats: { attack: 4, defense: 3, energy: 70 },
        features: ['Animal Companion', 'Beast Bond', 'Wild Empathy'],
        abilities: ['Command Beast', 'Beast Fury', 'Pack Tactics', 'Primal Roar'],
        startingEquipment: ["Hunting Spear", "Beastmaster's Whistle", "Leather Armor", "Animal Treats"],
        startingGold: 95,
        proficiencies: ['Light & Medium Armor', 'Simple & Martial Weapons', 'Animal Handling', 'Survival', 'Nature']
    }
};

// NPC System - Diverse characters with backstories, emotions, and motivations
const NPCS_DATABASE = {
    // Helpful NPCs
    'sage_thornwick': {
        name: 'Sage Thornwick',
        race: 'Human',
        occupation: 'Dragon Scholar',
        personality: 'wise_cautious',
        emotion: 'worried',
        backstory: 'Spent 40 years studying dragons. Lost his family to a dragon attack. Wants revenge but fears he\'s too old.',
        motivation: 'genuine_help',
        canTrade: false,
        canJoin: false,
        dialog: {
            greeting: 'Ah, another would-be dragonslayer? *peers over spectacles* Most don\'t return. But you... you have the look of someone who might actually survive.',
            helpful: 'Dragons have ONE weakness - the reverse scale under their jaw. Strike true there, and even ancient wyrms fall.',
            farewell: 'Go with caution, friend. And if you see Valdrath... tell him Thornwick hasn\'t forgotten what he took from me.'
        }
    },
    'elena_shadowborn': {
        name: 'Elena Shadowborn',
        race: 'Half-Elf',
        occupation: 'Former Shadow Hunter',
        personality: 'brave_desperate',
        emotion: 'fearful',
        backstory: 'Your sister. Infected by shadow curse. Fighting to stay human. Running out of time.',
        motivation: 'desperate_survival',
        canTrade: false,
        canJoin: true,
        dialog: {
            greeting: '*coughs* Brother/Sister... I can feel it spreading. The darkness. It whispers terrible things...',
            helpful: 'The Crown... it\'s in the throne room. But the Shadow King... he WAS King Aldric. Our king. *tears up* Promise me, if I turn... you\'ll end it quickly.',
            farewell: 'Hurry... I don\'t have much time left...'
        }
    },
    'kara_the_knife': {
        name: 'Kara the Knife',
        race: 'Human',
        occupation: 'Guild Lieutenant',
        personality: 'brutal_loyal',
        emotion: 'angry',
        backstory: 'Corvin saved her from slavery. She owes him everything. Will burn the guild down finding his killer.',
        motivation: 'revenge',
        canTrade: true,
        canJoin: true,
        dialog: {
            greeting: 'You. Corvin trusted you. *grips your shoulder painfully* I need to know - are you with me, or against me?',
            helpful: 'Midnight isn\'t who she seems. I\'ve seen her going into the palace at night. She\'s working for someone.',
            suspicious: 'Don\'t trust anyone. Not even me. Corvin taught me that.',
            farewell: 'Watch your back. Corvin didn\'t, and look where it got him.'
        }
    },
    'midnight': {
        name: 'Midnight',
        race: 'Tiefling',
        occupation: 'Assassin',
        personality: 'mysterious_manipulative',
        emotion: 'calculating',
        backstory: 'True identity unknown. Works for someone powerful. May be using you. Or may genuinely want to help. Hard to tell.',
        motivation: 'ulterior_motives',
        canTrade: false,
        canJoin: false,
        dialog: {
            greeting: '*appears from shadows* Corvin\'s death wasn\'t random. Someone powerful wanted him dead. Someone who fears what he discovered.',
            mysterious: 'I know things. Terrible things. But I can\'t tell you here. Too many ears. Meet me at midnight, old harbor warehouse.',
            warning: 'Trust Kara if you want. But ask yourself - why would someone kill Corvin in a way only a master thief could pull off?',
            farewell: '*melts back into shadows* Be careful who you trust... including me.'
        }
    },
    'magistra_elara': {
        name: 'Magistra Elara',
        race: 'High Elf',
        occupation: 'Arch-Mage',
        personality: 'strict_secretive',
        emotion: 'nervous',
        backstory: 'One of the most powerful mages alive. Seems afraid of you. Knows something she won\'t say.',
        motivation: 'hidden_agenda',
        canTrade: false,
        canJoin: false,
        dialog: {
            greeting: 'Your power signature is... unprecedented. I\'ve only seen one other like it. And that didn\'t end well.',
            cryptic: 'Control is everything. Lose control for even a moment, and you could destroy this entire academy.',
            warning: 'Some students will befriend you. Others will fear you. A few... will try to use you. Trust no one.',
            farewell: 'Remember - power without control is just destruction waiting to happen.'
        }
    },
    'marcus_ironfoot': {
        name: 'Marcus Ironfoot',
        race: 'Dwarf',
        occupation: 'Wilderness Guide',
        personality: 'gruff_helpful',
        emotion: 'concerned',
        backstory: 'Knows these woods better than anyone. Lost his brother to the creature that hunts here.',
        motivation: 'genuine_help',
        canTrade: true,
        canJoin: true,
        dialog: {
            greeting: 'Survivor, eh? *assesses you* You look like hell. Come. We got food, fire, and information.',
            helpful: 'That thing hunting you? We call it the Maw. Ten feet tall, six claws, hunts in packs. Killed my brother.',
            warning: 'Don\'t go north. That\'s Maw territory. South, there\'s a ranger outpost. Might still have supplies.',
            farewell: 'Good luck. You\'ll need it.'
        }
    },
    'innkeeper_gareth': {
        name: 'Innkeeper Gareth',
        race: 'Halfling',
        occupation: 'Tavern Owner',
        personality: 'friendly_gossipy',
        emotion: 'cheerful',
        backstory: 'Knows everyone\'s business. Hears all the rumors. Loves to help adventurers (for a price).',
        motivation: 'profit_friendship',
        canTrade: true,
        canJoin: false,
        dialog: {
            greeting: 'Welcome, welcome! Pull up a chair! First drink\'s on the house for new faces!',
            helpful: 'You want information? *leans in* I hear things. Rumors. Secrets. For the right price, of course.',
            gossip: 'Word is, strange things happening at the old mill. Lights at night. Screams. Guards won\'t investigate.',
            farewell: 'Come back anytime! Gareth\'s Tavern never closes!'
        }
    },
    'mysterious_hooded_figure': {
        name: 'Hooded Stranger',
        race: 'Unknown',
        occupation: 'Unknown',
        personality: 'cryptic_ominous',
        emotion: 'tense',
        backstory: 'Appeared from nowhere. Knows your name. Knows things they shouldn\'t. What do they want?',
        motivation: 'unknown',
        canTrade: false,
        canJoin: false,
        dialog: {
            greeting: '*whispers* You. I\'ve been waiting for you. Don\'t trust the obvious. The real enemy hides in plain sight.',
            cryptic: 'What you seek isn\'t what you need. What you need isn\'t what you want. But you\'ll understand... eventually.',
            warning: 'They\'re watching you. They\'ve BEEN watching. Every step. Every choice.',
            farewell: '*vanishes before you can respond*'
        }
    },
    'blacksmith_thorin': {
        name: 'Thorin Steelhand',
        race: 'Dwarf',
        occupation: 'Master Blacksmith',
        personality: 'proud_skilled',
        emotion: 'focused',
        backstory: 'Forged weapons for kings. Can upgrade your gear. Expensive but worth it.',
        motivation: 'craftsman_pride',
        canTrade: true,
        canJoin: false,
        dialog: {
            greeting: 'Hmm. *examines your weapon* Decent steel. But I could make it LEGENDARY. For a price.',
            helpful: 'I can upgrade any weapon or armor. Costs gold and materials. But my work never fails.',
            proud: 'I forged the sword that slew the Demon King. I forged armor that stopped dragon fire. I am THE best.',
            farewell: 'Come back when you have gold and taste.'
        }
    },
    'priestess_lyra': {
        name: 'Priestess Lyra',
        race: 'Human',
        occupation: 'Temple Healer',
        personality: 'kind_wise',
        emotion: 'compassionate',
        backstory: 'Serves the Goddess of Light. Can heal wounds. Sees the good in everyone. Maybe too trusting.',
        motivation: 'genuine_help',
        canTrade: false,
        canJoin: false,
        dialog: {
            greeting: 'Blessings upon you, traveler. You look weary. Come, let me heal your wounds.',
            helpful: 'May the Light guide you. *casts healing* Your path is difficult, but you don\'t walk it alone.',
            warning: 'Darkness grows. I sense it. Be careful. Not all who smile are friends.',
            farewell: 'Go in Light and peace.'
        }
    }
};

// Starting Towns for each scenario
const STARTING_TOWNS = {
    'dragon-quest': {
        name: 'Emberhold Village',
        description: 'A fortified village at the base of Scorched Valley. Smoke from distant fires drifts over wooden palisades. Villagers prepare for evacuation.',
        locations: ['The Scorched Horn Tavern', 'Thornwick\'s Tower', 'Village Armory', 'Temple of the Phoenix', 'Market Square'],
        npcs: ['innkeeper_gareth', 'sage_thornwick', 'blacksmith_thorin', 'priestess_lyra'],
        shops: ['Blacksmith', 'Potion Merchant', 'Equipment Vendor'],
        atmosphere: 'tense, smoky, people boarding up windows',
        hooks: 'Thornwick can tell you about the dragon. The blacksmith can upgrade your gear. Villagers need saving.'
    },
    'dark-dungeon': {
        name: 'Last Light Camp',
        description: 'A desperate refugee camp at the edge of the cursed zone. Bonfires burn day and night to keep shadows at bay. Elena is here, fading fast.',
        locations: ['Medical Tent', 'Supply Cache', 'Prayer Circle', 'Watchtower', 'Perimeter Torches'],
        npcs: ['elena_shadowborn', 'priestess_lyra', 'mysterious_hooded_figure'],
        shops: ['Supply Merchant (limited stock)'],
        atmosphere: 'desperate, fearful, people praying and crying',
        hooks: 'Elena needs you to hurry. Survivors have information. The hooded figure knows secrets.'
    },
    'rogue-path': {
        name: 'The Shadow District',
        description: 'The criminal underbelly of the city. Thieves\' Guild territory. Tension is thick - violence could erupt any moment.',
        locations: ['Guild Safehouse', 'Corvin\'s Chamber (sealed)', 'Black Market', 'Midnight\'s Meeting Spot', 'Rooftop Escape Routes'],
        npcs: ['kara_the_knife', 'midnight', 'innkeeper_gareth'],
        shops: ['Black Market (illegal goods)', 'Fence (sell stolen items)'],
        atmosphere: 'paranoid, hostile, everyone armed and watching',
        hooks: 'Kara wants your loyalty. Midnight wants a private meeting. Corvin\'s chamber holds clues.'
    },
    'mystic-journey': {
        name: 'Celestial Academy',
        description: 'A grand magical academy floating above the clouds. Hundreds of students. Ancient libraries. Power crackles in the air.',
        locations: ['Grand Library', 'Training Halls', 'Mystical Gardens', 'Forbidden Wing', 'Student Commons'],
        npcs: ['magistra_elara', 'innkeeper_gareth'],
        shops: ['Spell Components Vendor', 'Magical Items Shop'],
        atmosphere: 'wondrous but unsettling, whispers follow you',
        hooks: 'Magistra Elara is hiding something. Students react strangely to you. The Forbidden Wing calls to you.'
    },
    'survival': {
        name: 'Survivor Camp',
        description: 'Makeshift camp of other crash survivors. Fire keeps the Maw at bay. For now.',
        locations: ['Central Fire', 'Supply Tent', 'Perimeter Traps', 'Marcus\'s Lookout', 'Crash Site'],
        npcs: ['marcus_ironfoot'],
        shops: ['Trade with survivors (barter only)'],
        atmosphere: 'terrified, exhausted, jumping at every sound',
        hooks: 'Marcus knows the wilderness. The Maw hunts nearby. Crash site has vital supplies.'
    }
};

// Scenarios Database with Character Setup
const SCENARIOS = {
    'dragon-quest': {
        title: 'The Dragon\'s Awakening',
        characterClass: 'Dragon Slayer',
        intro: `🐉 **THE DRAGON'S AWAKENING**

*The sky bleeds crimson. Smoke rises from burning villages. The ancient dragon Valdrath has awakened from centuries of slumber, and his fury knows no bounds.*

**WHO YOU ARE:**
You are a legendary Dragon Slayer - one of the last of your order. Your Dragonslayer Sword was forged in dragonfire and quenched in the blood of wyrms. Your Shield of Ages has protected you through countless battles. Heavy armor bears the scars of talon strikes. You've trained your entire life for this moment.

**YOUR MISSION:**
Destroy Valdrath before he reduces the kingdom to ash. Find his lair in the Scorched Mountains and end his reign of terror. The fate of thousands rests on your blade.

**THE SITUATION:**
You stand at the edge of Scorched Valley. The dragon's roar shakes the mountains. Smoke billows from his lair above. Three paths lie before you:

📍 **Mountain Pass** - The direct route. Treacherous cliffs lead straight to the dragon's lair. Fast but deadly.
📍 **Ancient Forest** - Home of Sage Thornwick, who studied dragons for decades. He may know Valdrath's weakness.
📍 **Ruined Temple** - Whispers speak of sacred dragonslayer weapons blessed by ancient gods, hidden in these ruins.

The sun sets. Valdrath grows stronger at night. Time is running out.

**What do you do?**`,
        actions: ['Take the mountain pass', 'Seek the sage', 'Search the temple', 'Examine your gear'],
        stats: { maxHp: 140, hp: 140, maxEnergy: 80, energy: 80, attack: 14, defense: 9 },
        inventory: ['Dragonslayer Sword', 'Health Potion', 'Shield of Ages', 'Dragon Scale Amulet'],
        abilities: ['Power Strike', 'Shield Block', 'Battle Fury'],
        gold: 150
    },
    'dark-dungeon': {
        title: 'Curse of the Lost Kingdom',
        characterClass: 'Shadow Hunter',
        intro: `🌑 **CURSE OF THE LOST KINGDOM**

*Fifty years ago, the prosperous Kingdom of Aethermoor fell to darkness. A terrible curse transformed its people into shadows. Now the curse spreads beyond the borders, consuming everything in its path.*

**WHO YOU ARE:**
You are a Shadow Hunter - trained by the Order of Twilight to combat supernatural evil. Your Blessed Crossbow fires bolts that burn shadow creatures. Your Sacred Lantern reveals what darkness hides. You walk the line between light and dark, immune to corruption but not to death.

**YOUR MISSION:**
Find the Crown of Eternal Light hidden deep within the cursed palace. It's the only artifact powerful enough to break the curse. But there's more - your sister Elena was taken by the shadow plague three days ago. If you don't reach the Crown soon, she'll be lost forever.

**THE SITUATION:**
You stand before Aethermoor's broken gates. The city is a graveyard of shadows - buildings stand intact but empty, streets echo with phantom whispers. Shadow creatures prowl in the darkness.

📍 **Cursed Palace** (North) - Where King Aldric fell. The Crown lies in the throne room, guarded by the Shadow King.
📍 **Survivor Camp** (East) - Torchlight flickers. A handful of refugees cling to life. They might have information.
📍 **Ancient Library** (West) - The tower still stands. Records might reveal the curse's origin and weaknesses.

Your Sacred Lantern flickers. Shadows gather. Elena's time runs short.

**What do you do?**`,
        actions: ['Head to the palace', 'Check the survivor camp', 'Visit the library', 'Search nearby homes'],
        stats: { maxHp: 110, hp: 110, maxEnergy: 100, energy: 100, attack: 11, defense: 6 },
        inventory: ['Blessed Crossbow', 'Sacred Lantern', 'Health Potion', 'Holy Water', 'Protective Charm'],
        abilities: ['Shadow Strike', 'Detect Evil', 'Banishing Light'],
        gold: 100
    },
    'rogue-path': {
        title: 'Thieves\' Guild Uprising',
        characterClass: 'Master Thief',
        intro: `🗡️ **THIEVES' GUILD UPRISING**

*Last night, Corvin the Shadowmaster - Guildmaster and your mentor - was found dead in his locked chambers. No signs of forced entry. No witnesses. The Thieves' Guild erupts into chaos as three factions clash for control.*

**WHO YOU ARE:**
You are Corvin's chosen apprentice - the best thief in the city. Your Twin Daggers have ended contracts worth thousands. Your lockpicks have opened every vault from the palace to the merchant quarter. You move through shadows like smoke, strike like lightning, and vanish before guards blink.

**YOUR MISSION:**
Uncover who murdered Corvin and why. He was untouchable - his death means something bigger is happening. In his hand, you found a blood-smeared note: "Trust no one. The real treasure isn't gold." What did he discover? What got him killed?

**THE SITUATION:**
The Guild safehouse is in chaos. Three factions war for control:

⚔️ **Kara the Knife** - Corvin's lieutenant. Brutal, loyal, demands you choose her side immediately.
🌙 **Midnight** - Mysterious assassin. Works from shadows. Whispers: "We should talk. Privately."
💰 **The Coin Masters** - Want to turn the Guild into a business. Offering gold for your support.

Corvin's chambers are sealed by the city guard. Evidence could be destroyed. Bodies pile up as factions clash. The Guild teeters on the edge of destruction.

Time to choose: Investigate the murder, pick a side, or forge your own path?

**What do you do?**`,
        actions: ['Investigate the murder', 'Talk to Kara', 'Meet Midnight', 'Search for the treasure'],
        stats: { maxHp: 100, hp: 100, maxEnergy: 110, energy: 110, attack: 13, defense: 5 },
        inventory: ['Twin Daggers', 'Lockpick Set', 'Poison Vials', 'Smoke Bombs', 'Grappling Hook'],
        abilities: ['Backstab', 'Stealth', 'Poison Strike', 'Lockpicking'],
        gold: 200
    },
    'mystic-journey': {
        title: 'Arcane Awakening',
        characterClass: 'Awakened Mage',
        intro: `✨ **ARCANE AWAKENING**

*Yesterday morning you were normal. By noon, you accidentally levitated your entire house. By evening, Magistra Elara appeared at your door with an urgent offer: "Come to the Celestial Academy. Now. Before you kill someone - or worse, yourself."*

**WHO YOU ARE:**
You are Newly Awakened - born with dormant magic that just ignited. Raw arcane power flows through you, untrained and dangerous. Energy crackles visibly around your hands. A Mystic Grimoire materialized when you first cast. You can feel magic everywhere - living auras, ley lines, enchantments. Your potential is terrifying and limitless.

**YOUR MISSION:**
Learn to control your power before it consumes you. Untrained mages either burn out, go mad, or accidentally destroy everything they love. The Academy can teach you mastery - but at what cost? And why does everyone seem so nervous around you?

**THE SITUATION:**
You stand in the Grand Courtyard of the Celestial Academy. Crystal spires pierce the clouds. Hundreds of mages-in-training hurry between classes. Your magical aura is visible - a glowing nimbus that marks you as awakened. Students whisper and point. Some look awed. Others look afraid.

📍 **Talk to Students** - They're whispering about you. Some seem friendly. Others hostile. What do they know?
📍 **Shadowy Alcove** - Someone frantically gestures for you to come over. They keep looking around nervously.
📍 **Explore the Academy** - Massive library, training halls, forbidden sections. So much to discover.
📍 **Test Your Magic** - You can feel the power building. What are you truly capable of?

Magistra Elara vanished after bringing you here. Your aura pulses stronger. Something feels wrong.

**What do you do?**`,
        actions: ['Talk to students', 'Check the alcove', 'Explore the academy', 'Try your magic'],
        stats: { maxHp: 85, hp: 85, maxEnergy: 150, energy: 150, attack: 16, defense: 3 },
        inventory: ['Mystic Grimoire', 'Mana Crystals', 'Enchanted Robes', 'Staff of Focus'],
        abilities: ['Fireball', 'Arcane Shield', 'Telekinesis', 'Mana Burst'],
        gold: 80
    },
    'survival': {
        title: 'Wilderness Survival',
        characterClass: 'Survivor',
        intro: `🏕️ **WILDERNESS SURVIVAL**

*Three days ago, the airship Skybreaker exploded in mid-flight. You watched everyone else die as you fell through the canopy. Somehow, you survived. Now you're alone in uncharted wilderness, injured, and running out of supplies.*

**WHO YOU ARE:**
You are a Seasoned Explorer - you've survived frozen tundras, scorching deserts, and monster-infested swamps. Your Survival Knife has saved your life countless times. You've fashioned a Makeshift Spear from wreckage. You know which plants are edible, how to track game, how to fight when cornered. But this wilderness is different. Wrong.

**YOUR MISSION:**
Survive. Find civilization or make contact. The crash site's emergency beacon might still work - if you can repair it. But first: find food, clean water, shelter. Treat your wounds. And figure out what's making those sounds at night.

**THE SITUATION:**
You're wounded (health not at max), exhausted (energy low), and nearly out of supplies. The crash site still smolders behind you. Dense forest surrounds you. Mountains loom to the north. You hear running water to the east.

Last night, you heard howls unlike any wolf. This morning, you found tracks near your camp - six-toed, clawed, massive. Something is hunting in these woods. And it knows you're here.

📍 **Follow Tracks to River** - Water means life. The tracks lead that direction. Risky but necessary.
📍 **Search Crash Site** - The emergency beacon might work. Maybe salvage food, medical supplies, weapons.
📍 **Build Signal Fire** - If anyone's searching, smoke could save you. But it'll also attract attention.
📍 **Hunt for Food** - Your supplies won't last another day. Time to track game. Carefully.

The sun sets in a few hours. You do NOT want to be unprepared when darkness falls.

**What do you do?**`,
        actions: ['Follow tracks to river', 'Search crash site', 'Build signal fire', 'Hunt for food'],
        stats: { maxHp: 120, hp: 95, maxEnergy: 90, energy: 70, attack: 10, defense: 7 },
        inventory: ['Survival Knife', 'Makeshift Spear', 'Flint & Steel', 'Rope', 'Bandages'],
        abilities: ['Tracking', 'Crafting', 'Foraging', 'Trap Setting'],
        gold: 30
    },
    'custom': {
        title: 'Your Custom Adventure',
        characterClass: 'Adventurer',
        intro: `Welcome! This is your story to tell.\n\nDescribe who you are, where you are, what you're doing. What adventure calls you?\n\nThe world is yours to shape.\n\nWho are you?`,
        actions: ['A wandering knight', 'A scholar of magic', 'A cunning mercenary', 'Something unique'],
        stats: { maxHp: 100, hp: 100, maxEnergy: 100, energy: 100, attack: 10, defense: 5 },
        inventory: ['Health Potion', 'Traveler\'s Map', 'Basic Weapon', 'Supplies'],
        abilities: ['Quick Strike', 'Focus'],
        gold: 100
    }
};

// Story Generation
// Location-based monster pools
const ENEMIES_BY_LOCATION = {
    forest: {
        easy: [
            { name: 'Wolf', intelligence: 2, canSpeak: false },
            { name: 'Giant Spider', intelligence: 1, canSpeak: false },
            { name: 'Goblin Scout', intelligence: 3, canSpeak: true, personality: 'cowardly', negotiable: true,
              dialog: { intro: ['Scout see you! Run tell boss!'], combat: ['Ow! Stop hit goblin!'], lowHealth: ['Goblin sorry!'] }}
        ],
        medium: ['Owlbear', 'Troll', 'Forest Drake', 'Dire Wolf'],
        hard: ['Green Dragon', 'Werewolf Pack Leader']
    },
    dungeon: {
        easy: [
            { name: 'Skeleton', intelligence: 1, canSpeak: false },
            { name: 'Zombie', intelligence: 1, canSpeak: false },
            { name: 'Giant Rat', intelligence: 1, canSpeak: false }
        ],
        medium: ['Orc Warrior', 'Ghoul', 'Wraith', 'Gargoyle'],
        hard: ['Mind Flayer', 'Death Knight', 'Beholder']
    },
    mountains: {
        easy: ['Kobold', 'Giant Goat', 'Harpy'],
        medium: ['Ogre', 'Wyvern', 'Manticore', 'Hill Giant'],
        hard: ['Fire Giant', 'Frost Dragon', 'Ancient Red Dragon']
    },
    ruins: {
        easy: ['Skeleton', 'Zombie', 'Ghost', 'Specter'],
        medium: ['Wraith', 'Wight', 'Mummy'],
        hard: ['Lich', 'Ancient Vampire', 'Death Knight', 'Dracolich']
    }
};

const ENEMIES = [
    // Mindless creatures (Intelligence 1)
    { name: 'Zombie', intelligence: 1, canSpeak: false },
    { name: 'Skeleton', intelligence: 1, canSpeak: false },
    { name: 'Giant Spider', intelligence: 1, canSpeak: false },
    { name: 'Slime', intelligence: 1, canSpeak: false },
    
    // Animal intelligence (Intelligence 2)
    { name: 'Shadow Beast', intelligence: 2, canSpeak: false },
    { name: 'Wild Troll', intelligence: 2, canSpeak: false },
    { name: 'Ice Wraith', intelligence: 2, canSpeak: false },
    
    // Basic sentience (Intelligence 3) - Can speak!
    { 
        name: 'Goblin Warrior', 
        intelligence: 3, 
        canSpeak: true,
        personality: 'cowardly_aggressive',
        negotiable: true,
        dialog: {
            intro: [
                "Hehe! You no belong here! Goblin take shiny things now!",
                "Oi! You lost? Good! Easier to stab!",
                "Goblin strong! You weak! Give gold!"
            ],
            combat: [
                "Me stab you good!",
                "Goblin stronger than look!",
                "You hurt goblin? Goblin hurt you MORE!"
            ],
            lowHealth: [
                "No no no! This not good!",
                "Goblin run away now!"
            ],
            victory: ["Told you! Goblin tough!"]
        }
    },
    
    // Human-level intelligence (Intelligence 4) - Can speak!
    { 
        name: 'Corrupted Knight', 
        intelligence: 4, 
        canSpeak: true,
        personality: 'tragic_warrior',
        negotiable: true,
        dialog: {
            intro: [
                "Once... I was like you. A hero. Now I'm... this. Forgive me.",
                "The curse... it compels me. I cannot stop myself!",
                "Run. Please. I don't want to hurt another innocent..."
            ],
            combat: [
                "The darkness... controls me!",
                "I'm sorry... so sorry...",
                "Why won't you run?!",
                "Fight back! End my suffering!"
            ],
            lowHealth: [
                "Thank you... for freeing me...",
                "Finally... the curse breaks...",
                "Tell my family... I fought it... to the end..."
            ],
            victory: ["The darkness... claims another..."]
        }
    },
    {
        name: 'Dark Sorcerer',
        intelligence: 5,
        canSpeak: true,
        personality: 'arrogant_tactical',
        negotiable: true,
        dialog: {
            intro: [
                "How amusing. You think you can challenge ME? Fool.",
                "Your magical aura is... pathetic. Let me show you true power.",
                "I've destroyed armies. You're just... practice."
            ],
            combat: [
                "Is that your best? Pitiful!",
                "I haven't even used my true power yet!",
                "You're more resilient than expected. Interesting.",
                "Enough games. Time to end this!"
            ],
            lowHealth: [
                "Impossible! My power is absolute!",
                "You... you actually have skill. Remarkable.",
                "Perhaps... I underestimated you..."
            ],
            victory: ["As expected. Goodbye, weakling."]
        }
    }
];

// Story Context Tracking Functions
function trackAction(actionType, actionText) {
    // Add to recent actions (keep last 5)
    gameState.storyContext.recentActions.unshift(actionType);
    if (gameState.storyContext.recentActions.length > 5) {
        gameState.storyContext.recentActions.pop();
    }
    
    // Track specific action details
    if (actionText.toLowerCase().includes('loud') || actionText.toLowerCase().includes('shout') || actionText.toLowerCase().includes('yell')) {
        gameState.storyContext.recentActions.unshift('loud');
    }
    
    // Update tension based on actions
    if (gameState.narrativeState.consecutiveCombats > 2) {
        gameState.narrativeState.tension = 'high';
    } else if (gameState.narrativeState.consecutiveExplorations > 4) {
        gameState.narrativeState.tension = 'low';
    } else {
        gameState.narrativeState.tension = 'medium';
    }
}

function trackEnemyDefeated(enemyName) {
    gameState.storyContext.enemiesDefeated.push({
        name: enemyName,
        turn: gameState.turnCount
    });
    
    // Update reputation
    if (gameState.storyContext.enemiesDefeated.length > 5) {
        gameState.storyContext.questHints.push('your growing reputation');
    }
}

function trackMoralChoice(choice) {
    if (choice === 'merciful' || choice === 'negotiate_success' || choice === 'help') {
        gameState.storyContext.moralityScore++;
        gameState.storyContext.keyDecisions.push({ type: 'good', turn: gameState.turnCount });
    } else if (choice === 'ruthless' || choice === 'attack_fleeing' || choice === 'steal') {
        gameState.storyContext.moralityScore--;
        gameState.storyContext.keyDecisions.push({ type: 'evil', turn: gameState.turnCount });
    }
}

function getPlayerReputation() {
    const defeatedCount = gameState.storyContext.enemiesDefeated.length;
    const morality = gameState.storyContext.moralityScore;
    
    if (defeatedCount > 10 && morality > 3) return 'legendary hero';
    if (defeatedCount > 10 && morality < -3) return 'fearsome tyrant';
    if (defeatedCount > 5 && morality > 0) return 'noble warrior';
    if (defeatedCount > 5 && morality < 0) return 'ruthless fighter';
    if (morality > 2) return 'kind soul';
    if (morality < -2) return 'dark wanderer';
    return 'mysterious adventurer';
}

function generateContextualNarrative() {
    const player = gameState.player;
    const reputation = getPlayerReputation();
    const defeatedCount = gameState.storyContext.enemiesDefeated.length;
    
    const narratives = [];
    
    if (defeatedCount > 3) {
        narratives.push(`Tales of ${player.name} the ${reputation} spread through the land.`);
    }
    
    if (gameState.storyContext.moralityScore > 2) {
        narratives.push(`The spirits themselves seem to guide your path, grateful for your mercy.`);
    } else if (gameState.storyContext.moralityScore < -2) {
        narratives.push(`Darkness clings to you, drawn by the shadow of your deeds.`);
    }
    
    if (gameState.storyContext.discoveredLocations.length > 3) {
        narratives.push(`Your journey has taken you far. Each place bears your mark.`);
    }
    
    return narratives;
}

function generateResponse(action) {
    const input = action.toLowerCase();
    const player = gameState.player;

    let response = '';
    
    // Check if selecting an attack option
    if (gameState.waitingForAttackChoice && /^[1-9]$/.test(input.trim())) {
        const choice = parseInt(input.trim()) - 1;
        if (gameState.currentAttackOptions && gameState.currentAttackOptions[choice]) {
            const selectedAttack = gameState.currentAttackOptions[choice];
            gameState.selectedAttack = selectedAttack;
            gameState.waitingForAttackChoice = false;
            gameState.waitingForDiceRoll = true;
            showDicePanel(`Roll a d20 for your ${selectedAttack.name}!`);
            return `You prepare to use **${selectedAttack.name}**!\n\n${selectedAttack.description}\n\n🎲 **Roll the d20 below to see if you hit!**`;
        }
    }

    // --- NPC/Town Encounter Integration ---
    // If player is in a starting town, allow NPC interaction
    if (gameState.storyContext && gameState.storyContext.location && STARTING_TOWNS[gameState.storyContext.location]) {
        const town = STARTING_TOWNS[gameState.storyContext.location];
        // If action mentions an NPC by name or role, trigger encounter
        for (const npcKey of town.npcs) {
            const npc = NPCS_DATABASE[npcKey];
            if (npc && (input.includes(npc.name.toLowerCase()) || input.includes(npc.occupation.toLowerCase()))) {
                // Branch: ask for help, learn story, trade, join, or say goodbye
                if (input.includes('help')) {
                    return getNPCHelp(npcKey);
                } else if (input.includes('story') || input.includes('backstory')) {
                    return `\n\n${npc.name} shares their story: "${npc.backstory}"`;
                } else if (input.includes('trade') && npc.canTrade) {
                    return `\n\n${npc.name} is open to trade. (Trading system coming soon!)`;
                } else if (input.includes('join') && npc.canJoin) {
                    if (!gameState.storyContext.party) gameState.storyContext.party = [];
                    if (!gameState.storyContext.party.includes(npcKey)) {
                        gameState.storyContext.party.push(npcKey);
                        return `\n\n${npc.name} agrees to join your quest!`;
                    } else {
                        return `\n\n${npc.name} is already in your party.`;
                    }
                } else if (input.includes('goodbye') || input.includes('farewell')) {
                    return `\n\n${npc.name}: "${npc.dialog.farewell}"`;
                } else {
                    return encounterNPC(npcKey);
                }
            }
        }
        // If action is 'explore town', list locations and NPCs
        if (input.includes('explore') || input.includes('look around') || input.includes('visit')) {
            let resp = `You explore ${town.name}.\n\n`;
            resp += `**Locations:** ${town.locations.join(', ')}\n`;
            resp += `**NPCs:** ${town.npcs.map(n=>NPCS_DATABASE[n].name).join(', ')}\n`;
            resp += `**Shops:** ${town.shops.join(', ')}\n`;
            resp += `Atmosphere: ${town.atmosphere}\n`;
            resp += `\nHooks: ${town.hooks}`;
            return resp;
        }
    }

    // Branching: If player asks for help, story, or to join from any NPC met
    if (gameState.storyContext && gameState.storyContext.npcsMetList && gameState.storyContext.npcsMetList.length > 0) {
        for (const npcKey of gameState.storyContext.npcsMetList) {
            const npc = NPCS_DATABASE[npcKey];
            if (!npc) continue;
            if (input.includes(npc.name.toLowerCase()) || input.includes(npc.occupation.toLowerCase())) {
                if (input.includes('help')) {
                    return getNPCHelp(npcKey);
                } else if (input.includes('story') || input.includes('backstory')) {
                    return `\n\n${npc.name} shares their story: "${npc.backstory}"`;
                } else if (input.includes('trade') && npc.canTrade) {
                    return `\n\n${npc.name} is open to trade. (Trading system coming soon!)`;
                } else if (input.includes('join') && npc.canJoin) {
                    if (!gameState.storyContext.party) gameState.storyContext.party = [];
                    if (!gameState.storyContext.party.includes(npcKey)) {
                        gameState.storyContext.party.push(npcKey);
                        return `\n\n${npc.name} agrees to join your quest!`;
                    } else {
                        return `\n\n${npc.name} is already in your party.`;
                    }
                } else if (input.includes('goodbye') || input.includes('farewell')) {
                    return `\n\n${npc.name}: "${npc.dialog.farewell}"`;
                } else {
                    return encounterNPC(npcKey);
                }
            }
        }
    }

    // Route to appropriate handler based on action
    if (input.includes('attack') || input.includes('fight') || input.includes('strike')) {
        response = handleCombat(action);
    } else if (input.includes('negotiate') || input.includes('talk') || input.includes('speak') || input.includes('dialogue')) {
        response = handleTalk(action);
    } else if (input.includes('search') || input.includes('look') || input.includes('investigate') || input.includes('examine')) {
        response = handleSearch(action);
    } else if (input.includes('move') || input.includes('forward') || input.includes('continue') || input.includes('explore') || input.includes('proceed') || input.includes('advance')) {
        response = handleMovement(action);
    } else if (input.includes('rest') || input.includes('sleep') || input.includes('camp') || input.includes('heal')) {
        response = handleRest(action);
    } else if (input.includes('ability') || input.includes('power') || input.includes('spell') || input.includes('skill') || input.includes('magic')) {
        response = handleAbility(action);
    } else if (input.includes('defend') || input.includes('block') || input.includes('guard')) {
        // Special handling for defend action
        if (gameState.inCombat && gameState.enemy) {
            response = `**${player.name}** takes a defensive stance!\n\n`;
            response += `🛡️ Defense increased by 5 for this turn!\n`;
            player.defense += 5;
            
            // Enemy still attacks but deals less damage
            const enemyDamage = Math.max(1, Math.floor(Math.random() * gameState.enemy.attack) - player.defense);
            player.hp -= enemyDamage;
            response += `🔥 The ${gameState.enemy.name} attacks but your defense absorbs most of it! Only **${enemyDamage} damage** taken!\n`;
            response += `\n**Your HP:** ${player.hp}/${player.maxHp}\n**Enemy HP:** ${gameState.enemy.hp}/${gameState.enemy.maxHp}`;
            
            // Reset defense
            player.defense -= 5;
            updateStats();
        } else {
            response = handleGeneric(action);
        }
    } else if (input.includes('flee') || input.includes('run') || input.includes('escape')) {
        if (gameState.inCombat && gameState.enemy) {
            // Check if we're waiting for the dice roll result
            if (gameState.waitingForFleeRoll) {
                return `Please roll the d20 below to see if you escape!`;
            }
            
            // Set up for flee roll
            gameState.pendingAction = 'flee';
            gameState.waitingForFleeRoll = true;
            showDicePanel(`Roll a d20 to see how well you escape! (Higher is better)`, 20);
            response = `You turn to flee from the ${gameState.enemy.name}!\n\n🎲 **Roll the d20!** (20=Perfect, 10=Success, 1=Disaster)`;
        } else {
            response = handleGeneric(action);
        }
    } else if (input.includes('potion') || input.includes('drink') || input.includes('use item')) {
        const potions = player.inventory.filter(i => i.toLowerCase().includes('potion'));
        if (potions.length > 0) {
            const healed = player.heal(50);
            addStory(`💚 You drink a ${potions[0]}! Restored ${healed} HP.`, 'narrator');
            const potionIndex = player.inventory.indexOf(potions[0]);
            player.inventory.splice(potionIndex, 1);
            updateInventoryDisplay();
            updateStats();
            
            // Enemy gets a free attack if in combat
            if (gameState.inCombat && gameState.enemy) {
                const enemyDamage = Math.floor(Math.random() * gameState.enemy.attack) + 3;
                player.hp -= enemyDamage;
                response = `🔥 While you drink, the ${gameState.enemy.name} attacks for **${enemyDamage} damage**!\n`;
                response += `\n**Your HP:** ${player.hp}/${player.maxHp}\n**Enemy HP:** ${gameState.enemy.hp}/${gameState.enemy.maxHp}`;
                updateStats();
            } else {
                response = 'You feel refreshed and ready to continue!';
            }
        } else {
            response = `You don't have any potions!`;
        }
    } else {
        response = handleGeneric(action);
    }

    return response;
}

function handleCombat(action) {
    const player = gameState.player;
    const enemy = gameState.enemy;

    if (!gameState.inCombat || !enemy) {
        return `There's no enemy to fight! Perhaps you should explore more.`;
    }

    // Check if waiting for dice roll
    if (gameState.waitingForDiceRoll) {
        return `Please roll the dice below to resolve your attack!`;
    }

    let response = `**${player.name}** engages in fierce combat with the **${enemy.name}**!\n\n`;
    response += `The ${enemy.name} ${getEnemyDescription(enemy)}\n\n`;

    // Get all attack options
    const attackOptions = getAttackOptions(player, enemy);
    
    // Create dropdown for attack selection
    response += `⚔️ **Choose your attack:**\n\n`;
    response += `<select id="attack-dropdown" class="attack-dropdown" style="width: 100%; padding: 10px; font-size: 16px; margin: 10px 0; background: #1a1a2e; color: #d4af37; border: 2px solid #d4af37; border-radius: 8px;">\n`;
    response += `<option value="">-- Select an attack --</option>\n`;
    
    attackOptions.forEach((option, index) => {
        const damageInfo = `${option.damageDice[0]}d${option.damageDice[1]}+${option.modifier}`;
        const special = option.advantage ? ' ✨' : option.autoHit ? ' ✨' : option.effectDesc ? ' ⚡' : '';
        response += `<option value="${index}">${option.name} [${damageInfo}]${special} - ${option.description}</option>\n`;
    });
    
    response += `</select>\n`;
    response += `<button id="confirm-attack-btn" class="confirm-attack-btn" style="width: 100%; padding: 12px; font-size: 18px; background: linear-gradient(135deg, #d4af37, #f4c542); color: #1a1a2e; border: none; border-radius: 8px; cursor: pointer; font-weight: bold; margin-top: 10px;">⚔️ Confirm Attack</button>\n\n`;
    response += `**Select your attack from the dropdown above, then click Confirm Attack!**`;
    
    // Store attack options for selection
    gameState.currentAttackOptions = attackOptions;
    gameState.waitingForAttackChoice = true;
    
    return response;
    
    // For simplified web version, randomly select an attack option based on action
    let selectedAttack;
    if (action && action.toLowerCase().includes('heavy') && player.charClass === 'warrior') {
        selectedAttack = attackOptions.find(a => a.name === 'Heavy Strike') || attackOptions[0];
    } else if (action && action.toLowerCase().includes('sneak') && player.charClass === 'rogue') {
        selectedAttack = attackOptions.find(a => a.name === 'Sneak Attack') || attackOptions[0];
    } else if (action && action.toLowerCase().includes('magic') || action.toLowerCase().includes('missile')) {
        selectedAttack = attackOptions.find(a => a.name === 'Magic Missile') || attackOptions[0];
    } else {
        // Use basic attack or random class attack
        selectedAttack = attackOptions[Math.min(1, Math.floor(Math.random() * attackOptions.length))];
    }
    
    response += `⚔️ **${selectedAttack.name}**!\n`;
    
    // Auto-hit attacks
    if (selectedAttack.autoHit) {
        const dmgResult = rollMultipleDice(selectedAttack.damageDice[0], selectedAttack.damageDice[1], selectedAttack.modifier);
        response += `✨ Never misses! 🎲 ${selectedAttack.damageDice[0]}d${selectedAttack.damageDice[1]}+${selectedAttack.modifier}\n`;
        response += `Rolled: [${dmgResult.rolls.join(', ')}] = **${dmgResult.total} damage**!\n`;
        enemy.hp -= dmgResult.total;
    } else {
        // Attack roll
        const toHitBonus = Math.floor(player.attack / 2);
        const attackRoll = rollD20Check(toHitBonus, selectedAttack.advantage);
        const targetAC = 10 + (enemy.attack || 5);
        
        response += `🎲 ${attackRoll.rollText} + ${toHitBonus} = ${attackRoll.total}\n`;
        
        if (attackRoll.isFumble) {
            response += `💀 **CRITICAL MISS!** Your attack goes horribly wrong!\n`;
        } else if (attackRoll.isCrit || attackRoll.total >= targetAC) {
            let numDice = selectedAttack.damageDice[0];
            if (attackRoll.isCrit) {
                numDice *= 2;
                response += `💥 **CRITICAL HIT!** Damage dice doubled!\n`;
            } else {
                response += `✅ Hit! (AC ${targetAC})\n`;
            }
            
            const dmgResult = rollMultipleDice(numDice, selectedAttack.damageDice[1], selectedAttack.modifier);
            response += `🎲 Damage: ${numDice}d${selectedAttack.damageDice[1]}+${selectedAttack.modifier}\n`;
            response += `Rolled: [${dmgResult.rolls.join(', ')}] = **${dmgResult.total} damage**!\n`;
            
            // Extra damage vs undead
            if (selectedAttack.extraVsUndead && (enemy.name.includes('Undead') || 
                ['Skeleton', 'Zombie', 'Wraith', 'Vampire', 'Lich'].some(u => enemy.name.includes(u)))) {
                const extraDmg = rollDice(8);
                response += `✨ +${extraDmg} radiant damage vs undead!\n`;
                enemy.hp -= (dmgResult.total + extraDmg);
            } else {
                enemy.hp -= dmgResult.total;
            }
            
            // Special effects
            if (selectedAttack.effect === 'stun' && Math.random() > 0.5) {
                response += `😵 **${enemy.name} is stunned!**\n`;
                enemy.stunned = true;
            }
        } else {
            response += `❌ **Miss!** ${attackRoll.total} doesn't beat AC ${targetAC}\n`;
        }
    }
    
    // Enemy reacts with dialog if intelligent
    if (enemy.hp > 0 && enemy.canSpeak && enemy.dialog && enemy.dialog.combat && Math.random() < 0.6) {
        const combatLine = enemy.dialog.combat[Math.floor(Math.random() * enemy.dialog.combat.length)];
        response += `\n💬 **${enemy.name}**: "${combatLine}"\n`;
    }

    if (enemy.hp <= 0) {
        // Enemy defeated - final words
        if (enemy.canSpeak && enemy.dialog && enemy.dialog.lowHealth) {
            const finalWords = enemy.dialog.lowHealth[Math.floor(Math.random() * enemy.dialog.lowHealth.length)];
            response += `\n💬 **${enemy.name}** (dying): "${finalWords}"\n\n`;
        }
        
        // Track enemy defeat in story context
        trackEnemyDefeated(enemy.name);
        
        response += `🎉 The ${enemy.name} is defeated! You gain **${enemy.gold} gold** and **${enemy.exp} experience**.`;
        player.gold += enemy.gold;
        player.gainExperience(enemy.exp);
        
        // Loot drops based on difficulty
        const dropChance = Math.random();
        const lootThreshold = enemy.difficulty === 'easy' ? 0.3 : enemy.difficulty === 'hard' ? 0.7 : 0.5;
        
        if (dropChance < lootThreshold) {
            const loot = rollLoot(enemy.difficulty);
            if (loot) {
                const rarityEmoji = getRarityEmoji(loot.rarity);
                response += `\n\n${rarityEmoji} **${loot.rarity.toUpperCase()} LOOT FOUND:** ${loot.name}`;
                
                player.inventory.push(loot.name);
                
                // Apply stat bonuses
                const bonusText = applyItemBonus(player, loot);
                if (bonusText) {
                    response += `\n✨ ${bonusText}`;
                }
                
                updateInventoryDisplay();
            }
        }
        
        // Add contextual narrative based on player's journey
        if (gameState.storyContext.enemiesDefeated.length === 5) {
            response += `\n\n✨ Your reputation as a ${getPlayerReputation()} begins to spread!`;
        } else if (gameState.storyContext.enemiesDefeated.length === 10) {
            response += `\n\n⭐ Legends are told of ${player.name}'s victories!`;
        } else if (gameState.storyContext.enemiesDefeated.length % 3 === 0) {
            response += `\n\nThe path ahead seems clearer, as if your victories pave the way.`;
        }
        
        gameState.inCombat = false;
        gameState.enemy = null;
        gameState.narrativeState.consecutiveCombats++;
        gameState.narrativeState.lastEventType = 'combat_victory';
        updateQuickActions();
        updateStats();
        return response;
    }
    
    // Check if enemy is at low health
    if (enemy.canSpeak && enemy.dialog && enemy.dialog.lowHealth && 
        enemy.hp < enemy.maxHp * 0.3 && !enemy.hasSpokenLowHealth) {
        const lowHealthLine = enemy.dialog.lowHealth[Math.floor(Math.random() * enemy.dialog.lowHealth.length)];
        response += `\n💬 **${enemy.name}**: "${lowHealthLine}"\n`;
        enemy.hasSpokenLowHealth = true;
    }

    // Enemy attack
    const enemyDamage = Math.floor(Math.random() * enemy.attack) + 3;
    player.hp -= enemyDamage;
    response += `🔥 The ${enemy.name} retaliates, dealing **${enemyDamage} damage** to you!\n`;

    if (player.hp <= 0) {
        // Player defeated - enemy victory speech
        if (enemy.canSpeak && enemy.dialog && enemy.dialog.victory) {
            const victoryLine = enemy.dialog.victory[Math.floor(Math.random() * enemy.dialog.victory.length)];
            response += `\n💬 **${enemy.name}**: "${victoryLine}"\n\n`;
        }
        
        response += `💀 You have been defeated by the ${enemy.name}. Game over.`;
        gameState.inCombat = false;
        updateStats();
        return response;
    }

    response += `\n**Your HP:** ${player.hp}/${player.maxHp}\n**Enemy HP:** ${enemy.hp}/${enemy.maxHp}`;
    updateStats();
    return response;
}

function handleMovement(action) {
    const player = gameState.player;
    const race = RACES[player.race];
    const charClass = CLASSES[player.charClass];
    const scenario = gameState.scenario;
    
    // Track action and update narrative state
    gameState.turnCount++;
    trackAction('movement', action);
    gameState.narrativeState.consecutiveExplorations++;
    gameState.narrativeState.consecutiveCombats = 0;
    gameState.narrativeState.lastEventType = 'exploration';
    
    // Scenario-specific environments for variety
    const scenarioEnvironments = {
        'dragon-quest': [
            `The mountain path grows steeper. Charred trees stand like black skeletons against the smoky sky. The dragon's fury has touched everything here.`,
            `You traverse a narrow ledge above a river of molten rock. Heat rises in waves. Dragon fire has turned this valley into an inferno.`,
            `Ancient dwarven ruins emerge from the mountainside - abandoned when Valdrath awakened. Soot covers everything, but the stonework holds.`,
            `The air thickens with ash. Ahead, a village lies in ruins, still smoldering. No survivors visible, but something moves among the wreckage.`,
            `You climb through a forest of petrified trees - turned to stone by dragon breath ages ago. An eerie monument to the wyrm's power.`
        ],
        'dark-dungeon': [
            `Shadows pool unnaturally in the corners, deeper than they should be. Whispers echo from nowhere. The curse is thick here.`,
            `You move through abandoned streets where shadows move of their own accord. Faces press against dark windows, then vanish.`,
            `The architecture shifts subtly when you're not looking. Doorways appear where walls were. The shadow realm bleeds through.`,
            `A cold wind carries distant screams. Are they memories of the fallen, or warnings from surviving souls? You can't tell anymore.`,
            `Time moves strangely here. Your shadow moves a moment behind you. Or is it a moment ahead?`
        ],
        'rogue-path': [
            `The back alleys twist between towering buildings. Every shadow could hide a knife. Every window, watching eyes.`,
            `You slip through a crowded marketplace, alert for familiar faces. Guild members could be anywhere. Friends or enemies now?`,
            `Secret passages honeycomb the city. You know them all, but now you wonder who else does. Corvin's secrets are everyone's.`,
            `The rooftops offer a safer path. Below, you glimpse faction members clash in an alley. The Guild tears itself apart.`,
            `Underground tunnels stretch beneath the merchant quarter. This is contested territory now. Every step could be an ambush.`
        ],
        'mystic-journey': [
            `Reality bends around you as you walk. Spells leak from your aura, making flowers bloom and wilt in seconds. Such power...`,
            `The Academy's enchanted corridors shift and change. Staircases lead to different places each time. Magic permeates everything.`,
            `You pass through a hall of mirrors. Each reflection shows you differently - crowned, burning, falling, ascending. Possible futures?`,
            `Ley lines pulse beneath your feet, visible only to you. The Academy was built on a nexus of raw magical power. You feel it humming.`,
            `Students practice in open courtyards. Their magic looks like candlelight. Yours threatens to eclipse the sun.`
        ],
        'survival': [
            `The jungle closes around you, thick and suffocating. Unknown creatures call from every direction. Nothing here is familiar.`,
            `You push through undergrowth that seems to resist your passage. Vines move when you're not looking. The forest is aware.`,
            `Ancient trees tower overhead, blocking all sunlight. Bioluminescent fungi provide the only light. This place is older than civilization.`,
            `The terrain shifts from jungle to something stranger. Plants grow in geometric patterns. This was cultivated by something intelligent.`,
            `You follow a game trail, but the tracks are wrong. Too large. Too few toes. Whatever made them, it's not any animal you know.`
        ]
    };
    
    // Get appropriate environment or fall back to generic
    const scenarioKey = gameState.storyContext.scenarioKey;
    let environments = scenarioEnvironments[scenarioKey] || [
        `The passage ahead narrows, stone walls pressing close on either side. Your footsteps echo in the darkness.`,
        `You move through a vast chamber, ancient pillars rising into shadow. The air is thick with dust and age.`,
        `The path winds through twisted corridors. Strange markings cover the walls, telling stories of those who came before.`,
        `You traverse rough terrain, the ground uneven beneath your feet. The sound of dripping water echoes from somewhere ahead.`,
        `Moving deeper into the unknown, you notice the temperature shift. The walls here are carved with deliberate precision.`
    ];
    
    // Filter out already used environments to avoid repetition
    let availableEnvs = environments.filter(e => !gameState.narrativeState.usedEnvironments.includes(e));
    if (availableEnvs.length === 0) {
        // Reset if all have been used
        gameState.narrativeState.usedEnvironments = [];
        availableEnvs = environments;
    }
    
    const chosenEnv = availableEnvs[Math.floor(Math.random() * availableEnvs.length)];
    gameState.narrativeState.usedEnvironments.push(chosenEnv);
    
    let response = chosenEnv;
    response += `\n\n**${player.name}** advances`;
    
    // Add race-specific movement detail
    if (race.name === 'Elf') {
        response += `, your elvish grace allowing you to move silently over the treacherous ground`;
    } else if (race.name === 'Dwarf') {
        response += `, your dwarven endurance keeping you steady despite the difficult terrain`;
    } else if (race.name === 'Halfling') {
        response += `, nimble and quick despite your small stature`;
    } else if (race.name === 'Dragonborn') {
        response += `, your draconic presence commanding respect from the very shadows`;
    } else if (race.name === 'Human') {
        response += ` with adaptable determination`;
    } else if (race.name === 'Tiefling') {
        response += `, your infernal heritage making you at home in darkness`;
    } else if (race.name === 'Gnome') {
        response += `, your keen gnomish senses picking up details others might miss`;
    } else if (race.name === 'Half-Orc') {
        response += `, your orcish strength making short work of obstacles`;
    } else {
        response += ` cautiously, senses alert`;
    }
    response += `.\n\n`;
    
    // Story-driven event selection with chapter-based story events
    const roll = Math.random();
    const shouldHaveCombat = gameState.narrativeState.consecutiveExplorations > 3 || 
                            gameState.narrativeState.tension === 'high';
    const shouldHaveStory = gameState.narrativeState.consecutiveCombats > 2 || 
                           gameState.turnCount % 4 === 0; // More story events
    
    // Chance for unique story event (40% if story events available)
    const storyEvent = getStoryEvent();
    if (storyEvent && (roll < 0.4 || shouldHaveStory)) {
        response += `📖 **Story Event:**\n\n${storyEvent.text}`;
        
        // Award XP for story progression
        if (storyEvent.xp) {
            player.gainExperience(storyEvent.xp);
            response += `\n\n⭐ +${storyEvent.xp} experience from this encounter!`;
        }
        
        // Show chapter progress occasionally
        if (gameState.storyContext.chapterProgress === 0 && gameState.storyContext.currentChapter > 1) {
            response += `\n\n📕 **Chapter ${gameState.storyContext.currentChapter} begins!** The story deepens...`;
        }
        
    } else if ((roll < 0.30 || shouldHaveCombat) && !shouldHaveStory) {
        // Combat encounter - contextual to scenario and progress
        const combatIntros = {
            'dragon-quest': [
                `⚔️ A creature of fire emerges from the smoke - a servant of Valdrath!`,
                `⚔️ Dragon cultists block your path, fanatical devotion in their eyes!`,
                `⚔️ A lesser drake, drawn by the scent of a Dragonslayer, attacks!`
            ],
            'dark-dungeon': [
                `⚔️ Shadows coalesce into a creature of pure darkness!`,
                `⚔️ A corrupted soul, half-shadow and half-remembered humanity, lunges at you!`,
                `⚔️ The curse itself seems to manifest, hungry for your light!`
            ],
            'rogue-path': [
                `⚔️ Guild assassins! Someone put a contract on your head!`,
                `⚔️ City guards - but they're wearing Coin Master badges under their uniforms!`,
                `⚔️ A rival thief, desperate to claim your position in the chaos!`
            ],
            'mystic-journey': [
                `⚔️ Your magic attracts a creature of raw arcane energy!`,
                `⚔️ A jealous student attacks, determined to prove their superiority!`,
                `⚔️ An escaped magical experiment, drawn to your power!`
            ],
            'survival': [
                `⚔️ A predator of this strange forest, unlike anything in any bestiary!`,
                `⚔️ Something that was once human - twisted by this land!`,
                `⚔️ The hunter that's been stalking you finally strikes!`
            ]
        };
        
        const intros = combatIntros[scenarioKey] || [`⚔️ Danger emerges from the shadows!`];
        response += intros[Math.floor(Math.random() * intros.length)];
        setTimeout(() => addStory(initiateCombat(), 'combat'), 1000);
        gameState.narrativeState.consecutiveCombats++;
        gameState.narrativeState.consecutiveExplorations = 0;
        
    } else if (roll < 0.55) {
        // Class-specific discovery with more variety
        const classDiscoveries = {
            'Rogue': [
                `Your trained eye catches a hidden cache! ${Math.floor(40 + Math.random() * 60)} gold secured!`,
                `A secret message carved in thieves' cant: directions to a hidden stash nearby.`,
                `You spot a tripwire and follow it to the trap mechanism. The trigger mechanism itself is valuable!`
            ],
            'Wizard': [
                `Arcane energies gather here. You transcribe a new spell from residual magic!`,
                `A mage died here long ago. Their spellbook fragment remains, still legible.`,
                `Ley lines converge at this point. You absorb raw magical energy!`
            ],
            'Cleric': [
                `Divine light reveals a hidden blessing. Your deity guides you true!`,
                `An ancient shrine to your faith. Prayers here are answered with healing!`,
                `A pilgrim's remains. Their final prayer grants you divine favor.`
            ],
            'Fighter': [
                `An old battlefield. Among the fallen, a warrior's weapon of fine make!`,
                `The terrain here favors a defender. You gain tactical knowledge.`,
                `Signs of combat. You study the victorious side's techniques.`
            ],
            'Ranger': [
                `Nature whispers secrets. The land itself reveals the safest path forward.`,
                `Medicinal herbs grow in abundance here. You harvest what you can.`,
                `Animal tracks tell a story of predator and prey. You learn from both.`
            ]
        };
        
        const classEvents = classDiscoveries[charClass.name];
        if (classEvents) {
            const event = classEvents[Math.floor(Math.random() * classEvents.length)];
            response += event;
            
            // Apply rewards based on class
            if (charClass.name === 'Rogue') {
                const gold = 40 + Math.floor(Math.random() * 60);
                player.gold += gold;
                response += `\n\n💰 +${gold} gold!`;
            } else if (charClass.name === 'Wizard' || charClass.name === 'Sorcerer') {
                player.inventory.push('Spell Fragment');
                response += `\n\n📜 Spell Fragment added to inventory!`;
            } else if (charClass.name === 'Cleric' || charClass.name === 'Paladin') {
                const healed = player.heal(30);
                response += `\n\n✨ Divine blessing: +${healed} HP!`;
            } else if (charClass.name === 'Ranger' || charClass.name === 'Druid') {
                player.inventory.push('Healing Herbs');
                const healed = player.heal(20);
                response += `\n\n🌿 +${healed} HP from medicinal herbs!`;
            }
            updateStats();
            if (player.inventory) updateInventoryDisplay();
        } else {
            response += `Your ${charClass.name} instincts serve you well. You gain valuable experience!`;
            const exp = 15 + Math.floor(Math.random() * 20);
            player.gainExperience(exp);
            response += `\n\n⭐ +${exp} experience!`;
        }
        
    } else {
        // Atmospheric progression with scenario context
        const progressions = {
            'dragon-quest': [
                `The ground trembles. Valdrath shifts in his lair. He knows you're coming.`,
                `Dragon fire illuminates the sky. Another village burns. Time is running out.`,
                `You find Dragonslayer runes carved in rock - others have walked this path before. None returned.`
            ],
            'dark-dungeon': [
                `Your lantern flickers. For a moment, you see Elena's face in the shadows, then it's gone.`,
                `The curse pulses stronger here. You feel it trying to take root in your soul.`,
                `Whispers speak your name. The Shadow King knows you're in his domain.`
            ],
            'rogue-path': [
                `Distant screams echo through the streets. The faction war claims more victims.`,
                `You pass a wall covered in wanted posters. Yours is among them. High price.`,
                `Someone is following you. Guild training, decent technique. Amateur.`
            ],
            'mystic-journey': [
                `Your aura flares without warning. Students scatter. You barely control it.`,
                `A vision flashes: the Academy burning, you at the center. Warning or prophecy?`,
                `Magistra Elara's voice echoes in your mind: "Trust your instincts. Not everyone here is a teacher."`
            ],
            'survival': [
                `The forest goes silent. Every creature knows something you don't.`,
                `You find another survivor's camp - ransacked, blood-stained. Recent.`,
                `Night approaches. Whatever hunts these woods grows bolder in darkness.`
            ]
        };
        
        const scenarioProgs = progressions[scenarioKey] || [
            `The path opens into a vast chamber. Ancient pillars stretch into darkness above.`,
            `You hear distant echoes - voices, footsteps, the clash of steel.`,
            `The temperature shifts suddenly. Something unnatural is near.`
        ];
        
        response += scenarioProgs[Math.floor(Math.random() * scenarioProgs.length)];
    }
    
    return response;
}

function handleSearch(action) {
    const player = gameState.player;
    const race = RACES[player.race];
    const charClass = CLASSES[player.charClass];
    
    // Track the search action
    trackAction('search', action);
    
    let response = `**${player.name}** searches the area`;
    
    // Class-specific search bonuses
    if (charClass.name === 'Rogue') {
        response += `, your keen thief's eye spotting what others would miss`;
    } else if (charClass.name === 'Ranger') {
        response += `, using your wilderness expertise`;
    } else if (charClass.name === 'Wizard' || charClass.name === 'Sorcerer') {
        response += `, detecting magical auras with your arcane senses`;
    } else if (charClass.name === 'Cleric' || charClass.name === 'Paladin') {
        response += `, guided by divine intuition`;
    }
    
    response += `.\n\n`;
    
    const roll = Math.random();
    
    if (roll < 0.25) {
        // Find combat-related items
        const weapons = [
            { item: 'enchanted dagger', value: 80, effect: 'Attack +2' },
            { item: 'protective charm', value: 60, effect: 'Defense +3' },
            { item: 'ring of strength', value: 90, effect: 'Attack +3' },
            { item: 'blessed amulet', value: 70, effect: 'HP +20' }
        ];
        const found = weapons[Math.floor(Math.random() * weapons.length)];
        response += `🔍 You discover **${found.item}**!\n\n`;
        response += `✨ ${found.effect}!\n`;
        player.inventory.push(found.item);
        
        // Apply bonus
        if (found.effect.includes('Attack')) {
            player.attack += parseInt(found.effect.match(/\d+/)[0]);
        } else if (found.effect.includes('Defense')) {
            player.defense += parseInt(found.effect.match(/\d+/)[0]);
        } else if (found.effect.includes('HP')) {
            player.maxHp += parseInt(found.effect.match(/\d+/)[0]);
            player.hp = player.maxHp;
        }
        
        updateInventoryDisplay();
        updateStats();
        
    } else if (roll < 0.50) {
        // Find gold and supplies
        const findings = [
            { item: 'hidden treasure chest', goldMin: 60, goldMax: 120 },
            { item: 'merchant\'s lost pouch', goldMin: 40, goldMax: 80 },
            { item: 'ancient coin cache', goldMin: 80, goldMax: 150 },
            { item: 'bandit stash', goldMin: 50, goldMax: 100 }
        ];
        
        const finding = findings[Math.floor(Math.random() * findings.length)];
        const gold = finding.goldMin + Math.floor(Math.random() * (finding.goldMax - finding.goldMin));
        
        response += `🔍 You discover **${finding.item}**!\n\n`;
        response += `💰 +${gold} gold!`;
        
        // Sometimes add potions
        if (Math.random() > 0.5) {
            player.inventory.push('Health Potion');
            response += `\n💚 +1 Health Potion!`;
            updateInventoryDisplay();
        }
        
        player.gold += gold;
        updateStats();
        
    } else if (roll < 0.70) {
        // Find clues or information
        const clues = [
            `You find a torn map showing a shortcut through dangerous territory.`,
            `Ancient inscriptions reveal the weakness of creatures in this area.`,
            `A journal entry warns of a powerful guardian ahead.`,
            `You discover tracks leading to what might be treasure... or danger.`,
            `Carved symbols indicate a sacred place nearby with powerful artifacts.`,
            `Blood stains and claw marks tell a story of recent combat.`
        ];
        response += `🔍 ${clues[Math.floor(Math.random() * clues.length)]}\n\n`;
        response += `Your ${charClass.name} knowledge helps you understand the implications...`;
        
        // Small exp bonus
        const exp = 20 + Math.floor(Math.random() * 30);
        player.gainExperience(exp);
        response += `\n\n⭐ +${exp} experience!`;
        
    } else if (roll < 0.85) {
        // Trap or hazard
        response += `⚠️ You spot a trap just in time!\n\n`;
        
        if (charClass.name === 'Rogue') {
            response += `Your rogue training allows you to disarm it expertly.`;
            const gold = 50 + Math.floor(Math.random() * 50);
            player.gold += gold;
            response += `\n\n💰 The trap was guarding treasure! +${gold} gold!`;
            updateStats();
        } else {
            // Require manual dice roll for trap avoidance
            if (gameState.waitingForTrapRoll) {
                return `Please roll the d20 to see if you avoid the trap!`;
            }
            
            gameState.waitingForTrapRoll = true;
            gameState.pendingTrapDamage = 10 + Math.floor(Math.random() * 20);
            showDicePanel(`Roll a d20 to see how well you dodge! (Higher is better)`, 20);
            response += `\n\n🎲 **Roll the d20 to avoid the trap!** (20=Perfect, 10=Success, 1=Disaster)`;
            return response;
        }
        
    } else {
        // Enemy appears!
        response += `🔍 Your search disturbs something...`;
        if (gameState.pendingCombatTimeout) {
            clearTimeout(gameState.pendingCombatTimeout);
            gameState.pendingCombatTimeout = null;
        }
        gameState.pendingCombatTimeout = setTimeout(() => {
            addStory(initiateCombat(), 'combat');
            gameState.pendingCombatTimeout = null;
        }, 1000);
    }
    
    return response;
}

function handleTalk(action) {
    const player = gameState.player;
    const race = RACES[player.race];
    const charClass = CLASSES[player.charClass];
    
    // Check if in combat with negotiable enemy
    if (gameState.inCombat && gameState.enemy && gameState.enemy.canSpeak && gameState.enemy.negotiable) {
        const enemy = gameState.enemy;
        
        let response = `**${player.name}** attempts to negotiate with the **${enemy.name}**...\n\n`;
        
        // Calculate negotiation chance based on class
        let negotiationBonus = 0;
        if (charClass.name === 'Bard' || charClass.name === 'Paladin' || charClass.name === 'Warlock') {
            negotiationBonus = 30;
        } else if (charClass.name === 'Cleric' || charClass.name === 'Sorcerer') {
            negotiationBonus = 20;
        } else {
            negotiationBonus = 10;
        }
        
        // Check if waiting for roll
        if (gameState.waitingForNegotiationRoll) {
            return `Please roll the d20 below to see if your negotiation works!`;
        }
        
        // Set up negotiation roll
        gameState.negotiationBonus = negotiationBonus;
        gameState.waitingForNegotiationRoll = true;
        showDicePanel(`Roll a d20 to see how persuasive you are! (Higher is better)`, 20);
        response += `🎲 **Roll the d20 to negotiate!** (20=Perfect, 10=Good, 1=Disaster)\n\n`;
        response += `Your ${charClass.name} skills give you natural charisma...`;
        
        return response;
        
        if (false) { // This old code is now handled in resolveCombatWithRoll
            // Track merciful choice
            trackMoralChoice('negotiate_success');
            
            response += `✅ **Success!** The ${enemy.name} is willing to talk!\n\n`;
            
            if (enemy.personality === 'cowardly_aggressive') {
                response += `💬 **${enemy.name}**: "Okay okay! You spare, I tell secrets! Here, take gold!"\n\n`;
                const bonus = enemy.gold * 2;
                player.gold += bonus;
                response += `💰 You gained ${bonus} gold and the creature flees!\n`;
                gameState.inCombat = false;
                gameState.enemy = null;
                updateQuickActions();
            } else if (enemy.personality === 'tragic_warrior') {
                response += `💬 **${enemy.name}**: "You... you would speak with me? After all I've done?"\n\n`;
                response += `The cursed knight's eyes clear for a moment.\n\n`;
                response += `💬 **${enemy.name}**: "Thank you... for seeing the person I once was. Take this, and end the curse if you can."\n\n`;
                const bonus = Math.floor(enemy.exp * 1.5);
                player.gainExperience(bonus);
                response += `⭐ You gained ${bonus} experience from this merciful encounter!\n`;
                gameState.inCombat = false;
                gameState.enemy = null;
                updateQuickActions();
            } else if (enemy.personality === 'arrogant_tactical') {
                response += `💬 **${enemy.name}**: "You dare negotiate? ... Interesting. You have courage."\n\n`;
                response += `"Very well. Prove your worth with a riddle. Fail, and die."\n\n`;
                response += `💬 **Riddle**: "I speak without a mouth and hear without ears. What am I?"\n\n`;
                response += `*(Type 'echo' to answer, or 'attack' to refuse)*`;
                // In a real implementation, this would wait for input
                gameState.riddleActive = true;
            } else {
                response += `💬 **${enemy.name}**: "You have wisdom beyond your appearance. I will let you pass... this time."\n\n`;
                const bonus = Math.floor(enemy.exp * 0.5);
                player.gainExperience(bonus);
                response += `⭐ You gained ${bonus} experience!\n`;
                gameState.inCombat = false;
                gameState.enemy = null;
                updateQuickActions();
            }
        } else {
            response += `❌ **Failed!** The ${enemy.name} isn't convinced!\n\n`;
            response += `💬 **${enemy.name}**: "You insult me with your weak words! Now you'll PAY!"\n\n`;
            enemy.attack += 3;
            response += `⚠️ The ${enemy.name} is enraged! Attack increased by 3!`;
        }
        
        updateStats();
        return response;
    }
    
    // Regular talk interaction (not in combat)
    let response = '';
    
    // Charisma-based classes get better dialogue
    if (charClass.name === 'Bard' || charClass.name === 'Paladin' || charClass.name === 'Warlock') {
        response = `Your natural charisma as a ${charClass.name} opens doors that might stay closed to others.\n\n`;
        response += `"You're different from other adventurers," they say, studying you carefully. `;
        response += `"A ${race.name} ${charClass.name}... interesting. I'll tell you what I know..."\n\n`;
        response += `They reveal crucial information about the path ahead, warning of dangers and hinting at hidden opportunities.`;
    } else {
        response = `You strike up a conversation. As a ${race.name}, your unique perspective catches their attention.\n\n`;
        response += `"A ${charClass.name}, eh? We need more like you around here," they say. `;
        response += `"Let me share something useful..."\n\n`;
        response += `They provide helpful advice about your journey.`;
    }
    
    // Small reward for talking
    if (Math.random() < 0.4) {
        const reward = 25 + Math.floor(Math.random() * 25);
        player.gold += reward;
        response += `\n\n💰 They slip you ${reward} gold as a token of appreciation.`;
        updateStats();
    }
    
    // Add continuation prompt
    response += `\n\n*Ask more questions, continue exploring, or part ways?*`;
    
    return response;
}

function handleRest(action) {
    const player = gameState.player;
    const race = RACES[player.race];
    const charClass = CLASSES[player.charClass];
    
    const hpRestored = Math.floor(player.maxHp * 0.5);
    player.heal(hpRestored);
    player.energy = player.maxEnergy;
    
    let response = `**${player.name}** makes camp and rests.\n\n`;
    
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
    
    response += `\n\n💚 Restored **${hpRestored} HP** and **full energy**!`;
    
    // Add character reflection with prompt
    response += `\n\nAs you rest, you reflect on your journey as a ${race.name} ${charClass.name}...`;
    
    // Random encounter during rest
    if (Math.random() < 0.2) {
        response += `\n\n⚠️ Your rest is interrupted! Something approaches...`;
        if (gameState.pendingCombatTimeout) {
            clearTimeout(gameState.pendingCombatTimeout);
            gameState.pendingCombatTimeout = null;
        }
        gameState.pendingCombatTimeout = setTimeout(() => {
            addStory(initiateCombat(), 'combat');
            gameState.pendingCombatTimeout = null;
        }, 1500);
    } else {
        response += `\n\n*You're refreshed and ready. Continue your adventure, search the area, or rest more?*`;
    }
    
    updateStats();
    return response;
}

function handleAbility(action) {
    const player = gameState.player;
    const charClass = CLASSES[player.charClass];
    const race = RACES[player.race];
    
    if (player.abilities.length === 0) {
        return `You haven't learned any special abilities yet. Keep adventuring!`;
    }
    
    // Check if player has enough energy/mana
    const abilityCost = 10 + (player.level * 3);
    if (player.energy < abilityCost) {
        return `⚠️ You don't have enough energy to use an ability! You need at least ${abilityCost} energy. Rest to recover.`;
    }
    
    // Determine which ability is being used
    const ability = player.abilities[Math.floor(Math.random() * player.abilities.length)];
    
    // Race-based ability restrictions
    const flyingAbilities = ['Flight', 'Fly', 'Levitate', 'Soar'];
    const heavyRaces = ['dwarf', 'half-orc', 'goliath', 'firbolg', 'tortle', 'lizardfolk'];
    const flyingRaces = ['aarakocra', 'fairy', 'owlin'];
    
    if (flyingAbilities.some(f => ability.toLowerCase().includes(f.toLowerCase()))) {
        if (heavyRaces.includes(player.race) && !flyingRaces.includes(player.race)) {
            return `⚠️ As a ${race.name}, you are too heavy and grounded to use **${ability}**. Your sturdy build prevents flight!`;
        }
    }
    
    // Class-based ability restrictions
    const divineAbilities = ['Sacred Flame', 'Turn Undead', 'Bless', 'Divine Shield', 'Smite Evil', 'Healing Hands'];
    const arcaneAbilities = ['Fireball', 'Magic Missile', 'Eldritch Blast', 'Chaos Bolt', 'Arcane Jolt'];
    const natureAbilities = ['Wild Shape', 'Entangle', 'Call Lightning', 'Animal Companion'];
    const stealthAbilities = ['Backstab', 'Sneak Attack', 'Hide in Shadows', 'Poison Strike'];
    const darkAbilities = ['Raise Undead', 'Life Drain', 'Death Touch', 'Soul Harvest', 'Hex', 'Dark Pact'];
    
    const divineClasses = ['cleric', 'paladin'];
    const arcaneClasses = ['wizard', 'sorcerer', 'artificer'];
    const natureClasses = ['druid', 'ranger'];
    const stealthClasses = ['rogue'];
    const darkClasses = ['warlock', 'necromancer'];
    
    // Check if ability matches class
    if (divineAbilities.includes(ability) && !divineClasses.includes(player.charClass)) {
        return `⚠️ **${ability}** requires divine connection. As a ${charClass.name}, you lack the holy power to invoke this ability!`;
    }
    if (natureAbilities.includes(ability) && !natureClasses.includes(player.charClass) && player.charClass !== 'druid') {
        return `⚠️ **${ability}** requires a deep bond with nature. As a ${charClass.name}, you cannot commune with the natural world in this way!`;
    }
    
    // Check for level restrictions on powerful abilities
    const powerfulAbilities = ['Summon Familiar', 'Raise Undead', 'Call Lightning', 'Wild Shape', 'Summon Demon', 'Soul Harvest', 'Fireball'];
    if (powerfulAbilities.includes(ability) && player.level < 3) {
        return `⚠️ **${ability}** is too powerful for your current level! You need to be at least **Level 3** to attempt this ability. Keep training, adventurer!`;
    }
    
    // Roll for ability effectiveness (d20)
    const roll = Math.floor(Math.random() * 20) + 1;
    const modifier = Math.floor(player.level / 2) + Math.floor(player.attack / 4);
    const totalRoll = roll + modifier;
    
    // Spend energy
    player.energy = Math.max(0, player.energy - abilityCost);
    
    let response = `**${player.name}** (${race.name} ${charClass.name}) attempts **${ability}**!\n\n`;
    response += `🎲 Roll: ${roll} + ${modifier} (modifier) = **${totalRoll}**\n\n`;
    
    // Critical fail (natural 1) - ability backfires
    if (roll === 1) {
        response += `💥 **CRITICAL FAILURE!** The ability backfires spectacularly!\n`;
        if (arcaneAbilities.includes(ability) || darkAbilities.includes(ability)) {
            response += `The magical energy spirals out of control! You take **5 damage** from arcane backlash!\n`;
            player.hp = Math.max(1, player.hp - 5);
        } else {
            response += `You stumble and lose your concentration. The ability fizzles completely.\n`;
        }
        updateStats();
        return response;
    }
    
    // Very low roll (2-4) - spell fails
    if (roll <= 4) {
        response += `❌ **FAILURE!** The ${ability} fizzles and fails!\n\n`;
        if (arcaneAbilities.includes(ability)) {
            response += `Your arcane focus wavers and the magical energy dissipates harmlessly. The spell fails to materialize.`;
        } else if (divineAbilities.includes(ability)) {
            response += `Your prayer goes unanswered. Perhaps your faith wavered at a critical moment.`;
        } else if (natureAbilities.includes(ability)) {
            response += `Nature does not heed your call this time. The connection feels distant.`;
        } else {
            response += `You couldn't muster enough focus. The ability fails to activate.`;
        }
        updateStats();
        return response;
    }
    
    // Determine effectiveness based on roll
    let effectiveness = 'normal';
    let damageMultiplier = 1.0;
    
    if (roll === 20) {
        effectiveness = 'critical';
        damageMultiplier = 2.0;
        response += `✨ **CRITICAL SUCCESS!** Perfect execution!\n\n`;
    } else if (totalRoll >= 18) {
        effectiveness = 'excellent';
        damageMultiplier = 1.5;
        response += `🌟 **Excellent!** The ability is highly effective!\n\n`;
    } else if (totalRoll >= 12) {
        effectiveness = 'good';
        damageMultiplier = 1.0;
        response += `✅ **Success!** The ability works as intended.\n\n`;
    } else if (totalRoll >= 8) {
        effectiveness = 'weak';
        damageMultiplier = 0.6;
        response += `⚠️ **Partial success.** The ability is weaker than expected.\n\n`;
    } else {
        effectiveness = 'minimal';
        damageMultiplier = 0.3;
        response += `😓 **Barely works.** The ability has minimal effect.\n\n`;
    }
    
    // Apply the ability effect with class/race flavor
    if (gameState.inCombat && gameState.enemy) {
        const baseDamage = player.attack + 8 + player.level * 2;
        const damage = Math.floor((baseDamage + Math.floor(Math.random() * 10)) * damageMultiplier);
        gameState.enemy.hp -= damage;
        
        // Add flavor text based on ability type
        if (arcaneAbilities.includes(ability)) {
            response += `🔮 Arcane energy crackles as `;
        } else if (divineAbilities.includes(ability)) {
            response += `✝️ Holy light shines as `;
        } else if (natureAbilities.includes(ability)) {
            response += `🌿 Nature's power surges as `;
        } else if (darkAbilities.includes(ability)) {
            response += `💀 Dark energy swirls as `;
        } else if (stealthAbilities.includes(ability)) {
            response += `🗡️ With deadly precision, `;
        } else {
            response += `⚡ `;
        }
        
        response += `**${ability}** deals **${damage} damage**`;
        if (effectiveness === 'critical') response += ` (CRITICAL!)`;
        else if (effectiveness === 'weak') response += ` (weak)`;
        else if (effectiveness === 'minimal') response += ` (minimal)`;
        response += `\n`;
        response += `Enemy HP: ${Math.max(0, gameState.enemy.hp)}/${gameState.enemy.maxHp}`;
        
        if (gameState.enemy.hp <= 0) {
            response += `\n\n🎉 The ${gameState.enemy.name} is defeated!`;
            player.gainExperience(gameState.enemy.exp);
            player.gold += gameState.enemy.gold;
            gameState.inCombat = false;
            gameState.enemy = null;
            updateQuickActions();
        }
    } else {
        // Out of combat ability use with race/class flavor
        if (effectiveness === 'critical' || effectiveness === 'excellent') {
            response += `As a ${race.name} ${charClass.name}, your ${ability} manifests with impressive power!`;
        } else if (effectiveness === 'good') {
            response += `Your ${charClass.name} training guides you as ${ability} activates successfully.`;
        } else {
            response += `The ${ability} sputters to life with limited effect. Your ${race.name} heritage doesn't seem to help here.`;
        }
    }
    
    updateStats();
    return response;
}

function handleGeneric(action) {
    const player = gameState.player;
    const race = RACES[player.race];
    const charClass = CLASSES[player.charClass];
    const input = action.toLowerCase();
    const scenarioKey = gameState.storyContext.scenarioKey;
    
    // Track generic action
    trackAction('custom', action);
    
    let response = '';
    
    // Try to interpret what the player wants to do
    // Check for common action patterns and give meaningful responses
    
    // TALKING/SOCIAL ACTIONS
    if (input.includes('talk') || input.includes('speak') || input.includes('ask') || input.includes('greet') || input.includes('hello') || input.includes('hi ')) {
        const socialResponses = [
            `You call out, but only echoes answer. Perhaps there are others nearby...`,
            `You attempt to communicate. A distant voice seems to respond - or was it the wind?`,
            `Your words hang in the air. This place seems abandoned, but you sense you're not truly alone.`,
            `You speak, and for a moment, you swear something listened. The shadows seem to shift.`
        ];
        response = socialResponses[Math.floor(Math.random() * socialResponses.length)];
        
    // LOOKING/OBSERVING
    } else if (input.includes('look') || input.includes('observe') || input.includes('watch') || input.includes('see') || input.includes('check')) {
        const lookResponses = {
            'dragon-quest': [
                `Smoke billows in the distance. The dragon's lair dominates the horizon. Charred villages dot the landscape below.`,
                `You observe the terrain carefully. The mountain path is treacherous but passable. Dragon fire has scorched the rocks.`,
                `Your trained eye spots dragon scales embedded in the ground - Valdrath passed this way recently.`
            ],
            'dark-dungeon': [
                `Shadows move independently of light sources. The curse is stronger here. Your lantern flickers warningly.`,
                `You notice faces in the darkness - echoes of those consumed by shadow. They watch you with hollow hope.`,
                `The architecture shifts when you're not watching directly. This place exists between worlds.`
            ],
            'rogue-path': [
                `Eyes everywhere. Some friendly, most not. The Guild war has made trust a luxury few can afford.`,
                `You spot escape routes, hiding spots, and at least three people who are definitely watching you.`,
                `A symbol scratched into a wall - Corvin's secret mark. He left messages before he died.`
            ],
            'mystic-journey': [
                `Magic pulses visibly here. Ley lines crisscross beneath your feet. Your power responds hungrily.`,
                `Students watch you from corners. Some with fear, some with jealousy, some with dangerous curiosity.`,
                `The Academy itself seems alive. Walls breathe. Paintings watch. Nothing here is mundane.`
            ],
            'survival': [
                `The jungle is dense and alien. Plants you've never seen. Creatures that shouldn't exist. Everything watches.`,
                `You mark your surroundings carefully. The terrain is treacherous but navigable. Something has been following.`,
                `Signs of civilization - ancient, abandoned. But the paths are maintained. By whom?`
            ]
        };
        const scenarioLooks = lookResponses[scenarioKey] || [
            `You take in your surroundings carefully. Every detail could matter. The path ahead holds secrets.`,
            `Your keen observation reveals subtle details others might miss. This place has a story to tell.`,
            `You study the environment. Signs of past visitors. Hints of what lies ahead.`
        ];
        response = scenarioLooks[Math.floor(Math.random() * scenarioLooks.length)];
        
    // WAITING/HIDING
    } else if (input.includes('wait') || input.includes('hide') || input.includes('sneak') || input.includes('stealth')) {
        const roll = Math.random();
        if (roll < 0.3) {
            response = `You wait in silence, senses alert. Time passes... then you hear footsteps approaching!`;
            setTimeout(() => addStory(initiateCombat(), 'combat'), 1500);
        } else if (roll < 0.6) {
            response = `You blend into the shadows, patient and watchful. After a tense wait, you overhear voices:\n\n`;
            const overheardDialogs = {
                'dragon-quest': `"The dragon grows restless. It senses the Dragonslayer approaching..."`,
                'dark-dungeon': `"Another one comes. The Shadow King will be pleased... or hungry."`,
                'rogue-path': `"The contracts are in the vault. Whoever controls them, controls the Guild."`,
                'mystic-journey': `"The Awakened One's power grows. We must act before they're trained."`,
                'survival': `"The outsider is strong. Perhaps too strong. The forest will decide."`
            };
            response += `*"${overheardDialogs[scenarioKey] || 'Something about danger ahead...'}"*`;
        } else {
            response = `You remain still and hidden. The world continues around you, unaware of your presence. You catch your breath and gather your thoughts.`;
            const healed = player.heal(10);
            if (healed > 0) {
                response += `\n\n💚 The rest restores ${healed} HP.`;
                updateStats();
            }
        }
        
    // THINKING/PLANNING
    } else if (input.includes('think') || input.includes('plan') || input.includes('consider') || input.includes('remember')) {
        response = `**${player.name}** considers the situation...\n\n`;
        response += `📋 **Current Quest:** ${gameState.scenario?.title || 'Unknown'}\n`;
        response += `📍 **Chapter:** ${gameState.storyContext.currentChapter} of 3\n`;
        response += `⚔️ **Enemies Defeated:** ${gameState.storyContext.enemiesDefeated.length}\n`;
        response += `👥 **NPCs Met:** ${gameState.storyContext.npcsMetList.length}\n`;
        if (gameState.storyContext.keyDecisions.length > 0) {
            response += `📜 **Key Decisions Made:** ${gameState.storyContext.keyDecisions.length}\n`;
        }
        response += `\n*What action will you take next?*`;
        
    // PRAYING/DIVINE
    } else if (input.includes('pray') || input.includes('worship') || input.includes('meditate')) {
        if (charClass.name === 'Cleric' || charClass.name === 'Paladin') {
            const healed = player.heal(25);
            player.energy = Math.min(player.energy + 20, player.maxEnergy);
            response = `You kneel in prayer, and divine light answers. Your faith is rewarded.\n\n✨ +${healed} HP restored! ⚡ +20 Energy!`;
            updateStats();
        } else {
            response = `You take a moment for quiet contemplation. The peace centers your mind.`;
            const healed = player.heal(10);
            if (healed > 0) {
                response += `\n\n💚 +${healed} HP from the peaceful moment.`;
                updateStats();
            }
        }
        
    // CRAFTING/MAKING
    } else if (input.includes('craft') || input.includes('make') || input.includes('build') || input.includes('create')) {
        const crafted = ['makeshift torch', 'rope snare', 'herbal poultice', 'sharpened stick'][Math.floor(Math.random() * 4)];
        response = `Using materials at hand, you fashion a ${crafted}. It's crude but functional.`;
        player.inventory.push(crafted.charAt(0).toUpperCase() + crafted.slice(1));
        updateInventoryDisplay();
        response += `\n\n🔧 **${crafted.charAt(0).toUpperCase() + crafted.slice(1)}** added to inventory!`;
        
    // CLIMBING/JUMPING
    } else if (input.includes('climb') || input.includes('jump') || input.includes('leap') || input.includes('vault')) {
        const roll = Math.random();
        if (roll < 0.7) {
            response = `With ${race.name} agility, you navigate the obstacle successfully. A new vantage point reveals more of your surroundings.`;
            const exp = 10 + Math.floor(Math.random() * 15);
            player.gainExperience(exp);
            response += `\n\n⭐ +${exp} XP for skilled movement!`;
        } else {
            const damage = 5 + Math.floor(Math.random() * 10);
            player.hp -= damage;
            response = `You attempt the maneuver but slip! The fall costs you.\n\n💔 -${damage} HP from the fall.`;
            updateStats();
        }
        
    // EATING/DRINKING
    } else if (input.includes('eat') || input.includes('drink') || input.includes('consume')) {
        const potions = player.inventory.filter(i => i.toLowerCase().includes('potion') || i.toLowerCase().includes('herb'));
        if (potions.length > 0) {
            const healed = player.heal(30);
            const used = potions[0];
            player.inventory.splice(player.inventory.indexOf(used), 1);
            response = `You consume your ${used}. The effects are immediate.\n\n💚 +${healed} HP restored!`;
            updateInventoryDisplay();
            updateStats();
        } else {
            response = `You search your supplies but find nothing consumable. Perhaps you should search for provisions.`;
        }
        
    // SINGING/PERFORMING
    } else if (input.includes('sing') || input.includes('play') || input.includes('perform') || input.includes('music')) {
        if (charClass.name === 'Bard') {
            const healed = player.heal(15);
            player.energy = Math.min(player.energy + 15, player.maxEnergy);
            response = `Your bardic music fills the air with magic. Allies would be inspired; enemies, unsettled.\n\n🎵 +${healed} HP! ⚡ +15 Energy!`;
            updateStats();
        } else {
            response = `You hum a tune to steady your nerves. It echoes strangely in this place, as if the walls listen.`;
        }
        
    // READING/STUDYING
    } else if (input.includes('read') || input.includes('study') || input.includes('examine') || input.includes('decipher')) {
        if (player.inventory.some(i => i.toLowerCase().includes('scroll') || i.toLowerCase().includes('book') || i.toLowerCase().includes('tome'))) {
            const exp = 15 + Math.floor(Math.random() * 20);
            player.gainExperience(exp);
            response = `You study the texts in your possession. Ancient knowledge reveals itself.\n\n⭐ +${exp} XP from study!`;
        } else {
            response = `You search for something to read or study. The walls here bear inscriptions that might be worth examining closer.`;
        }
        
    // SHOUTING/CALLING
    } else if (input.includes('shout') || input.includes('yell') || input.includes('call out') || input.includes('scream')) {
        const roll = Math.random();
        if (roll < 0.4) {
            response = `Your voice echoes through the area. Something heard you... and it's coming!`;
            gameState.storyContext.recentActions.unshift('loud');
            setTimeout(() => addStory(initiateCombat(), 'combat'), 1500);
        } else if (roll < 0.7) {
            response = `Your call echoes and fades. After a moment, a distant voice responds: "Is someone there? Help us!"`;
            gameState.storyContext.questHints.push('survivors nearby');
        } else {
            response = `Your voice echoes into silence. Nothing responds... but now anything nearby knows you're here.`;
            gameState.storyContext.recentActions.unshift('loud');
        }
        
    // DEFAULT - More engaging fallback
    } else {
        // Try to echo what the player did in a meaningful way
        const actionVerb = input.split(' ')[0] || 'act';
        
        response = `**${player.name}** attempts to ${action.toLowerCase()}.\n\n`;
        
        // Generate a contextual outcome
        const roll = Math.random();
        if (roll < 0.25) {
            response += `Your action has unexpected consequences... danger approaches!`;
            setTimeout(() => addStory(initiateCombat(), 'combat'), 1500);
        } else if (roll < 0.5) {
            // Give a story event if available
            const storyEvent = getStoryEvent();
            if (storyEvent) {
                response += `While doing so, something catches your attention:\n\n${storyEvent.text}`;
                if (storyEvent.xp) {
                    player.gainExperience(storyEvent.xp);
                    response += `\n\n⭐ +${storyEvent.xp} XP!`;
                }
            } else {
                response += `The effort yields interesting results. You learn something about this place.`;
                const exp = 10 + Math.floor(Math.random() * 10);
                player.gainExperience(exp);
                response += `\n\n⭐ +${exp} XP for creative thinking!`;
            }
        } else if (roll < 0.75) {
            response += `Your ${charClass.name} instincts guide your action. The result is favorable.`;
            const exp = 5 + Math.floor(Math.random() * 10);
            player.gainExperience(exp);
            response += `\n\n⭐ +${exp} XP!`;
        } else {
            response += `The action completes. The world around you shifts subtly in response.`;
            response += `\n\n*You can explore further, search for items, rest to recover, or try something else.*`;
        }
    }
    
    return response;
}

function initiateCombat(location = null) {
    const player = gameState.player;
    const scenario = gameState.scenario;
    
    // Determine difficulty based on player level
    const difficulty = getDifficultyForLevel(player.level);
    
    // Select enemy based on location and difficulty
    let enemyTemplate;
    let enemyPool = [];
    
    // Try location-based first
    if (location && ENEMIES_BY_LOCATION[location] && ENEMIES_BY_LOCATION[location][difficulty]) {
        const locationEnemies = ENEMIES_BY_LOCATION[location][difficulty];
        // Mix of simple names and full templates
        const candidate = locationEnemies[Math.floor(Math.random() * locationEnemies.length)];
        if (typeof candidate === 'string') {
            // Simple string name - create basic template
            enemyTemplate = { name: candidate, intelligence: 2, canSpeak: false };
        } else {
            enemyTemplate = candidate;
        }
    } else {
        // Fallback to main enemy list
        enemyTemplate = ENEMIES[Math.floor(Math.random() * ENEMIES.length)];
    }
    
    // Scale enemy stats with player level and difficulty
    let hpMultiplier = 1;
    let attackMultiplier = 1;
    
    if (difficulty === 'easy') {
        hpMultiplier = 0.8;
        attackMultiplier = 0.9;
    } else if (difficulty === 'hard') {
        hpMultiplier = 1.3;
        attackMultiplier = 1.2;
    }
    
    const enemy = {
        name: enemyTemplate.name,
        hp: Math.floor((50 + (player.level * 20)) * hpMultiplier),
        maxHp: Math.floor((50 + (player.level * 20)) * hpMultiplier),
        attack: Math.floor((8 + (player.level * 2)) * attackMultiplier),
        ac: Math.floor(10 + (player.level) + (difficulty === 'easy' ? -1 : difficulty === 'hard' ? 2 : 0)),  // Armor Class
        exp: Math.floor((30 + (player.level * 15)) * (difficulty === 'easy' ? 0.8 : difficulty === 'hard' ? 1.3 : 1)),
        gold: Math.floor((10 + (player.level * 8)) * (difficulty === 'easy' ? 0.7 : difficulty === 'hard' ? 1.5 : 1)),
        intelligence: enemyTemplate.intelligence || 1,
        canSpeak: enemyTemplate.canSpeak || false,
        personality: enemyTemplate.personality,
        negotiable: enemyTemplate.negotiable || false,
        dialog: enemyTemplate.dialog,
        hasSpokenLowHealth: false,
        difficulty: difficulty,
        stunned: false  // Track stun status
    };
    
    gameState.enemy = enemy;
    gameState.inCombat = true;
    updateQuickActions();
    
    let response = `⚔️ **COMBAT BEGINS!**\n\n`;
    
    // Add contextual flavor based on player's history
    if (gameState.storyContext.enemiesDefeated.length > 5) {
        response += `*Another challenger stands before ${player.name}, ${getPlayerReputation()}...*\n\n`;
    }
    
    // Show difficulty indicator
    const diffEmoji = difficulty === 'easy' ? '🟢' : difficulty === 'medium' ? '🟡' : '🔴';
    response += `${diffEmoji} **Difficulty: ${difficulty.toUpperCase()}**\n\n`;
    
    response += `A **${enemy.name}** appears, blocking your path!\n\n`;
    
    // Intelligent enemies speak on encounter - may reference player's reputation
    if (enemy.canSpeak && enemy.dialog && enemy.dialog.intro) {
        let introLine = enemy.dialog.intro[Math.floor(Math.random() * enemy.dialog.intro.length)];
        
        // Some intelligent enemies may know of the player
        if (gameState.storyContext.enemiesDefeated.length > 7 && Math.random() > 0.5) {
            response += `💬 **${enemy.name}**: "Ah, ${player.name}. I've heard tales of you..."\n\n`;
        }
        
        response += `💬 **${enemy.name}**: "${introLine}"\n\n`;
        if (enemy.negotiable) {
            response += `*(This creature seems intelligent. Perhaps it can be reasoned with?)*\n\n`;
        }
    }
    
    response += `As a ${CLASSES[player.charClass].name}, you ready yourself for battle...\n\n`;
    response += `**Enemy HP:** ${enemy.hp}/${enemy.maxHp}\n`;
    response += `**Enemy AC:** ${enemy.ac} (armor class)\n`;
    response += `**Your HP:** ${player.hp}/${player.maxHp}\n`;
    response += `**Your AC:** ${player.ac}\n\n`;
    response += `*Roll to hit, then roll for damage!*`;
    
    return response;
}

// Dice Roll Functionality
function rollDice(sides) {
    return Math.floor(Math.random() * sides) + 1;
}

function handleDiceRoll(sides) {
    const btn = event.target ? event.target.closest('.dice-btn') : null;
    const diceIcon = btn ? btn.querySelector('.dice-icon') : null;
    
    // Add rolling animation
    if (diceIcon) {
        diceIcon.classList.add('rolling');
    }
    
    // Animate the number changing for realism
    let counter = 0;
    const animationDuration = 800;
    const interval = 50;
    const steps = animationDuration / interval;
    
    const diceValue = document.getElementById('dice-value');
    const diceResult = document.getElementById('dice-result');
    
    if (diceValue) diceValue.textContent = '...';
    if (diceResult) diceResult.style.display = 'block';
    
    const animate = setInterval(() => {
        const tempResult = Math.floor(Math.random() * sides) + 1;
        if (diceValue) diceValue.textContent = tempResult;
        counter++;
        
        if (counter >= steps) {
            clearInterval(animate);
            const finalResult = rollDice(sides);
            if (diceValue) diceValue.textContent = finalResult;
            
            if (diceIcon) {
                diceIcon.classList.remove('rolling');
            }
            
            // Store result if waiting for roll
            if (gameState.waitingForDiceRoll || gameState.waitingForFleeRoll || 
                gameState.waitingForNegotiationRoll || gameState.waitingForTrapRoll) {
                gameState.lastDiceRoll = { sides, result: finalResult };
                setTimeout(() => {
                    if (gameState.waitingForTrapRoll) {
                        resolveTrapRoll(finalResult);
                    } else {
                        resolveCombatWithRoll(finalResult);
                    }
                }, 1000);
            } else {
                addStory(`🎲 You rolled a d${sides}: **${finalResult}**`, 'dice-roll');
            }
        }
    }, interval);
}

function showDicePanel(instructionText, diceType = 20) {
    const dicePanel = document.getElementById('dice-panel');
    const instruction = document.getElementById('dice-instruction');
    
    if (dicePanel) {
        dicePanel.style.display = 'block';
        if (instruction && instructionText) {
            instruction.textContent = instructionText;
        }
        
        // Hide all dice buttons first
        const allDiceButtons = dicePanel.querySelectorAll('.dice-btn');
        allDiceButtons.forEach(btn => btn.style.display = 'none');
        
        // Show only the needed die
        const neededDie = dicePanel.querySelector(`[data-sides=\"${diceType}\"]`);
        if (neededDie) {
            neededDie.style.display = 'flex';
        }
        
        // Hide result from previous roll
        const diceResult = document.getElementById('dice-result');
        if (diceResult) {
            diceResult.style.display = 'none';
        }
        
        // Scroll to dice panel
        setTimeout(() => {
            dicePanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 100);
    }
}

function hideDicePanel() {
    const dicePanel = document.getElementById('dice-panel');
    if (dicePanel) {
        dicePanel.style.display = 'none';
    }
}

// Monster AI - choose what action to take
function chooseMonsterAction(enemy, player) {
    const actions = [];
    const healthPercent = (enemy.hp / (enemy.maxHp || enemy.hp)) * 100;
    
    // Basic attack always available
    actions.push({
        type: 'attack',
        description: 'attacks with deadly intent!',
        weight: 50
    });
    
    // Special abilities based on enemy type/name
    if (enemy.name && enemy.name.toLowerCase().includes('goblin')) {
        actions.push({
            type: 'special',
            description: 'throws a crude bomb!',
            effect: '💣 The bomb explodes near you!',
            damage: Math.floor(Math.random() * 6) + 2,
            weight: 20
        });
        if (healthPercent < 30) {
            actions.push({
                type: 'special',
                description: 'attempts to flee in panic!',
                effect: '🏃 The goblin runs in circles screaming but stays in combat!',
                weight: 30
            });
        }
    } else if (enemy.name && enemy.name.toLowerCase().includes('troll')) {
        actions.push({
            type: 'heal',
            description: 'regenerates with trollish vitality!',
            healAmount: Math.floor(Math.random() * 10) + 5,
            weight: 30
        });
        actions.push({
            type: 'special',
            description: 'attempts a devastating slam!',
            effect: '💥 The ground shakes from the impact!',
            damage: Math.floor(Math.random() * 12) + 5,
            weight: 25
        });
    } else if (enemy.name && enemy.name.toLowerCase().includes('dragon')) {
        actions.push({
            type: 'special',
            description: 'unleashes a breath of fire!',
            effect: '🔥 Flames engulf the area!',
            damage: Math.floor(Math.random() * 20) + 10,
            weight: 40
        });
        actions.push({
            type: 'special',
            description: 'beats its mighty wings!',
            effect: '💨 You\'re knocked back by the powerful gust!',
            damage: Math.floor(Math.random() * 8) + 3,
            weight: 20
        });
    } else if (enemy.name && enemy.name.toLowerCase().includes('wizard|mage|sorcerer')) {
        actions.push({
            type: 'special',
            description: 'casts a magic missile!',
            effect: '⚡ Magical bolts strike you!',
            damage: Math.floor(Math.random() * 10) + 4,
            weight: 35
        });
        actions.push({
            type: 'heal',
            description: 'casts a healing spell!',
            healAmount: Math.floor(Math.random() * 15) + 5,
            weight: 20
        });
    } else if (enemy.name && enemy.name.toLowerCase().includes('undead|skeleton|zombie')) {
        actions.push({
            type: 'special',
            description: 'releases a horrifying wail!',
            effect: '💀 The deathly shriek chills your soul!',
            damage: Math.floor(Math.random() * 8) + 2,
            weight: 25
        });
    } else if (enemy.name && (enemy.name.toLowerCase().includes('beast') || enemy.name.toLowerCase().includes('wolf'))) {
        actions.push({
            type: 'special',
            description: 'lunges with a savage bite!',
            effect: '🦷 Its fangs tear into you!',
            damage: Math.floor(Math.random() * 10) + 4,
            weight: 30
        });
    }
    
    // Generic special attacks for variety
    if (actions.length === 1) {
        actions.push({
            type: 'special',
            description: 'uses a powerful special attack!',
            effect: '💥 The attack is brutal!',
            damage: Math.floor(Math.random() * 10) + 3,
            weight: 25
        });
    }
    
    // Low health - more defensive/desperate
    if (healthPercent < 25 && Math.random() > 0.5) {
        actions.push({
            type: 'special',
            description: 'fights with desperate fury!',
            effect: '😤 The creature attacks with reckless abandon!',
            damage: Math.floor(Math.random() * 15) + 5,
            weight: 40
        });
    }
    
    // Weighted random selection
    const totalWeight = actions.reduce((sum, action) => sum + action.weight, 0);
    let random = Math.random() * totalWeight;
    
    for (const action of actions) {
        random -= action.weight;
        if (random <= 0) {
            return action;
        }
    }
    
    return actions[0];  // Fallback to first action
}

function resolveCombatWithRoll(rollResult) {
    const player = gameState.player;
    const enemy = gameState.enemy;
    
    // Handle flee roll
    if (gameState.waitingForFleeRoll) {
        hideDicePanel();
        gameState.waitingForFleeRoll = false;
        
        let response = `🎲 You rolled: **${rollResult}**\n\n`;
        
        if (rollResult === 20) {
            response += `💫 **PERFECT ESCAPE!** You vanish like smoke, leaving the ${enemy.name} confused!\n\n`;
            response += `You find yourself in a safe location with a moment to catch your breath. Your heart is racing, but you're safe now.`;
            gameState.inCombat = false;
            gameState.enemy = null;
            updateQuickActions();
            updateStats();
        } else if (rollResult >= 15) {
            response += `✨ **Excellent escape!** You swiftly outmaneuver the ${enemy.name}!\n\n`;
            response += `You find good cover and catch your breath safely.`;
            gameState.inCombat = false;
            gameState.enemy = null;
            updateQuickActions();
        } else if (rollResult >= 10) {
            response += `✅ **Successful escape!** You manage to flee from the ${enemy.name}.\n\n`;
            response += `You've escaped but feel a bit winded from the effort.`;
            gameState.inCombat = false;
            gameState.enemy = null;
            updateQuickActions();
        } else if (rollResult >= 5) {
            response += `⚠️ **Narrow escape!** The ${enemy.name} nearly catches you!\n\n`;
            const enemyDamage = Math.floor(enemy.attack * 0.5) + 2;
            player.hp -= enemyDamage;
            response += `🔥 It lands a glancing blow for **${enemyDamage} damage** as you flee!\n\n`;
            response += `**Your HP:** ${player.hp}/${player.maxHp}`;
            gameState.inCombat = false;
            gameState.enemy = null;
            updateQuickActions();
            updateStats();
            checkPlayerDeath();
        } else if (rollResult > 1) {
            response += `❌ **Poor escape attempt!** The ${enemy.name} blocks your path!\n\n`;
            const enemyDamage = Math.floor(enemy.attack * 0.75) + 3;
            player.hp -= enemyDamage;
            response += `🔥 It capitalizes on your mistake, dealing **${enemyDamage} damage**!\n`;
            response += `\n**Your HP:** ${player.hp}/${player.maxHp}\n**Enemy HP:** ${enemy.hp}/${enemy.maxHp}`;
            updateStats();
            checkPlayerDeath();
        } else {
            response += `💀 **CRITICAL FAILURE!** You stumble badly!\n\n`;
            const enemyDamage = enemy.attack + 5;
            player.hp -= enemyDamage;
            response += `🔥 The ${enemy.name} seizes the opportunity for a devastating blow: **${enemyDamage} damage**!\n`;
            response += `\n**Your HP:** ${player.hp}/${player.maxHp}\n**Enemy HP:** ${enemy.hp}/${enemy.maxHp}`;
            updateStats();
            checkPlayerDeath();
        }
        
        addStory(response, 'combat');
        return;
    }
    
    // Handle negotiation roll
    if (gameState.waitingForNegotiationRoll) {
        hideDicePanel();
        gameState.waitingForNegotiationRoll = false;
        
        let response = `🎲 You rolled: **${rollResult}**\n\n`;
        
        if (rollResult === 20) {
            trackMoralChoice('negotiate_success');
            response += `💫 **LEGENDARY PERSUASION!** Your words strike the ${enemy.name}'s very soul!\n\n`;
            response += `The ${enemy.name} is completely won over by your incredible charisma!\n\n`;
            const expBonus = enemy.exp * 2;
            player.gainExperience(expBonus);
            response += `⭐ +${expBonus} experience\n\n`;
            response += `They vow to leave in peace and let you pass safely.`;
            gameState.inCombat = false;
            gameState.enemy = null;
            updateQuickActions();
        } else if (rollResult >= 15) {
            trackMoralChoice('negotiate_success');
            response += `✨ **Excellent persuasion!** The ${enemy.name} is deeply moved!\n\n`;
            response += `📜 The ${enemy.name} shares valuable information about the area and agrees to leave peacefully.\n`;
            const expBonus = Math.floor(enemy.exp * 0.5);
            player.gainExperience(expBonus);
            response += `⭐ +${expBonus} experience\n`;
            gameState.inCombat = false;
            gameState.enemy = null;
            updateQuickActions();
        } else if (rollResult >= 10) {
            trackMoralChoice('negotiate_success');
            response += `✅ **Good negotiation!** The ${enemy.name} agrees to let you pass.\n\n`;
            const bonus = Math.floor(enemy.exp * 0.75);
            player.gainExperience(bonus);
            response += `⭐ You gained ${bonus} experience!\n`;
            gameState.inCombat = false;
            gameState.enemy = null;
            updateQuickActions();
        } else if (rollResult >= 5) {
            response += `⚠️ **Weak argument.** The ${enemy.name} is unimpressed but not hostile.\n\n`;
            response += `💬 **${enemy.name}**: "Your words mean little. Leave now while you can."\n\n`;
            response += `The combat continues, but you've bought a moment to prepare.`;
        } else if (rollResult > 1) {
            response += `❌ **Poor negotiation.** The ${enemy.name} is offended!\n\n`;
            response += `💬 **${enemy.name}**: "You insult me with your weak words!"\n\n`;
            enemy.attack += 3;
            response += `⚠️ The ${enemy.name} is enraged! Attack increased by 3!`;
        } else {
            response += `💀 **CATASTROPHIC FAILURE!** Your words enrage the ${enemy.name}!\n\n`;
            response += `💬 **${enemy.name}**: "You DARE mock me?! DIE!"\n\n`;
            enemy.attack += 5;
            enemy.hp = Math.floor(enemy.hp * 1.2);
            response += `⚠️ The ${enemy.name} enters a murderous fury! Attack +5, HP increased!`;
        }
        
        updateStats();
        addStory(response, 'combat');
        return;
    }
    
    if (!gameState.selectedAttack || !enemy) return;
    
    const attack = gameState.selectedAttack;
    
    hideDicePanel();
    gameState.waitingForDiceRoll = false;
    
    let response = `**${player.name}** unleashes ${attack.name}!\\n\\n`;
    response += `🎲 Attack Roll: **${rollResult}**\\n\\n`;
    
    // Calculate if hit - proper D&D mechanics
    const toHitBonus = Math.floor(player.attack / 3);  // Attack bonus from player stats
    const totalAttackRoll = rollResult + toHitBonus;
    const targetAC = enemy.ac || (10 + Math.floor((enemy.attack || 5) / 3));  // Enemy AC
    
    // Check for hit
    if (attack.autoHit || rollResult === 20 || totalAttackRoll >= targetAC) {
        // Hit!
        let damageMultiplier = 1;
        if (rollResult === 20) {
            response += `💥 **CRITICAL HIT!** Double damage!\\n\\n`;
            damageMultiplier = 2;
        } else if (attack.autoHit) {
            response += `✨ **AUTO-HIT!** Your attack cannot miss!\\n\\n`;
        } else {
            response += `✅ **HIT!** (${totalAttackRoll} vs AC ${targetAC})\\n\\n`;
        }
        
        // NOW roll damage dice
        response += `🎲 Damage Roll: `;
        const dmgResult = rollMultipleDice(
            attack.damageDice[0] * damageMultiplier, 
            attack.damageDice[1], 
            attack.modifier
        );
        
        response += `${attack.damageDice[0] * damageMultiplier}d${attack.damageDice[1]}+${attack.modifier}\\n`;
        response += `Rolled: [${dmgResult.rolls.join(', ')}] = **${dmgResult.total} damage**!\\n\\n`;
        
        enemy.hp -= dmgResult.total;
        
        // Apply special effects
        if (attack.effect === 'stun' && Math.random() > 0.5) {
            enemy.stunned = true;
            response += `😵 **${enemy.name} is stunned!**\\n\\n`;
        }
        if (attack.effectDesc && attack.effectDesc.includes('fire')) {
            response += `🔥 ${attack.effectDesc}\\n\\n`;
        }
        
    } else if (rollResult === 1) {
        response += `💀 **CRITICAL MISS!** Your attack goes horribly wrong!\\n\\n`;
        response += `You stumble and leave yourself open to attack!\\n\\n`;
    } else {
        response += `❌ **MISS!** (${totalAttackRoll} doesn't beat AC ${targetAC})\\n\\n`;
        response += `Your attack fails to penetrate the ${enemy.name}'s defenses!\\n\\n`;
    }
    
    // Check if enemy defeated
    if (enemy.hp <= 0) {
        trackEnemyDefeated(enemy.name);
        response += `🎉 **The ${enemy.name} is defeated!**\\n\\n`;
        response += `💰 +${enemy.gold} gold (looted from corpse)\\n`;
        response += `⭐ +${enemy.exp} experience`;
        
        player.gold += enemy.gold;
        player.gainExperience(enemy.exp);
        gameState.inCombat = false;
        gameState.enemy = null;
        gameState.selectedAttack = null;
        updateQuickActions();
        updateStats();
        addStory(response, 'combat');
        return;
    }
    
    // Monster's turn - with variety and chance to fail
    response += `\\n---\\n\\n`;
    
    // Check if monster is stunned
    if (enemy.stunned) {
        enemy.stunned = false;
        response += `😵 The ${enemy.name} is still dazed and misses its turn!\\n\\n`;
    } else {
        // Monster decides what to do
        const monsterAction = chooseMonsterAction(enemy, player);
        
        if (monsterAction.type === 'attack') {
            // Monster attacks - roll to hit player AC!
            const monsterAttackRoll = Math.floor(Math.random() * 20) + 1;
            const monsterHitBonus = Math.floor((enemy.attack || 5) / 3);
            const monsterTotalRoll = monsterAttackRoll + monsterHitBonus;
            
            response += `🎲 **${enemy.name}** ${monsterAction.description}\\n`;
            response += `Attack Roll: ${monsterAttackRoll} + ${monsterHitBonus} = **${monsterTotalRoll}** vs AC ${player.ac}\\n\\n`;
            
            if (monsterAttackRoll === 20) {
                // Critical hit!
                const damage = Math.floor((enemy.attack || 5) * 1.5) + 5;
                player.hp -= damage;
                response += `💥 **CRITICAL HIT!** The ${enemy.name} deals **${damage} damage**!\\n`;
            } else if (monsterTotalRoll >= player.ac) {
                // Hit!
                const damage = Math.floor(Math.random() * (enemy.attack || 5)) + 3;
                player.hp -= damage;
                response += `🔥 **HIT!** The ${enemy.name} deals **${damage} damage**!\\n`;
            } else if (monsterAttackRoll === 1) {
                // Critical miss!
                response += `💀 **CRITICAL MISS!** The ${enemy.name} stumbles badly!\\n`;
            } else {
                // Miss!
                response += `✅ **MISS!** You dodge the attack!\\n`;
            }
            
        } else if (monsterAction.type === 'special') {
            // Special ability - might have its own roll
            const abilityRoll = Math.floor(Math.random() * 20) + 1;
            response += `⚡ **${enemy.name}** ${monsterAction.description}\\n`;
            
            if (abilityRoll >= 10) {
                response += `${monsterAction.effect}\\n`;
                if (monsterAction.damage) {
                    player.hp -= monsterAction.damage;
                }
            } else {
                response += `❌ But the ${enemy.name} fails to execute it properly!\\n`;
            }
            
        } else if (monsterAction.type === 'heal') {
            response += `💚 **${enemy.name}** ${monsterAction.description}\\n`;
            enemy.hp = Math.min(enemy.maxHp || enemy.hp, enemy.hp + monsterAction.healAmount);
            response += `The ${enemy.name} recovers ${monsterAction.healAmount} HP!\\n`;
        }
    }
    
    response += `\\n**Your HP:** ${player.hp}/${player.maxHp}\\n**Enemy HP:** ${enemy.hp}/${enemy.maxHp}`;
    
    gameState.selectedAttack = null;
    updateStats();
    updateAbilitiesPanel();  // Refresh abilities panel
    updateQuickActions();
    addStory(response, 'combat');
    
    // Check if player died from counterattack
    checkPlayerDeath();
}

function resolveTrapRoll(rollResult) {
    const player = gameState.player;
    
    hideDicePanel();
    gameState.waitingForTrapRoll = false;
    
    let response = `🎲 You rolled: **${rollResult}**\n\n`;
    const baseDamage = gameState.pendingTrapDamage || 15;
    
    if (rollResult === 20) {
        response += `💫 **PERFECT REFLEXES!** You not only avoid the trap, you disarm it completely!\n\n`;
        response += `✨ You find a hidden compartment the trap was protecting!\n`;
        const goldBonus = 30 + Math.floor(Math.random() * 40);
        player.gold += goldBonus;
        response += `💰 Found ${goldBonus} gold!`;
        updateStats();
    } else if (rollResult >= 15) {
        response += `✨ **Excellent dodge!** You gracefully avoid the trap with ease.\n\n`;
        response += `Your awareness impresses even yourself.`;
    } else if (rollResult >= 10) {
        response += `✅ **Successful dodge!** You avoid the trap carefully.`;
    } else if (rollResult >= 5) {
        response += `⚠️ **Partial trigger!** You mostly avoid it but take some damage.\n\n`;
        const damage = Math.floor(baseDamage * 0.5);
        player.hp -= damage;
        response += `💥 The trap deals **${damage} damage**!\n`;
        response += `\n**Your HP:** ${player.hp}/${player.maxHp}`;
        updateStats();
        checkPlayerDeath();
    } else if (rollResult > 1) {
        response += `❌ **Failed!** You trigger the trap!\n\n`;
        player.hp -= baseDamage;
        response += `💥 The trap deals **${baseDamage} damage**!\n`;
        response += `\n**Your HP:** ${player.hp}/${player.maxHp}`;
        updateStats();
        checkPlayerDeath();
    } else {
        response += `💀 **CRITICAL FAILURE!** You trigger the trap in the worst possible way!\n\n`;
        const damage = baseDamage * 2;
        player.hp -= damage;
        response += `💥 The trap deals **${damage} MASSIVE damage**!\n`;
        response += `\n**Your HP:** ${player.hp}/${player.maxHp}`;
        updateStats();
        checkPlayerDeath();
    }
    
    gameState.pendingTrapDamage = null;
    addStory(response, 'narrator');
}

function rollMultipleDice(numDice, sides, modifier = 0) {
    let rolls = [];
    let total = 0;
    for (let i = 0; i < numDice; i++) {
        const roll = rollDice(sides);
        rolls.push(roll);
        total += roll;
    }
    total += modifier;
    return { total, rolls };
}

function rollD20Check(modifier = 0, advantage = false, disadvantage = false) {
    if (advantage && disadvantage) {
        advantage = false;
        disadvantage = false;
    }
    
    let roll1 = rollDice(20);
    let naturalRoll = roll1;
    let rollText = `Rolled ${roll1}`;
    
    if (advantage || disadvantage) {
        let roll2 = rollDice(20);
        if (advantage) {
            naturalRoll = Math.max(roll1, roll2);
            rollText = `Advantage! Rolled ${roll1} and ${roll2}, taking ${naturalRoll}`;
        } else {
            naturalRoll = Math.min(roll1, roll2);
            rollText = `Disadvantage! Rolled ${roll1} and ${roll2}, taking ${naturalRoll}`;
        }
    }
    
    const isCrit = naturalRoll === 20;
    const isFumble = naturalRoll === 1;
    const total = naturalRoll + modifier;
    
    return { total, naturalRoll, isCrit, isFumble, rollText };
}

function getDifficultyForLevel(level) {
    if (level <= 2) return 'easy';
    if (level <= 5) return Math.random() > 0.5 ? 'easy' : 'medium';
    if (level <= 8) return Math.random() > 0.3 ? 'medium' : 'hard';
    if (level <= 12) return Math.random() > 0.7 ? 'hard' : 'medium';
    return Math.random() > 0.5 ? 'hard' : 'medium';
}

function getEnemyDescription(enemy) {
    const descriptions = [
        `snarls menacingly, ready to strike`,
        `circles you warily, looking for an opening`,
        `roars with fury, muscles tensed for battle`,
        `watches you with cold, calculating eyes`,
        `bares its fangs, ready for blood`
    ];
    return descriptions[Math.floor(Math.random() * descriptions.length)];
}

function getDetailedAttackOptions(player, enemy) {
    const options = [];
    const charClass = CLASSES[player.charClass];
    const race = RACES[player.race];
    
    // Unarmed/body part attacks
    options.push({
        name: 'Unarmed Strike',
        category: 'Body',
        description: `Strike with your fists, claws, or natural weapons`,
        damageDice: [1, 4],
        modifier: Math.floor(player.attack / 3),
        advantage: false,
        part: race.name === 'Dragonborn' ? 'claws' : race.name === 'Tiefling' ? 'tail' : 'fists'
    });
    
    // Racial abilities
    if (race.name === 'Dragonborn') {
        options.push({
            name: 'Dragon Breath Weapon',
            category: 'Racial Ability',
            description: `Exhale destructive energy in a devastating blast`,
            damageDice: [2, 6],
            modifier: 0,
            advantage: false,
            special: 'Area attack',
            effectDesc: 'Hits multiple enemies if in a group'
        });
    }
    
    return options;
}

function getAttackOptions(player, enemy) {
    const options = [];
    const charClass = CLASSES[player.charClass];
    const race = RACES[player.race];
    
    // Define weapon damage by type
    const weaponDamage = {
        'Longsword': [1, 8],
        'Shortsword': [1, 6],
        'Greatsword': [2, 6],
        'Rapier': [1, 8],
        'Dagger': [1, 4],
        'Daggers': [1, 4],
        'Mace': [1, 6],
        'Greataxe': [1, 12],
        'Battleaxe': [1, 8],
        'Warhammer': [1, 8],
        'Quarterstaff': [1, 6],
        'Staff': [1, 6],
        'Longbow': [1, 8],
        'Shortbow': [1, 6],
        'Crossbow': [1, 8],
        'Javelin': [1, 6],
        'Spear': [1, 6],
        'Wand': [1, 6],
        'Lute': [1, 4],  // Bard weapon
        'Dragonslayer Sword': [2, 8],  // Special weapons
        'Shield of Ages': [1, 4]  // Shield bash
    };
    
    // Basic unarmed attack
    options.push({
        name: 'Unarmed Strike',
        category: 'Melee',
        damageDice: [1, 4],
        modifier: Math.floor(player.attack / 3),
        description: `Strike with your ${race.name === 'Dragonborn' ? 'claws' : race.name === 'Tiefling' ? 'horned head' : 'fists'}`,
        advantage: false
    });
    
    // Racial special attacks
    if (race.name === 'Dragonborn') {
        options.push({
            name: 'Breath Weapon',
            category: 'Racial Ability',
            damageDice: [2, 6],
            modifier: 0,
            description: 'Exhale destructive draconic energy in a devastating blast',
            advantage: false,
            effectDesc: 'Area effect damage'
        });
    }
    
    // Weapon attacks from inventory - improved detection
    const weaponKeywords = ['Sword', 'Dagger', 'Axe', 'Bow', 'Mace', 'Staff', 'Wand', 
                            'Hammer', 'Spear', 'Javelin', 'Rapier', 'Crossbow', 'Lute',
                            'Quarterstaff', 'Greataxe', 'Shield'];
    
    player.inventory.forEach(item => {
        // Check if item is a weapon
        const isWeapon = weaponKeywords.some(keyword => item.includes(keyword));
        
        if (isWeapon) {
            // Remove quantity markers like "x2" or "x20"
            const weaponName = item.replace(/\sx\d+/g, '').trim();
            
            // Find damage dice for this weapon
            let damageDice = [1, 6]; // Default
            for (const [weaponType, dice] of Object.entries(weaponDamage)) {
                if (weaponName.includes(weaponType)) {
                    damageDice = dice;
                    break;
                }
            }
            
            // Apply racial bonuses
            let bonus = Math.floor(player.attack / 2);
            if (race.name === 'Dwarf' && (weaponName.includes('Axe') || weaponName.includes('Hammer'))) {
                bonus += 2; // Dwarven weapon mastery
            } else if (race.name === 'Elf' && weaponName.includes('Bow')) {
                bonus += 2; // Elven archery
            }
            
            options.push({
                name: `${weaponName} Attack`,
                category: 'Weapon',
                description: `Strike with your ${weaponName.toLowerCase()}, using your trained combat techniques`,
                damageDice: damageDice,
                modifier: bonus,
                advantage: false
            });
        }
    });
    
    // Class-specific abilities and attacks
    if (player.charClass === 'warrior' || player.charClass === 'fighter') {
        options.push({
            name: 'Heavy Strike',
            category: 'Class Ability',
            damageDice: [2, 6],
            modifier: Math.floor(player.attack / 2),
            description: 'Channel all your strength into one devastating blow with your weapon',
            advantage: false,
            effectDesc: 'Maximum power attack'
        });
        options.push({
            name: 'Shield Bash',
            category: 'Class Ability',
            damageDice: [1, 4],
            modifier: Math.floor(player.attack / 3),
            description: 'Slam your shield into the enemy\'s face, potentially stunning them',
            advantage: false,
            effect: 'stun',
            effectDesc: 'May stun the enemy'
        });
    } else if (player.charClass === 'rogue') {
        options.push({
            name: 'Sneak Attack',
            category: 'Class Ability',
            damageDice: [3, 6],
            modifier: Math.floor(player.attack / 2),
            description: 'Strike from the shadows at the enemy\'s vulnerable spots with deadly precision',
            advantage: true,
            effectDesc: 'Advantage on attack roll'
        });
        options.push({
            name: 'Precise Strike',
            category: 'Class Ability',
            damageDice: [1, 8],
            modifier: player.attack,
            description: 'Target weak points in armor - throat, eyes, joints - with surgical accuracy',
            advantage: true,
            effectDesc: 'Advantage on attack roll'
        });
        options.push({
            name: 'Poisoned Blade',
            category: 'Special',
            damageDice: [2, 4],
            modifier: Math.floor(player.attack / 2),
            description: 'Coat your blade with deadly toxin and strike swiftly',
            advantage: false,
            effect: 'poison',
            effectDesc: 'Ongoing poison damage'
        });
    } else if (player.charClass === 'wizard' || player.charClass === 'sorcerer') {
        options.push({
            name: 'Magic Missile',
            category: 'Spell',
            damageDice: [3, 4],
            modifier: 3,
            description: 'Conjure glowing darts of pure arcane energy that unerringly strike your foe',
            advantage: false,
            autoHit: true,
            effectDesc: 'Never misses!'
        });
        options.push({
            name: 'Fire Bolt',
            category: 'Spell',
            damageDice: [2, 10],
            modifier: Math.floor(player.attack / 3),
            description: 'Hurl a mote of searing fire at your enemy, burning flesh and bone',
            advantage: false,
            effectDesc: 'High damage fire spell'
        });
        options.push({
            name: 'Ray of Frost',
            category: 'Spell',
            damageDice: [1, 8],
            modifier: Math.floor(player.attack / 3),
            description: 'Blast of freezing cold that slows and damages the enemy',
            advantage: false,
            effect: 'slow',
            effectDesc: 'Reduces enemy speed'
        });
    } else if (player.charClass === 'cleric' || player.charClass === 'paladin' || player.charClass === 'paladin') {
        options.push({
            name: 'Sacred Flame',
            category: 'Divine Spell',
            damageDice: [2, 8],
            modifier: Math.floor(player.attack / 2),
            description: 'Call down flame-like radiance from the heavens to smite your enemy',
            advantage: false,
            extraVsUndead: true,
            effectDesc: 'Extra damage vs undead'
        });
        options.push({
            name: 'Mace Strike',
            category: 'Weapon',
            damageDice: [1, 8],
            modifier: Math.floor(player.attack / 2),
            description: 'Swing your blessed mace with righteous fury',
            advantage: false,
            effectDesc: 'Blessed weapon'
        });
        options.push({
            name: 'Turn Undead',
            category: 'Divine Ability',
            damageDice: [2, 6],
            modifier: Math.floor(player.attack / 2),
            description: 'Channel divine energy to repel or destroy undead creatures',
            advantage: false,
            extraVsUndead: true,
            effect: 'turn',
            effectDesc: 'May instantly destroy weak undead'
        });
    } else if (player.charClass === 'ranger') {
        options.push({
            name: 'Hunter\'s Mark Shot',
            category: 'Ranger Ability',
            damageDice: [2, 8],
            modifier: Math.floor(player.attack / 2),
            description: 'Mark your prey and strike with deadly accuracy',
            advantage: true,
            effectDesc: 'Advantage + extra damage'
        });
        options.push({
            name: 'Volley',
            category: 'Archery',
            damageDice: [1, 8],
            modifier: player.attack,
            description: 'Fire multiple arrows in rapid succession',
            advantage: false,
            effectDesc: 'Multiple shots'
        });
    } else if (player.charClass === 'barbarian') {
        options.push({
            name: 'Rage Strike',
            category: 'Barbarian Rage',
            damageDice: [2, 12],
            modifier: player.attack,
            description: 'Channel primal fury into a devastating blow that cleaves through armor',
            advantage: true,
            effectDesc: 'Maximum damage while raging'
        });
        options.push({
            name: 'Reckless Attack',
            category: 'Barbarian Ability',
            damageDice: [2, 6],
            modifier: player.attack,
            description: 'Throw caution aside and attack with wild abandon',
            advantage: true,
            effectDesc: 'Advantage but vulnerable to counter'
        });
    } else if (player.charClass === 'warlock') {
        options.push({
            name: 'Eldritch Blast',
            category: 'Warlock Cantrip',
            damageDice: [1, 10],
            modifier: Math.floor(player.attack / 2),
            description: 'Blast of crackling otherworldly energy',
            advantage: false,
            effectDesc: 'Force damage'
        });
        options.push({
            name: 'Hex Strike',
            category: 'Warlock Spell',
            damageDice: [2, 6],
            modifier: player.attack,
            description: 'Curse your foe and strike with dark magic',
            advantage: false,
            effect: 'hex',
            effectDesc: 'Ongoing curse damage'
        });
    } else if (player.charClass === 'monk') {
        options.push({
            name: 'Flurry of Blows',
            category: 'Ki Ability',
            damageDice: [2, 6],
            modifier: Math.floor(player.attack / 2),
            description: 'Strike with lightning-fast successive blows',
            advantage: false,
            effectDesc: 'Multiple rapid strikes'
        });
        options.push({
            name: 'Stunning Strike',
            category: 'Ki Ability',
            damageDice: [1, 8],
            modifier: Math.floor(player.attack / 2),
            description: 'Channel ki energy to stun your opponent',
            advantage: false,
            effect: 'stun',
            effectDesc: 'May stun the enemy'
        });
    } else if (player.charClass === 'druid') {
        options.push({
            name: 'Shillelagh Strike',
            category: 'Nature Spell',
            damageDice: [1, 8],
            modifier: player.attack,
            description: 'Your staff glows with primal magic',
            advantage: false,
            effectDesc: 'Magically enhanced staff'
        });
        options.push({
            name: 'Thorn Whip',
            category: 'Nature Spell',
            damageDice: [1, 6],
            modifier: Math.floor(player.attack / 2),
            description: 'Summon a vine covered in thorns',
            advantage: false,
            effectDesc: 'Pulls enemy closer'
        });
    } else if (player.charClass === 'bard') {
        options.push({
            name: 'Vicious Mockery',
            category: 'Bard Cantrip',
            damageDice: [1, 4],
            modifier: Math.floor(player.attack / 3),
            description: 'Unleash a string of insults laced with subtle enchantments',
            advantage: false,
            effect: 'disadvantage',
            effectDesc: 'Enemy has disadvantage on next attack'
        });
        options.push({
            name: 'Rapier Flourish',
            category: 'Bard Weapon',
            damageDice: [1, 8],
            modifier: player.attack,
            description: 'Strike with grace and style, blade dancing',
            advantage: false,
            effectDesc: 'Stylish attack'
        });
    }
    
    // Always include basic attack as fallback
    if (options.length === 0) {
        options.push({
            name: 'Basic Attack',
            category: 'Melee',
            damageDice: [1, 6],
            modifier: Math.floor(player.attack / 2),
            description: 'A straightforward attack with whatever you have at hand',
            advantage: false
        });
    }
    
    return options;
}

// Example: Use Dice Roll in Gameplay
function handleActionWithDice(action) {
    if (action === 'attack') {
        const roll = rollDice(20);
        if (roll >= 15) {
            return 'You land a critical hit!';
        } else if (roll >= 10) {
            return 'You hit the enemy.';
        } else {
            return 'You miss your attack.';
        }
    }
    return 'Action not recognized.';
}

// UI Functions
function addStory(text, type = 'narrator') {
    const storyContent = gameState.cachedElements?.storyContent || document.getElementById('story-content');
    if (!storyContent) return;
    
    // Limit story entries to prevent DOM bloat (keep last 50 entries)
    const maxEntries = 50;
    while (storyContent.children.length >= maxEntries) {
        const firstChild = storyContent.firstChild;
        // Clean up any event listeners and timers before removing
        if (firstChild) {
            const p = firstChild.querySelector('p');
            if (p && p.skipHandler) {
                p.removeEventListener('click', p.skipHandler);
            }
            if (p && p.animationId) {
                clearTimeout(p.animationId);
            }
        }
        storyContent.removeChild(firstChild);
    }
    
    const entry = document.createElement('div');
    entry.className = `story-entry ${type}`;
    
    const p = document.createElement('p');
    p.className = 'story-text';
    entry.appendChild(p);
    storyContent.appendChild(entry);
    
    // Convert markdown and render text
    const formattedText = text
        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.+?)\*/g, '<em>$1</em>')
        .replace(/\\n/g, '<br>');
    
    // For short, simple text, show instantly; for longer text, skip animation
    if (text.length <= 150 && !text.includes('\\n')) {
        typeText(p, text);
    } else {
        p.innerHTML = formattedText;
    }
    
    // Set up event listener for attack dropdown confirm button if present
    setTimeout(() => {
        const confirmBtn = document.getElementById('confirm-attack-btn');
        if (confirmBtn && !confirmBtn.hasAttribute('data-listener-added')) {
            confirmBtn.setAttribute('data-listener-added', 'true');
            confirmBtn.addEventListener('click', () => {
                const dropdown = document.getElementById('attack-dropdown');
                if (dropdown && dropdown.value !== '') {
                    const attackIndex = parseInt(dropdown.value);
                    if (gameState.currentAttackOptions && gameState.currentAttackOptions[attackIndex]) {
                        const selectedAttack = gameState.currentAttackOptions[attackIndex];
                        gameState.selectedAttack = selectedAttack;
                        gameState.waitingForAttackChoice = false;
                        gameState.waitingForDiceRoll = true;
                        
                        showDicePanel(`Roll a d20 for your ${selectedAttack.name}!`, 20);
                        addStory(`You prepare to use **${selectedAttack.name}**!\n\n${selectedAttack.description}\n\nClick the d20 below to roll!`, 'narrator');
                    }
                } else {
                    addStory('Please select an attack from the dropdown first!', 'narrator');
                }
            });
        }
    }, 100);
    
    // Throttled smooth scroll to bottom
    if (!gameState.scrollPending) {
        gameState.scrollPending = true;
        requestAnimationFrame(() => {
            storyContent.scrollTop = storyContent.scrollHeight;
            gameState.scrollPending = false;
        });
    }
    
    // Store in history (limited size)
    gameState.storyHistory.push({ text, type });
    if (gameState.storyHistory.length > 100) {
        gameState.storyHistory.shift();
    }
}

function typeText(element, text) {
    // For long text, display instantly to prevent lag
    if (text.length > 150) {
        element.innerHTML = text
            .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.+?)\*/g, '<em>$1</em>')
            .replace(/\\n/g, '<br>');
        return;
    }
    
    // Clean up any existing animation to prevent memory leaks
    if (element.animationId) {
        clearTimeout(element.animationId);
        element.animationId = null;
    }
    
    let index = 0;
    element.textContent = '';
    
    function addChar() {
        if (index < text.length) {
            // Add multiple characters at once for better performance
            const chunkSize = Math.min(8, text.length - index);
            element.textContent += text.substr(index, chunkSize);
            index += chunkSize;
            element.animationId = setTimeout(addChar, 8);
        } else {
            element.animationId = null;
            // Apply formatting after animation completes
            element.innerHTML = text
                .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
                .replace(/\*(.+?)\*/g, '<em>$1</em>')
                .replace(/\\n/g, '<br>');
        }
    }
    
    // Allow clicking to skip animation
    const skipHandler = () => {
        if (element.animationId) {
            clearTimeout(element.animationId);
            element.animationId = null;
        }
        element.innerHTML = text
            .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.+?)\*/g, '<em>$1</em>')
            .replace(/\\n/g, '<br>');
        element.removeEventListener('click', skipHandler);
    };
    
    // Remove old handler if exists
    if (element.skipHandler) {
        element.removeEventListener('click', element.skipHandler);
    }
    element.skipHandler = skipHandler;
    element.addEventListener('click', skipHandler);
    
    addChar();
}

function updateStats() {
    const player = gameState.player;
    if (!player) return;
    
    // Prevent multiple simultaneous updates
    if (gameState.pendingStatsUpdate) {
        cancelAnimationFrame(gameState.pendingStatsUpdate);
    }
    
    // Batch DOM updates using requestAnimationFrame for better performance
    gameState.pendingStatsUpdate = requestAnimationFrame(() => {
        const cache = gameState.cachedElements || {};
        
        const charDisplay = cache.charDisplay || document.getElementById('character-display');
        if (charDisplay) {
            const className = player.charClass || 'Adventurer';
            charDisplay.textContent = `${player.name} - Level ${player.level} ${className}`;
        }
        
        const hpBar = cache.hpBar || document.getElementById('hp-bar');
        const hpText = cache.hpText || document.getElementById('hp-text');
        if (hpBar && hpText) {
            const hpPercent = Math.max(0, (player.hp / player.maxHp) * 100);
            hpBar.style.width = `${hpPercent}%`;
            hpText.textContent = `${Math.max(0, player.hp)}/${player.maxHp}`;
            
            // Color-code based on health
            hpBar.style.backgroundColor = hpPercent > 50 ? '#4ade80' : hpPercent > 25 ? '#facc15' : '#ef4444';
        }
        
        if (cache.manaBar && cache.manaText) {
            const energyPercent = (player.energy / player.maxEnergy) * 100;
            cache.manaBar.style.width = `${energyPercent}%`;
            cache.manaText.textContent = `${player.energy}/${player.maxEnergy}`;
        }
        
        if (cache.attackStat) cache.attackStat.textContent = player.attack;
        if (cache.defenseStat) cache.defenseStat.textContent = player.defense;
        if (cache.goldStat) cache.goldStat.textContent = player.gold;
        if (cache.expStat) cache.expStat.textContent = `${player.experience}/${player.expToLevel}`;
        
        gameState.pendingStatsUpdate = null;
    });
}

// Loot Tables - Items drop based on enemy difficulty
const LOOT_TABLES = {
    easy: {
        common: [
            { name: 'Health Potion', weight: 40 },
            { name: 'Bandages', weight: 30 },
            { name: 'Rope', weight: 15 },
            { name: 'Flint & Steel', weight: 10 },
            { name: 'Simple Dagger', weight: 5 }
        ],
        uncommon: [
            { name: 'Leather Armor', weight: 30, bonus: { defense: 1 } },
            { name: 'Iron Shortsword', weight: 25, bonus: { attack: 2 } },
            { name: 'Wooden Shield', weight: 20, bonus: { defense: 2 } },
            { name: 'Mana Potion', weight: 15 },
            { name: 'Lockpick Set', weight: 10 }
        ],
        rare: [
            { name: 'Ring of Minor Protection', weight: 40, bonus: { defense: 2, ac: 1 } },
            { name: 'Steel Longsword', weight: 35, bonus: { attack: 3 } },
            { name: 'Amulet of Health', weight: 25, bonus: { maxHp: 15 } }
        ]
    },
    medium: {
        common: [
            { name: 'Health Potion', weight: 30 },
            { name: 'Super Health Potion', weight: 20 },
            { name: 'Mana Potion', weight: 25 },
            { name: 'Smoke Bombs', weight: 15 },
            { name: 'Holy Water', weight: 10 }
        ],
        uncommon: [
            { name: 'Chainmail Armor', weight: 30, bonus: { defense: 3, ac: 2 } },
            { name: 'Silver Battleaxe', weight: 25, bonus: { attack: 4 } },
            { name: 'Enchanted Bow', weight: 20, bonus: { attack: 3 } },
            { name: 'Boots of Speed', weight: 15, bonus: { defense: 1 } },
            { name: 'Grappling Hook', weight: 10 }
        ],
        rare: [
            { name: 'Flame Tongue Sword', weight: 35, bonus: { attack: 5 } },
            { name: 'Ring of Power', weight: 30, bonus: { attack: 3, energy: 20 } },
            { name: 'Cloak of Protection', weight: 25, bonus: { defense: 3, ac: 2 } },
            { name: 'Mystic Grimoire', weight: 10, bonus: { attack: 2, energy: 30 } }
        ],
        epic: [
            { name: 'Dragon Scale Armor', weight: 50, bonus: { defense: 5, ac: 3 } },
            { name: 'Vorpal Blade', weight: 50, bonus: { attack: 6 } }
        ]
    },
    hard: {
        common: [
            { name: 'Super Health Potion', weight: 40 },
            { name: 'Greater Mana Potion', weight: 30 },
            { name: 'Elixir of Strength', weight: 20 },
            { name: 'Holy Water', weight: 10 }
        ],
        uncommon: [
            { name: 'Plate Armor', weight: 30, bonus: { defense: 4, ac: 3 } },
            { name: 'Warhammer of Striking', weight: 25, bonus: { attack: 5 } },
            { name: 'Shield of the Guardian', weight: 20, bonus: { defense: 4, ac: 2 } },
            { name: 'Boots of Elvenkind', weight: 15, bonus: { defense: 2 } },
            { name: 'Masterwork Thieves Tools', weight: 10 }
        ],
        rare: [
            { name: 'Frostbrand Greatsword', weight: 30, bonus: { attack: 7 } },
            { name: 'Staff of Power', weight: 25, bonus: { attack: 6, energy: 40 } },
            { name: 'Armor of Invulnerability', weight: 20, bonus: { defense: 6, ac: 4 } },
            { name: 'Belt of Giant Strength', weight: 15, bonus: { attack: 5, maxHp: 30 } },
            { name: 'Amulet of the Archmage', weight: 10, bonus: { attack: 4, energy: 50 } }
        ],
        epic: [
            { name: 'Holy Avenger', weight: 30, bonus: { attack: 8, maxHp: 20 } },
            { name: 'Dragon Scale Shield', weight: 25, bonus: { defense: 7, ac: 5 } },
            { name: 'Crown of Command', weight: 20, bonus: { attack: 6, defense: 4 } },
            { name: 'Legendary Dragonslayer Sword', weight: 15, bonus: { attack: 10 } },
            { name: 'Robe of the Archmagi', weight: 10, bonus: { defense: 5, energy: 60, ac: 3 } }
        ],
        legendary: [
            { name: 'Sword of Destiny', weight: 40, bonus: { attack: 12, maxHp: 40 } },
            { name: 'Aegis of Immortality', weight: 35, bonus: { defense: 10, ac: 6, maxHp: 50 } },
            { name: 'Staff of the Magi', weight: 25, bonus: { attack: 10, energy: 100 } }
        ]
    }
};

function rollLoot(difficulty) {
    if (!difficulty || !LOOT_TABLES[difficulty]) {
        difficulty = 'easy';
    }
    
    const lootTable = LOOT_TABLES[difficulty];
    const rarityRoll = Math.random() * 100;
    
    let rarity;
    if (difficulty === 'easy') {
        if (rarityRoll < 60) rarity = 'common';
        else if (rarityRoll < 90) rarity = 'uncommon';
        else rarity = 'rare';
    } else if (difficulty === 'medium') {
        if (rarityRoll < 40) rarity = 'common';
        else if (rarityRoll < 75) rarity = 'uncommon';
        else if (rarityRoll < 95) rarity = 'rare';
        else rarity = 'epic';
    } else { // hard
        if (rarityRoll < 30) rarity = 'common';
        else if (rarityRoll < 60) rarity = 'uncommon';
        else if (rarityRoll < 85) rarity = 'rare';
        else if (rarityRoll < 98) rarity = 'epic';
        else rarity = 'legendary';
    }
    
    const rarityTable = lootTable[rarity];
    if (!rarityTable || rarityTable.length === 0) return null;
    
    // Weighted random selection
    const totalWeight = rarityTable.reduce((sum, item) => sum + item.weight, 0);
    let random = Math.random() * totalWeight;
    
    for (const item of rarityTable) {
        random -= item.weight;
        if (random <= 0) {
            return { ...item, rarity };
        }
    }
    
    return rarityTable[0];
}

function applyItemBonus(player, item) {
    if (!item.bonus) return;
    
    let bonusText = '';
    if (item.bonus.attack) {
        player.attack += item.bonus.attack;
        bonusText += `⚔️ +${item.bonus.attack} Attack `;
    }
    if (item.bonus.defense) {
        player.defense += item.bonus.defense;
        bonusText += `🛡️ +${item.bonus.defense} Defense `;
    }
    if (item.bonus.ac) {
        player.ac += item.bonus.ac;
        bonusText += `🛡️ +${item.bonus.ac} AC `;
    }
    if (item.bonus.maxHp) {
        player.maxHp += item.bonus.maxHp;
        player.hp += item.bonus.maxHp;
        bonusText += `❤️ +${item.bonus.maxHp} Max HP `;
    }
    if (item.bonus.energy) {
        player.maxEnergy += item.bonus.energy;
        player.energy += item.bonus.energy;
        bonusText += `🔮 +${item.bonus.energy} Max Energy `;
    }
    
    return bonusText.trim();
}

function getRarityColor(rarity) {
    const colors = {
        common: '#aaaaaa',
        uncommon: '#4ade80',
        rare: '#3b82f6',
        epic: '#a855f7',
        legendary: '#f59e0b'
    };
    return colors[rarity] || '#aaaaaa';
}

function getRarityEmoji(rarity) {
    const emojis = {
        common: '⚪',
        uncommon: '🟢',
        rare: '🔵',
        epic: '🟣',
        legendary: '🟠'
    };
    return emojis[rarity] || '⚪';
}

// Item database with descriptions and effects
const ITEM_INFO = {
    'Health Potion': { icon: '💚', effect: 'Restores 50 HP', use: true, healing: 50 },
    'Mana Potion': { icon: '💙', effect: 'Restores 50 Energy', use: true, energy: 50 },
    'Super Health Potion': { icon: '💖', effect: 'Restores 100 HP', use: true, healing: 100 },
    'Dragonslayer Sword': { icon: '⚔️', effect: '+5 Attack', use: false },
    'Shield of Ages': { icon: '🛡️', effect: '+3 Defense', use: false },
    'Dragon Scale Amulet': { icon: '🔮', effect: 'Fire Resistance', use: false },
    'Blessed Crossbow': { icon: '🏹', effect: '+4 Attack', use: false },
    'Sacred Lantern': { icon: '🕯️', effect: 'Reveals Hidden', use: false },
    'Holy Water': { icon: '✨', effect: 'Undead Damage', use: false },
    'Protective Charm': { icon: '🧿', effect: '+3 Defense', use: false },
    'Twin Daggers': { icon: '🗡️', effect: '+3 Attack, Stealth', use: false },
    'Lockpick Set': { icon: '🔓', effect: 'Open Locks', use: false },
    'Poison Vials': { icon: '☠️', effect: 'Poison Damage', use: false },
    'Smoke Bombs': { icon: '💨', effect: 'Escape Aid', use: false },
    'Grappling Hook': { icon: '🪝', effect: 'Climbing', use: false },
    'Mystic Grimoire': { icon: '📖', effect: '+2 Spell Power', use: false },
    'Mana Crystals': { icon: '💎', effect: '+20 Max Energy', use: false },
    'Enchanted Robes': { icon: '👘', effect: '+2 Defense', use: false },
    'Staff of Focus': { icon: '🪄', effect: '+3 Magic Attack', use: false },
    'Survival Knife': { icon: '🔪', effect: '+2 Attack', use: false },
    'Makeshift Spear': { icon: '🗡️', effect: '+3 Attack', use: false },
    'Flint & Steel': { icon: '🔥', effect: 'Make Fire', use: false },
    'Rope': { icon: '🪢', effect: 'Climbing/Binding', use: false },
    'Bandages': { icon: '🩹', effect: 'Heal 20 HP', use: true, healing: 20 },
    "Traveler's Map": { icon: '🗺️', effect: 'Navigation Aid', use: false },
    // New loot items
    'Simple Dagger': { icon: '🗡️', effect: '+1 Attack', use: false },
    'Leather Armor': { icon: '🦺', effect: '+1 Defense, +1 AC', use: false },
    'Iron Shortsword': { icon: '⚔️', effect: '+2 Attack', use: false },
    'Wooden Shield': { icon: '🛡️', effect: '+2 Defense', use: false },
    'Ring of Minor Protection': { icon: '💍', effect: '+2 Defense, +1 AC', use: false },
    'Steel Longsword': { icon: '⚔️', effect: '+3 Attack', use: false },
    'Amulet of Health': { icon: '💝', effect: '+15 Max HP', use: false },
    'Chainmail Armor': { icon: '⛓️', effect: '+3 Defense, +2 AC', use: false },
    'Silver Battleaxe': { icon: '🪓', effect: '+4 Attack', use: false },
    'Enchanted Bow': { icon: '🏹', effect: '+3 Attack', use: false },
    'Boots of Speed': { icon: '👢', effect: '+1 Defense', use: false },
    'Greater Mana Potion': { icon: '💎', effect: 'Restores 100 Energy', use: true, energy: 100 },
    'Elixir of Strength': { icon: '🧪', effect: 'Temporary +5 Attack', use: true },
    'Flame Tongue Sword': { icon: '🔥', effect: '+5 Attack (Fire)', use: false },
    'Ring of Power': { icon: '💍', effect: '+3 Attack, +20 Energy', use: false },
    'Cloak of Protection': { icon: '🧥', effect: '+3 Defense, +2 AC', use: false },
    'Dragon Scale Armor': { icon: '🐉', effect: '+5 Defense, +3 AC', use: false },
    'Vorpal Blade': { icon: '⚔️', effect: '+6 Attack (Critical)', use: false },
    'Plate Armor': { icon: '🛡️', effect: '+4 Defense, +3 AC', use: false },
    'Warhammer of Striking': { icon: '🔨', effect: '+5 Attack', use: false },
    'Shield of the Guardian': { icon: '🛡️', effect: '+4 Defense, +2 AC', use: false },
    'Boots of Elvenkind': { icon: '👢', effect: '+2 Defense (Stealth)', use: false },
    'Masterwork Thieves Tools': { icon: '🔧', effect: 'Master Lockpicking', use: false },
    'Frostbrand Greatsword': { icon: '❄️', effect: '+7 Attack (Ice)', use: false },
    'Staff of Power': { icon: '🪄', effect: '+6 Attack, +40 Energy', use: false },
    'Armor of Invulnerability': { icon: '🛡️', effect: '+6 Defense, +4 AC', use: false },
    'Belt of Giant Strength': { icon: '💪', effect: '+5 Attack, +30 HP', use: false },
    'Amulet of the Archmage': { icon: '🔮', effect: '+4 Attack, +50 Energy', use: false },
    'Holy Avenger': { icon: '✨', effect: '+8 Attack, +20 HP', use: false },
    'Dragon Scale Shield': { icon: '🐉', effect: '+7 Defense, +5 AC', use: false },
    'Crown of Command': { icon: '👑', effect: '+6 Attack, +4 Defense', use: false },
    'Legendary Dragonslayer Sword': { icon: '⚔️', effect: '+10 Attack', use: false },
    'Robe of the Archmagi': { icon: '🧙', effect: '+5 Defense, +60 Energy', use: false },
    'Sword of Destiny': { icon: '⚡', effect: '+12 Attack, +40 HP', use: false },
    'Aegis of Immortality': { icon: '🛡️', effect: '+10 Defense, +6 AC, +50 HP', use: false },
    'Staff of the Magi': { icon: '🪄', effect: '+10 Attack, +100 Energy', use: false }
};

function getItemInfo(itemName) {
    // Check exact match first
    if (ITEM_INFO[itemName]) return ITEM_INFO[itemName];
    
    // Check partial matches
    for (const [key, value] of Object.entries(ITEM_INFO)) {
        if (itemName.includes(key) || key.includes(itemName)) {
            return value;
        }
    }
    
    // Default for unknown items
    return { icon: '📦', effect: 'Special Item', use: false };
}

function updateInventoryDisplay() {
    const list = document.getElementById('inventory-quick-list');
    if (!list || !gameState.player) return;
    
    list.innerHTML = '';
    
    if (gameState.player.inventory.length === 0) {
        list.innerHTML = '<p style="color: #888; font-size: 0.9em; text-align: center; padding: 10px;">Empty Inventory</p>';
        return;
    }
    
    gameState.player.inventory.forEach((item, index) => {
        const itemInfo = getItemInfo(item);
        
        const div = document.createElement('div');
        div.className = 'inventory-quick-item';
        div.style.cssText = 'padding: 10px; margin: 5px 0; background: rgba(212, 175, 55, 0.1); border: 1px solid #d4af37; border-radius: 5px; cursor: pointer; transition: all 0.2s;';
        div.onmouseover = () => { div.style.background = 'rgba(212, 175, 55, 0.2)'; };
        div.onmouseout = () => { div.style.background = 'rgba(212, 175, 55, 0.1)'; };
        
        div.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <div style="flex: 1;">
                    <div style="color: #d4af37; font-weight: bold; font-size: 14px;">
                        ${itemInfo.icon} ${item}
                    </div>
                    <div style="color: #aaa; font-size: 12px; margin-top: 3px;">
                        ${itemInfo.effect}
                    </div>
                </div>
                ${itemInfo.use ? '<div style="color: #4ade80; font-size: 12px; font-weight: bold;">USE</div>' : ''}
            </div>
        `;
        
        div.onclick = () => {
            if (itemInfo.use) {
                if (itemInfo.healing) {
                    const healed = gameState.player.heal(itemInfo.healing);
                    addStory(`${itemInfo.icon} You use ${item}! Restored ${healed} HP.`, 'narrator');
                    gameState.player.inventory.splice(index, 1);
                    updateInventoryDisplay();
                    updateStats();
                } else if (itemInfo.energy) {
                    const restored = Math.min(itemInfo.energy, gameState.player.maxEnergy - gameState.player.energy);
                    gameState.player.energy = Math.min(gameState.player.maxEnergy, gameState.player.energy + itemInfo.energy);
                    addStory(`${itemInfo.icon} You use ${item}! Restored ${restored} Energy.`, 'narrator');
                    gameState.player.inventory.splice(index, 1);
                    updateInventoryDisplay();
                    updateStats();
                }
            } else {
                addStory(`${itemInfo.icon} **${item}**: ${itemInfo.effect}\n\nThis item provides passive benefits.`, 'narrator');
            }
        };
        list.appendChild(div);
    });
}

function updateAbilitiesPanel() {
    const abilitiesPanel = document.getElementById('abilities-panel');
    const abilityGrid = document.getElementById('ability-grid');
    const collapseBtn = document.getElementById('abilities-collapse-btn');
    
    if (!abilitiesPanel || !abilityGrid || !gameState.player) return;
    
    // Show the panel
    abilitiesPanel.style.display = 'block';
    abilityGrid.innerHTML = '';
    
    // Setup collapse functionality (only once)
    if (!collapseBtn.onclick) {
        collapseBtn.onclick = () => {
            const isCollapsed = abilityGrid.style.display === 'none';
            abilityGrid.style.display = isCollapsed ? 'block' : 'none';
            collapseBtn.textContent = isCollapsed ? '▲' : '▼';
        };
    }
    
    // Get all attack options
    const attackOptions = getAttackOptions(gameState.player, gameState.enemy || {});
    
    // Add title
    const title = document.createElement('h4');
    title.style.cssText = 'color: #64b5f6; margin-bottom: 10px; font-size: 16px; text-shadow: 0 0 10px rgba(100, 181, 246, 0.5);';
    title.textContent = '⚔️ Select Your Attack:';
    abilityGrid.appendChild(title);
    
    // Create dropdown container
    const dropdownContainer = document.createElement('div');
    dropdownContainer.style.cssText = 'margin: 10px 0;';
    
    const dropdown = document.createElement('select');
    dropdown.id = 'abilities-dropdown';
    dropdown.className = 'abilities-dropdown';
    dropdown.style.cssText = 'width: 100%; padding: 14px; font-size: 14px; background: rgba(22, 36, 71, 0.9); color: #64b5f6; border: 2px solid #64b5f6; border-radius: 10px; cursor: pointer; font-weight: 500; box-shadow: 0 4px 15px rgba(100, 181, 246, 0.3);';
    
    const defaultOption = document.createElement('option');
    defaultOption.value = '';
    defaultOption.textContent = '-- Select Attack/Ability --';
    dropdown.appendChild(defaultOption);
    
    attackOptions.forEach((ability, index) => {
        const option = document.createElement('option');
        option.value = index;
        const damageInfo = `${ability.damageDice[0]}d${ability.damageDice[1]}+${ability.modifier}`;
        const special = ability.advantage ? ' ✨' : ability.autoHit ? ' ✨' : ability.effectDesc ? ' ⚡' : '';
        option.textContent = `${ability.name} [${damageInfo}]${special}`;
        dropdown.appendChild(option);
    });
    
    const confirmBtn = document.createElement('button');
    confirmBtn.id = 'abilities-confirm-btn';
    confirmBtn.className = 'confirm-attack-btn';
    confirmBtn.textContent = '⚔️ Use Selected Attack';
    confirmBtn.style.cssText = 'width: 100%; padding: 14px; font-size: 16px; background: linear-gradient(135deg, #64b5f6, #4dd0e1); color: #0a0e27; border: none; border-radius: 10px; cursor: pointer; font-weight: bold; margin-top: 10px; box-shadow: 0 4px 15px rgba(100, 181, 246, 0.4); transition: all 0.3s ease;';
    
    confirmBtn.onclick = () => {
        if (gameState.inCombat && gameState.enemy) {
            const selectedIndex = dropdown.value;
            if (selectedIndex !== '') {
                const ability = attackOptions[parseInt(selectedIndex)];
                gameState.selectedAttack = ability;
                gameState.waitingForDiceRoll = true;
                gameState.waitingForAttackChoice = false;
                showDicePanel(`Roll a d20 for your ${ability.name}!`, 20);
                addStory(`You prepare to use **${ability.name}**!\n\n${ability.description}`, 'narrator');
            } else {
                addStory('Please select an attack from the dropdown first!', 'narrator');
            }
        } else {
            addStory('You can only use abilities in combat!', 'narrator');
        }
    };
    
    dropdownContainer.appendChild(dropdown);
    dropdownContainer.appendChild(confirmBtn);
    abilityGrid.appendChild(dropdownContainer);
    
    // Add description area that updates when selection changes
    const descriptionDiv = document.createElement('div');
    descriptionDiv.id = 'ability-description';
    descriptionDiv.style.cssText = 'margin-top: 15px; padding: 18px; background: rgba(100, 181, 246, 0.12); border: 1px solid #64b5f6; border-radius: 10px; min-height: 80px; line-height: 1.6; word-wrap: break-word; overflow-wrap: break-word; box-shadow: 0 2px 10px rgba(100, 181, 246, 0.2);';
    descriptionDiv.innerHTML = '<p style="color: #e8dcc4; font-style: italic; margin: 0;">Select an attack to see full details...</p>';
    
    dropdown.addEventListener('change', () => {
        if (dropdown.value !== '') {
            const ability = attackOptions[parseInt(dropdown.value)];
            let details = `<div style="line-height: 1.8;">`;
            details += `<strong style="color: #64b5f6; font-size: 18px; text-shadow: 0 0 10px rgba(100, 181, 246, 0.5);">${ability.name}</strong><br><br>`;
            details += `<span style="color: #e8dcc4; display: block; margin-bottom: 12px;">${ability.description}</span>`;
            details += `<span style="color: #4ade80; font-weight: bold; display: block; margin-top: 10px;">🎲 Damage: ${ability.damageDice[0]}d${ability.damageDice[1]}+${ability.modifier}</span>`;
            if (ability.advantage) details += '<br><span style="color: #81c7d4; display: block;">✨ Advantage on attack roll</span>';
            if (ability.autoHit) details += '<br><span style="color: #81c7d4; display: block;">✨ Never misses!</span>';
            if (ability.effectDesc) details += `<br><span style="color: #a78bfa; display: block;">⚡ ${ability.effectDesc}</span>`;
            details += `</div>`;
            descriptionDiv.innerHTML = details;
        } else {
            descriptionDiv.innerHTML = '<p style="color: #e8e8e8; font-style: italic;">Select an attack to see details...</p>';
        }
    });
    
    abilityGrid.appendChild(descriptionDiv);
}

function updateQuickActions() {
    const quickActions = document.getElementById('quick-actions');
    if (!quickActions) return;
    
    quickActions.innerHTML = '';
    
    let actions;
    
    if (gameState.inCombat) {
        // Combat actions - always varied
        actions = ['⚔️ Attack', '🛡️ Defend', '🎒 Use potion'];
        
        // Add class-specific combat abilities from the player's ability list
        const player = gameState.player;
        if (player && player.abilities && player.abilities.length > 0) {
            // Add up to 2 abilities from the player's actual ability list
            const abilitiesToShow = player.abilities.slice(0, 2);
            abilitiesToShow.forEach(ability => {
                actions.push(`✨ ${ability}`);
            });
        }
        
        // Add negotiation option if enemy is intelligent and negotiable
        if (gameState.enemy && gameState.enemy.canSpeak && gameState.enemy.negotiable) {
            actions.push('💬 Negotiate');
        }
        
        // Always allow flee option in combat
        actions.push('🏃 Flee');
    } else {
        // Exploration actions - randomized each time to prevent repetition
        const player = gameState.player;
        const allActions = [
            '🗺️ Move forward',
            '🔍 Search area', 
            '👀 Look around',
            '🚶 Explore carefully',
            '🏃 Press onward',
            '🧭 Navigate terrain',
            '💤 Rest',
            '🎒 Check inventory',
            '🗨️ Call out'
        ];
        
        // Add player's actual abilities for out-of-combat use
        if (player && player.abilities && player.abilities.length > 0) {
            player.abilities.slice(0, 2).forEach(ability => {
                allActions.push(`✨ Use ${ability}`);
            });
        }
        
        // Add class-specific exploration actions
        if (player) {
            if (player.charClass === 'rogue') {
                allActions.push('🔓 Check for traps', '👥 Scout ahead', '🤫 Move stealthily');
            } else if (player.charClass === 'wizard' || player.charClass === 'sorcerer') {
                allActions.push('📖 Study surroundings', '🔮 Detect auras');
            } else if (player.charClass === 'cleric' || player.charClass === 'paladin') {
                allActions.push('🙏 Detect evil', '⚕️ Bless area');
            } else if (player.charClass === 'ranger' || player.charClass === 'druid') {
                allActions.push('🌿 Track', '🦅 Survey wildlife');
            } else if (player.charClass === 'barbarian') {
                allActions.push('👊 Smash obstacle', '💪 Test strength');
            }
        }
        
        // Randomly select 5-6 varied actions
        actions = [];
        const shuffled = allActions.sort(() => Math.random() - 0.5);
        actions = shuffled.slice(0, Math.min(6, shuffled.length));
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

function checkPlayerDeath() {
    const player = gameState.player;
    if (!player) return;
    
    if (player.hp <= 0) {
        player.hp = 0;
        updateStats();
        
        // Show dramatic death message
        let deathMessage = `\n\n💀 **${player.name} HAS FALLEN** 💀\n\n`;
        deathMessage += `Your vision fades to black...\n\n`;
        deathMessage += `The adventure ends here.\n\n`;
        deathMessage += `**Final Statistics:**\n`;
        deathMessage += `Level: ${player.level}\n`;
        deathMessage += `Enemies Defeated: ${gameState.storyContext.enemiesDefeated.length}\n`;
        deathMessage += `Gold Earned: ${player.gold}\n`;
        deathMessage += `Experience Gained: ${player.experience}\n\n`;
        deathMessage += `*Returning to home screen in 5 seconds...*`;
        
        addStory(deathMessage, 'game-over');
        
        // Return to home screen after 5 seconds
        setTimeout(() => {
            gameOver();
        }, 5000);
        
        return true;
    }
    return false;
}

function gameOver() {
    // Clean up game state
    cleanupGameState();
    
    // Hide game screen and show main selection
    showScreen('main-selection');
    
    // Clear story content for next game
    const storyContent = document.getElementById('story-content');
    if (storyContent) {
        storyContent.innerHTML = '';
    }
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Game Actions
// Game State
let selectedRace = null;
let selectedClass = null;
let characterName = '';

// Initialize Character Creation
function initializeCharacterCreation() {
    console.log('🎮 Initializing character creation...');
    console.log('RACES available:', typeof RACES, RACES ? Object.keys(RACES).length : 'undefined');
    console.log('CLASSES available:', typeof CLASSES, CLASSES ? Object.keys(CLASSES).length : 'undefined');
    
    const raceSelection = document.getElementById('race-selection');
    const classSelection = document.getElementById('class-selection');
    
    console.log('Race selection element:', raceSelection);
    console.log('Class selection element:', classSelection);
    
    if (!raceSelection || !classSelection) {
        console.error('❌ Race or class selection elements not found!');
        return;
    }
    
    // Populate races
    console.log('📜 Populating races...');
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
    console.log('✅ Races populated:', Object.keys(RACES).length, 'races');
    
    // Populate classes
    console.log('⚔️ Populating classes...');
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
    console.log('✅ Classes populated:', Object.keys(CLASSES).length, 'classes');
    console.log('🎉 Character creation initialization complete!');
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
        
        // Enable adventure selection - MUST enable before adding event listeners
        const adventureSection = document.getElementById('adventure-section');
        if (adventureSection) {
            // Force enable the section
            adventureSection.style.opacity = '1';
            adventureSection.style.pointerEvents = 'auto';
            adventureSection.style.display = 'block';
            
            const hint = adventureSection.querySelector('.selection-hint');
            if (hint) {
                hint.textContent = 'Your character is ready! Choose your adventure below:';
                hint.style.color = '#4ade80';
            }
            
            // Force enable all adventure buttons with direct click handlers
            const buttons = adventureSection.querySelectorAll('.select-scenario-btn');
            buttons.forEach((btn, index) => {
                // Remove any existing listeners
                const newBtn = btn.cloneNode(true);
                btn.parentNode.replaceChild(newBtn, btn);
                
                // Add fresh click handler
                newBtn.style.pointerEvents = 'auto';
                newBtn.style.cursor = 'pointer';
                newBtn.style.opacity = '1';
                newBtn.onclick = function(e) {
                    e.preventDefault();
                    e.stopPropagation();
                    const scenario = this.getAttribute('data-scenario');
                    console.log('Adventure clicked:', scenario);
                    startGame(scenario);
                };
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
    
    // Initialize story context for this scenario
    gameState.storyContext.scenarioKey = scenarioKey;
    gameState.storyContext.location = scenarioKey;
    gameState.storyContext.currentChapter = 1;
    gameState.storyContext.chapterProgress = 0;
    gameState.storyContext.visitedEvents = [];
    gameState.storyContext.mainQuestStage = 'beginning';
    gameState.narrativeState.usedEnvironments = [];
    gameState.narrativeState.usedDiscoveries = [];
    
    showScreen('game-screen');
    document.getElementById('story-title').textContent = scenario.title;
    
    updateStats();
    updateInventoryDisplay();
    updateQuickActions();
    
    // Clear any previous story content
    const storyContainer = document.getElementById('story-container');
    if (storyContainer) {
        storyContainer.innerHTML = '';
    }
    
    // Epic intro sequence
    addStory(`📖 **${scenario.title}**`, 'narrator');
    
    setTimeout(() => {
        // Character introduction
        const raceData = RACES[selectedRace];
        const classData = CLASSES[selectedClass];
        let characterIntro = `\n🎭 **Your Character:**\n\n`;
        characterIntro += `You are **${characterName}**, a ${raceData.name} ${classData.name}.\n\n`;
        
        // Race flavor
        if (raceData.description) {
            characterIntro += `*${raceData.description.split('.')[0]}.*\n\n`;
        }
        
        // Starting equipment mention
        if (classData.startingEquipment && classData.startingEquipment.length > 0) {
            characterIntro += `You carry: ${classData.startingEquipment.slice(0, 3).join(', ')}.\n`;
        }
        
        // Starting abilities
        if (classData.abilities && classData.abilities.length > 0) {
            characterIntro += `Your training grants you: ${classData.abilities.slice(0, 3).join(', ')}.\n`;
        }
        
        addStory(characterIntro, 'narrator');
    }, 500);
    
    // Show abilities panel after a brief delay to ensure everything is loaded
    setTimeout(() => {
        updateAbilitiesPanel();  // Show abilities panel at game start
    }, 800);
    
    // Main scenario intro
    setTimeout(() => {
        addStory(scenario.intro, 'narrator');
    }, 1500);
    
    // Introduce starting town if available - with richer presentation
    const startingTown = STARTING_TOWNS[scenarioKey];
    
    if (startingTown) {
        setTimeout(() => {
            let townIntro = `\n\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
            townIntro += `📍 **You arrive at ${startingTown.name}**\n`;
            townIntro += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;
            townIntro += `${startingTown.description}\n\n`;
            townIntro += `*${startingTown.atmosphere}*\n\n`;
            
            townIntro += `**🏛️ Places to Visit:**\n`;
            startingTown.locations.forEach(loc => {
                townIntro += `  • ${loc}\n`;
            });
            
            if (startingTown.shops && startingTown.shops.length > 0) {
                townIntro += `\n**🛒 Shops:**\n`;
                startingTown.shops.forEach(shop => {
                    townIntro += `  • ${shop}\n`;
                });
            }
            
            if (startingTown.npcs && startingTown.npcs.length > 0) {
                townIntro += `\n**👥 Notable People:**\n`;
                startingTown.npcs.forEach(npcKey => {
                    const npc = NPCS_DATABASE[npcKey];
                    if (npc) {
                        townIntro += `  • ${npc.name} - ${npc.occupation}\n`;
                    }
                });
            }
            
            townIntro += `\n📌 **Rumors & Hooks:**\n${startingTown.hooks}`;
            townIntro += `\n\n*What would you like to do?*`;
            
            addStory(townIntro, 'narrator');
        }, 4000);
    }
    
    // Set up quick actions after intro
    setTimeout(() => {
        const actions = document.getElementById('quick-actions');
        actions.innerHTML = '';
        
        // Add scenario-specific actions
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
        
        // Add town-specific actions if in town
        if (startingTown) {
            const exploreBtn = document.createElement('button');
            exploreBtn.className = 'quick-action-btn';
            exploreBtn.textContent = 'Explore the town';
            exploreBtn.onclick = () => {
                document.getElementById('player-input').value = 'explore town';
                submitAction();
            };
            actions.appendChild(exploreBtn);
        }
    }, startingTown ? 5500 : 2500);
}

// Function to encounter an NPC
function encounterNPC(npcKey) {
    const npc = NPCS_DATABASE[npcKey];
    if (!npc) return 'You search for someone to talk to, but find no one.';
    
    let response = `\n\n👤 **${npc.name}** (${npc.race} ${npc.occupation})\n\n`;
    response += `💬 ${npc.dialog.greeting}\n\n`;
    
    // Track NPC encounter
    if (!gameState.storyContext.npcsMetList.includes(npcKey)) {
        gameState.storyContext.npcsMetList.push(npcKey);
        response += `*You've met ${npc.name}. They seem ${npc.emotion}.*\n\n`;
    }
    
    // Add contextual dialog options
    response += `**You can:**\n`;
    response += `• Ask for help\n`;
    response += `• Learn their story\n`;
    if (npc.canTrade) response += `• Trade items\n`;
    if (npc.canJoin) response += `• Ask them to join you\n`;
    response += `• Say goodbye\n`;
    
    return response;
}

// Function to get NPC help/information
function getNPCHelp(npcKey) {
    const npc = NPCS_DATABASE[npcKey];
    if (!npc) return 'No one is around to help.';
    
    let response = `\n\n${npc.name}: "${npc.dialog.helpful}"\n\n`;
    
    // Add backstory hint
    if (Math.random() > 0.5 && npc.backstory) {
        response += `*${npc.name} looks distant for a moment* "${npc.backstory.split('.')[0]}..."\n\n`;
    }
    
    // Hidden motives might reveal themselves
    if (npc.motivation === 'ulterior_motives' && Math.random() > 0.7) {
        response += `*You notice ${npc.name} seems to be hiding something...*\n\n`;
        gameState.storyContext.moralityScore -= 1;
    }
    
    return response;
}

let isProcessingAction = false;

function submitAction() {
    const input = gameState.cachedElements?.playerInput || document.getElementById('player-input');
    const action = input.value.trim();
    
    // Prevent double-submission and empty actions
    if (!action || isProcessingAction) return;
    
    isProcessingAction = true;
    addStory(`> ${action}`, 'player-action');
    input.value = '';
    input.disabled = true;
    
    // Use requestAnimationFrame for smoother UI updates
    requestAnimationFrame(() => {
        setTimeout(() => {
            const response = generateResponse(action);
            addStory(response, gameState.inCombat ? 'combat' : 'narrator');
            
            // Always refresh quick actions after processing player input
            requestAnimationFrame(() => {
                updateQuickActions();
                input.disabled = false;
                input.focus();
                isProcessingAction = false;
            });
        }, 300);
    });
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    // Cache frequently accessed DOM elements
    gameState.cachedElements = {
        storyContent: document.getElementById('story-content'),
        playerInput: document.getElementById('player-input'),
        quickActions: document.getElementById('quick-actions'),
        charDisplay: document.getElementById('character-display'),
        hpBar: document.getElementById('hp-bar'),
        hpText: document.getElementById('hp-text'),
        manaBar: document.getElementById('mana-bar'),
        manaText: document.getElementById('mana-text'),
        attackStat: document.getElementById('attack-stat'),
        defenseStat: document.getElementById('defense-stat'),
        goldStat: document.getElementById('gold-stat'),
        expStat: document.getElementById('exp-stat')
    };
    
    // Initialize character creation
    initializeCharacterCreation();
    
    // Character name input listener
    const nameInput = document.getElementById('character-name-input');
    if (nameInput) {
        nameInput.addEventListener('input', updateCharacterPreview);
    }
    
    // Dice rolling buttons
    document.querySelectorAll('.dice-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const sides = parseInt(this.dataset.sides);
            handleDiceRoll(sides);
        });
    });
    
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
    
    // Use event delegation for exit button to ensure it works
    document.body.addEventListener('click', (e) => {
        if (e.target && e.target.id === 'exit-adventure-btn') {
            e.preventDefault();
            e.stopPropagation();
            if (confirm('Are you sure you want to exit this adventure? Your progress will be lost.')) {
                cleanupGameState();
                window.location.reload();
            }
        }
    });
    
    const closeStatsBtn = document.getElementById('close-stats');
    if (closeStatsBtn) {
        closeStatsBtn.addEventListener('click', () => {
            document.getElementById('stats-sidebar').classList.add('hidden');
        });
    }
    
    const restartBtn = document.getElementById('restart-btn');
    if (restartBtn) {
        restartBtn.addEventListener('click', () => {
            cleanupGameState();
            location.reload();
        });
    }
});
