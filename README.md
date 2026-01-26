# 🎲 Epic D&D Adventure Game - AI-Powered Edition

An immersive, interactive D&D storytelling experience powered by AI. Every NPC has emotions, backstories, and reacts dynamically to your choices. The story unfolds with rich detail based on anything you do.

## ✨ NEW: Web Version with AI Storytelling

The web version (`web/index.html`) now features:
- **AI-Powered Storytelling**: Dynamic narratives that respond to any player action
- **Emotional NPCs**: Every character has depth, motivations, and reacts realistically  
- **Rich Backstories**: Discover complex histories through natural interaction
- **Reactive World**: Your choices have real consequences
- **Multiple Scenarios**: Dragon quests, dark curses, thief guilds, and more
- **Immersive Detail**: Vivid sensory descriptions bring the world to life

### 🚀 Quick Start (Web Version)

1. **Install Python dependencies**:
```bash
pip install -r requirements.txt
```

2. **(Optional) Set up AI API** for enhanced storytelling:
```bash
export ANTHROPIC_API_KEY='your-api-key-here'
```
*Note: Game works without API key using enhanced fallback stories*

3. **Start the AI server**:
```bash
python server.py
```

4. **Open the game**:
Open `web/index.html` in your browser or:
```bash
cd web && python -m http.server 8000
```
Visit: http://localhost:8000

### 🎮 How to Play (Web)

1. Enter your character name
2. Choose your adventure scenario
3. Type any action in natural language
4. The AI Dungeon Master responds with detailed, emotional storytelling
5. NPCs remember your actions and react accordingly

Example actions: "I try to comfort the crying child", "I examine the ancient markings", "I challenge the dragon"

---

## 🎮 Core Game Features

### ⬆️ Character Progression & Leveling System

**XP and Leveling:**
- Gain experience by defeating enemies and completing objectives
- XP requirements increase progressively (starts at 100 XP, multiplies by 1.5 each level)
- Visual XP progress bar shows your advancement
- NO XP for basic actions like perception checks or looking around - only meaningful gameplay!

**Level-Up Bonuses:**
- **Base Stats**: Every level increases HP (+20), Energy (+15), Attack (+3), Defense (+2)
- **Racial Bonuses** (every 2 levels): Your racial heritage grows stronger with ability-specific bonuses
- **Class Bonuses** (every 2 levels): Class-specific improvements unique to your fighting style
- **New Abilities** (every 3 levels): Unlock powerful new techniques and spells
- **Milestones**: Special rewards at levels 5 and 10!

**Character Persistence:**
- Save your character with "save game" command
- Load saved characters for new adventures with "load game"
- All progress preserved: level, stats, items, gold, and abilities
- Continue your hero's journey across multiple stories!

### 🎭 Character Classes
Choose from 4 unique classes, each with special abilities:

- **⚔️ Warrior** - High HP tank with powerful melee attacks
  - Power Strike: Devastating damage attack
  - Shield Bash: Stun and damage enemy
  - Battle Cry: Boost your attack power

- **🔮 Mage** - Glass cannon with destructive spells
  - Fireball: Massive fire damage
  - Ice Shard: Freeze and damage enemies
  - Arcane Shield: Boost your defense

- **🗡️ Rogue** - Critical strikes and stealth tactics
  - Backstab: Massive critical damage
  - Poison Strike: Poison your enemy
  - Dodge: Increase defense temporarily

- **✨ Cleric** - Balanced fighter with healing powers
  - Holy Smite: Divine damage
  - Heal: Restore your HP
  - Divine Blessing: Heal and buff yourself

### 👹 Monsters & Bosses

**30+ Different Monsters** across 4 difficulty tiers:
- **Easy**: Goblins, Wolves, Giant Rats, Skeletons, Zombies, and more
- **Medium**: Orcs, Trolls, Ogres, Wyverns, Dark Elves, Wraiths
- **Hard**: Fire Giants, Chimeras, Mind Flayers, Death Knights, Balors
- **Bosses**: Ancient Dragons, Lich Kings, Demon Lords, Elder Beholders, Tarrasque

