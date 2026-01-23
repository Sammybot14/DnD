# Enhanced Combat System - Feature Documentation

## Overview
The D&D game now features a comprehensive combat system with **113+ diverse monsters**, location-based encounters, progressive difficulty scaling, class-specific attack options, and full dice roll mechanics with critical hits and fumbles!

---

## 🐉 Diverse Monster Array

### Monster Variety
- **113+ unique monster types** organized by location and difficulty
- Monsters range from simple Giant Rats to legendary Ancient Red Dragons
- Each location features thematically appropriate creatures

### Locations & Themed Encounters

#### 🌲 **Forest**
- **Easy**: Wolf, Giant Spider, Wild Boar, Goblin Scout, Stirge
- **Medium**: Owlbear, Troll, Forest Drake, Dire Wolf, Ettercap
- **Hard**: Green Dragon, Treant Corrupted, Werewolf Pack Leader

#### 🏰 **Dungeon**
- **Easy**: Goblin, Kobold, Skeleton, Giant Rat, Zombie, Slime
- **Medium**: Orc Warrior, Ghoul, Wraith, Gargoyle, Gelatinous Cube
- **Hard**: Mind Flayer, Death Knight, Stone Golem, Beholder

#### ⛰️ **Mountains**
- **Easy**: Kobold, Giant Goat, Harpy, Mountain Lion
- **Medium**: Ogre, Wyvern, Griffon, Manticore, Hill Giant
- **Hard**: Fire Giant, Stone Giant, Frost Dragon, Ancient Red Dragon

#### 🏜️ **Desert**
- **Easy**: Giant Scorpion, Jackalwere, Mummy, Sand Viper
- **Medium**: Ankheg, Salamander, Blue Dragon Wyrmling, Lamia
- **Hard**: Brass Dragon, Efreeti, Purple Worm, Ancient Blue Dragon

#### 🐸 **Swamp**
- **Easy**: Giant Frog, Lizardfolk, Stirge, Will-o-Wisp, Crocodile
- **Medium**: Troll, Black Dragon Wyrmling, Shambling Mound, Hydra
- **Hard**: Ancient Black Dragon, Aboleth, Hag Coven

#### 🕳️ **Underdark**
- **Easy**: Drow Scout, Dark Dwarf, Giant Spider, Quaggoth
- **Medium**: Drow Warrior, Hook Horror, Umber Hulk, Cloaker, Drider
- **Hard**: Mind Flayer, Aboleth, Drow Priestess, Beholder

#### 🏛️ **Ruins**
- **Easy**: Skeleton, Zombie, Ghost, Specter
- **Medium**: Wraith, Wight, Mummy, Gargoyle, Cursed Knight
- **Hard**: Lich, Ancient Vampire, Death Knight, Dracolich

#### 🔥 **Hell/Infernal**
- **Easy**: Imp, Lemure, Hell Hound, Magma Mephit
- **Medium**: Bearded Devil, Barbed Devil, Fire Elemental
- **Hard**: Balor, Demon Lord, Pit Fiend, Arch-Devil

---

## 📊 Progressive Difficulty Scaling

### Difficulty Tiers
Monsters scale automatically based on player level:

- **Level 1-2**: Only **Easy** encounters
- **Level 3-5**: Mix of **Easy** (50%) and **Medium** (50%)
- **Level 6-8**: Mostly **Medium** (60%) with some **Hard** (40%)
- **Level 9-12**: **Hard** encounters (80%), occasional **Boss** (20%)
- **Level 13+**: **Hard** (50%) and **Boss** (50%) encounters

### Difficulty Modifiers
Each difficulty tier affects monster stats:

| Difficulty | HP Multiplier | Attack Multiplier | XP/Gold Multiplier |
|-----------|---------------|-------------------|-------------------|
| Easy | 0.8x | 0.9x | 0.8x / 0.7x |
| Medium | 1.0x | 1.0x | 1.0x / 1.0x |
| Hard | 1.3x | 1.2x | 1.3x / 1.5x |

**Example**: Level 5 player encounters:
- **Easy Goblin**: 80 HP, 9 attack, 24 XP, 28 gold
- **Medium Orc**: 100 HP, 10 attack, 30 XP, 40 gold  
- **Hard Mind Flayer**: 130 HP, 12 attack, 39 XP, 60 gold

