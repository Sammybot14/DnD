# Monster Dialog System - Feature Documentation

## Overview
Intelligent monsters in the D&D game now have dialog, personalities, and can be negotiated with during combat!

## What's New

### Intelligence-Based System
Monsters are now classified by intelligence level (1-5):

1. **Mindless (1)** - Cannot speak
   - Examples: Zombie, Skeleton, Slime, Giant Spider
   
2. **Animal Intelligence (2)** - Cannot speak
   - Examples: Wolf, Giant Rat, Wild Boar, Hellhound, Wyvern
   
3. **Basic Sentience (3)** - Can speak, simple dialog
   - Examples: Goblin, Kobold, Orc Warrior, Bandit
   - Features: Basic conversation, may be negotiable
   
4. **Human-Level (4)** - Can speak, complex dialog
   - Examples: Dark Elf, Troll, Mind Flayer, Vampire Spawn, Death Knight
   - Features: Rich dialog, personalities, negotiation possible
   
5. **Genius (5)** - Can speak, sophisticated dialog (mostly bosses)
   - Examples: Ancient Red Dragon, Lich King, Demon Lord, Elder Beholder
   - Features: Complex personalities, riddles, dramatic speeches

### Monster Personalities
Each intelligent monster has a distinct personality:
- **Cowardly Aggressive** (Goblins) - Talks tough but runs when hurt
- **Honorable Warrior** (Orcs) - Respects strength and fair combat
- **Arrogant Tactical** (Dark Elves, Sorcerers) - Overconfident, strategic
- **Coldly Intellectual** (Mind Flayers, Lich Kings) - Calculating, emotionless
- **Predatory** (Vampires) - Hungers for blood/essence
- **Supremely Arrogant** (Dragons) - Ancient, powerful, contemptuous
- **Wrathful Tempter** (Demon Lords) - Angry but may offer dark deals
- **Tragic Warrior** (Corrupted Knights) - Cursed, fighting inner darkness

### Dialog Situations
Intelligent monsters speak during:

1. **Introduction** - First encounter
   - Sets tone and personality
   - Warns of negotiation possibility
   
2. **During Combat** - Periodic battle dialog
   - Taunts and threats
   - Reactions to player actions
   - Personality-specific comments
   
3. **Low Health** - When HP drops below 30%
   - Desperation, rage, or acceptance
   - May affect negotiation chances
   - Final words before defeat
   
4. **Victory** - If monster wins
   - Gloating or philosophical remarks
   
5. **Defeat** - When player wins
   - Final words, curses, or respect

### Negotiation System

#### Python Version (dnd_adventure.py)
During combat, players see option "5. Try to Negotiate" if enemy is negotiable.

**Negotiation Mechanics:**
- Roll d20 + Charisma bonus
- Must meet or exceed monster's Negotiation DC
- Success outcomes vary by personality:
  - **Cowardly creatures**: Pay you off and flee
  - **Honorable warriors**: Gain respect, stat bonuses
  - **Intellectual beings**: May demand payment or test
  - **Bosses**: Riddles, philosophical debates, deals

**Failed Negotiation:**
- Monster becomes angrier
- Attack power increases
- May close off future negotiation

**Example Dialog:**
```
💬 Goblin: "Okay okay! You spare me, I tell you things! I know secret passage! Take gold too!"
💰 You gained 40 gold and valuable information!

💬 Ancient Red Dragon: "You dare negotiate? ... Interesting. Prove your worth with a riddle."
"I speak without a mouth and hear without ears. What am I?"
```

#### JavaScript Version (game.js)
- "💬 Negotiate" button appears in combat if enemy is negotiable
- Roll-based system with class bonuses:
  - Bard/Paladin/Warlock: +30% success
  - Cleric/Sorcerer: +20% success
  - Others: +10% base

### Monster Dialog Examples

**Goblin (Intelligence 3):**
```
Intro: "Hehe! You no belong here! Goblin take shiny things now!"
Combat: "Me stab you good!"
Low Health: "No no no! Goblin run away!"
```

**Dark Elf (Intelligence 4):**
```
Intro: "How... amusing. A Hero stumbles into my web. Do you have any idea who I am?"
Combat: "You fight well, for surface scum."
Low Health: "You... you have earned my respect. A rare honor."
```

**Ancient Red Dragon (Intelligence 5):**
```
Intro: "*The dragon's voice rumbles like thunder* So. Another Hero comes to die for glory. How tedious."
Combat: "I have ended KINGDOMS! You are nothing!"
Low Health: "*Roars* IMPOSSIBLE! I am eternal! I am FIRE INCARNATE!"
```

**Corrupted Knight (Intelligence 4):**
```
Intro: "Once... I was like you. A hero. Now I'm... this. Forgive me."
Combat: "The darkness... controls me! I'm sorry... so sorry..."
Low Health: "Thank you... for freeing me... Tell my family... I fought it... to the end..."
```