**Boss Special Abilities**:
- Dragons: Fire Breath, Tail Swipe, Terrifying Roar
- Liches: Death Bolt, Life Drain, Summon Undead
- Demons: Hellfire, Dark Curse, Rage Mode
- Beholders: Disintegration Ray, Paralyzing Gaze, Anti-Magic Cone

### ⚔️ Combat System

- **Turn-based tactical combat**
- **Special ability system** with cooldowns and mana costs
- **Status effects**: Poison, Stun, Debuffs
- **Boss mechanics** with unique special moves
- **Strategic choices** between attacking, abilities, items, or fleeing

### 🗺️ Exploration

- **🌲 Wilderness**: Random encounters with monsters and treasure
- **🏰 Dungeons**: Multi-floor challenges with boss encounters
- **🍺 Tavern**: Rest, shop, and get quests
- **💎 Treasure Chests**: Find gold and rare items

### 🎒 Items & Loot

- **Potions**: Health, Mana, Super Health, Elixir of Life
- **Weapons**: Iron Sword, Enchanted Dagger, Flaming Sword, Lightning Staff
- **Armor**: Leather Armor, Chainmail, Dragon Scale Armor, Mystic Robes
- **Accessories**: Ring of Power, Amulet of Protection, Boots of Speed

### 📈 Progression System

- **Level up** by gaining experience from combat
- **Stats increase** with each level: HP, Mana, Attack, Defense
- **Gold rewards** for purchasing items
- **Random loot drops** from defeated enemies
- **Boss-specific legendary items**

## 🚀 How to Play

1. **Start the game**:
   ```bash
   python3 dnd_adventure.py
   ```

2. **Create your character**:
   - Choose a name
   - Select a class (Warrior, Mage, Rogue, or Cleric)

3. **Explore the world**:
   - Fight monsters in the wilderness
   - Brave dangerous dungeons
   - Defeat epic bosses
   - Collect loot and gain power

4. **Survive and thrive**:
   - Use your abilities strategically
   - Manage your HP and mana
   - Buy potions and equipment
   - Level up and become unstoppable!

## 🎯 Game Tips

- **Warriors** excel at sustained damage and can take hits
- **Mages** deal the most damage but need to manage mana carefully
- **Rogues** are great for burst damage with Backstab and Poison
- **Clerics** are the most versatile with healing and decent damage
- Always keep healing potions in your inventory
- Use abilities strategically - they have cooldowns!
- Boss fights require careful planning and resource management
- Rest at the tavern when low on HP/mana (costs 50 gold)
- Explore dungeons for better rewards but higher risk

## 🎲 Game Mechanics

### Combat
- Each turn you can: Attack, Use Ability, Use Item, or Flee
- Abilities cost mana and have cooldowns
- Bosses have special abilities that trigger randomly
- Status effects like poison deal damage over time

### Leveling
- Gain XP from defeating enemies
- Level up to increase all your stats
- Higher level = stronger enemies and better loot

### Loot System
- 30% chance for item drops from normal enemies
- Bosses always drop items
- Find treasure chests while exploring
- Shop at the tavern for potions

## 🏆 Victory Conditions

- Defeat as many monsters as possible
- Reach the highest level you can
- Collect legendary loot
- Defeat boss encounters
- Accumulate wealth and power
- Survive as long as possible!

## 💀 Death

If your HP reaches 0, it's game over! But you can always start a new adventure with a different class and strategy.

## 🎨 Features Summary

✅ 4 unique character classes  
✅ 30+ different monster types  
✅ Epic boss battles with special mechanics  
✅ 12 unique class abilities  
✅ Turn-based tactical combat  
✅ RPG progression system (leveling, XP, stats)  
✅ Inventory and item system  
✅ Multiple game locations (wilderness, dungeons, tavern)  
✅ Shop system  
✅ Status effects (poison, stun, buffs, debuffs)  
✅ Random encounters and treasure  
✅ Rich narrative and flavor text  

## 🎮 Enjoy Your Adventure!

May your dice rolls be favorable and your adventures legendary! ⚔️🎲

---

*"In a world of monsters and magic, only the brave survive..."*