---

## ⚔️ Dynamic Attack Options

### Class-Specific Attacks

Combat now features unique attacks based on your class, equipment, and abilities!

#### **Warrior**
- **Basic Attack**: 1d6 + modifier (standard melee)
- **Heavy Strike**: 2d6 + modifier (powerful two-handed)
- **Shield Bash**: 1d4 + modifier (can stun enemies)

#### **Rogue**
- **Basic Attack**: 1d6 + modifier
- **Sneak Attack**: 3d6 + modifier [ADVANTAGE] (devastating from stealth)
- **Precise Strike**: 1d8 + full attack bonus [ADVANTAGE] (aimed vital strike)

#### **Mage/Wizard/Sorcerer**
- **Basic Attack**: 1d6 + modifier
- **Magic Missile**: 3d4 + 3 [AUTO-HIT] (never misses!)
- **Fire Bolt**: 2d10 + modifier (high damage spell)

#### **Cleric**
- **Basic Attack**: 1d6 + modifier
- **Sacred Flame**: 2d8 + modifier (bonus vs undead!)
- **Mace Strike**: 1d8 + modifier (blessed weapon)

### Attack Bonuses
- **Advantage**: Roll d20 twice, take higher result
- **Auto-Hit**: Bypasses attack roll (always hits)
- **Special Effects**: Stun, extra damage vs specific enemies

---

## 🎲 Complete Dice Roll System

### D20 Attack Rolls
Every attack now uses proper D&D mechanics:

```
Attack Roll = d20 + (Attack/2) vs Enemy AC (Defense + 10)
```

### Critical Success & Failure
- **Natural 20** = Critical Hit! ⚡ 
  - Damage dice are **doubled**
  - Automatic hit regardless of AC
  
- **Natural 1** = Critical Failure! 💀
  - Automatic miss
  - You stumble or lose balance

### Advantage & Disadvantage
- **Advantage**: Roll 2d20, take higher
  - Rogues get advantage on Sneak Attack
  - Certain abilities grant advantage
  
- **Disadvantage**: Roll 2d20, take lower
  - Attacking while hindered
  - Special enemy abilities

### Example Combat Round

```
⚔️ Sneak Attack! (Rogue Level 5)
   🎲 Advantage! Rolled 18 and 7, taking 18
   18 + 5 = 23
   ✅ Hit! (AC 15)
   
   🎲 Damage: 3d6+5
   Rolled: [6, 4, 5] = 20 total damage!
   💥 Dealt 20 damage after defense!
```

---

## 🎯 Varying Outcomes Based on Choices

### Attack Choice Outcomes

**Scenario**: Fighting a Troll (High HP, regenerates)

**Option 1: Basic Attack** (1d6+5)
- ✅ Reliable, consistent damage
- ❌ May take many rounds

**Option 2: Heavy Strike** (2d6+5) [Warrior]
- ✅ Higher damage, faster kill
- ❌ No special effects

**Option 3: Fire Bolt** (2d10+3) [Mage]
- ✅ Very high damage potential
- ✅ Stops troll regeneration (fire damage!)
- ❌ Can miss if you roll poorly

### Dice Roll Outcomes

Same attack, different results:

```
🎲 Rolled 4 + 5 = 9 vs AC 12
❌ Miss! 9 doesn't beat AC 12

🎲 Rolled 17 + 5 = 22 vs AC 12
✅ Hit! Dealing 2d6+5 damage
Rolled: [4, 3] = 12 damage

🎲 Rolled 20 + 5 = 25 vs AC 12
💥 CRITICAL HIT! Damage dice doubled!
4d6+5 damage
Rolled: [6, 5, 4, 3] = 23 damage!
```

### Negotiation Outcomes

**High Charisma Roll (18+)**:
- Goblins pay you off and flee
- Orcs respect your honor, fight fairly
- Dragons pose riddles instead of attacking

**Low Roll (10-)**:
- Monster becomes angry (+2 attack!)
- Negotiation fails, combat continues
- May close off future diplomacy