## Technical Implementation

### Python (dnd_adventure.py)

**Key Changes:**
1. Added `intelligence`, `can_speak`, `dialog`, `personality`, `negotiable` to Monster class
2. New method: `get_intelligence_level()` - assigns intelligence based on monster type
3. New method: `setup_dialog_and_personality()` - loads dialog from database
4. New method: `speak(situation, player_name)` - returns appropriate dialog
5. Updated `combat()` function:
   - Shows intro dialog on encounter
   - Displays combat dialog during attacks
   - Shows low health dialog at 30% HP
   - Adds "5. Try to Negotiate" option
   - Implements negotiation mechanics with riddles

### JavaScript (web/game.js)

**Key Changes:**
1. Updated `ENEMIES` array to include intelligence, dialog, and personality data
2. Modified `initiateCombat()` to show intro dialog
3. Updated `handleCombat()` to:
   - Display combat dialog randomly
   - Show low health dialog
   - Track if low health dialog already spoken
   - Display victory/defeat speeches
4. Enhanced `handleTalk()` to support in-combat negotiation
5. Added "💬 Negotiate" button to quick actions during combat

## Testing

Run the test script to verify dialog system:
```bash
python test_monster_dialog.py
```

This tests:
- Mindless creatures (no dialog)
- Animal intelligence (no dialog)
- Basic sentience (simple dialog)
- Human-level intelligence (complex dialog)
- Genius bosses (sophisticated dialog with personalities)

## Expandability

### Adding New Monster Dialog

**Python:** Edit `setup_dialog_and_personality()` method in Monster class:
```python
'New Monster Name': {
    'intro': ["Dialog line 1", "Dialog line 2"],
    'combat': ["Combat line 1", "Combat line 2"],
    'low_health': ["Low health line"],
    'victory': ["Victory line"],
    'personality': 'personality_type',
    'negotiable': True,
    'negotiate_dc': 15
}
```

**JavaScript:** Edit `ENEMIES` array in game.js:
```javascript
{
    name: 'New Monster',
    intelligence: 4,
    canSpeak: true,
    personality: 'personality_type',
    negotiable: true,
    dialog: {
        intro: ["Dialog line 1"],
        combat: ["Combat line 1"],
        lowHealth: ["Low health line"],
        victory: ["Victory line"]
    }
}
```

## Benefits

1. **Immersion** - Monsters feel alive with personalities
2. **Strategy** - Players can negotiate instead of always fighting
3. **Storytelling** - Dialog reveals monster motivations and world lore
4. **Replayability** - Different dialog options create variety
5. **Character Classes Matter** - Charisma-based classes excel at negotiation
6. **Moral Choices** - Players can show mercy or cunning

## Examples in Gameplay

### Scenario 1: Goblin Encounter
```
⚔️ COMBAT INITIATED!
👹 A wild Goblin appears!

💬 Goblin: "Hehe! You no belong here, Hero! Goblin take shiny things now!"
   (This creature seems intelligent enough to negotiate with!)

Your turn!
1. Attack
2. Use Ability
3. Use Item
4. Try to Flee
5. Try to Negotiate
```

### Scenario 2: Successful Negotiation
```
💬 You attempt to negotiate with the Orc Warrior...
   🎲 You rolled 16 + 2 = 18

✅ Success! The Orc Warrior is willing to talk!

💬 Orc Warrior: "You speak with honor. I respect strength AND wisdom."
   "Tell you what - you prove yourself in single combat, three strikes each. 
    Winner takes glory, loser leaves."

   The combat continues, but with newfound mutual respect...
   Your defense increased by 3 for this honorable duel!
```

### Scenario 3: Boss Riddle
```
💬 Ancient Red Dragon: "You dare negotiate? Amusing. Very well - entertain me."
   "Answer my riddle correctly, and I shall let you live. Fail, and die screaming."

   I speak without a mouth and hear without ears. 
   I have no body, but come alive with wind. What am I?

Your answer: echo

💬 Ancient Red Dragon: "...Correct. You have wisdom. Leave. Now."
   You have successfully negotiated your way out of certain death!
   ⭐ You gained 500 experience!
```

## Files Modified

1. `/workspaces/DnD/dnd_adventure.py` - Python game backend
2. `/workspaces/DnD/web/game.js` - JavaScript web frontend
3. `/workspaces/DnD/test_monster_dialog.py` - Test script (new file)

## Future Enhancements

Possible additions:
- More monster personalities
- Faction-based dialog (monsters remember if you helped their kind)
- Alignment-based negotiations (lawful/chaotic affect outcomes)
- Language barriers (some creatures speak only certain languages)
- Morale system (groups may flee if leader is defeated)
- Monster alliances (convince one to help fight another)
