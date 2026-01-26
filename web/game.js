// ==================== AI DUNGEON-STYLE D&D GAME ====================
// Epic Adventures - Interactive Storytelling Game
// ==================== ABILITY DESCRIPTIONS DATABASE ====================
// ==================== DUNGEON MASTER RIDDLES DATABASE ====================
const SCENARIO_RIDDLES = {
    'dragon-quest': [
        { riddle: "🎭 *The Dungeon Master's eyes gleam mysteriously...*\n\n\"Seeker of the wyrm, heed my cryptic words:\n\nWings of shadow, heart of flame,\nIn ancient halls it stakes its claim.\nSeek the place where mountains weep,\nWhere forgotten treasures sleep.\nThe answer lies not in the sky,\nBut where the earth and fire lie.\"\n\n*He fades into the shadows, leaving only echoes...*", hint: 'The dragon lairs in a volcanic mountain' },
        { riddle: "🎭 *A whisper echoes in your mind...*\n\n\"Listen well, brave wanderer:\n\nThree there are who know the way,\nOne who fights, one who prays, one led astray.\nThe warrior bears a broken blade,\nThe priest keeps secrets in the shade,\nThe lost one wanders without aim,\nSpeak to all to win this game.\"\n\n*The voice fades like morning mist...*", hint: 'Talk to the soldier, the priest, and the beggar in town' },
        { riddle: "🎭 *Strange symbols appear in the air before you...*\n\n\"Mysteries unfold for those who see:\n\nWhen scales meet steel, you must not flee,\nFor courage alone won't set you free.\nThe beast fears that which burns within,\nThe holy light beneath your skin.\nSeek the blessing, find the shrine,\nAnd make its power truly thine.\"\n\n*The symbols dissolve like smoke...*", hint: 'Get a divine blessing before fighting the dragon' },
        { riddle: "🎭 *The Dungeon Master appears in spectral form...*\n\n\"Foolish hero, hear this well:\n\nGold and glory cast their spell,\nBut greed will lead you down to hell.\nThe wyrm protects what's not its own,\nA treasure stolen, seeds were sown.\nReturn what's taken, right the wrong,\nAnd you'll become a hero's song.\"\n\n*He vanishes with a knowing smile...*", hint: 'The dragon is guarding stolen treasure - returning it may avoid battle' }
    ],
    'lost-city': [
        { riddle: "🎭 *Ancient words echo from stone walls...*\n\n\"Explorer of forgotten lands, attend:\n\nBeneath the sand where serpents crawl,\nLies entrance to the sacred hall.\nThree pillars mark the hidden door,\nSun, Moon, and Star - nothing more.\nTouch them not in light of day,\nOr cursed you'll be and lose your way.\"\n\n*The echo fades into silence...*", hint: 'Enter the ruins at night, touch the pillars in order' },
        { riddle: "🎭 *A sandstorm swirls, forming words...*\n\n\"Seeker of truth in ancient stone:\n\nThe guardians sleep but are not gone,\nAwaken them and you'll wish you'd run.\nBut those who tread with quiet feet,\nAnd speak the tongue of desert heat,\nShall pass through halls without a fight,\nAnd claim the secrets of the night.\"\n\n*The sand settles, the message gone...*", hint: 'Sneak past the guardians or speak the ancient language' },
        { riddle: "🎭 *Hieroglyphs glow with ethereal light...*\n\n\"Unravel this, brave archaeologist:\n\nFour chambers hold four keys of power,\nIn each you'll face your darkest hour.\nThe first tests strength, the second wit,\nThe third tests faith when hope is split,\nThe fourth shows truth you dare not see,\nComplete them all and you'll be free.\"\n\n*The glyphs darken and crumble away...*", hint: 'Four trials await in the city - each tests a different ability' },
        { riddle: "🎭 *Water from a dried fountain whispers...*\n\n\"Knowledge seeker, hear my plea:\n\nThe pharaoh's curse is no mere myth,\nIt binds his spirit with an oath.\nTo break the chains and set him free,\nYou must restore what used to be.\nThe sacred pool, now dry and bare,\nMust flow again with water clear.\"\n\n*The whisper stops, the fountain silent...*", hint: 'Restore the sacred pool to break the curse' }
    ],
    'plague-village': [
        { riddle: "🎭 *Fevered visions cloud your sight...*\n\n\"Healer of the afflicted, know:\n\nThe sickness spreads from root below,\nNot air, not touch, but waters flow.\nFind the well where children play,\nThere lies the source of this decay.\nPurge the rot from deep within,\nAnd cleansing light shall soon begin.\"\n\n*The vision clears, leaving dread...*", hint: 'The plague comes from the village well' },
        { riddle: "🎭 *A crow speaks with human voice...*\n\n\"Medicine won't save them all:\n\nThe witch they burned in village square,\nHer dying curse still lingers there.\nHer bones lie scattered, marked with shame,\nGather them and clear her name.\nOnly then will death's grip cease,\nAnd tortured souls find lasting peace.\"\n\n*The crow flies off, cackling...*", hint: 'Gather the witch\'s bones and give her proper burial' },
        { riddle: "🎭 *The sick murmur in fevered sleep...*\n\n\"Champion of mercy, understand:\n\nThree herbs grow in cursed land,\nMoonflower pale, Nightshade dark, and Serpent's Hand.\nMix them wrong and death you'll sow,\nMix them right and life will flow.\nIn moonlight gather, sunlight grind,\nAnd starlight stir - the cure you'll find.\"\n\n*Their muttering fades to labored breath...*", hint: 'Create cure from three specific herbs at specific times' },
        { riddle: "🎭 *Shadows writhe and form words...*\n\n\"Bearer of hope, here's what's true:\n\nThe plague has hands, the plague has eyes,\nIt wears a face of human guise.\nOne among them spreads the blight,\nWalks by day and works by night.\nWatch who tends the sick with care,\nThe poisoner hides in plain view there.\"\n\n*The shadows melt away...*", hint: 'Someone in the village is deliberately spreading the plague' }
    ],
    'haunted-mansion': [
        { riddle: "🎭 *Ghostly whispers fill the air...*\n\n\"Spirit hunter, hear my tale:\n\nThe master died but couldn't rest,\nHis final wish was left unblessed.\nFind the letter hidden deep,\nWhere secrets were meant to keep.\nDeliver it to whom it's penned,\nAnd the haunting soon will end.\"\n\n*The whispers dissolve into eerie silence...*", hint: 'Find and deliver the master\'s undelivered letter' },
        { riddle: "🎭 *Mirrors reflect impossible things...*\n\n\"Gazer into darkness, beware:\n\nEleven mirrors line the hall,\nBut only one reflects truth for all.\nThe others show your fears and lies,\nYour failures seen through phantom eyes.\nSmash the false ones, keep the true,\nOr be trapped forever in their view.\"\n\n*The reflections return to normal...*", hint: 'Only one mirror is real - smash the others' },
        { riddle: "🎭 *A portrait's eyes follow you...*\n\n\"Intruder in my domain, learn:\n\nFive children died within these walls,\nTheir laughter echoes through the halls.\nFind their toys, both loved and worn,\nReturn them where they were firstborn.\nBring peace to restless youth at play,\nAnd darkest spirits flee away.\"\n\n*The eyes close, seemingly at peace...*", hint: 'Collect and return toys to the children\'s ghosts' },
        { riddle: "🎭 *Bloodstains on the floor spell out words...*\n\n\"Seeker of truth, I confess:\n\nMurder was done in candlelight,\nIn the study on a moonless night.\nThree suspects, but only one,\nHeld the blade when deed was done.\nFind the weapon, find the clue,\nAccuse the guilty, justice through.\"\n\n*The blood fades to nothing...*", hint: 'Solve the murder mystery to free the spirits' }
    ],
    'royal-tournament': [
        { riddle: "🎭 *Your shield's reflection shows strange runes...*\n\n\"Contestant of steel and skill:\n\nThe champion bears a deadly secret,\nHis victories won through dark regret.\nPoisoned blade and weighted dice,\nHe's paid in blood a terrible price.\nExpose his shame before the crowd,\nOr face him and be cut down proud.\"\n\n*The runes fade from the polished metal...*", hint: 'The champion is cheating - expose him or challenge him fairly' },
        { riddle: "🎭 *Your sword hums with prophecy...*\n\n\"Warrior seeking glory's crown:\n\nThree trials test both brawn and brain,\nThe first is strength, the second pain,\nThe third is neither blade nor bow,\nBut wisdom that few knights know.\nStudy well the ancient lore,\nOr fall before the final door.\"\n\n*The humming stops abruptly...*", hint: 'The final trial tests wisdom, not combat - study tournament history' },
        { riddle: "🎭 *The crowd's cheers form strange words...*\n\n\"Ambitious fighter, understand:\n\nThe princess watches from on high,\nHer favor sought by every eye.\nBut she admires not just might,\nAlso mercy, honor, right.\nSlay your foes and lose her heart,\nShow compassion, win the part.\"\n\n*The crowd returns to normal cheering...*", hint: 'Show mercy to defeated opponents to win the princess\'s favor' },
        { riddle: "🎭 *Your opponent's shadow speaks to you...*\n\n\"Combatant of fierce renown:\n\nThe king's own nephew fights today,\nBut his father plots dark play.\nIf the boy should win the crown,\nThe kingdom's peace will tumble down.\nThrow the match or face the truth,\nThat honor may doom this youth.\"\n\n*The shadow returns to normal form...*", hint: 'Defeating the king\'s nephew may trigger a coup' }
    ],
    'goblin-raiders': [
        { riddle: "🎭 *Smoke from a burned farm forms shapes...*\n\n\"Defender of the innocent, heed:\n\nThe goblin horde seems without end,\nBut cut the head and all will bend.\nTheir warchief hides in cave of stone,\nProtected by his cursed throne.\nDestroy the throne, break his power,\nAnd goblins flee within the hour.\"\n\n*The smoke disperses in the wind...*", hint: 'Destroy the warchief\'s throne to break his control' },
        { riddle: "🎭 *Tracks in the mud spell out words...*\n\n\"Tracker of the green-skinned foe:\n\nThe raids come not from mere greed,\nBut to feed a greater need.\nSomething drives them from their home,\nA darker force makes them roam.\nFind what haunts their mountain deep,\nAnd eternal peace you'll reap.\"\n\n*Rain washes the words away...*", hint: 'Something worse is driving the goblins from their home' },
        { riddle: "🎭 *A captured goblin's eyes glow strangely...*\n\n\"Warrior facing endless green:\n\nNot all goblins love the fight,\nSome would flee into the night.\nFind their shaman, old and wise,\nShe knows truth beneath the lies.\nMake alliance, strange but true,\nAnd goblin rebels fight for you.\"\n\n*The glow fades, the goblin confused...*", hint: 'Ally with the goblin shaman to turn some goblins against the warchief' },
        { riddle: "🎭 *Flames in the campfire form faces...*\n\n\"Protector of human lands:\n\nThe merchants cry of stolen gold,\nBut there's more than what they've told.\nThe caravans they claim were pure,\nCarried cargo most impure.\nGoblins steal what once was theirs,\nStolen first by merchant bears.\"\n\n*The flames return to normal...*", hint: 'The merchants might have stolen from the goblins first' }
    ]
};
const ABILITY_DESCRIPTIONS = {
    // Fighter abilities
    'Power Strike': 'A devastating melee attack that deals extra damage. Costs energy but hits harder than a normal strike.',
    'Defensive Stance': 'Adopt a defensive posture, greatly increasing your armor class and damage reduction for a short time.',
    'Weapon Master': 'Your expertise with weapons grants you bonus attack rolls and critical hit chance with all weapons.',
    
    // Wizard spells
    'Fireball': 'Launch a blazing sphere of fire that explodes on impact, dealing massive fire damage to enemies in an area.',
    'Magic Missile': 'Conjure glowing darts of magical force that automatically hit their target, dealing guaranteed damage.',
    'Shield Spell': 'Create an invisible barrier of magical force that increases your AC and blocks incoming attacks.',
    'Detect Magic': 'Sense the presence of magic within 30 feet, revealing hidden enchantments, traps, and magical auras.',
    
    // Rogue abilities
    'Backstab': 'Strike from the shadows, dealing massive bonus damage when attacking an unaware or flanked enemy.',
    'Hide in Shadows': 'Melt into darkness, becoming nearly invisible to enemies. Grants advantage on your next attack.',
    'Lockpicking': 'Use your thieves\' tools to unlock doors, chests, and mechanisms without needing a key.',
    'Poison Strike': 'Coat your blade with deadly toxin, dealing damage over time and weakening your target.',
    
    // Cleric spells
    'Heal': 'Channel divine energy to restore a significant amount of hit points to yourself or an ally.',
    'Sacred Flame': 'Call down radiant fire from the heavens to burn enemies with holy power. Extra damage against undead.',
    'Bless': 'Invoke divine favor, granting you and allies bonus to attack rolls and saving throws.',
    'Turn Undead': 'Present your holy symbol, forcing undead creatures to flee in terror or be destroyed.',
    
    // Ranger abilities
    'Precise Shot': 'Take careful aim for a guaranteed critical hit with your bow or crossbow.',
    'Track Prey': 'Study tracks and signs to locate enemies, giving you advantage on finding and ambushing targets.',
    'Animal Companion': 'Summon a loyal beast (wolf, hawk, or bear) to fight alongside you in battle.',
    'Camouflage': 'Blend into natural surroundings, becoming nearly invisible to enemies in wilderness areas.',
    
    // Paladin abilities
    'Holy Strike': 'Infuse your weapon with radiant divine energy, dealing extra holy damage to evil creatures.',
    'Healing Hands': 'Lay your hands on a wounded creature, channeling divine power to restore their health.',
    'Divine Shield': 'Surround yourself with holy light, granting temporary hit points and resistance to damage.',
    'Smite Evil': 'Call upon your deity to deliver devastating damage against fiends, undead, and evil beings.',
    
    // Barbarian abilities
    'Rage': 'Enter a battle fury, gaining bonus damage, resistance to physical attacks, and advantage on strength checks.',
    'Brutal Strike': 'Unleash your raw power in a single devastating blow that can cleave through armor.',
    'Intimidating Presence': 'Roar and flex your muscles, potentially frightening enemies into surrendering or fleeing.',
    'Danger Sense': 'Your primal instincts warn you of threats, granting advantage on avoiding traps and ambushes.',
    
    // Warlock abilities
    'Eldritch Blast': 'Fire beams of crackling eldritch energy at your foes. Can be cast repeatedly without consuming spell slots.',
    'Hex': 'Place a curse on an enemy, dealing extra necrotic damage and giving them disadvantage on ability checks.',
    'Dark Pact': 'Call upon your otherworldly patron for power, temporarily boosting all your magical abilities.',
    'Summon Familiar': 'Conjure a magical creature (imp, sprite, or raven) to serve as your spy and helper.',
    
    // Monk abilities
    'Flurry of Blows': 'Strike with blinding speed, making multiple unarmed attacks in rapid succession.',
    'Patient Defense': 'Enter a defensive kata, dodging incoming attacks and gaining advantage on saving throws.',
    'Stunning Strike': 'Strike pressure points to stun your opponent, leaving them unable to act for a turn.',
    'Deflect Missiles': 'Catch arrows, bolts, and thrown weapons out of the air, then throw them back at enemies.',
    
    // Druid abilities
    'Wild Shape': 'Transform into a beast (wolf, bear, eagle, or cat), gaining their abilities and stats.',
    'Entangle': 'Cause vines and roots to erupt from the ground, restraining enemies and making the area difficult terrain.',
    'Healing Word': 'Speak a word of primal power to heal an ally from a distance without using an action.',
    'Call Lightning': 'Summon a storm cloud that rains down lightning bolts on your enemies.',
    
    // Bard abilities
    'Inspire Courage': 'Perform an inspiring song or speech, granting allies bonus to attack rolls and saving throws.',
    'Vicious Mockery': 'Insult an enemy with magical words, dealing psychic damage and giving them disadvantage on attacks.',
    'Healing Song': 'Perform a soothing melody that restores hit points to all nearby allies.',
    'Charm Person': 'Use your charisma and magic to make a humanoid regard you as a trusted friend.',
    
    // Sorcerer abilities
    'Chaos Bolt': 'Unleash wild, chaotic energy that can chain between multiple targets with unpredictable effects.',
    'Quickened Spell': 'Use metamagic to cast a spell as a bonus action, allowing you to cast two spells in one turn.',
    'Twinned Spell': 'Use metamagic to target two creatures with a single-target spell, doubling your impact.',
    'Empowered Magic': 'Channel your innate power to reroll damage dice and maximize your spell damage.',
    
    // Necromancer abilities
    'Raise Undead': 'Animate a corpse to create a zombie or skeleton servant that obeys your commands.',
    'Life Drain': 'Siphon the life force from an enemy, dealing necrotic damage and healing yourself.',
    'Death Touch': 'Channel negative energy through your touch, withering flesh and draining vitality.',
    'Soul Harvest': 'Extract the soul from a dying creature, gaining temporary power and dark knowledge.',
    
    // Alchemist abilities
    'Throw Explosive': 'Hurl an alchemical bomb that explodes on impact, dealing fire or acid damage in an area.',
    'Healing Elixir': 'Drink or administer a quickly-brewed potion that restores health and removes minor ailments.',
    'Acid Splash': 'Fling a vial of corrosive acid that eats through armor and deals ongoing damage.',
    'Transmute Material': 'Use alchemy to temporarily change one material into another (stone to mud, etc.).',
    
    // Assassin abilities
    'Assassinate': 'Deal massive critical damage when attacking a surprised or unaware target.',
    'Poison Master': 'Apply deadly poisons to your weapons that deal ongoing damage and can paralyze victims.',
    'Shadow Step': 'Teleport through shadows from one dark area to another within range.',
    'Death From Above': 'Strike from an elevated position, dealing bonus damage and potentially stunning your target.',
    
    // Berserker abilities
    'Berserk Frenzy': 'Enter an unstoppable rage, gaining extra attacks and immunity to fear and charm effects.',
    'Savage Strike': 'Attack with reckless abandon, sacrificing defense for devastating offensive power.',
    'Bloodlust': 'Gain health and attack power for each enemy you slay, growing stronger as battle continues.',
    'Shatter Armor': 'Strike with such force that you damage or destroy your enemy\'s armor, reducing their AC.',
    
    // Summoner abilities
    'Summon Beast': 'Call forth a magical beast (wolf, bear, or eagle) to fight alongside you.',
    'Summon Elemental': 'Conjure an elemental creature of fire, water, earth, or air to serve you.',
    'Summon Demon': 'Bind a demon from the lower planes to do your bidding (risky but powerful).',
    'Empowered Summon': 'Strengthen your summoned creatures, giving them bonus health and attack power.',
    
    // Spellblade abilities
    'Flame Blade': 'Ignite your weapon with fire, dealing extra fire damage and potentially setting enemies ablaze.',
    'Frost Strike': 'Freeze your blade with ice magic, slowing enemies and dealing cold damage.',
    'Lightning Slash': 'Channel lightning through your weapon, striking with electrical fury that can chain to nearby foes.',
    'Spell Parry': 'Use your enchanted blade to deflect incoming spells back at their caster.',
    
    // Shadowdancer abilities
    'Shadow Strike': 'Attack from the shadows, teleporting to your target and striking with bonus damage.',
    'Darkness Veil': 'Create an area of magical darkness that only you can see through.',
    'Shadow Clone': 'Create illusory duplicates of yourself that confuse enemies and can absorb attacks.',
    'Umbral Step': 'Step through the shadow realm, teleporting short distances and avoiding attacks.',
    
    // Elementalist abilities
    'Inferno': 'Create a massive wall of fire that damages and blocks enemies while protecting allies.',
    'Tidal Wave': 'Summon a crushing wave of water that knocks down and damages all enemies in a line.',
    'Cyclone': 'Conjure a whirlwind that lifts enemies into the air and hurls them around the battlefield.',
    'Earthquake': 'Strike the ground to create tremors that knock enemies prone and create difficult terrain.',
    
    // Inquisitor abilities
    'Smite Heretic': 'Channel divine wrath to deal massive radiant damage to evil or unholy creatures.',
    'Truth Sense': 'Detect lies and deception, seeing through illusions and forcing truth from creatures.',
    'Holy Interrogation': 'Use divine power to extract information and confessions from unwilling subjects.',
    'Purging Flames': 'Burn away curses, diseases, and evil magic with holy fire.',
    
    // Beastmaster abilities
    'Beast Bond': 'Form a magical connection with your animal companion, sharing senses and communicating telepathically.',
    
    // Vecna racial abilities
    'Telekinesis': 'Move objects or creatures with your mind. Can push, pull, or lift up to 30 lbs at range. In combat, can disarm opponents or throw small objects for damage.',
    'Fleshless Form': 'Your exposed muscle tissue grants advantage on Intimidation checks but disadvantage on Persuasion. Natural armor provides base AC of 13 + Dexterity modifier.',
    'Unnatural Resilience': 'Without skin, you have adapted to pain. Resistance to necrotic damage and advantage on saves against disease.',
    'Intimidating Visage': 'Your horrifying appearance can frighten enemies. Once per short rest, force a creature to make a Wisdom save or become frightened for 1 minute.',
    'Pain Immunity': 'You no longer feel pain as others do. Advantage on saving throws against effects that cause the frightened condition.',
    'Primal Fury': 'Both you and your beast companion enter a rage, gaining bonus damage and speed.',
    'Command Beast': 'Give tactical orders to your companion, allowing it to take special actions in combat.',
    'Multi-Attack': 'Coordinate with your beast to strike the same target simultaneously for devastating damage.',
    
    // Artificer abilities
    'Arcane Jolt': 'Channel magic through your artificer weapons, dealing extra force damage or healing an ally.',
    'Flash of Genius': 'Use your brilliant intellect to add your intelligence bonus to saving throws or ability checks.',
    'Replicate Magic Item': 'Craft temporary magical items using your infusion abilities.',
    'Steel Defender': 'Create a mechanical guardian that protects you and can be repaired if destroyed.',
    
    // Blood Hunter abilities
    'Crimson Rite': 'Imbue your weapon with hemocraft magic, sacrificing HP to deal bonus damage of various types.',
    'Blood Curse': 'Invoke blood magic to curse an enemy, hindering their abilities or amplifying your attacks.',
    'Brand of Castigation': 'Mark an enemy with your blood, making them easier to track and vulnerable to your attacks.',
    'Hunter\'s Bane': 'Your training grants you resistance to poison and advantage when fighting supernatural creatures.'
};
// Cleanup function for game state
function cleanupGameState() {
    // Clear combat timeout
    if (gameState.pendingCombatTimeout) {
        clearTimeout(gameState.pendingCombatTimeout);
        gameState.pendingCombatTimeout = null;
    }
    
    // Clear all pending timeouts to prevent memory leaks
    if (gameState.allPendingTimeouts && gameState.allPendingTimeouts.length > 0) {
        gameState.allPendingTimeouts.forEach(timeoutId => clearTimeout(timeoutId));
        gameState.allPendingTimeouts = [];
    }
    
    // Clear animation frame requests
    if (gameState.pendingStatsUpdate) {
        cancelAnimationFrame(gameState.pendingStatsUpdate);
        gameState.pendingStatsUpdate = null;
    }
    
    // Clear all animation timeouts from DOM elements
    const storyContent = document.getElementById('story-content');
    if (storyContent) {
        const allParagraphs = storyContent.querySelectorAll('p');
        allParagraphs.forEach(p => {
            if (p.animationId) {
                clearTimeout(p.animationId);
                p.animationId = null;
            }
            if (p.skipHandler) {
                p.removeEventListener('click', p.skipHandler);
                p.skipHandler = null;
            }
        });
    }
    
    // Clear all dice roll waiting states
    gameState.waitingForDiceRoll = false;
    gameState.waitingForFleeRoll = false;
    gameState.waitingForNegotiationRoll = false;
    gameState.waitingForTrapRoll = false;
    gameState.waitingForPerceptionRoll = false;
    gameState.waitingForAttackChoice = false;
    gameState.waitingForAttackRoll = false;
    gameState.waitingForDamageRoll = false;
    gameState.waitingForCreativeRoll = false;
    gameState.scrollPending = false;
}
let gameState = {
    player: null,
    scenario: null,
    storyHistory: [],
    inCombat: false,
    enemy: null,
    turnCount: 0,
    pendingCombatTimeout: null,
    allPendingTimeouts: [], // Track all timeouts for cleanup
    waitingForDiceRoll: false,
    waitingForFleeRoll: false,
    waitingForNegotiationRoll: false,
    waitingForTrapRoll: false,
    waitingForPerceptionRoll: false,
    waitingForAttackChoice: false,
    waitingForAttackRoll: false,
    waitingForDamageRoll: false,
    waitingForCreativeRoll: false,
    pendingAttackContext: null,
    pendingDamageContext: null,
    pendingAction: null,
    pendingActionContext: null,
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
        scenarioKey: null,
        riddlesGiven: [], // Track which riddles have been given
        actionsSinceLastRiddle: 0 // Count actions between riddles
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
        // Ensure HP doesn't go below 0
        this.hp = Math.max(0, this.hp);
        return actualDamage;
    }
    heal(amount) {
        const healed = Math.min(amount, this.maxHp - this.hp);
        this.hp = Math.min(this.maxHp, this.hp + amount);
        return healed;
    }
    gainExperience(exp) {
        this.experience += exp;
        // Handle multiple level-ups if player gains a lot of XP at once
        while (this.experience >= this.expToLevel) {
            this.levelUp();
        }
    }
    levelUp() {
        this.level++;
        this.experience -= this.expToLevel;
        this.expToLevel = Math.floor(this.expToLevel * 1.5);
        
        // Base stat increases
        this.maxHp += 20;
        this.hp = this.maxHp;
        this.maxEnergy += 15;
        this.energy = this.maxEnergy;
        this.attack += 3;
        this.defense += 2;
        
        let levelUpMessage = `🎉 **LEVEL UP! You are now Level ${this.level}!**\n\n`;
        levelUpMessage += `📊 **Base Stats Increased:**\n`;
        levelUpMessage += `• HP: +20 (${this.maxHp})\n`;
        levelUpMessage += `• Energy: +15 (${this.maxEnergy})\n`;
        levelUpMessage += `• Attack: +3 (${this.attack})\n`;
        levelUpMessage += `• Defense: +2 (${this.defense})\n\n`;
        
        // Race-specific upgrades
        const raceUpgrade = this.getRacialLevelUpBonus();
        if (raceUpgrade) {
            const raceName = (RACES[this.race]?.name || this.race || 'Unknown');
            levelUpMessage += `🧬 **${raceName} Racial Bonus:**\n${raceUpgrade}\n\n`;
        }
        
        // Class-specific upgrades
        const classUpgrade = this.getClassLevelUpBonus();
        if (classUpgrade) {
            const className = (CLASSES[this.charClass]?.name || this.charClass || 'Adventurer');
            levelUpMessage += `⚔️ **${className} Class Bonus:**\n${classUpgrade}\n\n`;
        }
        
        // Learn new abilities at certain levels
        const newAbility = this.unlockLevelAbility();
        if (newAbility) {
            levelUpMessage += `✨ **New Ability Unlocked:** ${newAbility}\n\n`;
        }
        
        levelUpMessage += `Your journey continues with greater power!`;
        
        addStory(levelUpMessage, 'narrator');
        updateStats();
    }
    
    getRacialLevelUpBonus() {
        const race = RACES[this.race];
        if (!race) return null;
        
        // Every 2 levels, gain racial bonuses
        if (this.level % 2 === 0) {
            const bonuses = race.abilityBonuses || {};
            let message = '';
            
            if (bonuses.strength) {
                this.attack += 1;
                message += `• Strength bonus: +1 Attack\n`;
            }
            if (bonuses.dexterity) {
                this.ac += 1;
                message += `• Dexterity bonus: +1 AC\n`;
            }
            if (bonuses.constitution) {
                this.maxHp += 10;
                this.hp += 10;
                message += `• Constitution bonus: +10 Max HP\n`;
            }
            if (bonuses.intelligence || bonuses.wisdom) {
                this.maxEnergy += 10;
                this.energy += 10;
                message += `• Mental bonus: +10 Max Energy\n`;
            }
            
            // Special racial trait enhancements
            if (this.level === 4) {
                message += `• Your racial traits grow stronger!\n`;
            }
            
            return message || null;
        }
        return null;
    }
    
    getClassLevelUpBonus() {
        const classData = CLASSES[this.charClass];
        if (!classData) return null;
        
        let message = '';
        
        // Class-specific bonuses on even levels (alternating with racial bonuses)
        if (this.level % 2 === 1) {
            switch (this.charClass) {
                case 'warrior':
                case 'fighter':
                case 'barbarian':
                case 'paladin':
                    this.attack += 2;
                    this.defense += 1;
                    message = `• Martial training: +2 Attack, +1 Defense\n`;
                    break;
                    
                case 'wizard':
                case 'sorcerer':
                case 'warlock':
                    this.maxEnergy += 20;
                    this.energy += 20;
                    message = `• Arcane mastery: +20 Max Energy\n• Spell damage increased\n`;
                    break;
                    
                case 'rogue':
                case 'ranger':
                case 'monk':
                    this.attack += 1;
                    this.ac += 1;
                    message = `• Agile combatant: +1 Attack, +1 AC\n• Critical hit chance increased\n`;
                    break;
                    
                case 'cleric':
                case 'druid':
                case 'bard':
                    this.maxHp += 10;
                    this.hp += 10;
                    this.maxEnergy += 10;
                    this.energy += 10;
                    message = `• Divine/Nature power: +10 HP, +10 Energy\n• Healing abilities strengthened\n`;
                    break;
            }
        }
        
        // Major class milestone bonuses
        if (this.level === 5) {
            message += `• **MILESTONE:** Extra attack or powerful spell unlocked!\n`;
        }
        if (this.level === 10) {
            message += `• **MILESTONE:** Class mastery feature gained!\n`;
        }
        
        return message || null;
    }
    
    unlockLevelAbility() {
        const classData = CLASSES[this.charClass];
        if (!classData || !classData.abilities) return null;
        
        // Initialize abilities array if it doesn't exist
        if (!this.abilities) {
            this.abilities = [];
        }
        
        // Check if there are abilities not yet learned
        const availableAbilities = classData.abilities.filter(ability => 
            !this.abilities.includes(ability)
        );
        
        // Unlock new ability every 3 levels
        if (this.level % 3 === 0 && availableAbilities.length > 0) {
            const newAbility = availableAbilities[0];
            this.abilities.push(newAbility);
            const abilityDesc = ABILITY_DESCRIPTIONS[newAbility] || 'A powerful new technique';
            return `**${newAbility}** - ${abilityDesc}`;
        }
        
        return null;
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
            speed: 30,
            languages: ['Common', 'Aarakocra', 'Auran']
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
        vecna: {
            name: 'Vecna',
            description: 'Cursed beings whose outer flesh has been stripped away, revealing the raw muscle and sinew beneath. Vecna possess potent telekinetic abilities and unnatural resilience, appearing as walking anatomical figures.',
            abilityBonuses: { intelligence: 2, constitution: 1 },
            traits: ['Telekinesis', 'Fleshless Form', 'Unnatural Resilience', 'Intimidating Visage', 'Pain Immunity'],
            size: 'Medium',
            speed: 30,
            languages: ['Common', 'Undercommon']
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
    half_elf: {
        name: 'Half-Elf',
        description: 'Half-elves combine human ambition with elven grace, walking between two worlds.',
        abilityBonuses: { charisma: 2, dexterity: 1, intelligence: 1 },
        traits: ['Darkvision', 'Fey Ancestry', 'Skill Versatility', 'Diplomatic'],
        size: 'Medium',
        speed: 30,
        languages: ['Common', 'Elvish', 'One extra']
    },
    half_orc: {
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
    },
    genasi: {
        name: 'Genasi',
        description: 'Genasi are planetouched beings, infused with elemental power from the Inner Planes.',
        abilityBonuses: { constitution: 2, any: 1 },
        traits: ['Elemental Resistance', 'Elemental Magic', 'Unending Breath'],
        size: 'Medium',
        speed: 30,
        languages: ['Common', 'Primordial']
    },
    aasimar: {
        name: 'Aasimar',
        description: 'Aasimar bear celestial blood, marked by divine radiance and inner light.',
        abilityBonuses: { charisma: 2, wisdom: 1 },
        traits: ['Darkvision', 'Celestial Resistance', 'Healing Hands', 'Light Bearer'],
        size: 'Medium',
        speed: 30,
        languages: ['Common', 'Celestial']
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
// ==================== DUNGEON MASTER RIDDLE SYSTEM ====================
function deliverMysteriousRiddle() {
    const scenarioKey = gameState.storyContext?.scenarioKey;
    if (!scenarioKey || !SCENARIO_RIDDLES[scenarioKey]) {
        return null; // No riddles for this scenario or no scenario selected
    }
    
    const riddlePool = SCENARIO_RIDDLES[scenarioKey];
    const availableRiddles = riddlePool.filter((_, index) => 
        !gameState.storyContext.riddlesGiven.includes(index)
    );
    
    // If all riddles have been given, don't give more
    if (availableRiddles.length === 0) {
        return null;
    }
    
    // Pick a random riddle from available ones
    const riddleIndex = Math.floor(Math.random() * riddlePool.length);
    
    // Make sure we haven't given this exact riddle
    if (gameState.storyContext.riddlesGiven.includes(riddleIndex)) {
        // Try again with a different one
        for (let i = 0; i < riddlePool.length; i++) {
            if (!gameState.storyContext.riddlesGiven.includes(i)) {
                gameState.storyContext.riddlesGiven.push(i);
                return riddlePool[i].riddle;
            }
        }
        return null;
    }
    
    // Mark this riddle as given
    gameState.storyContext.riddlesGiven.push(riddleIndex);
    return riddlePool[riddleIndex].riddle;
}
function checkAndDeliverRiddle() {
    // Only deliver riddles if:
    // 1. Player has chosen a scenario
    // 2. Not currently in combat (riddles during combat are distracting)
    // 3. Enough actions have passed since last riddle
    
    if (!gameState.storyContext?.scenarioKey) return null;
    if (gameState.inCombat) return null;
    
    // Increment action counter
    gameState.storyContext.actionsSinceLastRiddle++;
    
    // Deliver riddle every 5-8 actions (random to be unpredictable)
    const actionThreshold = 5 + Math.floor(Math.random() * 4); // 5-8 actions
    
    if (gameState.storyContext.actionsSinceLastRiddle >= actionThreshold) {
        gameState.storyContext.actionsSinceLastRiddle = 0; // Reset counter
        return deliverMysteriousRiddle();
    }
    
    return null;
}
// ==================== DUNGEON MASTER Q&A SYSTEM ====================
function generateDungeonMasterResponse(question, player) {
    const input = question.toLowerCase();
    const scenarioKey = gameState.storyContext?.scenarioKey;
    const scenario = scenarioKey ? SCENARIOS[scenarioKey] : null;
    const race = RACES[player.race];
    const charClass = CLASSES[player.charClass];
    
    let response = `🎭 **The Dungeon Master speaks:**\n\n`;
    
    // Questions about location/where
    if (input.includes('where am i') || input.includes('where are we')) {
        if (scenarioKey && scenario) {
            response += `You are in the midst of **${scenario.title}**. `;
            if (gameState.storyContext.location) {
                const town = STARTING_TOWNS[scenarioKey];
                if (town) {
                    response += `Currently, you're in or near **${town.name}** - ${town.description}`;
                } else {
                    response += `Your journey has taken you into dangerous territory.`;
                }
            }
        } else {
            response += `You are at the beginning of your adventure, ready to embark on an epic quest!`;
        }
    }
    // Questions about what to do
    else if (input.includes('what should i') || input.includes('what do i') || input.includes('what can i')) {
        response += `As a **${race.name} ${charClass.name}**, you have many options:\n\n`;
        response += `⚔️ **Combat**: Attack enemies with your weapons and abilities\n`;
        response += `💬 **Social**: Talk to NPCs, negotiate with enemies\n`;
        response += `🔍 **Exploration**: Search areas, examine objects, investigate clues\n`;
        response += `🧙 **Abilities**: Use your class abilities and racial traits\n`;
        response += `🛡️ **Survival**: Rest to heal, defend against attacks, flee from danger\n\n`;
        
        if (gameState.inCombat) {
            response += `Right now, you're in **combat**! Try attacking, using an ability, defending, or fleeing.`;
        } else if (scenarioKey) {
            response += `For your current quest, try exploring, searching for clues, or talking to people you meet.`;
        }
    }
    // Questions about abilities or spells
    else if (input.includes('what are my abilities') || input.includes('what can my') || input.includes('my abilities') ||
             input.includes('what are my spells') || input.includes('my spells') || input.includes('what spells') ||
             input.includes('what does') || input.includes('how does') || input.includes('explain') ||
             input.includes('magic') || input.includes('cast')) {
        
        // Check if asking about a specific ability
        let specificAbility = null;
        for (const abilityName in ABILITY_DESCRIPTIONS) {
            if (input.includes(abilityName.toLowerCase())) {
                specificAbility = abilityName;
                break;
            }
        }
        
        if (specificAbility && ABILITY_DESCRIPTIONS[specificAbility]) {
            // Explain a specific ability
            response += `**${specificAbility}:**\n\n`;
            response += `${ABILITY_DESCRIPTIONS[specificAbility]}\n\n`;
            
            // Check if the player has this ability
            const hasAbility = (player.abilities && player.abilities.includes(specificAbility)) ||
                             (charClass.abilities && charClass.abilities.includes(specificAbility));
            
            if (hasAbility) {
                response += `✅ You have this ability! Use it by typing "use ${specificAbility}" during combat or exploration.\n\n`;
            } else {
                response += `❌ You don't currently have this ability. It may be available to other classes or at higher levels.`;
            }
        } else {
            // Show all abilities with descriptions
            response += `As a **${charClass.name}**, here are your abilities and powers:\n\n`;
            
            if (player.abilities && player.abilities.length > 0) {
                response += `**✨ Your Learned Abilities:**\n`;
                player.abilities.forEach(ability => {
                    const description = ABILITY_DESCRIPTIONS[ability];
                    if (description) {
                        response += `• **${ability}**: ${description}\n\n`;
                    } else {
                        response += `• **${ability}**: A powerful ability unique to your training.\n\n`;
                    }
                });
            }
            
            // Add class-specific ability descriptions
            if (charClass.abilities && charClass.abilities.length > 0) {
                response += `**🎯 Class Features & Abilities:**\n`;
                charClass.abilities.forEach(ability => {
                    const description = ABILITY_DESCRIPTIONS[ability];
                    if (description) {
                        response += `• **${ability}**: ${description}\n\n`;
                    } else {
                        response += `• **${ability}**: A specialized technique of the ${charClass.name} class.\n\n`;
                    }
                });
            }
            
            // Special explanation for spellcasters
            if (charClass.name === 'Wizard' || charClass.name === 'Sorcerer' || charClass.name === 'Warlock' || 
                charClass.name === 'Cleric' || charClass.name === 'Druid' || charClass.name === 'Bard' || 
                charClass.name === 'Necromancer' || charClass.name === 'Elementalist') {
                response += `**📜 As a spellcaster, remember:**\n`;
                response += `• Your spells use Energy, so manage it wisely!\n`;
                response += `• Offensive spells can damage single or multiple enemies\n`;
                response += `• Utility spells help solve problems creatively\n`;
                response += `• Support spells can buff allies or debuff enemies\n\n`;
            }
            
            response += `**💡 How to use them:**\n`;
            response += `• Type "use [ability name]" during combat or exploration\n`;
            response += `• Describe the effect: "cast fireball at the goblins"\n`;
            response += `• Ask me about specific abilities: "what does [ability name] do?"\n\n`;
            
            if ((!player.abilities || player.abilities.length === 0) && (!charClass.abilities || charClass.abilities.length === 0)) {
                response += `You'll learn more powerful abilities as you level up! Keep adventuring to grow stronger.`;
            }
        }
    }
    // Questions about the quest/story
    else if (input.includes('what is my quest') || input.includes('what am i doing') || input.includes('remind me')) {
        if (scenario) {
            response += `**Your Quest:** ${scenario.title}\n\n`;
            response += scenario.intro + `\n\n`;
            if (gameState.storyContext.questHints && gameState.storyContext.questHints.length > 0) {
                response += `**Quest Hints:**\n`;
                gameState.storyContext.questHints.forEach(hint => {
                    response += `• ${hint}\n`;
                });
            }
        } else {
            response += `Choose a scenario to begin your adventure! Each one offers a unique challenge and story.`;
        }
    }
    // Questions about NPCs
    else if (input.includes('who can i talk to') || input.includes('who is here') || input.includes('any npcs')) {
        const town = scenarioKey ? STARTING_TOWNS[scenarioKey] : null;
        if (town && town.npcs) {
            response += `In **${town.name}**, you can speak with:\n\n`;
            town.npcs.forEach(npcKey => {
                const npc = NPCS_DATABASE[npcKey];
                if (npc) {
                    response += `• **${npc.name}** (${npc.occupation})\n`;
                }
            });
            response += `\nTry "talk to [name]" to interact with them!`;
        } else {
            response += `You haven't encountered any NPCs yet. Keep exploring!`;
        }
    }
    // Questions about character stats
    else if (input.includes('how strong') || input.includes('my stats') || input.includes('my health')) {
        response += `**${player.name}'s Status:**\n\n`;
        response += `❤️ HP: ${player.hp}/${player.maxHp}\n`;
        response += `⚡ Energy: ${player.energy}/${player.maxEnergy}\n`;
        response += `⚔️ Attack: ${player.attack}\n`;
        response += `🛡️ Defense: ${player.defense}\n`;
        response += `💰 Gold: ${player.gold}\n`;
        response += `⭐ Level: ${player.level} (${player.experience}/${player.expToLevel} XP)\n\n`;
        response += `You're ${player.hp > player.maxHp * 0.7 ? 'in good shape!' : player.hp > player.maxHp * 0.3 ? 'somewhat wounded.' : 'badly hurt! Consider resting.'}`;
    }
    // Questions about combat
    else if (input.includes('how do i fight') || input.includes('how does combat') || input.includes('fighting')) {
        response += `**Combat Guide:**\n\n`;
        response += `When you encounter an enemy:\n`;
        response += `1️⃣ Choose your attack from the dropdown menu\n`;
        response += `2️⃣ Roll the d20 to see if you hit (higher is better!)\n`;
        response += `3️⃣ If you hit, roll for damage\n\n`;
        response += `You can also:\n`;
        response += `• **Flee** - Try to escape (roll d20)\n`;
        response += `• **Defend** - Increase your defense temporarily\n`;
        response += `• **Negotiate** - Try to talk your way out\n`;
        response += `• **Use abilities** - Special powers for extra damage or effects`;
    }
    // Questions about dying/death
    else if (input.includes('what if i die') || input.includes('can i die') || input.includes('death')) {
        response += `If your HP reaches 0, your adventure ends and you'll return to the character selection screen. `;
        response += `But fear not! You can always start a new journey. `;
        response += `Keep an eye on your HP and rest when needed. Potions and healing abilities can save your life!`;
    }
    // Questions about inventory/items
    else if (input.includes('inventory') || input.includes('what do i have') || input.includes('my items')) {
        if (player.inventory && player.inventory.length > 0) {
            response += `**Your Inventory:**\n\n`;
            player.inventory.forEach(item => {
                response += `📦 ${item}\n`;
            });
        } else {
            response += `Your inventory is empty. Search areas to find items, or defeat enemies for loot!`;
        }
    }
    // Generic helpful response
    else {
        // Try to provide contextual answers based on keywords in the question
        response += `Let me help you with that, ${player.name}.\n\n`;
        
        // Check for specific keywords and provide relevant info
        if (input.includes('enemy') || input.includes('enemies') || input.includes('monster')) {
            if (gameState.inCombat && gameState.enemy) {
                response += `You're currently facing a **${gameState.enemy.name}**. `;
                response += `They have ${gameState.enemy.hp} HP remaining. `;
                response += `Choose your attack wisely and roll well!`;
            } else if (gameState.storyContext.enemiesDefeated && gameState.storyContext.enemiesDefeated.length > 0) {
                response += `You've already defeated: ${gameState.storyContext.enemiesDefeated.join(', ')}. `;
                response += `Keep exploring to encounter more challenges!`;
            } else {
                response += `You haven't encountered any enemies yet. They'll appear as you explore and progress through your adventure.`;
            }
        }
        else if (input.includes('race') || input.includes('heritage') || input.includes('ancestry')) {
            response += `You are a **${race.name}**. ${race.description}\n\n`;
            response += `**Racial Traits:** ${race.traits.join(', ')}`;
        }
        else if (input.includes('class') || input.includes('profession') || input.includes('training')) {
            response += `You are a **${charClass.name}**. ${charClass.description}\n\n`;
            response += `**Class Features:** ${charClass.features.join(', ')}`;
        }
        else if (input.includes('level') || input.includes('experience') || input.includes('level up')) {
            response += `You are currently **Level ${player.level}**.\n\n`;
            response += `📊 **Experience Progress:**\n`;
            response += `• Current XP: ${player.experience}/${player.expToLevel}\n`;
            const xpNeeded = player.expToLevel - player.experience;
            response += `• XP needed for next level: ${xpNeeded}\n\n`;
            
            response += `🎯 **How to Gain XP:**\n`;
            response += `• Defeat enemies in combat\n`;
            response += `• Complete story objectives\n`;
            response += `• Make meaningful story choices\n`;
            response += `• Resolve conflicts creatively\n\n`;
            
            response += `⬆️ **When You Level Up:**\n`;
            response += `• All stats increase (HP, Energy, Attack, Defense)\n`;
            response += `• Your ${race.name} racial bonuses grow stronger (every 2 levels)\n`;
            response += `• Your ${charClass.name} class abilities improve (every 2 levels)\n`;
            response += `• Unlock new abilities (every 3 levels)\n`;
            response += `• Reach level 5 and 10 for special class milestones!\n\n`;
            
            response += `💾 **Your progress is saved!** Use "save game" to keep your character, then "load game" to continue adventures with the same hero!`;
        }
        else if (input.includes('gold') || input.includes('money') || input.includes('currency')) {
            response += `You have **${player.gold} gold** in your pouch.\n\n`;
            response += `Find gold by searching areas, defeating enemies, and completing quests. Use it to buy items from merchants!`;
        }
        else if (input.includes('heal') || input.includes('health') || input.includes('wounded') || input.includes('hurt')) {
            const healthPercent = (player.hp / player.maxHp) * 100;
            if (healthPercent > 70) {
                response += `You're in good health! (${player.hp}/${player.maxHp} HP)\n\n`;
            } else if (healthPercent > 30) {
                response += `You're moderately wounded. (${player.hp}/${player.maxHp} HP)\n\n`;
                response += `Consider resting or using a healing potion.`;
            } else {
                response += `You're badly hurt! (${player.hp}/${player.maxHp} HP)\n\n`;
                response += `**Rest immediately or find healing!** You're in danger of dying.`;
            }
        }
        else if (input.includes('rest') || input.includes('sleep') || input.includes('camp')) {
            response += `To rest, simply type **"rest"** or **"sleep"**.\n\n`;
            response += `Resting will restore your HP and energy, but time will pass and circumstances may change.`;
        }
        else if (input.includes('save') || input.includes('load') || input.includes('progress')) {
            response += `You can **save your game** anytime using the Save Game button in the top menu.\n\n`;
            response += `Your progress is automatically tracked, and you can return to continue your adventure later!`;
        }
        else if (input.includes('roll') || input.includes('dice') || input.includes('d20')) {
            response += `When you take important actions, you'll roll dice to determine success:\n\n`;
            response += `🎲 **d20** - Attack rolls, skill checks, saves (1=critical fail, 20=critical success)\n`;
            response += `🎲 **Damage dice** - After a successful hit, roll for damage\n\n`;
            response += `Higher rolls are always better!`;
        }
        else if (input.includes('scenario') || input.includes('adventure') || input.includes('story')) {
            if (scenario) {
                response += `**Current Adventure:** ${scenario.title}\n\n`;
                response += scenario.intro;
            } else {
                response += `You're ready to begin! Choose a scenario to start your adventure.`;
            }
        }
        else if (input.includes('party') || input.includes('companion') || input.includes('ally')) {
            if (gameState.storyContext.party && gameState.storyContext.party.length > 0) {
                response += `**Your Party:**\n\n`;
                gameState.storyContext.party.forEach(npcKey => {
                    const npc = NPCS_DATABASE[npcKey];
                    if (npc) {
                        response += `• ${npc.name} (${npc.occupation})\n`;
                    }
                });
            } else {
                response += `You're adventuring alone. Some NPCs may be willing to join you on your quest if you ask them!`;
            }
        }
        else if (input.includes('help') || input.includes('how to play') || input.includes('guide')) {
            response += `**How to Play:**\n\n`;
            response += `🎭 Type what you want to do and I'll narrate the results\n`;
            response += `⚔️ Combat: Attack enemies, use abilities, defend, or flee\n`;
            response += `💬 Social: Talk to NPCs, negotiate with enemies\n`;
            response += `🔍 Explore: Search, investigate, examine your surroundings\n`;
            response += `❓ Questions: Ask me anything!\n\n`;
            response += `The adventure unfolds based on your choices!`;
        }
        // Fallback: provide contextual general guidance
        else {
            response += `Hmm, let me think about that, ${player.name}...\n\n`;
            
            // Try to extract key concepts from the question
            const keywords = input.split(' ').filter(w => w.length > 3);
            let foundSomething = false;
            
            // Check if question relates to anything specific
            for (const keyword of keywords) {
                // Check abilities
                if (player.abilities && player.abilities.some(a => a.toLowerCase().includes(keyword))) {
                    const ability = player.abilities.find(a => a.toLowerCase().includes(keyword));
                    response += `I see you're asking about **${ability}**. `;
                    response += `This is one of your ${charClass.name} abilities. You can use it by typing "use ${ability}" when needed!\n\n`;
                    foundSomething = true;
                    break;
                }
                // Check inventory
                if (player.inventory && player.inventory.some(i => i.toLowerCase().includes(keyword))) {
                    const item = player.inventory.find(i => i.toLowerCase().includes(keyword));
                    response += `Ah, you're asking about **${item}**! `;
                    response += `This item is in your inventory. Check the Stats panel to see what it does, or try using it!\n\n`;
                    foundSomething = true;
                    break;
                }
            }
            
            if (!foundSomething) {
                response += `That's an interesting question! Here's what I can tell you:\n\n`;
                
                // Provide current context
                if (gameState.inCombat && gameState.enemy) {
                    response += `**Current Situation:** You're in combat with a ${gameState.enemy.name}! Focus on attacking, defending, or using abilities.\n\n`;
                } else if (scenarioKey) {
                    response += `**Current Adventure:** ${scenario.title}\n\n`;
                    response += `You're free to explore, search for clues, talk to NPCs, or continue your quest.\n\n`;
                }
                
                response += `**As a ${race.name} ${charClass.name}, you can:**\n`;
                response += `• Use your abilities and spells\n`;
                response += `• Interact with your environment\n`;
                response += `• Talk to NPCs and make choices\n`;
                response += `• Explore to discover secrets and treasures\n\n`;
            }
            
            response += `**💡 Need more help? Try asking:**\n`;
            response += `• "What are my spells?" or "What abilities do I have?"\n`;
            response += `• "What should I do?" or "Where am I?"\n`;
            response += `• "How do I fight?" or "What's in my inventory?"\n`;
            response += `• Or just describe what you want to do!\n\n`;
            response += `I'm here to help guide your adventure! 🎭`;
        }
    }
    
    return response;
}
function generateResponse(action) {
    const input = action.toLowerCase();
    const player = gameState.player;
    let response = '';
    
    // ========== SIMPLE ACTIONS - NO DICE ROLLS NEEDED ==========
    // - Asking questions → Dungeon Master responds
    // - Moving/exploring → Move freely
    // - Talking (outside combat) → Conversational roleplay
    // - Searching → Find items/clues automatically (except traps)
    //
    // ========== ACTIONS THAT REQUIRE DICE ROLLS ==========
    // - Combat attacks → d20 to hit, damage dice
    // - Negotiating with enemies in combat → d20 persuasion check
    // - Fleeing from combat → d20 escape check
    // - Disarming traps (non-rogues) → d20 dexterity check
    // - Using certain abilities → varies by ability
    
    // Check if player is asking a question - Dungeon Master responds (NO ROLL)
    if (input.includes('?') || 
        input.startsWith('what ') || input.startsWith('where ') || input.startsWith('who ') || 
        input.startsWith('why ') || input.startsWith('how ') || input.startsWith('when ') ||
        input.startsWith('can i ') || input.startsWith('should i ') || input.startsWith('is there ') ||
        input.startsWith('are there ')) {
        return generateDungeonMasterResponse(action, player);
    }
    
    // Check if player is looking for NPCs in general - NO DICE ROLL NEEDED
    if ((input.includes('look for') || input.includes('find') || input.includes('search for')) && 
        (input.includes('npc') || input.includes('person') || input.includes('woman') || input.includes('man') || 
         input.includes('people') || input.includes('someone') || input.includes('merchant') || input.includes('villager'))) {
        
        const scenarioKey = gameState.storyContext.scenarioKey;
        const town = STARTING_TOWNS[scenarioKey];
        
        if (town && town.npcs && town.npcs.length > 0) {
            response = `**${player.name}** looks around for people to talk to...\n\n`;
            response += `🔍 You spot several people in ${town.name}:\n\n`;
            
            town.npcs.forEach(npcKey => {
                const npc = NPCS_DATABASE[npcKey];
                if (npc) {
                    response += `👤 **${npc.name}** - ${npc.occupation}\n`;
                    response += `   _${npc.description}_\n\n`;
                }
            });
            
            response += `\n💡 **To interact with them:**\n`;
            response += `• **Talk:** "talk to ${NPCS_DATABASE[town.npcs[0]].name}"\n`;
            response += `• **Attack:** "attack ${NPCS_DATABASE[town.npcs[0]].name}"\n`;
            response += `• **Give items:** "give [item] to ${NPCS_DATABASE[town.npcs[0]].name}"\n`;
            response += `• **Any action:** Just describe what you want to do!`;
            return response;
        } else {
            response = `**${player.name}** looks around for people...\n\n`;
            response += `The area seems deserted right now. Perhaps you should explore further or continue on your journey.`;
            return response;
        }
    }
    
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
    // BUT only for social/dialogue actions, not combat or other actions
    const isSocialAction = input.includes('talk') || input.includes('speak') || input.includes('greet') || 
                          input.includes('ask') || input.includes('tell') || input.includes('chat') ||
                          input.includes('converse') || input.includes('dialogue');
    
    if (isSocialAction && gameState.storyContext && gameState.storyContext.location && STARTING_TOWNS[gameState.storyContext.location]) {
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
    // BUT only for social actions
    if (isSocialAction && gameState.storyContext && gameState.storyContext.npcsMetList && gameState.storyContext.npcsMetList.length > 0) {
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
    // Special handling for actions directed at NPCs
    const mentionsNPC = () => {
        if (gameState.storyContext?.location && STARTING_TOWNS[gameState.storyContext.location]) {
            const town = STARTING_TOWNS[gameState.storyContext.location];
            for (const npcKey of town.npcs) {
                const npc = NPCS_DATABASE[npcKey];
                if (npc && (input.includes(npc.name.toLowerCase()) || input.includes(npc.occupation.toLowerCase()))) {
                    return { found: true, npcKey, npc };
                }
            }
        }
        return { found: false };
    };
    
    const npcCheck = mentionsNPC();
    
    // Handle attacking NPCs
    if ((input.includes('attack') || input.includes('fight') || input.includes('kill') || input.includes('strike') || input.includes('hit')) && npcCheck.found) {
        const npc = npcCheck.npc;
        response = `**${player.name}** attempts to attack **${npc.name}**!\n\n`;
        response += `${npc.name} reacts in shock and horror!\n\n`;
        response += `💬 "${npc.dialog.greeting}" Wait, what are you doing?!"\n\n`;
        
        // Consequences for attacking innocent NPCs
        response += `⚠️ **Warning:** Attacking innocent people has serious consequences!\n`;
        response += `Guards may intervene, NPCs will flee, and your reputation will suffer.\n\n`;
        response += `Are you sure you want to do this? Type "attack ${npc.name}" again to confirm.`;
        
        gameState.storyContext.moralityScore -= 10;
        return response;
    }
    
    // Handle giving items to NPCs
    if ((input.includes('give') || input.includes('offer') || input.includes('hand')) && npcCheck.found) {
        const npc = npcCheck.npc;
        response = `**${player.name}** offers something to **${npc.name}**...\n\n`;
        
        if (player.inventory && player.inventory.length > 0) {
            response += `${npc.name} looks at what you're offering.\n\n`;
            response += `💬 "${npc.dialog.greeting}"\n\n`;
            response += `You have: ${player.inventory.join(', ')}\n\n`;
            response += `What would you like to give them? (Type the item name)`;
        } else {
            response += `You don't have anything to give!\n\n`;
            response += `${npc.name} looks confused.\n\n`;
            response += `💬 "Did you want to show me something?"`;
        }
        return response;
    }
    
    // Route to appropriate handler based on action
    if (input.includes('attack') || input.includes('fight') || input.includes('strike')) {
        response = handleCombat(action);
    } else if (input.includes('negotiate') || input.includes('talk') || input.includes('speak') || input.includes('dialogue')) {
        response = handleTalk(action);
    } else if ((input.includes('search') || input.includes('look') || input.includes('investigate') || input.includes('examine') || input.includes('check') || input.includes('hunt')) && 
               !(input.includes('npc') || input.includes('person') || input.includes('woman') || input.includes('man') || 
                 input.includes('people') || input.includes('someone') || input.includes('merchant') || input.includes('villager'))) {
        response = handleSearch(action);
    } else if (input.includes('move') || input.includes('forward') || input.includes('continue') || input.includes('explore') || input.includes('proceed') || input.includes('advance') || 
               input.includes('onward') || input.includes('press on') || input.includes('keep going') || input.includes('carry on') ||
               input.includes('take the') || input.includes('go to') || input.includes('head to') || input.includes('travel') || 
               input.includes('walk to') || input.includes('journey') || input.includes('follow') || input.includes('seek') || input.includes('visit')) {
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
    // Check if it's time to deliver a mysterious riddle
    const riddle = checkAndDeliverRiddle();
    if (riddle) {
        response += `\n\n━━━━━━━━━━━━━━━━━━━━━\n\n${riddle}`;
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
    // Check if waiting for attack or damage roll
    if (gameState.waitingForAttackRoll) {
        return `Please roll the d20 below to see if your attack hits!`;
    }
    if (gameState.waitingForDamageRoll) {
        return `Please roll the damage dice below!`;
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
    
    // Auto-hit attacks still require damage roll
    if (selectedAttack.autoHit) {
        response += `✨ **Never misses!** Now roll for damage!\n\n`;
        
        // Store context for damage roll
        gameState.pendingDamageContext = {
            numDice: selectedAttack.damageDice[0],
            diceSides: selectedAttack.damageDice[1],
            modifier: selectedAttack.modifier,
            isCrit: false,
            attackName: selectedAttack.name
        };
        gameState.waitingForDamageRoll = true;
        
        // Get the damage die type
        const damageDie = selectedAttack.damageDice[1];
        showDicePanel(`Roll ${selectedAttack.damageDice[0]}d${damageDie} for damage! (Rolling just one die will count)`, damageDie);
        response += `🎲 **Roll a d${damageDie} for your damage!** (Your weapon deals ${selectedAttack.damageDice[0]}d${damageDie}+${selectedAttack.modifier})`;
        return response;
    } else {
        // Store attack context and ask player to roll to hit
        const toHitBonus = Math.floor(player.attack / 2);
        const targetAC = 10 + (enemy.attack || 5);
        
        gameState.pendingAttackContext = {
            attackName: selectedAttack.name,
            toHitBonus: toHitBonus,
            targetAC: targetAC,
            advantage: selectedAttack.advantage,
            disadvantage: false,
            damageDice: selectedAttack.damageDice,
            modifier: selectedAttack.modifier,
            extraVsUndead: selectedAttack.extraVsUndead,
            effect: selectedAttack.effect,
            effectDesc: selectedAttack.effectDesc
        };
        gameState.waitingForAttackRoll = true;
        
        response += `⚔️ **${selectedAttack.name}**!\n\n`;
        if (selectedAttack.advantage) {
            response += `✨ You have **ADVANTAGE** on this attack! Roll twice and take the higher result.\n\n`;
        }
        response += `🎯 Target AC: ${targetAC}\n`;
        response += `🎲 Attack Bonus: +${toHitBonus}\n\n`;
        
        showDicePanel(`Roll a d20 to hit! (You need ${targetAC - toHitBonus} or higher)`, 20);
        response += `**Roll a d20 to see if you hit!**`;
        return response;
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
    
    // NO DICE ROLL NEEDED FOR MOVEMENT - Players can move freely
    // Track action and update narrative state
    gameState.turnCount++;
    trackAction('movement', action);
    gameState.narrativeState.consecutiveExplorations++;
    gameState.narrativeState.consecutiveCombats = 0;
    gameState.narrativeState.lastEventType = 'exploration';
    
    // NO DICE ROLL NEEDED FOR MOVEMENT - Players can move freely
    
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
                           gameState.turnCount % 5 === 0; // Story events less frequent
    
    // Chance for unique story event (REDUCED to 20% to avoid forcing story)
    const storyEvent = getStoryEvent();
    if (storyEvent && shouldHaveStory && roll < 0.2) {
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
        
        // Scenario-specific enemy templates that match the combat intros
        const scenarioEnemies = {
            'dragon-quest': [
                { name: 'Fire Servant', intelligence: 2, canSpeak: false },
                { name: 'Dragon Cultist', intelligence: 4, canSpeak: true, personality: 'fanatic', negotiable: false,
                  dialog: { intro: ['Valdrath is eternal! You will burn!'], combat: ['For the Great Dragon!'], lowHealth: ['The flames... will rise again...'] }},
                { name: 'Lesser Drake', intelligence: 2, canSpeak: false }
            ],
            'dark-dungeon': [
                { name: 'Shadow Creature', intelligence: 1, canSpeak: false },
                { name: 'Corrupted Soul', intelligence: 3, canSpeak: true, personality: 'tragic', negotiable: true,
                  dialog: { intro: ['Help... me... please...'], combat: ['I can\'t... control it...'], lowHealth: ['Free... at last...'] }},
                { name: 'Living Curse', intelligence: 1, canSpeak: false }
            ],
            'rogue-path': [
                { name: 'Guild Assassin', intelligence: 4, canSpeak: true, personality: 'professional', negotiable: true,
                  dialog: { intro: ['Nothing personal. Just business.'], combat: ['You\'re good. But I\'m better.'], lowHealth: ['Tell them... I tried...'] }},
                { name: 'Corrupt Guard', intelligence: 4, canSpeak: true, personality: 'mercenary', negotiable: true,
                  dialog: { intro: ['The Coin Masters pay better than the crown.'], combat: ['Orders are orders!'], lowHealth: ['Worth... more alive...'] }},
                { name: 'Rival Thief', intelligence: 4, canSpeak: true, personality: 'desperate', negotiable: true,
                  dialog: { intro: ['Your reputation dies with you!'], combat: ['I\'ll take your place!'], lowHealth: ['I... I just wanted... to matter...'] }}
            ],
            'mystic-journey': [
                { name: 'Arcane Elemental', intelligence: 2, canSpeak: false },
                { name: 'Jealous Student', intelligence: 4, canSpeak: true, personality: 'envious', negotiable: true,
                  dialog: { intro: ['You don\'t deserve that power!'], combat: ['I should be the chosen one!'], lowHealth: ['Why... why aren\'t I good enough...'] }},
                { name: 'Magical Experiment', intelligence: 3, canSpeak: true, personality: 'confused', negotiable: true,
                  dialog: { intro: ['What... what am I?'], combat: ['Make it stop!'], lowHealth: ['Thank you... for ending this...'] }}
            ],
            'survival': [
                { name: 'Forest Predator', intelligence: 2, canSpeak: false },
                { name: 'Twisted Human', intelligence: 3, canSpeak: true, personality: 'feral', negotiable: false,
                  dialog: { intro: ['Hungry... so hungry...'], combat: ['Fresh meat!'], lowHealth: ['The forest... calls...'] }},
                { name: 'The Hunter', intelligence: 4, canSpeak: true, personality: 'calculating', negotiable: true,
                  dialog: { intro: ['Finally. Worthy prey.'], combat: ['You\'re more skilled than the others.'], lowHealth: ['I... miscalculated...'] }}
            ]
        };
        
        const intros = combatIntros[scenarioKey] || [`⚔️ Danger emerges from the shadows!`];
        const introIndex = Math.floor(Math.random() * intros.length);
        response += intros[introIndex];
        
        // Select the matching enemy for this intro
        const enemies = scenarioEnemies[scenarioKey];
        const specificEnemy = enemies ? enemies[introIndex] : null;
        
        if (gameState.pendingCombatTimeout) {
            clearTimeout(gameState.pendingCombatTimeout);
        }
        gameState.pendingCombatTimeout = setTimeout(() => {
            addStory(initiateCombat(null, specificEnemy), 'combat');
            gameState.pendingCombatTimeout = null;
        }, 1000);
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
            
            updateStats();
            if (player.inventory) updateInventoryDisplay();
        } else {
            response += `Your ${charClass.name} instincts serve you well!`;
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
        response += `✨ This could be useful later!\n`;
        
    } else if (roll < 0.50) {
        // Find gold and supplies
        const findings = [
            { item: 'hidden treasure chest', goldMin: 60, goldMax: 120 },
            { item: 'merchant\'s lost pouch', goldMin: 40, goldMax: 80 },
            { item: 'ancient coin cache', goldMin: 80, goldMax: 150 },
            { item: 'bandit stash', goldMin: 50, goldMax: 100 }
        ];
        
        const finding = findings[Math.floor(Math.random() * findings.length)];
        
        response += `🔍 You discover **${finding.item}**!\n\n`;
        response += `It looks valuable, but you'll need to return to town to claim its worth.`;
        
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
        
    } else if (roll < 0.85) {
        // Trap or hazard
        response += `⚠️ You spot a trap just in time!\n\n`;
        
        if (charClass.name === 'Rogue') {
            response += `Your rogue training allows you to disarm it expertly.`;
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
    
    // Check if in combat with negotiable enemy - ONLY REQUIRE ROLL IN COMBAT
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
        
        // Set up negotiation roll - ONLY IN COMBAT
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
    
    // Regular talk interaction (not in combat) - NO DICE ROLL NEEDED FOR SIMPLE CONVERSATION
    let response = '';
    
    // Charisma-based classes get better dialogue
    if (charClass.name === 'Bard' || charClass.name === 'Paladin' || charClass.name === 'Warlock') {
        response = `💬 Your natural charisma as a ${charClass.name} opens doors that might stay closed to others.\n\n`;
        response += `"You're different from other adventurers," they say, studying you carefully. `;
        response += `"A ${race.name} ${charClass.name}... interesting. I'll tell you what I know..."\n\n`;
        response += `They reveal crucial information about the path ahead, warning of dangers and hinting at hidden opportunities.`;
    } else {
        response = `💬 You strike up a conversation. As a ${race.name}, your unique perspective catches their attention.\n\n`;
        response += `"A ${charClass.name}, eh? We need more like you around here," they say. `;
        response += `"Let me share something useful..."\n\n`;
        response += `They provide helpful advice about your journey.`;
    }
    
    // No automatic rewards for conversation
    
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
        // Clear any pending combat timeout before setting a new one
        if (gameState.pendingCombatTimeout) {
            clearTimeout(gameState.pendingCombatTimeout);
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
// ==================== CREATIVE ACTION RESPONSE SYSTEM ====================
// This function actually responds to what the player tries to do, not just redirect to story events
function generateCreativeActionResponse(action, player, charClass, race, scenarioKey) {
    const input = action.toLowerCase();
    let response = '';
    
    // Parse the action to understand intent
    const hasViolence = /kill|murder|stab|slay|slaughter|assassinate|execute|destroy/i.test(input);
    const hasNPC = /npc|person|people|villager|merchant|guard|townsfolk|citizen|survivor/i.test(input);
    const hasItem = /sword|weapon|armor|shield|staff|bow|legendary|epic|magical|powerful/i.test(input);
    const hasPull = /pull|summon|conjure|grab|take|get|obtain|find/i.test(input);
    const hasDance = /dance|sing|party|celebrate/i.test(input);
    const hasFly = /fly|levitate|float|soar/i.test(input);
    const hasSteal = /steal|rob|pickpocket|loot/i.test(input);
    const hasBurn = /burn|fire|ignite|torch/i.test(input);
    const hasBreak = /break|smash|destroy|demolish/i.test(input);
    
    // VIOLENT ACTIONS AGAINST NPCS
    if (hasViolence && hasNPC) {
        response = `**${player.name}** raises their weapon toward innocent people!\n\n`;
        
        // NPCs react with horror and defense
        const roll = Math.random();
        if (roll < 0.6) {
            // Guards intervene
            response += `Before you can strike, **town guards** rush forward, weapons drawn!\n\n`;
            response += `🛡️ **Guard Captain**: "STOP! Drop your weapon or face the king's justice!"\n\n`;
            response += `Terrified civilians flee. Some weep. Others stare at you in disbelief.\n\n`;
            response += `You've crossed a line. Violence against innocents brings consequences.`;
            
            // Reputation loss
            gameState.storyContext.moralityScore -= 20;
            gameState.storyContext.keyDecisions.push('Threatened innocents - guards alerted');
            
            // Initiate combat with guards - specify guard as enemy
            const guardEnemy = {
                name: 'Town Guard',
                intelligence: 4,
                canSpeak: true,
                personality: 'duty_bound',
                negotiable: true,
                dialog: {
                    intro: ['Stand down! You are under arrest!', 'Drop your weapon, by order of the crown!'],
                    combat: ['For justice!', 'You will answer for your crimes!', 'Surrender now!'],
                    lowHealth: ['Reinforcements... coming...', 'You\'ll hang for this...']
                }
            };
            const timeoutId1 = setTimeout(() => {
                addStory(`The guards attack! ⚔️`, 'combat');
                const timeoutId2 = setTimeout(() => addStory(initiateCombat(null, guardEnemy), 'combat'), 500);
                gameState.allPendingTimeouts.push(timeoutId2);
            }, 1500);
            gameState.allPendingTimeouts.push(timeoutId1);
        } else if (roll < 0.85) {
            // NPCs fight back or flee
            response += `Screams erupt! People scatter in terror. But not all flee...\n\n`;
            response += `A **brave villager** picks up a pitchfork, hands shaking but defiant.\n\n`;
            response += `💬 "We've survived monsters and darkness. We won't fall to you!"\n\n`;
            response += `Others join them. Desperate people defending their lives.`;
            
            gameState.storyContext.moralityScore -= 15;
            gameState.storyContext.keyDecisions.push('Attacked civilians - they fought back');
            
            // Spawn desperate villagers as enemies
            const villagerEnemy = {
                name: 'Desperate Villagers',
                intelligence: 4,
                canSpeak: true,
                personality: 'desperate_defenders',
                negotiable: true,
                dialog: {
                    intro: ['We won\'t let you hurt anyone else!', 'Stand together! We can stop this monster!'],
                    combat: ['For our families!', 'We\'ve lost too much already!', 'You picked the wrong people to threaten!'],
                    lowHealth: ['Please... we just wanted to live...', 'Why... why did you do this...']
                }
            };
            const timeoutId1 = setTimeout(() => {
                addStory(`The desperate townsfolk defend themselves! ⚔️`, 'combat');
                const timeoutId2 = setTimeout(() => addStory(initiateCombat(null, villagerEnemy), 'combat'), 500);
                gameState.allPendingTimeouts.push(timeoutId2);
            }, 1500);
            gameState.allPendingTimeouts.push(timeoutId1);
        } else {
            // Something worse intervenes
            response += `As you move to strike, **reality itself recoils**.\n\n`;
            response += `A blinding light. A thunderous voice: "**ENOUGH.**"\n\n`;
            response += `Divine intervention. A deity watching over the innocent has taken notice.\n\n`;
            response += `💥 Your weapon is torn from your grasp. Holy fire burns your hands.\n\n`;
            const damage = 20 + Math.floor(Math.random() * 15);
            player.hp -= damage;
            response += `💔 -${damage} HP from divine wrath!\n\n`;
            response += `The NPCs stare in awe. You've been judged... and found wanting.`;
            
            gameState.storyContext.moralityScore -= 25;
            gameState.storyContext.keyDecisions.push('Divine intervention prevented massacre');
            updateStats();
        }
        
    // TRYING TO CHEAT (Pulling legendary items from nowhere)
    } else if (hasPull && hasItem && /legendary|epic|god|ultimate|infinite/i.test(input)) {
        response = `**${player.name}** reaches for a legendary weapon that... doesn't exist.\n\n`;
        response += `You search your belongings, your surroundings, even the very air around you.\n\n`;
        response += `But reality doesn't work that way. Legendary weapons are **earned**, not conjured from imagination.\n\n`;
        response += `💭 *Perhaps you should seek such treasures through quests, not wishful thinking.*\n\n`;
        response += `Your current equipment will have to suffice. True heroes prove themselves with what they have.`;
        
    // DANCING/SILLY ACTIONS - Require dice roll
    } else if (hasDance) {
        response = `**${player.name}** attempts to ${input.includes('dance') ? 'dance' : 'sing'}!\n\n`;
        
        // Set up for dance/performance roll
        gameState.pendingAction = 'dance';
        gameState.pendingActionContext = { action: input, raceName: race.name, className: charClass.name };
        gameState.waitingForCreativeRoll = true;
        showDicePanel('Roll a d20 to see how well you perform!', 20);
        response += `🎲 **Roll the d20!** (15+ = Spectacular, 10-14 = Good, 5-9 = Awkward, 1-4 = Embarrassing)`;
        return response;
        
    // ATTEMPTING TO FLY (without ability)
    } else if (hasFly && !player.abilities.some(a => a.toLowerCase().includes('fly') || a.toLowerCase().includes('levitate'))) {
        response = `**${player.name}** attempts to fly!\n\n`;
        response += `You leap into the air with determination... and gravity reminds you of its existence.\n\n`;
        response += `*Thud.*\n\n`;
        const damage = 3 + Math.floor(Math.random() * 5);
        player.hp -= damage;
        response += `💔 -${damage} HP from the embarrassing landing.\n\n`;
        response += `💭 *Perhaps you should seek magical means of flight. Or stick to walking.*\n\n`;
        response += `The laws of physics remain undefeated.`;
        updateStats();
        
    // STEALING/THIEVERY
    } else if (hasSteal) {
        response = `**${player.name}** looks for something to steal...\n\n`;
        
        if (charClass.name === 'Rogue' || charClass.name === 'Thief') {
            const roll = Math.random();
            if (roll < 0.6) {
                // Success
                const gold = 15 + Math.floor(Math.random() * 30);
                player.gold += gold;
                response += `Your nimble fingers work their magic. No one notices as you pocket:\n\n`;
                response += `💰 +${gold} gold!\n\n`;
                response += `Old habits die hard. But this is survival, not crime... right?\n\n`;
                response += `👤 *Your Rogue training pays off - smooth as silk.*`;
                updateStats();
            } else {
                // Caught!
                response += `Your hand reaches for a purse... and closes around a wrist instead.\n\n`;
                response += `🛡️ "Thief!" someone shouts. Guards approach rapidly.\n\n`;
                response += `Time to run... or fight!`;
                const timeoutId1 = setTimeout(() => {
                    addStory(`The guards close in! ⚔️`, 'combat');
                    const timeoutId2 = setTimeout(() => addStory(initiateCombat(), 'combat'), 500);
                    gameState.allPendingTimeouts.push(timeoutId2);
                }, 1500);
                gameState.allPendingTimeouts.push(timeoutId1);
            }
        } else {
            response += `You're no trained thief. Your clumsy attempt is noticed immediately.\n\n`;
            response += `🛡️ "Stop right there!" voices call out.\n\n`;
            response += `Perhaps leave thievery to the professionals... or don't steal at all.`;
            gameState.storyContext.moralityScore -= 5;
        }
        
    // BURNING THINGS
    } else if (hasBurn) {
        response = `**${player.name}** attempts to set something ablaze!\n\n`;
        
        const hasFireAbility = player.abilities.some(a => /fire|flame|burn/i.test(a));
        if (hasFireAbility || race.name === 'Dragonborn') {
            response += `Flames erupt from your ${race.name === 'Dragonborn' ? 'draconic breath' : 'magical will'}!\n\n`;
            response += `🔥 Fire spreads quickly. Smoke billows. The destruction is real.\n\n`;
            response += `Whatever you targeted is now burning. Along with anything nearby.\n\n`;
            response += `Fire doesn't discriminate. It consumes all.`;
            
            const roll = Math.random();
            if (roll < 0.4) {
                response += `\n\nThe smoke attracts attention. Something dangerous approaches!`;
                const timeoutId1 = setTimeout(() => {
                    addStory(`Drawn by the flames, a creature attacks! ⚔️`, 'combat');
                    const timeoutId2 = setTimeout(() => addStory(initiateCombat(), 'combat'), 500);
                    gameState.allPendingTimeouts.push(timeoutId2);
                }, 1500);
                gameState.allPendingTimeouts.push(timeoutId1);
            }
        } else {
            response += `You have no means to conjure fire. Your attempts produce only sparks.\n\n`;
            response += `💭 *Perhaps find a torch, or learn fire magic?*\n\n`;
            response += `Arson requires tools... or power you don't yet possess.`;
        }
        
    // BREAKING/DESTROYING THINGS
    } else if (hasBreak) {
        response = `**${player.name}** smashes into the nearest object with ${charClass.name} fury!\n\n`;
        
        const roll = Math.random();
        if (roll < 0.4) {
            response += `*CRASH!* The destruction is satisfying. Debris scatters.\n\n`;
            response += `Amid the rubble, something glints...\n\n`;
            const gold = 10 + Math.floor(Math.random() * 25);
            player.gold += gold;
            response += `💰 +${gold} gold was hidden inside!\n\n`;
            response += `Sometimes violence has its rewards.`;
            updateStats();
        } else if (roll < 0.7) {
            response += `The object breaks... and so does your weapon hand.\n\n`;
            const damage = 5 + Math.floor(Math.random() * 10);
            player.hp -= damage;
            response += `💔 -${damage} HP from the recoil!\n\n`;
            response += `That was sturdier than it looked. Perhaps choose targets more carefully.`;
            updateStats();
        } else {
            response += `The noise echoes loudly. **Very** loudly.\n\n`;
            response += `Whatever else is in this area definitely heard that.\n\n`;
            response += `Heavy footsteps approach...`;
            const timeoutId1 = setTimeout(() => {
                addStory(`Your destruction attracted something! ⚔️`, 'combat');
                const timeoutId2 = setTimeout(() => addStory(initiateCombat(), 'combat'), 500);
                gameState.allPendingTimeouts.push(timeoutId2);
            }, 1500);
            gameState.allPendingTimeouts.push(timeoutId1);
        }
        
    // TRULY GENERIC - Make it creative and responsive with dice rolls
    } else {
        response = `**${player.name}** attempts to ${action.toLowerCase()}!\n\n`;
        
        // Set up for generic creative action roll
        gameState.pendingAction = 'creative';
        gameState.pendingActionContext = { action: input, raceName: race.name, className: charClass.name };
        gameState.waitingForCreativeRoll = true;
        showDicePanel('Roll a d20 to see how well it goes!', 20);
        response += `🎲 **Roll the d20!** (15+ = Excellent, 10-14 = Decent, 5-9 = Mediocre, 1-4 = Backfired)`;
        return response;
    }
    
    return response;
}
// ==================== CREATIVE ACTION ROLL RESOLUTION ====================
function resolveCreativeActionRoll(rollResult) {
    const player = gameState.player;
    const context = gameState.pendingActionContext || {};
    const action = gameState.pendingAction;
    
    gameState.waitingForCreativeRoll = false;
    hideDicePanel();
    
    let response = `🎲 You rolled: **${rollResult}**\n\n`;
    
    if (action === 'dance') {
        if (rollResult >= 15) {
            response += `✨ **SPECTACULAR PERFORMANCE!**\n\nYour ${context.action.includes('dance') ? 'dance moves' : 'singing'} are absolutely magnificent!\n\n`;
            response += `Even in this dark place, your performance brings light. Observers are mesmerized.\n\n`;
            response += `💚 The morale boost lifts your spirits! +15 HP\n\n`;
            response += `🌟 *That was genuinely impressive. You looked super cool.*`;
            player.heal(15);
            updateStats();
        } else if (rollResult >= 10) {
            response += `👍 **Not bad!**\n\nYour performance is decent. Nothing spectacular, but respectable.\n\n`;
            response += `🎵 *You pulled it off pretty well! Nice job.*`;
        } else if (rollResult >= 5) {
            response += `😅 **Awkward but endearing...**\n\nYour attempt is... well, it's something.\n\n`;
            response += `Not winning any awards, but you gave it your all.\n\n`;
            response += `💭 *Points for trying, at least.*`;
        } else {
            response += `😬 **Oh no...**\n\nThat was... painful to watch.\n\n`;
            response += `You trip, stumble, or hit the wrong note (or all of the above).\n\n`;
            const damage = 2 + Math.floor(Math.random() * 4);
            player.hp -= damage;
            response += `💔 -${damage} HP from embarrassment (and maybe a bruise)\n\n`;
            response += `🤦 *Perhaps stick to adventuring.*`;
            updateStats();
        }
    } else if (action === 'acrobatics') {
        if (rollResult >= 15) {
            response += `🤸 **PERFECT LANDING!**\n\n`;
            response += `Your ${context.action} is executed flawlessly!\n\n`;
            response += `With ${context.raceName} grace, you stick the landing perfectly.\n\n`;
            response += `✨ *Your ${context.action} made you look super cool. Absolutely nailed it!*`;
        } else if (rollResult >= 10) {
            response += `✅ **Success!**\n\nYou complete the maneuver successfully.\n\n`;
            response += `Not the most elegant, but you got the job done.\n\n`;
            response += `👍 *Solid performance! You pulled it off.*`;
        } else if (rollResult >= 5) {
            response += `😅 **Awkward landing...**\n\nYou manage the ${context.action}, but barely.\n\n`;
            const damage = 3 + Math.floor(Math.random() * 5);
            player.hp -= damage;
            response += `💔 -${damage} HP from the rough landing\n\n`;
            response += `💭 *Maybe practice that one more.*`;
            updateStats();
        } else {
            response += `💥 **SPECTACULAR FAILURE!**\n\n`;
            response += `You attempt the ${context.action} and gravity wins decisively.\n\n`;
            response += `*Thud.* That's going to leave a bruise.\n\n`;
            const damage = 7 + Math.floor(Math.random() * 8);
            player.hp -= damage;
            response += `💔 -${damage} HP from the painful fall\n\n`;
            response += `🤕 *Ouch. That didn't go well at all.*`;
            updateStats();
        }
    } else if (action === 'creative') {
        if (rollResult >= 15) {
            response += `🌟 **EXCELLENT EXECUTION!**\n\n`;
            response += `Your creative approach works brilliantly!\n\n`;
            response += `As a ${context.className}, you've proven that unconventional thinking wins the day.\n\n`;
            response += `✨ *That was genuinely clever. Well done!*`;
        } else if (rollResult >= 10) {
            response += `✅ **Decent result!**\n\nYour attempt works reasonably well.\n\n`;
            response += `It's not perfect, but your ${context.raceName} instincts guide you through.\n\n`;
            response += `👍 *Not bad at all. It worked!*`;
        } else if (rollResult >= 5) {
            response += `😐 **Mediocre outcome...**\n\nThe action sort of works. Kind of.\n\n`;
            response += `Results are mixed. Could've been better, could've been worse.\n\n`;
            response += `🤷 *Meh. It's fine, I guess.*`;
        } else {
            response += `💥 **BACKFIRED!**\n\nYour creative action goes horribly wrong!\n\n`;
            response += `Sometimes unconventional approaches have... unconventional consequences.\n\n`;
            const damage = 4 + Math.floor(Math.random() * 6);
            player.hp -= damage;
            response += `💔 -${damage} HP from the mishap\n\n`;
            response += `😬 *That... did not go as planned.*`;
            updateStats();
            
            // Chance to attract enemies
            if (Math.random() < 0.4) {
                response += `\n\n⚠️ The commotion attracted attention!`;
                const timeoutId1 = setTimeout(() => {
                    addStory(`Something emerges from the shadows! ⚔️`, 'combat');
                    const timeoutId2 = setTimeout(() => addStory(initiateCombat(), 'combat'), 500);
                    gameState.allPendingTimeouts.push(timeoutId2);
                }, 1500);
                gameState.allPendingTimeouts.push(timeoutId1);
            }
        }
    }
    
    addStory(response, 'narrator');
    updateQuickActions();
}
// ==================== DAMAGE ROLL RESOLUTION ====================
function resolveDamageRoll(rollResult) {
    const player = gameState.player;
    const enemy = gameState.enemy;
    const damageContext = gameState.pendingDamageContext;
    
    gameState.waitingForDamageRoll = false;
    hideDicePanel();
    
    if (!enemy || !damageContext) {
        addStory('Error: Combat state lost!', 'narrator');
        return;
    }
    
    let response = `🎲 **Damage Roll:** `;
    
    // For simplicity, treat single die roll as representative of all dice
    // In a full D&D game, you'd roll multiple dice, but here we'll multiply the single roll
    const numDice = damageContext.numDice || 1;
    const diceSides = damageContext.diceSides || 6;
    
    // If rolling multiple dice, simulate by averaging
    let damageRolled;
    if (numDice > 1) {
        // Use the rolled die as one die, and roll the rest
        let totalRoll = rollResult;
        const additionalRolls = [];
        for (let i = 1; i < numDice; i++) {
            const roll = rollDice(diceSides);
            additionalRolls.push(roll);
            totalRoll += roll;
        }
        damageRolled = totalRoll;
        if (additionalRolls.length > 0) {
            response += `[${rollResult}, ${additionalRolls.join(', ')}] = ${damageRolled}`;
        } else {
            response += `${rollResult}`;
        }
    } else {
        damageRolled = rollResult;
        response += `${rollResult}`;
    }
    
    // Add modifier
    const totalDamage = damageRolled + (damageContext.modifier || 0);
    
    if (damageContext.modifier && damageContext.modifier > 0) {
        response += ` + ${damageContext.modifier}`;
    }
    response += ` = **${totalDamage} damage**!\n\n`;
    
    enemy.hp -= totalDamage;
    
    // Enemy reacts with dialog if intelligent
    if (enemy.hp > 0 && enemy.canSpeak && enemy.dialog && enemy.dialog.combat && Math.random() < 0.6) {
        const combatLine = enemy.dialog.combat[Math.floor(Math.random() * enemy.dialog.combat.length)];
        response += `💬 **${enemy.name}**: "${combatLine}"\n\n`;
    }
    
    if (enemy.hp <= 0) {
        // Enemy defeated
        if (enemy.canSpeak && enemy.dialog && enemy.dialog.lowHealth) {
            const finalWords = enemy.dialog.lowHealth[Math.floor(Math.random() * enemy.dialog.lowHealth.length)];
            response += `💬 **${enemy.name}** (dying): "${finalWords}"\n\n`;
        }
        
        trackEnemyDefeated(enemy.name);
        
        response += `🎉 The ${enemy.name} is defeated! You gain **${enemy.gold} gold** and **${enemy.exp} experience**.`;
        player.gold += enemy.gold;
        player.gainExperience(enemy.exp);
        
        // Loot drops
        const dropChance = Math.random();
        const lootThreshold = enemy.difficulty === 'easy' ? 0.3 : enemy.difficulty === 'hard' ? 0.7 : 0.5;
        
        if (dropChance < lootThreshold) {
            const loot = rollLoot(enemy.difficulty);
            if (loot) {
                const rarityEmoji = getRarityEmoji(loot.rarity);
                response += `\n\n${rarityEmoji} **${loot.rarity.toUpperCase()} LOOT FOUND:** ${loot.name}`;
                player.inventory.push(loot.name);
                const bonusText = applyItemBonus(player, loot);
                if (bonusText) response += `\n✨ ${bonusText}`;
                updateInventoryDisplay();
            }
        }
        
        gameState.inCombat = false;
        gameState.enemy = null;
        gameState.pendingDamageContext = null;
        gameState.narrativeState.consecutiveCombats++;
        gameState.narrativeState.lastEventType = 'combat_victory';
        updateQuickActions();
        updateStats();
        addStory(response, 'combat');
        return;
    }
    
    // Check if enemy is at low health
    if (enemy.canSpeak && enemy.dialog && enemy.dialog.lowHealth && 
        enemy.hp < enemy.maxHp * 0.3 && !enemy.hasSpokenLowHealth) {
        const lowHealthLine = enemy.dialog.lowHealth[Math.floor(Math.random() * enemy.dialog.lowHealth.length)];
        response += `💬 **${enemy.name}**: "${lowHealthLine}"\n\n`;
        enemy.hasSpokenLowHealth = true;
    }
    
    // Enemy counterattack
    const enemyDamage = Math.floor(Math.random() * enemy.attack) + 3;
    player.hp -= enemyDamage;
    response += `🔥 The ${enemy.name} retaliates, dealing **${enemyDamage} damage** to you!\n`;
    
    if (player.hp <= 0) {
        if (enemy.canSpeak && enemy.dialog && enemy.dialog.victory) {
            const victoryLine = enemy.dialog.victory[Math.floor(Math.random() * enemy.dialog.victory.length)];
            response += `\n💬 **${enemy.name}**: "${victoryLine}"\n\n`;
        }
        response += `💀 You have been defeated by the ${enemy.name}. Game over.`;
        gameState.inCombat = false;
        updateStats();
        addStory(response, 'combat');
        return;
    }
    
    response += `\n**Your HP:** ${player.hp}/${player.maxHp}\n**Enemy HP:** ${enemy.hp}/${enemy.maxHp}`;
    
    // Clear combat context so player can attack again
    gameState.pendingDamageContext = null;
    
    updateStats();
    addStory(response, 'combat');
    updateQuickActions();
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
        
    // PERCEPTION CHECK - Roll to see details
    } else if (input.includes('perception') || input.includes('roll perception') || input.includes('perception check') || 
               (input.includes('look') && (input.includes('carefully') || input.includes('closely') || input.includes('around')))) {
        return handlePerceptionCheck(action);
        
    // LOOKING/OBSERVING (simple, no roll)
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
            const timeoutId = setTimeout(() => addStory(initiateCombat(), 'combat'), 1500);
            gameState.allPendingTimeouts.push(timeoutId);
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
        
    // CLIMBING/JUMPING/ACROBATICS - Require dice roll
    } else if (input.includes('climb') || input.includes('jump') || input.includes('leap') || input.includes('vault') || input.includes('backflip') || input.includes('flip') || input.includes('acrobat')) {
        response = `**${player.name}** attempts to ${action.toLowerCase()}!\n\n`;
        
        // Set up for acrobatics roll
        gameState.pendingAction = 'acrobatics';
        gameState.pendingActionContext = { action: input, raceName: race.name };
        gameState.waitingForCreativeRoll = true;
        showDicePanel('Roll a d20 for your acrobatics check!', 20);
        response += `🎲 **Roll the d20!** (15+ = Perfect landing, 10-14 = Success, 5-9 = Awkward, 1-4 = Fall)`;
        return response;
        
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
            const timeoutId = setTimeout(() => addStory(initiateCombat(), 'combat'), 1500);
            gameState.allPendingTimeouts.push(timeoutId);
        } else if (roll < 0.7) {
            response = `Your call echoes and fades. After a moment, a distant voice responds: "Is someone there? Help us!"`;
            gameState.storyContext.questHints.push('survivors nearby');
        } else {
            response = `Your voice echoes into silence. Nothing responds... but now anything nearby knows you're here.`;
            gameState.storyContext.recentActions.unshift('loud');
        }
        
    // DEFAULT - Truly respond to creative player actions
    } else {
        // Directly respond to what the player tried to do
        response = generateCreativeActionResponse(action, player, charClass, race, scenarioKey);
    }
    
    return response;
}
function initiateCombat(location = null, specificEnemy = null) {
    const player = gameState.player;
    const scenario = gameState.scenario;
    
    // Determine difficulty based on player level
    const difficulty = getDifficultyForLevel(player.level);
    
    // Select enemy based on location and difficulty
    let enemyTemplate;
    let enemyPool = [];
    
    // If a specific enemy type is requested, use that
    if (specificEnemy) {
        if (typeof specificEnemy === 'string') {
            enemyTemplate = { name: specificEnemy, intelligence: 4, canSpeak: true };
        } else {
            enemyTemplate = specificEnemy;
        }
    }
    // Try location-based first
    else if (location && ENEMIES_BY_LOCATION[location] && ENEMIES_BY_LOCATION[location][difficulty]) {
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
        hpMultiplier = 0.4;  // Reduced from 0.8 for faster combat
        attackMultiplier = 0.7;  // Reduced from 0.9
    } else if (difficulty === 'medium') {
        hpMultiplier = 0.8;  // Medium difficulty
        attackMultiplier = 1.0;
    } else if (difficulty === 'hard') {
        hpMultiplier = 1.3;
        attackMultiplier = 1.2;
    }
    
    const enemy = {
        name: enemyTemplate.name,
        hp: Math.floor((30 + (player.level * 15)) * hpMultiplier),  // Reduced base HP from 50 to 30
        maxHp: Math.floor((30 + (player.level * 15)) * hpMultiplier),
        attack: Math.floor((6 + (player.level * 2)) * attackMultiplier),  // Reduced base attack from 8 to 6
        ac: Math.floor(10 + (player.level * 0.5) + (difficulty === 'easy' ? -2 : difficulty === 'hard' ? 2 : 0)),  // AC scales slower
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
    
    let animate = null;
    animate = setInterval(() => {
        const tempResult = Math.floor(Math.random() * sides) + 1;
        if (diceValue) diceValue.textContent = tempResult;
        counter++;
        
        if (counter >= steps) {
            if (animate) {
                clearInterval(animate);
                animate = null;
            }
            const finalResult = rollDice(sides);
            if (diceValue) diceValue.textContent = finalResult;
            
            if (diceIcon) {
                diceIcon.classList.remove('rolling');
            }
            
            // Store result if waiting for roll
            if (gameState.waitingForDiceRoll || gameState.waitingForFleeRoll || 
                gameState.waitingForNegotiationRoll || gameState.waitingForTrapRoll || 
                gameState.waitingForCreativeRoll || gameState.waitingForPerceptionRoll ||
                gameState.waitingForAttackRoll || gameState.waitingForDamageRoll) {
                gameState.lastDiceRoll = { sides, result: finalResult };
                const timeoutId = setTimeout(() => {
                    if (gameState.waitingForTrapRoll) {
                        resolveTrapRoll(finalResult);
                    } else if (gameState.waitingForPerceptionRoll) {
                        resolvePerceptionRoll(finalResult);
                    } else {
                        resolveCombatWithRoll(finalResult);
                    }
                }, 1000);
                gameState.allPendingTimeouts.push(timeoutId);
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
        const timeoutId = setTimeout(() => {
            dicePanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 100);
        gameState.allPendingTimeouts.push(timeoutId);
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
    const enemyNameLower = (enemy.name || '').toLowerCase();
    
    // Basic attack always available
    actions.push({
        type: 'attack',
        description: 'attacks with deadly intent!',
        weight: 50
    });
    
    // Flying creatures - can take to the air
    if (enemyNameLower.includes('dragon') || enemyNameLower.includes('wyvern') || 
        enemyNameLower.includes('harpy') || enemyNameLower.includes('bat') || 
        enemyNameLower.includes('hawk') || enemyNameLower.includes('eagle') ||
        enemyNameLower.includes('gargoyle') || enemyNameLower.includes('griffon')) {
        
        actions.push({
            type: 'tactical',
            description: 'takes flight, circling above!',
            effect: '🦅 The creature soars upward, making it harder to hit!\n⚠️ Your next attack has disadvantage!',
            tactical: 'fly_up',
            weight: 25
        });
        
        actions.push({
            type: 'special',
            description: 'dives from above with tremendous speed!',
            effect: '💨 The diving attack is devastating!',
            damage: Math.floor(Math.random() * 15) + 8,
            weight: 30
        });
    }
    
    // Dragons get extra special abilities
    if (enemyNameLower.includes('dragon')) {
        actions.push({
            type: 'special',
            description: 'unleashes a breath of fire!',
            effect: '🔥 Flames engulf the area!',
            damage: Math.floor(Math.random() * 20) + 10,
            weight: 40
        });
        actions.push({
            type: 'tactical',
            description: 'beats its mighty wings!',
            effect: '💨 You\'re knocked back by the powerful gust!\n⚠️ You lose your next action!',
            damage: Math.floor(Math.random() * 8) + 3,
            tactical: 'knockback',
            weight: 20
        });
    }
    
    // Goblin behavior
    if (enemyNameLower.includes('goblin')) {
        actions.push({
            type: 'special',
            description: 'throws a crude bomb!',
            effect: '💣 The bomb explodes near you!',
            damage: Math.floor(Math.random() * 6) + 2,
            weight: 20
        });
        actions.push({
            type: 'tactical',
            description: 'scurries behind cover!',
            effect: '🛡️ The goblin hides, making it harder to hit!\n⚠️ Defense increased!',
            tactical: 'take_cover',
            weight: 25
        });
        if (healthPercent < 30) {
            actions.push({
                type: 'special',
                description: 'attempts to flee in panic!',
                effect: '🏃 The goblin runs in circles screaming but stays in combat!',
                weight: 30
            });
        }
    }
    
    // Troll regeneration
    if (enemyNameLower.includes('troll')) {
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
    }
    
    // Spellcasters
    if (enemyNameLower.includes('wizard') || enemyNameLower.includes('mage') || 
        enemyNameLower.includes('sorcerer') || enemyNameLower.includes('lich')) {
        actions.push({
            type: 'special',
            description: 'casts a magic missile!',
            effect: '⚡ Magical bolts strike you unerringly!',
            damage: Math.floor(Math.random() * 10) + 4,
            weight: 35
        });
        actions.push({
            type: 'heal',
            description: 'casts a healing spell!',
            healAmount: Math.floor(Math.random() * 15) + 5,
            weight: 20
        });
        actions.push({
            type: 'tactical',
            description: 'teleports to a better position!',
            effect: '✨ The mage blinks out of reach!\n⚠️ Your next melee attack misses automatically!',
            tactical: 'teleport',
            weight: 20
        });
    }
    
    // Undead creatures
    if (enemyNameLower.includes('undead') || enemyNameLower.includes('skeleton') || 
        enemyNameLower.includes('zombie') || enemyNameLower.includes('wraith') ||
        enemyNameLower.includes('ghost') || enemyNameLower.includes('vampire')) {
        actions.push({
            type: 'special',
            description: 'releases a horrifying wail!',
            effect: '💀 The deathly shriek chills your soul!',
            damage: Math.floor(Math.random() * 8) + 2,
            weight: 25
        });
        if (enemyNameLower.includes('vampire')) {
            actions.push({
                type: 'special',
                description: 'transforms into a bat swarm!',
                effect: '🦇 Dozens of bats swirl around you!\n⚠️ Hard to target!',
                damage: Math.floor(Math.random() * 6) + 3,
                tactical: 'transform',
                weight: 20
            });
        }
    }
    
    // Beasts and predators
    if (enemyNameLower.includes('beast') || enemyNameLower.includes('wolf') || 
        enemyNameLower.includes('lion') || enemyNameLower.includes('bear') ||
        enemyNameLower.includes('tiger')) {
        actions.push({
            type: 'special',
            description: 'lunges with a savage bite!',
            effect: '🦷 Its fangs tear into you!',
            damage: Math.floor(Math.random() * 10) + 4,
            weight: 30
        });
        actions.push({
            type: 'tactical',
            description: 'circles around, looking for an opening!',
            effect: '🐾 The predator stalks with predatory patience...\n⚠️ Preparing for a powerful strike!',
            tactical: 'stalk',
            weight: 20
        });
    }
    
    // Giants and large creatures
    if (enemyNameLower.includes('giant') || enemyNameLower.includes('ogre') || 
        enemyNameLower.includes('troll') || enemyNameLower.includes('golem')) {
        actions.push({
            type: 'special',
            description: 'stomps the ground with tremendous force!',
            effect: '💥 The shockwave knocks you off balance!',
            damage: Math.floor(Math.random() * 12) + 6,
            weight: 30
        });
    }
    
    // Defensive maneuvers when low health
    if (healthPercent < 40 && healthPercent > 15) {
        actions.push({
            type: 'tactical',
            description: 'adopts a defensive stance!',
            effect: '🛡️ The creature braces for your next attack!\n⚠️ Defense increased, damage reduced!',
            tactical: 'defend',
            weight: 35
        });
    }
    
    // Desperate attacks when very low health
    if (healthPercent < 25) {
        actions.push({
            type: 'special',
            description: 'fights with desperate fury!',
            effect: '😤 The creature attacks with reckless abandon!',
            damage: Math.floor(Math.random() * 15) + 5,
            weight: 40
        });
    }
    
    // Generic special attacks for variety (if no specific ones added)
    if (actions.length === 1) {
        actions.push({
            type: 'special',
            description: 'uses a powerful special attack!',
            effect: '💥 The attack is brutal!',
            damage: Math.floor(Math.random() * 10) + 3,
            weight: 25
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
    
    // Handle attack roll (to hit)
    if (gameState.waitingForAttackRoll && gameState.pendingAttackContext) {
        resolveAttackRoll(rollResult);
        return;
    }
    
    // Handle creative action rolls first
    if (gameState.waitingForCreativeRoll) {
        resolveCreativeActionRoll(rollResult);
        return;
    }
    
    // Handle damage rolls after successful hit
    if (gameState.waitingForDamageRoll) {
        resolveDamageRoll(rollResult);
        return;
    }
    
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
            
        } else if (monsterAction.type === 'tactical') {
            // Tactical maneuvers - positioning, buffs, debuffs
            response += `🎯 **${enemy.name}** ${monsterAction.description}\\n`;
            response += `${monsterAction.effect}\\n`;
            
            // Apply tactical effects
            if (monsterAction.tactical === 'fly_up') {
                enemy.flying = true;
                enemy.defense = (enemy.defense || 5) + 3;
            } else if (monsterAction.tactical === 'take_cover') {
                enemy.defense = (enemy.defense || 5) + 2;
            } else if (monsterAction.tactical === 'defend') {
                enemy.defending = true;
                enemy.defense = (enemy.defense || 5) + 4;
            } else if (monsterAction.tactical === 'teleport') {
                enemy.teleported = true;
            } else if (monsterAction.tactical === 'stalk') {
                enemy.stalking = true;
                enemy.attack = (enemy.attack || 5) + 2;
            }
            
            // Some tactical moves also deal damage
            if (monsterAction.damage) {
                player.hp -= monsterAction.damage;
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
function resolveAttackRoll(rollResult) {
    const player = gameState.player;
    const enemy = gameState.enemy;
    const attackContext = gameState.pendingAttackContext;
    
    if (!attackContext || !enemy) return;
    
    hideDicePanel();
    gameState.waitingForAttackRoll = false;
    
    let response = `🎲 **Attack Roll:** ${rollResult} + ${attackContext.toHitBonus} = **${rollResult + attackContext.toHitBonus}**\n\n`;
    
    const totalAttackRoll = rollResult + attackContext.toHitBonus;
    const isCrit = rollResult === 20;
    const isFumble = rollResult === 1;
    
    // Check for critical fumble
    if (isFumble) {
        response += `💀 **CRITICAL MISS!** Your attack goes horribly wrong!\n\n`;
        response += `You stumble and leave yourself vulnerable!\n\n`;
        
        // Enemy gets opportunity attack
        const enemyDamage = Math.floor(Math.random() * enemy.attack) + 3;
        player.hp -= enemyDamage;
        response += `🔥 The ${enemy.name} seizes the opportunity, dealing **${enemyDamage} damage**!\n`;
        response += `\n**Your HP:** ${player.hp}/${player.maxHp}\n**Enemy HP:** ${enemy.hp}/${enemy.maxHp}`;
        
        gameState.pendingAttackContext = null;
        updateStats();
        checkPlayerDeath();
        addStory(response, 'combat');
        return;
    }
    
    // Check if hit
    if (isCrit || totalAttackRoll >= attackContext.targetAC) {
        let numDice = attackContext.damageDice[0];
        
        if (isCrit) {
            numDice *= 2;
            response += `💥 **CRITICAL HIT!** Damage dice doubled!\n\n`;
        } else {
            response += `✅ **HIT!** (${totalAttackRoll} vs AC ${attackContext.targetAC})\n\n`;
        }
        
        response += `🎲 **Now roll for damage!**\n\n`;
        
        // Store context for damage roll
        gameState.pendingDamageContext = {
            numDice: numDice,
            diceSides: attackContext.damageDice[1],
            modifier: attackContext.modifier,
            isCrit: isCrit,
            attackName: attackContext.attackName,
            extraVsUndead: attackContext.extraVsUndead,
            effect: attackContext.effect,
            effectDesc: attackContext.effectDesc
        };
        gameState.waitingForDamageRoll = true;
        gameState.pendingAttackContext = null;
        
        // Get the damage die type
        const damageDie = attackContext.damageDice[1];
        showDicePanel(`Roll ${numDice}d${damageDie} for damage! (Rolling just one die will count)`, damageDie);
        response += `**Roll a d${damageDie}!** (Your attack deals ${numDice}d${damageDie}+${attackContext.modifier}${isCrit ? ' - DOUBLED!' : ''})`;
        
        addStory(response, 'combat');
        return;
    } else {
        // Miss!
        response += `❌ **MISS!** ${totalAttackRoll} doesn't beat AC ${attackContext.targetAC}\n\n`;
        response += `Your attack fails to penetrate the ${enemy.name}'s defenses!\n\n`;
        
        // Enemy counterattacks
        const enemyDamage = Math.floor(Math.random() * enemy.attack) + 3;
        player.hp -= enemyDamage;
        response += `🔥 The ${enemy.name} counterattacks, dealing **${enemyDamage} damage**!\n`;
        response += `\n**Your HP:** ${player.hp}/${player.maxHp}\n**Enemy HP:** ${enemy.hp}/${enemy.maxHp}`;
        
        gameState.pendingAttackContext = null;
        updateStats();
        checkPlayerDeath();
        addStory(response, 'combat');
        return;
    }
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
function handlePerceptionCheck(action) {
    const player = gameState.player;
    const race = RACES[player.race];
    const charClass = CLASSES[player.charClass];
    
    // Check if already waiting for roll
    if (gameState.waitingForPerceptionRoll) {
        return `Please roll the d20 below to make your perception check!`;
    }
    
    let response = `**${player.name}** focuses intently, examining the surroundings with keen attention...\n\n`;
    
    // Add class/race specific flavor
    if (race.name === 'Elf' || race.name === 'Half-Elf') {
        response += `Your elven senses sharpen, attuned to subtle details others would miss.\n\n`;
    } else if (charClass.name === 'Ranger' || charClass.name === 'Rogue') {
        response += `Your training kicks in - every shadow, every sound, every detail matters.\n\n`;
    } else if (charClass.name === 'Wizard' || charClass.name === 'Sorcerer') {
        response += `You reach out with your arcane senses, detecting magical and mundane alike.\n\n`;
    }
    
    // Store context for the perception check
    gameState.perceptionContext = {
        location: gameState.storyContext?.scenarioKey || 'unknown',
        inCombat: gameState.inCombat,
        enemyPresent: gameState.enemy ? gameState.enemy.name : null,
        turnCount: gameState.turnCount
    };
    
    gameState.waitingForPerceptionRoll = true;
    showDicePanel('Roll a d20 for your Perception check!', 20);
    response += `🎲 **Roll the d20 to see what you notice!**\n\n`;
    response += `(20 = See everything, 15+ = Excellent, 10-14 = Good, 5-9 = Basic, 1-4 = Miss details)`;
    
    return response;
}
function resolvePerceptionRoll(rollResult) {
    const player = gameState.player;
    const context = gameState.perceptionContext || {};
    const scenarioKey = context.location;
    
    hideDicePanel();
    gameState.waitingForPerceptionRoll = false;
    
    let response = `🎲 You rolled: **${rollResult}**\n\n`;
    
    // Scenario-specific detailed perceptions
    const perceptionDetails = {
        'dragon-quest': {
            critical: `💎 **CRITICAL SUCCESS!** Your perception is supernatural!\n\nYou notice EVERYTHING:\n• Dragon scales embedded in rocks - recent, within hours\n• Claw marks on cliff faces show Valdrath's exact patrol patterns\n• A hidden cave entrance behind a waterfall - potential backdoor to the lair\n• Scorch marks form a pattern - the dragon has a blind spot on its left side\n• Fresh tracks of cultists heading toward a secret entrance\n• A glint of magical energy - an ancient dragonslayer weapon is nearby!\n\n✨ **This knowledge could save your life in the coming battle.**`,
            high: `✨ **Excellent perception!**\n\nYou notice important details:\n• Dragon flight patterns suggest it returns to the lair at dusk\n• Cultist camps are positioned along three approaches\n• Weak points in the mountain where you could create an avalanche\n• Signs that someone else was here recently - another dragonslayer perhaps?\n• A hidden path that's less exposed to dragon fire\n\n**This information will help you plan your approach.**`,
            medium: `👁️ **Good observation.**\n\nYou notice:\n• The dragon has been here recently - smoke still rises\n• Multiple paths lead toward the lair\n• Some areas show signs of previous battles\n• The terrain is treacherous but navigable\n\n**Useful information for your quest.**`,
            low: `😐 **You notice the basics.**\n\nYou see:\n• Mountains ahead with smoke\n• Some paths look dangerous\n• It's going to be a tough climb\n\n**Nothing you didn't already know.**`,
            fail: `😓 **You're distracted.**\n\nYou're too focused on the wrong details - the color of rocks, cloud patterns.\nNothing useful catches your attention right now.\n\n**Try again when you're more focused.**`
        },
        'dark-dungeon': {
            critical: `💎 **CRITICAL SUCCESS!** You pierce through the shadows!\n\nYou perceive the truth:\n• Shadow creatures avoid certain buildings - they're protected by old wards\n• Your sister's trail leads to the eastern quarter\n• The Shadow King's weakness - he's bound to his throne, can't leave the palace\n• Hidden survivors in cellars marked with specific symbols\n• A path through shadows that won't alert the curse\n• The Crown's exact location - throne room, inside a shadow cage\n\n✨ **This knowledge might save your sister AND break the curse.**`,
            high: `✨ **Excellent perception!**\n\nYou notice crucial details:\n• Some shadows move against the light - those are the dangerous ones\n• Fresh footprints suggest survivors passed here recently\n• Certain streets have fewer shadow creatures - safer routes\n• The curse is weaker near sources of natural light\n• Symbols on walls - a resistance movement leaves markers\n\n**This could help you navigate safely.**`,
            medium: `👁️ **Good observation.**\n\nYou notice:\n• Shadow creatures patrol in patterns\n• Some buildings still have lights inside\n• The curse seems concentrated in certain areas\n• You can probably avoid the worst of it with care\n\n**Helpful for planning your route.**`,
            low: `😐 **You notice the basics.**\n\nYou see:\n• Lots of shadows\n• Creepy buildings\n• This place is dangerous\n\n**Nothing specific or helpful.**`,
            fail: `😓 **The shadows distract you.**\n\nYou see faces in the darkness, but they're just imagination.\nThe curse makes focus difficult.\n\n**Try again when you're calmer.**`
        },
        'rogue-path': {
            critical: `💎 **CRITICAL SUCCESS!** Your thief's eye sees all!\n\nYou spot EVERYTHING:\n• Midnight is actually Corvin's daughter, working undercover\n• The real killer left a specific calling card - Coin Master's personal assassin\n• Hidden passages in three locations that lead to the vault\n• Guild members loyal to Corvin wear a subtle pin\n• The treasure's true location - not in the vault but in Corvin's safe house\n• Kara has the vault combination tattooed on her wrist in thieves' cant\n\n✨ **You've essentially solved the mystery with this observation!**`,
            high: `✨ **Excellent perception!**\n\nYou notice important clues:\n• Someone is following you - Guild member, can't tell which faction\n• Fresh scratches on certain doors - recently picked locks\n• Coin Master's men are asking about you in taverns\n• A pattern in Corvin's notes that might be coordinates\n• Secret signals between certain NPCs - they're working together\n\n**This intel could save your life.**`,
            medium: `👁️ **Good observation.**\n\nYou notice:\n• Multiple people watching you\n• Some allies might not be trustworthy\n• The Guild is more fractured than you thought\n• There are hidden agendas everywhere\n\n**Trust carefully.**`,
            low: `😐 **You notice the basics.**\n\nYou see:\n• Shady people in alleys\n• The city feels dangerous\n• People are tense\n\n**Nothing you couldn't guess.**`,
            fail: `😓 **Too much going on.**\n\nThe city's chaos overwhelms you. Too many faces, too many sounds.\nYou can't focus on any specific detail.\n\n**Try observing something specific next time.**`
        },
        'mystic-journey': {
            critical: `💎 **CRITICAL SUCCESS!** Your magical sight reveals the truth!\n\nYou perceive the impossible:\n• You're not Archon class - you're BEYOND it, a new classification entirely\n• The Academy is testing you, the "threats" are controlled\n• Your magic is sentient and trying to communicate\n• Sera is secretly a professor in disguise, assigned to watch you\n• The Grand Archmage fears you might surpass them\n• A prophecy in the library mentions someone with your exact power signature\n\n✨ **Understanding your true nature changes everything.**`,
            high: `✨ **Excellent perception!**\n\nYou notice magical details:\n• Ley lines converge directly beneath where you stand\n• Other students' magic reacts to yours involuntarily\n• The Academy's wards are specifically designed to contain you\n• Hidden runes in the walls monitor your power output\n• Some professors avoid looking directly at you\n\n**You're being watched more closely than you realized.**`,
            medium: `👁️ **Good observation.**\n\nYou notice:\n• Your magic affects the environment subtly\n• People treat you differently than other students\n• The Academy has secrets in its architecture\n• Your power is unusual but you knew that\n\n**Confirms what you suspected.**`,
            low: `😐 **You notice the basics.**\n\nYou see:\n• The Academy is huge and magical\n• Students practice spells\n• Everything glows with magic\n\n**Nothing surprising for a magic school.**`,
            fail: `😓 **Magic overload.**\n\nThere's so much magic here your senses can't filter it.\nEverything blurs together in a mess of arcane energy.\n\n**Too much stimulus to focus.**`
        },
        'survival': {
            critical: `💎 **CRITICAL SUCCESS!** You read the jungle like a book!\n\nYou understand everything:\n• The plane crash was sabotaged - specific damage pattern\n• The tribe watching you are guardians, not threats\n• Edible plants marked by specific bird droppings\n• Fresh water source 200 yards northeast\n• The saboteur is another survivor, currently at the beacon\n• Ancient ruins to the south contain shelter and supplies\n• Rescue won't come - you need to find your own way out\n\n✨ **This knowledge could mean the difference between life and death.**`,
            high: `✨ **Excellent perception!**\n\nYou notice survival details:\n• Animal tracks lead to water\n• Certain plants are definitely edible\n• Weather patterns suggest rain in a few hours\n• Someone has been watching from the treeline\n• A crashed supply crate 100 yards west\n\n**This will help you survive.**`,
            medium: `👁️ **Good observation.**\n\nYou notice:\n• Some plants might be edible\n• Animal sounds from multiple directions\n• The jungle is thick but not impassable\n• You're being watched by something\n\n**Basic survival information.**`,
            low: `😐 **You notice the basics.**\n\nYou see:\n• Lots of green plants\n• It's hot and humid\n• Animals make noises\n\n**Nothing particularly useful.**`,
            fail: `😓 **Sensory overload.**\n\nThe jungle is overwhelming - too many sounds, smells, movements.\nYou can't focus on anything specific.\n\n**Try again when you've adapted.**`
        }
    };
    
    // Get appropriate description based on roll
    const scenarioDetails = perceptionDetails[scenarioKey] || {
        critical: `💎 **CRITICAL SUCCESS!** You notice everything with supernatural clarity!`,
        high: `✨ **Excellent perception!** You spot important details others would miss.`,
        medium: `👁️ **Good observation.** You notice useful information.`,
        low: `😐 **Basic observation.** You see what's obvious.`,
        fail: `😓 **You're distracted.** Nothing particularly useful catches your attention.`
    };
    
    if (rollResult === 20) {
        response += scenarioDetails.critical;
    } else if (rollResult >= 15) {
        response += scenarioDetails.high;
    } else if (rollResult >= 10) {
        response += scenarioDetails.medium;
    } else if (rollResult >= 5) {
        response += scenarioDetails.low;
    } else {
        response += scenarioDetails.fail;
    }
    
    // In combat, good perception might reveal enemy weaknesses
    if (context.inCombat && context.enemyPresent && rollResult >= 15) {
        response += `\n\n🎯 **Combat Insight:** You notice a weakness in the ${context.enemyPresent}'s defense!\n`;
        response += `*Your next attack will have advantage!*`;
        gameState.nextAttackAdvantage = true;
    }
    
    gameState.perceptionContext = null;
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
    if (level === 1) return 'easy';  // Always easy for level 1
    if (level <= 3) return Math.random() > 0.7 ? 'medium' : 'easy';  // Mostly easy
    if (level <= 5) return Math.random() > 0.4 ? 'easy' : 'medium';  // Mix of easy and medium
    if (level <= 8) return Math.random() > 0.3 ? 'medium' : 'hard';  // Mostly medium
    if (level <= 12) return Math.random() > 0.6 ? 'medium' : 'hard';  // Mix of medium and hard
    return Math.random() > 0.5 ? 'hard' : 'medium';  // High level: hard and medium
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
    
    // Save to story history for game saves
    if (!gameState.storyHistory) {
        gameState.storyHistory = [];
    }
    gameState.storyHistory.push({ text, type, timestamp: Date.now() });
    
    // Keep only last 75 entries in history to reduce memory usage
    if (gameState.storyHistory.length > 75) {
        gameState.storyHistory.shift();
    }
    
    // Limit story entries to prevent DOM bloat (reduced to 30 for even better performance)
    const maxEntries = 30;
    while (storyContent.children.length >= maxEntries) {
        const firstChild = storyContent.firstChild;
        // Clean up any event listeners and timers before removing
        if (firstChild) {
            const p = firstChild.querySelector('p');
            if (p) {
                if (p.skipHandler) {
                    p.removeEventListener('click', p.skipHandler);
                    p.skipHandler = null;
                }
                if (p.animationId) {
                    clearTimeout(p.animationId);
                    p.animationId = null;
                }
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
    
    // For short, simple text, show instantly; for longer text, skip animation (threshold lowered)
    if (text.length <= 150 && !text.includes('\\n')) {
        typeText(p, text);
    } else {
        p.innerHTML = formattedText;
    }
    
    // Set up event listener for attack dropdown confirm button if present
    const timeoutId = setTimeout(() => {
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
                        
                        // Check if auto-hit attack
                        if (selectedAttack.autoHit) {
                            // Auto-hit attacks skip attack roll and go straight to damage
                            const damageDie = selectedAttack.damageDice[1];
                            gameState.pendingDamageContext = {
                                numDice: selectedAttack.damageDice[0],
                                diceSides: damageDie,
                                modifier: selectedAttack.modifier,
                                isCrit: false,
                                attackName: selectedAttack.name,
                                extraVsUndead: selectedAttack.extraVsUndead,
                                effect: selectedAttack.effect,
                                effectDesc: selectedAttack.effectDesc
                            };
                            gameState.waitingForDamageRoll = true;
                            
                            showDicePanel(`Roll ${selectedAttack.damageDice[0]}d${damageDie} for damage!`, damageDie);
                            addStory(`⚔️ **${selectedAttack.name}**!\n\n✨ **Never misses!** Now roll for damage!\n\n🎲 Roll a d${damageDie} for your damage! (Your weapon deals ${selectedAttack.damageDice[0]}d${damageDie}+${selectedAttack.modifier})`, 'narrator');
                        } else {
                            // Regular attack - need to roll to hit first
                            const toHitBonus = Math.floor(gameState.player.attack / 2);
                            const targetAC = 10 + (gameState.enemy.attack || 5);
                            
                            gameState.pendingAttackContext = {
                                attackName: selectedAttack.name,
                                toHitBonus: toHitBonus,
                                targetAC: targetAC,
                                advantage: selectedAttack.advantage,
                                disadvantage: false,
                                damageDice: selectedAttack.damageDice,
                                modifier: selectedAttack.modifier,
                                extraVsUndead: selectedAttack.extraVsUndead,
                                effect: selectedAttack.effect,
                                effectDesc: selectedAttack.effectDesc
                            };
                            gameState.waitingForAttackRoll = true;
                            
                            let rollMsg = `⚔️ **${selectedAttack.name}**!\n\n${selectedAttack.description}\n\n`;
                            if (selectedAttack.advantage) {
                                rollMsg += `✨ You have **ADVANTAGE**! Roll twice and take the higher result.\n\n`;
                            }
                            rollMsg += `🎯 Target AC: ${targetAC}\n`;
                            rollMsg += `🎲 Attack Bonus: +${toHitBonus}\n\n`;
                            rollMsg += `**Roll a d20 to see if you hit!**`;
                            
                            showDicePanel(`Roll a d20 to hit! (Need ${targetAC - toHitBonus}+ to hit)`, 20);
                            addStory(rollMsg, 'narrator');
                        }
                    }
                } else {
                    addStory('Please select an attack from the dropdown first!', 'narrator');
                }
            });
        }
    }, 100);
    gameState.allPendingTimeouts.push(timeoutId);
    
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
    // For long text, display instantly to prevent lag (threshold lowered for even better performance)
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
            // Add even more characters at once for better performance (increased from 12 to 15)
            const chunkSize = Math.min(15, text.length - index);
            element.textContent += text.substr(index, chunkSize);
            index += chunkSize;
            // Reduced delay from 5ms to 3ms for smoother animation
            element.animationId = setTimeout(addChar, 3);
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
        element.skipHandler = null;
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
        
        const expBar = cache.expBar || document.getElementById('exp-bar');
        const expText = cache.expText || document.getElementById('exp-text');
        if (expBar && expText) {
            const expPercent = (player.experience / player.expToLevel) * 100;
            expBar.style.width = `${expPercent}%`;
            expText.textContent = `${player.experience}/${player.expToLevel}`;
        }
        
        if (cache.attackStat) cache.attackStat.textContent = player.attack;
        if (cache.defenseStat) cache.defenseStat.textContent = player.defense;
        if (cache.goldStat) cache.goldStat.textContent = player.gold;
        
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
            '🎲 Roll perception',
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
        const timeoutId = setTimeout(() => {
            gameOver();
        }, 5000);
        gameState.allPendingTimeouts.push(timeoutId);
        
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
    console.log('🎮 Character creation already initialized via HTML - skipping JavaScript population');
    console.log('✅ Race and class cards are hardcoded in HTML');
    
    // No need to populate - cards are already in HTML
    // Event delegation handles the clicks
    
    const raceSelection = document.getElementById('race-selection');
    const classSelection = document.getElementById('class-selection');
    
    if (raceSelection && classSelection) {
        console.log('✅ Race cards:', raceSelection.children.length);
        console.log('✅ Class cards:', classSelection.children.length);
    }
}
function selectRace(raceKey) {
    selectedRace = raceKey;
    document.querySelectorAll('.race-card').forEach(card => {
        card.classList.remove('selected');
    });
    const selectedCard = document.querySelector(`[data-race="${raceKey}"]`);
    if (selectedCard) {
        selectedCard.classList.add('selected');
    }
    updateCharacterPreview();
}
function selectClass(classKey) {
    selectedClass = classKey;
    document.querySelectorAll('.class-card').forEach(card => {
        card.classList.remove('selected');
    });
    const selectedCard = document.querySelector(`[data-class="${classKey}"]`);
    if (selectedCard) {
        selectedCard.classList.add('selected');
    }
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
        
        // Calculate ability scores and modifiers (D&D style)
        const str = 10 + (race.abilityBonuses.strength || 0);
        const dex = 10 + (race.abilityBonuses.dexterity || 0);
        const con = 10 + (race.abilityBonuses.constitution || 0);
        const int = 10 + (race.abilityBonuses.intelligence || 0);
        const wis = 10 + (race.abilityBonuses.wisdom || 0);
        const cha = 10 + (race.abilityBonuses.charisma || 0);
        
        const getMod = (score) => {
            const mod = Math.floor((score - 10) / 2);
            return mod >= 0 ? `+${mod}` : `${mod}`;
        };
        
        content.innerHTML = `
            <div style="background: #f5f5dc; border: 3px solid #8b4513; border-radius: 10px; padding: 20px; font-family: 'Crimson Text', serif; color: #2c2416; box-shadow: 0 4px 15px rgba(0,0,0,0.4);">
                
                <!-- Character Header -->
                <div style="text-align: center; border-bottom: 2px solid #8b4513; padding-bottom: 15px; margin-bottom: 20px;">
                    <div style="font-family: 'Cinzel', serif; font-size: 1.8em; font-weight: bold; color: #8b4513; margin-bottom: 5px;">
                        ${characterName}
                    </div>
                    <div style="display: flex; justify-content: center; gap: 20px; font-size: 0.95em; color: #5d4e37;">
                        <span><strong>Race:</strong> ${race.name}</span>
                        <span><strong>Class:</strong> ${charClass.name}</span>
                        <span><strong>Level:</strong> 1</span>
                    </div>
                </div>
                
                <!-- Main Content Grid -->
                <div style="display: grid; grid-template-columns: 120px 1fr; gap: 20px;">
                    
                    <!-- Left Column - Ability Scores -->
                    <div>
                        <div style="text-align: center; font-weight: bold; color: #8b4513; margin-bottom: 10px; font-size: 0.9em;">ABILITIES</div>
                        ${[
                            {name: 'STR', score: str, desc: 'Strength'},
                            {name: 'DEX', score: dex, desc: 'Dexterity'},
                            {name: 'CON', score: con, desc: 'Constitution'},
                            {name: 'INT', score: int, desc: 'Intelligence'},
                            {name: 'WIS', score: wis, desc: 'Wisdom'},
                            {name: 'CHA', score: cha, desc: 'Charisma'}
                        ].map(ability => `
                            <div style="background: white; border: 2px solid #8b4513; border-radius: 8px; padding: 8px; margin-bottom: 8px; text-align: center;">
                                <div style="font-weight: bold; color: #8b4513; font-size: 0.8em;">${ability.name}</div>
                                <div style="font-size: 1.4em; font-weight: bold; color: #2c2416; margin: 5px 0;">${ability.score}</div>
                                <div style="background: #8b4513; color: white; padding: 3px; border-radius: 4px; font-size: 0.9em; font-weight: bold;">
                                    ${getMod(ability.score)}
                                </div>
                            </div>
                        `).join('')}
                    </div>
                    
                    <!-- Right Column - Character Details -->
                    <div>
                        
                        <!-- Combat Stats Bar -->
                        <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin-bottom: 15px;">
                            <div style="background: white; border: 2px solid #c41e3a; border-radius: 8px; padding: 10px; text-align: center;">
                                <div style="font-size: 0.75em; color: #666; margin-bottom: 3px;">HIT POINTS</div>
                                <div style="font-size: 1.5em; font-weight: bold; color: #c41e3a;">${hp}</div>
                            </div>
                            <div style="background: white; border: 2px solid #2e7d32; border-radius: 8px; padding: 10px; text-align: center;">
                                <div style="font-size: 0.75em; color: #666; margin-bottom: 3px;">ARMOR CLASS</div>
                                <div style="font-size: 1.5em; font-weight: bold; color: #2e7d32;">${10 + defense}</div>
                            </div>
                            <div style="background: white; border: 2px solid #1565c0; border-radius: 8px; padding: 10px; text-align: center;">
                                <div style="font-size: 0.75em; color: #666; margin-bottom: 3px;">ENERGY</div>
                                <div style="font-size: 1.5em; font-weight: bold; color: #1565c0;">${energy}</div>
                            </div>
                            <div style="background: white; border: 2px solid #f57c00; border-radius: 8px; padding: 10px; text-align: center;">
                                <div style="font-size: 0.75em; color: #666; margin-bottom: 3px;">SPEED</div>
                                <div style="font-size: 1.5em; font-weight: bold; color: #f57c00;">${race.speed} ft</div>
                            </div>
                        </div>
                        
                        <!-- Proficiency & Gold -->
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 15px;">
                            <div style="background: white; border: 2px solid #8b4513; border-radius: 8px; padding: 10px;">
                                <div style="font-size: 0.75em; color: #666; margin-bottom: 5px;">PROFICIENCY BONUS</div>
                                <div style="font-size: 1.3em; font-weight: bold; color: #2c2416;">+2</div>
                            </div>
                            <div style="background: white; border: 2px solid #ffd700; border-radius: 8px; padding: 10px;">
                                <div style="font-size: 0.75em; color: #666; margin-bottom: 5px;">GOLD PIECES</div>
                                <div style="font-size: 1.3em; font-weight: bold; color: #d4af37;">${charClass.startingGold} gp</div>
                            </div>
                        </div>
                        
                        <!-- Features & Traits -->
                        <div style="background: white; border: 2px solid #8b4513; border-radius: 8px; padding: 12px; margin-bottom: 10px;">
                            <div style="font-weight: bold; color: #8b4513; margin-bottom: 8px; border-bottom: 1px solid #d4a574; padding-bottom: 5px;">
                                ⚔️ PROFICIENCIES
                            </div>
                            <div style="font-size: 0.9em; color: #5d4e37; line-height: 1.4;">
                                ${charClass.proficiencies.slice(0, 3).map(p => `• ${p}`).join('<br>')}
                            </div>
                        </div>
                        
                        <div style="background: white; border: 2px solid #8b4513; border-radius: 8px; padding: 12px; margin-bottom: 10px;">
                            <div style="font-weight: bold; color: #8b4513; margin-bottom: 8px; border-bottom: 1px solid #d4a574; padding-bottom: 5px;">
                                ✨ RACIAL TRAITS
                            </div>
                            <div style="font-size: 0.9em; color: #5d4e37; line-height: 1.4;">
                                ${race.traits.slice(0, 3).map(t => `• ${t}`).join('<br>')}
                            </div>
                        </div>
                        
                        <div style="background: white; border: 2px solid #8b4513; border-radius: 8px; padding: 12px;">
                            <div style="font-weight: bold; color: #8b4513; margin-bottom: 8px; border-bottom: 1px solid #d4a574; padding-bottom: 5px;">
                                🎯 CLASS FEATURES
                            </div>
                            <div style="font-size: 0.9em; color: #5d4e37; line-height: 1.4;">
                                ${charClass.abilities.slice(0, 4).map(a => `• ${a}`).join('<br>')}
                            </div>
                        </div>
                        
                    </div>
                    
                </div>
                
                <!-- Bottom Banner -->
                <div style="margin-top: 15px; padding: 10px; background: linear-gradient(135deg, #8b4513, #a0522d); border-radius: 8px; text-align: center; border: 2px solid #654321;">
                    <div style="color: white; font-weight: bold; font-size: 1.05em;">📜 Character Ready for Adventure 📜</div>
                    <div style="color: #f5deb3; font-size: 0.85em; margin-top: 3px;">Select your quest below to begin your journey</div>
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
    
    const timeoutId1 = setTimeout(() => {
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
    gameState.allPendingTimeouts.push(timeoutId1);
    
    // Show abilities panel after a brief delay to ensure everything is loaded
    const timeoutId2 = setTimeout(() => {
        updateAbilitiesPanel();  // Show abilities panel at game start
    }, 800);
    gameState.allPendingTimeouts.push(timeoutId2);
    
    // Add helpful progression tutorial
    const timeoutIdTutorial = setTimeout(() => {
        let tutorial = `\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n`;
        tutorial += `📚 **CHARACTER PROGRESSION GUIDE**\n`;
        tutorial += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n`;
        tutorial += `⭐ **Leveling System:**\n`;
        tutorial += `• You need ${player.expToLevel} XP to reach Level 2\n`;
        tutorial += `• Gain XP by defeating enemies and completing objectives\n`;
        tutorial += `• Each level increases your stats and unlocks new powers\n`;
        tutorial += `• Watch the XP bar in your stats panel fill up!\n\n`;
        tutorial += `🎁 **Level-Up Rewards:**\n`;
        tutorial += `• Base stats increase: HP, Energy, Attack, Defense\n`;
        tutorial += `• Racial bonuses (every 2 levels) - your ${raceData.name} heritage grows stronger\n`;
        tutorial += `• Class bonuses (every 2 levels) - master your ${classData.name} abilities\n`;
        tutorial += `• New abilities (every 3 levels) - unlock powerful techniques\n`;
        tutorial += `• Special milestones at levels 5 and 10!\n\n`;
        tutorial += `💾 **Character Saves:**\n`;
        tutorial += `• Type "save game" to save your progress\n`;
        tutorial += `• Your character, level, items, and gold are all saved\n`;
        tutorial += `• Load your character for new adventures with "load game"\n`;
        tutorial += `• Continue your hero's journey across multiple stories!\n\n`;
        tutorial += `💡 Type "help" anytime for assistance or ask "what's my level?" for progress!\n`;
        addStory(tutorial, 'system');
    }, 2000);
    gameState.allPendingTimeouts.push(timeoutIdTutorial);
    
    // Main scenario intro
    const timeoutId3 = setTimeout(() => {
        addStory(scenario.intro, 'narrator');
    }, 1500);
    gameState.allPendingTimeouts.push(timeoutId3);
    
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
    const timeoutId5 = setTimeout(() => {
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
    gameState.allPendingTimeouts.push(timeoutId5);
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
// ==================== SAVE/LOAD GAME SYSTEM ====================
function saveGame() {
    if (!gameState.player || !gameState.scenario) {
        alert('No active game to save!');
        return;
    }
    
    const saveData = {
        player: {
            name: gameState.player.name,
            race: gameState.player.race,
            charClass: gameState.player.charClass,
            level: gameState.player.level,
            hp: gameState.player.hp,
            maxHp: gameState.player.maxHp,
            energy: gameState.player.energy,
            maxEnergy: gameState.player.maxEnergy,
            attack: gameState.player.attack,
            defense: gameState.player.defense,
            ac: gameState.player.ac,
            gold: gameState.player.gold,
            experience: gameState.player.experience,
            expToLevel: gameState.player.expToLevel,
            inventory: gameState.player.inventory || [],
            abilities: gameState.player.abilities || [],
            skills: gameState.player.skills || [],
            traits: gameState.player.traits || [],
            racialTraits: gameState.player.racialTraits || [],
            classFeatures: gameState.player.classFeatures || [],
            statusEffects: gameState.player.statusEffects || [],
            weapon: gameState.player.weapon,
            armor: gameState.player.armor
        },
        scenario: gameState.storyContext.scenarioKey,
        scenarioTitle: gameState.scenario.title,
        storyHistory: gameState.storyHistory,
        storyContext: gameState.storyContext,
        narrativeState: gameState.narrativeState,
        inCombat: gameState.inCombat,
        enemy: gameState.enemy,
        turnCount: gameState.turnCount,
        timestamp: new Date().toISOString(),
        saveId: Date.now()
    };
    
    // Get existing saves from localStorage
    const savedGames = JSON.parse(localStorage.getItem('dnd_saved_games') || '[]');
    
    // Add new save
    savedGames.push(saveData);
    
    // Keep only last 10 saves
    if (savedGames.length > 10) {
        savedGames.shift();
    }
    
    // Save to localStorage
    localStorage.setItem('dnd_saved_games', JSON.stringify(savedGames));
    
    // Show notification
    showSaveNotification('Game saved successfully! 💾');
}
function loadGame(saveId) {
    const savedGames = JSON.parse(localStorage.getItem('dnd_saved_games') || '[]');
    const saveData = savedGames.find(save => save.saveId === saveId);
    
    if (!saveData) {
        alert('Save game not found!');
        return;
    }
    
    // Restore player
    const playerData = saveData.player;
    gameState.player = new Character(playerData.name, playerData.race, playerData.charClass);
    Object.assign(gameState.player, playerData);
    
    // Ensure arrays exist (for backwards compatibility with old saves)
    gameState.player.inventory = gameState.player.inventory || [];
    gameState.player.abilities = gameState.player.abilities || [];
    gameState.player.skills = gameState.player.skills || [];
    gameState.player.traits = gameState.player.traits || [];
    gameState.player.racialTraits = gameState.player.racialTraits || [];
    gameState.player.classFeatures = gameState.player.classFeatures || [];
    gameState.player.statusEffects = gameState.player.statusEffects || [];
    
    // Restore scenario
    gameState.scenario = SCENARIOS[saveData.scenario];
    gameState.storyContext = saveData.storyContext;
    gameState.narrativeState = saveData.narrativeState;
    gameState.inCombat = saveData.inCombat;
    gameState.enemy = saveData.enemy;
    gameState.turnCount = saveData.turnCount;
    gameState.storyHistory = saveData.storyHistory || [];
    
    // Set character creation values for display
    selectedRace = playerData.race;
    selectedClass = playerData.charClass;
    characterName = playerData.name;
    
    // Switch to game screen
    showScreen('game-screen');
    document.getElementById('story-title').textContent = saveData.scenarioTitle;
    
    // Restore story history
    const storyContent = document.getElementById('story-content');
    storyContent.innerHTML = '';
    
    if (gameState.storyHistory && gameState.storyHistory.length > 0) {
        gameState.storyHistory.forEach(entry => {
            addStory(entry.text, entry.type);
        });
    } else {
        addStory('🎮 **Game Loaded Successfully!**', 'narrator');
        addStory('Welcome back to your adventure!', 'narrator');
    }
    
    // Update all displays
    updateStats();
    updateInventoryDisplay();
    updateQuickActions();
    updateAbilitiesPanel();
    
    // Show load notification
    showSaveNotification('Game loaded successfully! 🎮');
}
function loadSavedGamesList() {
    const savedGames = JSON.parse(localStorage.getItem('dnd_saved_games') || '[]');
    
    const savedGamesSection = document.getElementById('saved-games-section');
    const savedGamesList = document.getElementById('saved-games-list');
    const newGameDivider = document.getElementById('new-game-divider');
    
    if (savedGames.length === 0) {
        // No saved games, hide the section
        if (savedGamesSection) savedGamesSection.style.display = 'none';
        if (newGameDivider) newGameDivider.style.display = 'none';
        return;
    }
    
    if (!savedGamesSection || !savedGamesList) return;
    
    // Clear existing list
    savedGamesList.innerHTML = '';
    
    // Sort by timestamp, newest first
    savedGames.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    
    // Create card for each saved game
    savedGames.forEach(save => {
        const card = document.createElement('div');
        card.className = 'saved-game-card';
        
        const date = new Date(save.timestamp);
        const formattedDate = date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
        
        card.innerHTML = `
            <div class="saved-game-header">
                <div>
                    <div class="saved-game-name">${save.player.name}</div>
                    <div class="saved-game-scenario">📖 ${save.scenarioTitle}</div>
                </div>
            </div>
            <div class="saved-game-stats">
                <span class="saved-game-stat">⚔️ Lvl ${save.player.level}</span>
                <span class="saved-game-stat">❤️ ${save.player.hp}/${save.player.maxHp}</span>
                <span class="saved-game-stat">💰 ${save.player.gold}g</span>
                <span class="saved-game-stat">📍 Ch.${save.storyContext.currentChapter}</span>
            </div>
            <div class="saved-game-date">Saved: ${formattedDate}</div>
            <div class="saved-game-actions">
                <button class="load-game-btn" data-save-id="${save.saveId}">
                    🎮 Continue Adventure
                </button>
                <button class="delete-game-btn" data-save-id="${save.saveId}">
                    🗑️
                </button>
            </div>
        `;
        
        savedGamesList.appendChild(card);
    });
    
    // Show the section
    savedGamesSection.style.display = 'block';
    if (newGameDivider) {
        newGameDivider.style.display = 'block';
    }
    
    // Add event listeners
    document.querySelectorAll('.load-game-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const saveId = parseInt(btn.dataset.saveId);
            loadGame(saveId);
        });
    });
    
    document.querySelectorAll('.delete-game-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (confirm('Are you sure you want to delete this saved game?')) {
                const saveId = parseInt(btn.dataset.saveId);
                deleteSavedGame(saveId);
            }
        });
    });
}
function deleteSavedGame(saveId) {
    let savedGames = JSON.parse(localStorage.getItem('dnd_saved_games') || '[]');
    savedGames = savedGames.filter(save => save.saveId !== saveId);
    localStorage.setItem('dnd_saved_games', JSON.stringify(savedGames));
    
    // Refresh the list
    loadSavedGamesList();
    
    showSaveNotification('Save deleted! 🗑️');
}
function showSaveNotification(message) {
    // Remove any existing notifications
    const existingNotification = document.querySelector('.save-notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = 'save-notification';
    notification.textContent = message;
    document.body.appendChild(notification);
    
    // Remove after animation completes
    const timeoutId = setTimeout(() => {
        notification.remove();
    }, 3000);
    gameState.allPendingTimeouts = gameState.allPendingTimeouts || [];
    gameState.allPendingTimeouts.push(timeoutId);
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
        const timeoutId = setTimeout(() => {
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
        gameState.allPendingTimeouts.push(timeoutId);
    });
}
// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    console.log('🎮 Game initialized');
    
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
    
    // Add event delegation for race and class selection
    const raceSelection = document.getElementById('race-selection');
    const classSelection = document.getElementById('class-selection');
    
    if (raceSelection) {
        raceSelection.addEventListener('click', (e) => {
            const card = e.target.closest('.race-card');
            if (card && card.dataset.race) {
                selectRace(card.dataset.race);
            }
        });
    }
    
    if (classSelection) {
        classSelection.addEventListener('click', (e) => {
            const card = e.target.closest('.class-card');
            if (card && card.dataset.class) {
                selectClass(card.dataset.class);
            }
        });
    }
    
    // Load saved games on page load
    loadSavedGamesList();
    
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
    
    // Save Game button
    const saveGameBtn = document.getElementById('save-game-btn');
    if (saveGameBtn) {
        saveGameBtn.addEventListener('click', saveGame);
    }
});
// Clean up on page unload to prevent memory leaks
window.addEventListener('beforeunload', () => {
    cleanupGameState();
});