---

## 💡 Strategic Depth

### Equipment & Race Matter

#### **Racial Advantages** (Future Enhancement)
- Dwarves: Bonus vs giants
- Elves: Advantage with bows
- Dragonborn: Breath weapon attack

#### **Equipment** (Future Enhancement)
- Silvered weapons: Extra damage vs lycanthropes
- Magical weapons: Bonus to hit and damage
- Holy symbols: Bonus when fighting undead

### Tactical Considerations

**Fighting Undead** (Skeleton, Zombie, Wraith):
- ✅ Use Cleric's Sacred Flame (bonus damage!)
- ✅ Use turning/radiant abilities
- ❌ Poison is ineffective

**Fighting Dragons**:
- ✅ Save abilities for when it's weakened
- ✅ Negotiate if possible (high DC!)
- ❌ Don't use fire against red dragons

**Fighting Intelligent Foes** (Mind Flayer, Lich):
- ✅ Try negotiation first
- ✅ Use area attacks
- ❌ Predictable patterns (they'll counter)

---

## 📈 Progression Examples

### Early Game (Level 1-2)
```
🟢 EASY: Giant Rat appears!
⚔️ Basic Attack
🎲 Rolled 12 + 3 = 15 (Hit!)
Damage: 1d6+3 = 8
Victory! +20 XP, +15 gold
```

### Mid Game (Level 6)
```
🟡 MEDIUM: Orc Warrior appears!
💬 Orc: "You got guts! Now I crush you!"
   (Negotiable)

⚔️ Heavy Strike (Warrior)
🎲 Rolled 16 + 6 = 22 (Hit!)
Damage: 2d6+6 = 15
💬 Orc: "Yes! Show me your strength!"

⚔️ Shield Bash
🎲 Rolled 14 + 4 = 18 (Hit!)
Damage: 1d4+4 = 7
😵 Orc is stunned!

Victory! +120 XP, +80 gold
```

### Late Game (Level 13)
```
🔴 HARD: Ancient Red Dragon appears!
💀 This is a BOSS fight!
💬 Dragon: "Another hero comes to die. How tedious."
   (Negotiable - DC 20!)

🎲 Negotiate: Rolled 19 + 4 = 23
✅ Success! The dragon poses a riddle!

💬 Dragon: "I speak without a mouth..."
Answer: echo
💬 Dragon: "...Correct. Leave. Now."

🎉 Negotiated victory! +1500 XP
```

---

## 🔧 Technical Implementation

### Python (dnd_adventure.py)

**New Functions:**
- `roll_dice(num, sides, modifier)` - Roll multiple dice
- `roll_d20_check(modifier, advantage, disadvantage)` - D20 with adv/disadv
- `get_attack_options(player, monster)` - Dynamic attack list
- `get_difficulty_for_level(level)` - Auto difficulty scaling
- `create_monster(difficulty, level, location)` - Location-aware spawning

**Updated:**
- `MONSTERS_BY_LOCATION` - 8 locations, 113+ monsters
- `combat()` - Full dice rolls, attack choices, critical hits

### JavaScript (web/game.js)

**New Functions:**
- `rollMultipleDice(num, sides, modifier)` - Multi-die rolls
- `rollD20Check(modifier, advantage, disadvantage)` - D20 system
- `getAttackOptions(player, enemy)` - Class-specific attacks
- `getDifficultyForLevel(level)` - Auto scaling
- `initiateCombat(location)` - Location parameter

**Updated:**
- `ENEMIES_BY_LOCATION` - Location pools
- `handleCombat()` - Dice rolls, crits, attack options

---

## 📋 Usage Examples

### Python Terminal Game

```python
# Create location-specific monster
monster = create_monster('medium', 5, 'forest')
# -> Forest Drake or Owlbear or Troll

# Auto-scaled difficulty
difficulty = get_difficulty_for_level(player.level)
monster = create_monster(difficulty, player.level, current_location)

# Combat with attack options
# Player sees:
# 1. Basic Attack - 1d6+6
# 2. Heavy Strike - 2d6+6 (Warrior)
# 3. Shield Bash - 1d4+4 (stun chance)
```

### Web Game

```javascript
// Location-based encounter
initiateCombat('dungeon');
// -> Spawns appropriate dungeon monster

// Automatic difficulty scaling
// Level 1: Easy Goblin (80 HP, 9 ATK)
// Level 6: Medium Orc (100 HP, 10 ATK)  
// Level 13: Hard Mind Flayer (130 HP, 12 ATK)

// Attack rolls show in story:
// 🎲 Rolled 18 + 5 = 23
// ✅ Hit! (AC 15)
// 💥 Dealt 20 damage!
```

---

## 🎮 Files Modified

1. **[dnd_adventure.py](dnd_adventure.py)** - Python game engine
   - Added 113+ monsters across 8 locations
   - Full dice roll system
   - Dynamic attack options
   - Progressive difficulty

2. **[web/game.js](web/game.js)** - JavaScript web version
   - Location-based encounters
   - Dice roll mechanics
   - Class-specific attacks
   - Auto-scaling difficulty

3. **[test_enhanced_combat.py](test_enhanced_combat.py)** - Comprehensive test suite (NEW)

---

## ✅ Complete Feature List

### Monsters
- ✅ 113+ unique monster types
- ✅ 8 themed locations
- ✅ Progressive difficulty (easy → boss)
- ✅ Location-appropriate spawning
- ✅ Auto-scaling based on player level

### Combat
- ✅ D20 attack rolls
- ✅ Critical hits (20) and fumbles (1)
- ✅ Advantage/Disadvantage system
- ✅ Class-specific attack options
- ✅ Special effects (stun, bonus damage)
- ✅ Auto-hit spells (Magic Missile)

### Character Options
- ✅ Warrior: Heavy Strike, Shield Bash
- ✅ Rogue: Sneak Attack (advantage!), Precise Strike
- ✅ Mage: Magic Missile (auto-hit!), Fire Bolt
- ✅ Cleric: Sacred Flame (+undead damage), Mace Strike

### Dice Mechanics
- ✅ Multi-die rolls (3d6, 2d10, etc.)
- ✅ Modifiers applied correctly
- ✅ Individual roll display
- ✅ Advantage (roll twice, take higher)
- ✅ Disadvantage (roll twice, take lower)

### Outcomes
- ✅ Different results per dice roll
- ✅ Miss vs Hit vs Crit
- ✅ Damage variance
- ✅ Tactical choices matter
- ✅ Class strengths shine

---

## 🚀 Future Enhancements

Potential additions:
- Racial weapon bonuses (dwarves with axes, elves with bows)
- Equipment system (weapons, armor affect combat)
- Consumable items (potions, scrolls in combat)
- Environmental effects (fighting in water, on fire)
- Multi-target attacks (area spells)
- Team combat (party members, allies)
- Monster tactics (different AI behaviors)
- Weather effects (rain, fog affect combat)

---

## 📊 Quick Reference

### Difficulty by Level
| Level | Primary Difficulty | Occasional |
|-------|-------------------|------------|
| 1-2 | Easy | - |
| 3-5 | Easy/Medium | - |
| 6-8 | Medium | Hard |
| 9-12 | Hard | Boss |
| 13+ | Hard/Boss | - |

### Critical Hit Chances
- **Normal**: 5% (roll 20)
- **Advantage**: ~10% (two chances at 20)
- **Disadvantage**: ~0.25% (both dice must be 20)

### Average Damage by Attack
| Attack | Average | Min | Max |
|--------|---------|-----|-----|
| Basic (1d6+5) | 8.5 | 6 | 11 |
| Heavy Strike (2d6+5) | 12 | 7 | 17 |
| Sneak Attack (3d6+5) | 15.5 | 8 | 23 |
| Fire Bolt (2d10+3) | 14 | 5 | 23 |
| Magic Missile (3d4+3) | 10.5 | 6 | 15 |

**With Critical Hit (x2 dice):**
- Heavy Strike Crit: 4d6+5 = **19 avg** (9-29 range)
- Sneak Attack Crit: 6d6+5 = **26 avg** (11-41 range)

---

Your D&D game now has deep, strategic combat with meaningful choices, dice-driven outcomes, and diverse challenges that scale with player progression!
