#!/usr/bin/env python3
"""
Epic D&D Adventure Game
A text-based RPG with character classes, abilities, monsters, bosses, and branching storylines!
"""

import random
import time
import sys
from typing import Dict, List, Tuple, Optional

# ==================== CHARACTER CLASSES ====================

class Character:
    """Base character class"""
    def __init__(self, name: str, char_class: str):
        self.name = name
        self.char_class = char_class
        self.level = 1
        self.hp = 100
        self.max_hp = 100
        self.mana = 50
        self.max_mana = 50
        self.attack = 10
        self.defense = 5
        self.gold = 50
        self.experience = 0
        self.exp_to_level = 100
        self.inventory = []
        self.abilities = []
        self.ability_cooldowns = {}
        
    def take_damage(self, damage: int) -> int:
        """Take damage and return actual damage taken"""
        actual_damage = max(0, damage - self.defense)
        self.hp -= actual_damage
        return actual_damage
    
    def heal(self, amount: int):
        """Heal the character"""
        self.hp = min(self.max_hp, self.hp + amount)
    
    def restore_mana(self, amount: int):
        """Restore mana"""
        self.mana = min(self.max_mana, self.mana + amount)
    
    def gain_experience(self, exp: int):
        """Gain experience and level up if needed"""
        self.experience += exp
        print(f"\n💫 You gained {exp} experience!")
        
        while self.experience >= self.exp_to_level:
            self.level_up()
    
    def level_up(self):
        """Level up the character"""
        self.level += 1
        self.experience -= self.exp_to_level
        self.exp_to_level = int(self.exp_to_level * 1.5)
        
        # Stat increases
        self.max_hp += 20
        self.hp = self.max_hp
        self.max_mana += 10
        self.mana = self.max_mana
        self.attack += 3
        self.defense += 2
        
        print(f"\n🎉 LEVEL UP! You are now level {self.level}!")
        print(f"HP: {self.max_hp} | Mana: {self.max_mana} | Attack: {self.attack} | Defense: {self.defense}")
    
    def use_ability(self, ability_name: str, target) -> Tuple[bool, str]:
        """Use an ability if available"""
        ability = next((a for a in self.abilities if a['name'] == ability_name), None)
        
        if not ability:
            return False, "Ability not found!"
        
        if self.ability_cooldowns.get(ability_name, 0) > 0:
            return False, f"Ability on cooldown for {self.ability_cooldowns[ability_name]} turns!"
        
        if self.mana < ability['mana_cost']:
            return False, "Not enough mana!"
        
        self.mana -= ability['mana_cost']
        self.ability_cooldowns[ability_name] = ability['cooldown']
        
        return ability['effect'](self, target)
    
    def reduce_cooldowns(self):
        """Reduce all ability cooldowns by 1"""
        for ability in self.ability_cooldowns:
            if self.ability_cooldowns[ability] > 0:
                self.ability_cooldowns[ability] -= 1
    
    def show_stats(self):
        """Display character stats"""
        print(f"\n{'='*50}")
        print(f"🎭 {self.name} - Level {self.level} {self.char_class}")
        print(f"{'='*50}")
        print(f"❤️  HP: {self.hp}/{self.max_hp}")
        print(f"🔮 Mana: {self.mana}/{self.max_mana}")
        print(f"⚔️  Attack: {self.attack}")
        print(f"🛡️  Defense: {self.defense}")
        print(f"💰 Gold: {self.gold}")
        print(f"⭐ Experience: {self.experience}/{self.exp_to_level}")
        print(f"{'='*50}\n")

# ==================== CHARACTER CLASS ABILITIES ====================

def warrior_power_strike(attacker, target) -> Tuple[bool, str]:
    """Warrior's powerful strike"""
    damage = int(attacker.attack * 2.5)
    actual_damage = target.take_damage(damage)
    return True, f"⚔️ {attacker.name} delivers a POWER STRIKE dealing {actual_damage} damage!"

def warrior_shield_bash(attacker, target) -> Tuple[bool, str]:
    """Warrior's shield bash - stuns and damages"""
    damage = int(attacker.attack * 1.5)
    actual_damage = target.take_damage(damage)
    target.stunned = True
    return True, f"🛡️ {attacker.name} bashes with their shield dealing {actual_damage} damage and stunning the enemy!"

def warrior_battle_cry(attacker, target) -> Tuple[bool, str]:
    """Warrior's battle cry - temporary attack boost"""
    attacker.attack += 5
    return True, f"📢 {attacker.name} lets out a BATTLE CRY! Attack increased by 5!"

def mage_fireball(attacker, target) -> Tuple[bool, str]:
    """Mage's fireball spell"""
    damage = int(attacker.attack * 3)
    actual_damage = target.take_damage(damage)
    return True, f"🔥 {attacker.name} hurls a FIREBALL dealing {actual_damage} damage!"

def mage_ice_shard(attacker, target) -> Tuple[bool, str]:
    """Mage's ice shard - damages and slows"""
    damage = int(attacker.attack * 2)
    actual_damage = target.take_damage(damage)
    return True, f"❄️ {attacker.name} shoots ICE SHARDS dealing {actual_damage} damage and slowing the enemy!"

def mage_arcane_shield(attacker, target) -> Tuple[bool, str]:
    """Mage's arcane shield - increases defense"""
    attacker.defense += 8
    return True, f"✨ {attacker.name} conjures an ARCANE SHIELD! Defense increased by 8!"

def rogue_backstab(attacker, target) -> Tuple[bool, str]:
    """Rogue's critical backstab"""
    damage = int(attacker.attack * 3.5)
    actual_damage = target.take_damage(damage)
    return True, f"🗡️ {attacker.name} performs a sneaky BACKSTAB dealing {actual_damage} critical damage!"

def rogue_poison_strike(attacker, target) -> Tuple[bool, str]:
    """Rogue's poison strike"""
    damage = int(attacker.attack * 1.8)
    actual_damage = target.take_damage(damage)
    target.poisoned = True
    return True, f"☠️ {attacker.name} strikes with POISON dealing {actual_damage} damage! Enemy is poisoned!"

def rogue_dodge(attacker, target) -> Tuple[bool, str]:
    """Rogue's dodge - increases defense temporarily"""
    attacker.defense += 10
    return True, f"💨 {attacker.name} enters a DODGE stance! Defense increased by 10!"

def cleric_holy_smite(attacker, target) -> Tuple[bool, str]:
    """Cleric's holy smite"""
    damage = int(attacker.attack * 2.2)
    actual_damage = target.take_damage(damage)
    return True, f"⚡ {attacker.name} calls down HOLY SMITE dealing {actual_damage} damage!"

def cleric_heal(attacker, target) -> Tuple[bool, str]:
    """Cleric's healing spell"""
    heal_amount = int(attacker.max_hp * 0.4)
    attacker.heal(heal_amount)
    return True, f"💚 {attacker.name} casts HEAL restoring {heal_amount} HP!"

def cleric_divine_blessing(attacker, target) -> Tuple[bool, str]:
    """Cleric's divine blessing - heal and buff"""
    heal_amount = int(attacker.max_hp * 0.2)
    attacker.heal(heal_amount)
    attacker.defense += 5
    return True, f"✨ {attacker.name} receives DIVINE BLESSING! Healed {heal_amount} HP and defense increased!"

# ==================== CHARACTER CLASS SETUP ====================

def create_warrior(name: str) -> Character:
    """Create a Warrior character"""
    warrior = Character(name, "Warrior")
    warrior.max_hp = 120
    warrior.hp = 120
    warrior.attack = 12
    warrior.defense = 8
    warrior.abilities = [
        {'name': 'Power Strike', 'mana_cost': 15, 'cooldown': 2, 'effect': warrior_power_strike},
        {'name': 'Shield Bash', 'mana_cost': 20, 'cooldown': 3, 'effect': warrior_shield_bash},
        {'name': 'Battle Cry', 'mana_cost': 25, 'cooldown': 4, 'effect': warrior_battle_cry}
    ]
    return warrior

def create_mage(name: str) -> Character:
    """Create a Mage character"""
    mage = Character(name, "Mage")
    mage.max_hp = 80
    mage.hp = 80
    mage.max_mana = 100
    mage.mana = 100
    mage.attack = 15
    mage.defense = 3
    mage.abilities = [
        {'name': 'Fireball', 'mana_cost': 25, 'cooldown': 2, 'effect': mage_fireball},
        {'name': 'Ice Shard', 'mana_cost': 20, 'cooldown': 2, 'effect': mage_ice_shard},
        {'name': 'Arcane Shield', 'mana_cost': 30, 'cooldown': 4, 'effect': mage_arcane_shield}
    ]
    return mage

def create_rogue(name: str) -> Character:
    """Create a Rogue character"""
    rogue = Character(name, "Rogue")
    rogue.max_hp = 90
    rogue.hp = 90
    rogue.attack = 14
    rogue.defense = 5
    rogue.abilities = [
        {'name': 'Backstab', 'mana_cost': 20, 'cooldown': 3, 'effect': rogue_backstab},
        {'name': 'Poison Strike', 'mana_cost': 18, 'cooldown': 2, 'effect': rogue_poison_strike},
        {'name': 'Dodge', 'mana_cost': 15, 'cooldown': 3, 'effect': rogue_dodge}
    ]
    return rogue

def create_cleric(name: str) -> Character:
    """Create a Cleric character"""
    cleric = Character(name, "Cleric")
    cleric.max_hp = 100
    cleric.hp = 100
    cleric.max_mana = 80
    cleric.mana = 80
    cleric.attack = 10
    cleric.defense = 6
    cleric.abilities = [
        {'name': 'Holy Smite', 'mana_cost': 20, 'cooldown': 2, 'effect': cleric_holy_smite},
        {'name': 'Heal', 'mana_cost': 25, 'cooldown': 3, 'effect': cleric_heal},
        {'name': 'Divine Blessing', 'mana_cost': 35, 'cooldown': 4, 'effect': cleric_divine_blessing}
    ]
    return cleric

# ==================== MONSTERS & BOSSES ====================

class Monster:
    """Monster/Enemy class"""
    def __init__(self, name: str, level: int, is_boss: bool = False):
        self.name = name
        self.level = level
        self.is_boss = is_boss
        multiplier = 2.5 if is_boss else 1
        
        self.max_hp = int((50 + level * 20) * multiplier)
        self.hp = self.max_hp
        self.attack = int((8 + level * 2) * multiplier)
        self.defense = int((3 + level) * multiplier)
        self.exp_reward = int((30 + level * 15) * multiplier)
        self.gold_reward = int((10 + level * 8) * multiplier)
        
        self.stunned = False
        self.poisoned = False
        self.poison_turns = 0
        
        # Intelligence and dialog
        self.intelligence = self.get_intelligence_level()
        self.can_speak = self.intelligence >= 3
        self.dialog = []
        self.personality = None
        self.negotiable = False
        self.negotiation_difficulty = 15  # DC for negotiation
        
        if self.can_speak:
            self.setup_dialog_and_personality()
        
        # Boss abilities
        self.abilities = []
        if is_boss:
            self.setup_boss_abilities()
    
    def get_intelligence_level(self) -> int:
        """Determine intelligence level (1-5 scale)
        1 = Mindless (Slime, Zombie)
        2 = Animal intelligence (Wolf, Giant Rat)
        3 = Basic sentience (Goblin, Kobold, Orc)
        4 = Human-level (Dark Elf, Mind Flayer, Vampire)
        5 = Genius (Dragon, Lich, Demon Lord)
        """
        intelligence_map = {
            # Mindless - 1
            'Zombie': 1, 'Skeleton': 1, 'Slime': 1, 'Giant Spider': 1,
            # Animal - 2
            'Wolf': 2, 'Giant Rat': 2, 'Wild Boar': 2, 'Hellhound': 2, 'Wyvern': 2,
            # Basic sentience - 3
            'Goblin': 3, 'Kobold': 3, 'Orc Warrior': 3, 'Bandit': 3, 'Gargoyle': 3,
            # Human-level - 4
            'Dark Elf': 4, 'Wraith': 4, 'Troll': 4, 'Ogre': 4, 'Minotaur': 4,
            'Vampire Spawn': 4, 'Death Knight': 4, 'Mind Flayer': 4, 'Ancient Vampire': 4,
            # Genius - 5 (Bosses)
            'Ancient Red Dragon': 5, 'Lich King': 5, 'Demon Lord': 5, 'Elder Beholder': 5,
            'Dracolich': 5, 'Arch-Devil': 5,
            # Other special
            'Chimera': 2, 'Basilisk': 2, 'Fire Giant': 3, 'Stone Golem': 1,
            'Balor': 4, 'Aboleth': 5, 'Storm Giant': 4, 'Tarrasque': 2, 'Kraken': 4
        }
        return intelligence_map.get(self.name, 2)
    
    def setup_dialog_and_personality(self):
        """Setup dialog lines and personality for intelligent monsters"""
        dialog_database = {
            # Goblins - 3
            'Goblin': {
                'intro': [
                    "Hehe! You no belong here, {}! Goblin take shiny things now!",
                    "Oi! Boss say kill intruders! That mean you, {}!",
                    "Haha! You lost, {}? Good! Easier to stab!"
                ],
                'combat': [
                    "Goblin stronger than you think!",
                    "Me stab you good!",
                    "Boss gonna be proud of me!",
                    "You hurt goblin! Goblin hurt you more!"
                ],
                'low_health': ["No no no! Goblin run away!", "This not fair! You too strong!"],
                'victory': ["Told you! Goblin tough!"],
                'personality': 'cowardly_aggressive',
                'negotiable': True,
                'negotiate_dc': 12
            },
            # Kobolds - 3
            'Kobold': {
                'intro': [
                    "Foolish {}, you dare enter dragon's domain?",
                    "The great Kobold tribe will crush you, {}!"
                ],
                'combat': ["For the dragon!", "Kobold tribe strong!", "You face mighty kobold warrior!"],
                'low_health': ["Dragon... forgive me...", "Retreat! Live to fight another day!"],
                'personality': 'zealous',
                'negotiable': True,
                'negotiate_dc': 14
            },
            # Orcs - 3
            'Orc Warrior': {
                'intro': [
                    "Hah! {} think they can defeat mighty orc? Come, prove your strength!",
                    "Finally! Worthy opponent! I, Grunk, challenge you, {}!",
                    "You got guts coming here, {}. I respect that. Now I crush you!"
                ],
                'combat': [
                    "This is glorious battle!",
                    "Your blood will honor my blade!",
                    "Weak! I expected more!",
                    "Yes! Show me your strength!"
                ],
                'low_health': [
                    "You... you fight with honor. Perhaps... we could have been allies.",
                    "Curse my weakness! But you win fairly."
                ],
                'personality': 'honorable_warrior',
                'negotiable': True,
                'negotiate_dc': 15
            },
            # Dark Elf - 4
            'Dark Elf': {
                'intro': [
                    "How... amusing. A {} stumbles into my web. Do you have any idea who I am?",
                    "Surface dweller. Your kind always underestimates us. Today, you learn why that's fatal.",
                    "Ah, {}. I've been expecting someone like you. Shall we dance?"
                ],
                'combat': [
                    "You fight well, for surface scum.",
                    "Impressive. But not enough.",
                    "The darkness favors ME!",
                    "Your technique is... adequate. Mine is superior."
                ],
                'low_health': [
                    "This... this cannot be! I am superior!",
                    "You... you have earned my respect. A rare honor.",
                    "Curse you... but well fought."
                ],
                'personality': 'arrogant_tactical',
                'negotiable': True,
                'negotiate_dc': 16
            },
            # Troll - 4
            'Troll': {
                'intro': [
                    "Hmm? Little {} wander into troll's home. Troll hungry. You be dinner!",
                    "Heheheh... {} smell tasty. Troll not eat for three days!"
                ],
                'combat': [
                    "Troll heal fast! You can't win!",
                    "Troll crush bones, eat marrow!",
                    "Why you keep fighting? Just let troll eat you!"
                ],
                'low_health': ["How?! Troll should heal! Magic? You use magic?!"],
                'personality': 'simple_hungry',
                'negotiable': True,
                'negotiate_dc': 13
            },
            # Mind Flayer - 4
            'Mind Flayer': {
                'intro': [
                    "*A voice echoes in your mind* Curious. Your thoughts are... chaotic, {}. Let me organize them.",
                    "*Telepathic whisper* Do not resist, {}. Your brain will feed the Elder Brain. Consider it an honor.",
                    "*You feel tendrils probing your mind* Fascinating neural pathways. I shall enjoy consuming them."
                ],
                'combat': [
                    "*Your mind screams in agony* Yes... delicious...",
                    "Your willpower is stronger than expected. Irrelevant.",
                    "I have dissected a thousand minds like yours.",
                    "*Telepathic laughter* You cannot hide your tactics from me!"
                ],
                'low_health': [
                    "*Mental static* Impossible! My psionic power is supreme!",
                    "*The voice weakens* You... have a formidable mind..."
                ],
                'personality': 'coldly_intellectual',
                'negotiable': False
            },
            # Vampire Spawn - 4
            'Vampire Spawn': {
                'intro': [
                    "Ahh... {}. Fresh blood. Master will be pleased when I bring him your corpse.",
                    "*Hissssss* You reek of life, {}. That scent... intoxicating."
                ],
                'combat': [
                    "Your blood calls to me!",
                    "I was like you once. Alive. Weak.",
                    "The night is eternal! You are temporary!"
                ],
                'low_health': [
                    "No! I cannot return to death!",
                    "Master... I have... failed..."
                ],
                'personality': 'predatory',
                'negotiable': False
            },
            # Ancient Red Dragon - 5 (Boss)
            'Ancient Red Dragon': {
                'intro': [
                    "*The dragon's voice rumbles like thunder* So. Another {} comes to die for glory. How tedious.",
                    "You dare enter MY domain, {}? Your courage is admirable. Your foolishness, absolute.",
                    "*Eyes gleaming with intelligence* {}... Yes, I've heard of you. They say you're a hero. Heroes make the best trophies."
                ],
                'combat': [
                    "I have ended KINGDOMS! You are nothing!",
                    "Your ancestors tried. They failed. YOU will fail!",
                    "This is getting interesting. I haven't bled in a century!",
                    "Perhaps I underestimated you. A mistake I won't repeat."
                ],
                'low_health': [
                    "*Roars* IMPOSSIBLE! I am eternal! I am FIRE INCARNATE!",
                    "You... you actually did it. Impressive, {}. My hoard is yours. You've earned it."
                ],
                'victory': ["*Laughs as mountains shake* Your bones will join my collection!"],
                'personality': 'supremely_arrogant',
                'negotiable': True,
                'negotiate_dc': 20
            },
            # Lich King - 5 (Boss)
            'Lich King': {
                'intro': [
                    "*A hollow voice echoes from the skull* {}. I wondered when you would arrive. I have lived a thousand years. What is one more corpse?",
                    "Mortality. Such a weakness you cling to, {}. I abandoned it long ago. Shall I free you from yours?",
                    "*Glowing eyes study you* Fascinating. You carry a spark of true power. Pity it will die with you."
                ],
                'combat': [
                    "Death is merely the beginning, fool!",
                    "I have mastered magics you cannot comprehend!",
                    "Your life force strengthens my phylactery!",
                    "Centuries of knowledge versus your pitiful training!"
                ],
                'low_health': [
                    "*Raspy laughter* Clever. But I cannot truly die while my phylactery exists!",
                    "You are worthy, {}. Perhaps... in death... you could serve me as an equal."
                ],
                'personality': 'ancient_calculating',
                'negotiable': True,
                'negotiate_dc': 22
            },
            # Demon Lord - 5 (Boss)
            'Demon Lord': {
                'intro': [
                    "*Infernal flames flicker* Well, well. A {} seeking to banish me? Your soul will burn beautifully.",
                    "*Voice like grinding stone* I have corrupted saints and slaughtered armies. What hope has one {} against the Abyss?",
                    "Mortal! You dare? You DARE?! I will make your suffering legendary!"
                ],
                'combat': [
                    "The Abyss is endless! Your hope is not!",
                    "Pain is eternal in my realm!",
                    "Your gods have abandoned you!",
                    "I will remake you into something... useful."
                ],
                'low_health': [
                    "*Howls with rage* I am ETERNAL! You cannot destroy me!",
                    "*Grudging respect* You... have power. Join me. Together we could—",
                    "No! I will not return to the Abyss in shame!"
                ],
                'personality': 'wrathful_tempter',
                'negotiable': True,
                'negotiate_dc': 25
            }
        }
        
        if self.name in dialog_database:
            data = dialog_database[self.name]
            self.dialog = data
            self.personality = data.get('personality', 'neutral')
            self.negotiable = data.get('negotiable', False)
            self.negotiation_difficulty = data.get('negotiate_dc', 15)
        else:
            # Generic dialog for unlisted intelligent creatures
            self.dialog = {
                'intro': [f"A {self.name} blocks your path!"],
                'combat': ["You'll regret challenging me!", "Feel my wrath!"],
                'low_health': ["This isn't over!"],
                'personality': 'hostile'
            }
            self.negotiable = self.intelligence >= 4
            self.negotiation_difficulty = 15
    
    def speak(self, situation: str, player_name: str = "adventurer") -> Optional[str]:
        """Make the monster speak if intelligent enough"""
        if not self.can_speak or not self.dialog:
            return None
        
        if situation in self.dialog and self.dialog[situation]:
            import random
            line = random.choice(self.dialog[situation])
            # Format with player name if placeholder exists
            if '{}' in line:
                return line.format(player_name)
            return line
        return None
    
    def setup_boss_abilities(self):
        """Setup special abilities for bosses"""
        boss_abilities = {
            'Dragon': [
                {'name': 'Fire Breath', 'chance': 0.3, 'damage_mult': 2.0},
                {'name': 'Tail Swipe', 'chance': 0.2, 'damage_mult': 1.5},
                {'name': 'Terrifying Roar', 'chance': 0.15, 'effect': 'debuff'}
            ],
            'Lich': [
                {'name': 'Death Bolt', 'chance': 0.3, 'damage_mult': 2.2},
                {'name': 'Life Drain', 'chance': 0.25, 'effect': 'drain'},
                {'name': 'Summon Undead', 'chance': 0.2, 'effect': 'heal'}
            ],
            'Demon': [
                {'name': 'Hellfire', 'chance': 0.3, 'damage_mult': 2.5},
                {'name': 'Dark Curse', 'chance': 0.2, 'effect': 'curse'},
                {'name': 'Rage', 'chance': 0.15, 'effect': 'buff'}
            ],
            'Beholder': [
                {'name': 'Disintegration Ray', 'chance': 0.3, 'damage_mult': 3.0},
                {'name': 'Paralyzing Gaze', 'chance': 0.25, 'effect': 'stun'},
                {'name': 'Anti-Magic Cone', 'chance': 0.2, 'effect': 'mana_drain'}
            ]
        }
        
        for boss_name in boss_abilities:
            if boss_name in self.name:
                self.abilities = boss_abilities[boss_name]
                break
    
    def take_damage(self, damage: int) -> int:
        """Take damage and return actual damage taken"""
        actual_damage = max(0, damage - self.defense)
        self.hp -= actual_damage
        return actual_damage
    
    def is_alive(self) -> bool:
        """Check if monster is alive"""
        return self.hp > 0
    
    def attack_player(self, player: Character) -> str:
        """Monster attacks the player"""
        if self.stunned:
            self.stunned = False
            return f"😵 {self.name} is stunned and cannot attack!"
        
        # Boss special ability check
        if self.is_boss and self.abilities and random.random() < 0.4:
            return self.use_special_ability(player)
        
        # Normal attack
        damage = self.attack + random.randint(-3, 3)
        actual_damage = player.take_damage(damage)
        return f"💥 {self.name} attacks dealing {actual_damage} damage!"
    
    def use_special_ability(self, player: Character) -> str:
        """Use a special boss ability"""
        if not self.abilities:
            return self.attack_player(player)
        
        ability = random.choice(self.abilities)
        
        if random.random() > ability['chance']:
            return self.attack_player(player)
        
        if 'damage_mult' in ability:
            damage = int(self.attack * ability['damage_mult'])
            actual_damage = player.take_damage(damage)
            return f"🔥 {self.name} uses {ability['name']} dealing {actual_damage} massive damage!"
        
        elif ability.get('effect') == 'drain':
            damage = int(self.attack * 1.5)
            actual_damage = player.take_damage(damage)
            self.hp = min(self.max_hp, self.hp + actual_damage)
            return f"💀 {self.name} uses {ability['name']} dealing {actual_damage} damage and healing itself!"
        
        elif ability.get('effect') == 'heal':
            heal_amount = int(self.max_hp * 0.3)
            self.hp = min(self.max_hp, self.hp + heal_amount)
            return f"👻 {self.name} summons reinforcements and heals for {heal_amount} HP!"
        
        elif ability.get('effect') == 'debuff':
            player.defense = max(0, player.defense - 3)
            return f"😱 {self.name} uses {ability['name']}! Your defense is reduced!"
        
        elif ability.get('effect') == 'curse':
            player.attack = max(5, player.attack - 4)
            return f"😈 {self.name} curses you! Your attack is reduced!"
        
        elif ability.get('effect') == 'buff':
            self.attack += 5
            return f"😡 {self.name} enters a RAGE! Its attack increased!"
        
        elif ability.get('effect') == 'stun':
            # Chance to stun player for a turn
            return f"👁️ {self.name} uses {ability['name']}! You feel paralyzed!"
        
        elif ability.get('effect') == 'mana_drain':
            mana_drain = min(player.mana, 30)
            player.mana -= mana_drain
            return f"🚫 {self.name} drains {mana_drain} mana from you!"
        
        return self.attack_player(player)
    
    def apply_poison(self) -> int:
        """Apply poison damage"""
        if self.poisoned and self.poison_turns > 0:
            damage = max(5, int(self.max_hp * 0.05))
            self.hp -= damage
            self.poison_turns -= 1
            if self.poison_turns == 0:
                self.poisoned = False
            return damage
        return 0

# Monster templates organized by location and difficulty
MONSTERS_BY_LOCATION = {
    'forest': {
        'easy': ['Wolf', 'Giant Spider', 'Wild Boar', 'Goblin Scout', 'Stirge', 'Giant Rat', 'Bandit'],
        'medium': ['Owlbear', 'Troll', 'Forest Drake', 'Dire Wolf', 'Ettercap', 'Dryad Guardian'],
        'hard': ['Green Dragon', 'Treant Corrupted', 'Werewolf Pack Leader', 'Ancient Spider Queen']
    },
    'dungeon': {
        'easy': ['Goblin', 'Kobold', 'Skeleton', 'Giant Rat', 'Slime', 'Zombie', 'Stirge'],
        'medium': ['Orc Warrior', 'Ghoul', 'Wraith', 'Gargoyle', 'Rust Monster', 'Gelatinous Cube'],
        'hard': ['Mind Flayer', 'Death Knight', 'Stone Golem', 'Beholder', 'Aboleth']
    },
    'mountains': {
        'easy': ['Kobold', 'Giant Goat', 'Harpy', 'Mountain Lion', 'Rock Gnome Raider'],
        'medium': ['Ogre', 'Wyvern', 'Griffon', 'Manticore', 'Hill Giant'],
        'hard': ['Fire Giant', 'Stone Giant', 'Frost Dragon', 'Roc', 'Ancient Red Dragon']
    },
    'desert': {
        'easy': ['Giant Scorpion', 'Jackalwere', 'Mummy', 'Sand Viper', 'Dust Mephit'],
        'medium': ['Ankheg', 'Salamander', 'Blue Dragon Wyrmling', 'Yuan-ti Pureblood', 'Lamia'],
        'hard': ['Brass Dragon', 'Efreeti', 'Purple Worm', 'Ancient Blue Dragon', 'Sphinx']
    },
    'swamp': {
        'easy': ['Giant Frog', 'Lizardfolk', 'Stirge', 'Will-o-Wisp', 'Zombie', 'Crocodile'],
        'medium': ['Troll', 'Black Dragon Wyrmling', 'Shambling Mound', 'Yuan-ti', 'Hydra'],
        'hard': ['Ancient Black Dragon', 'Aboleth', 'Hag Coven', 'Froghemoth']
    },
    'underdark': {
        'easy': ['Drow Scout', 'Dark Dwarf', 'Giant Spider', 'Quaggoth', 'Cave Fisher'],
        'medium': ['Drow Warrior', 'Hook Horror', 'Umber Hulk', 'Cloaker', 'Drider'],
        'hard': ['Mind Flayer', 'Aboleth', 'Drow Priestess', 'Beholder', 'Purple Worm']
    },
    'ruins': {
        'easy': ['Skeleton', 'Zombie', 'Ghost', 'Specter', 'Bandit', 'Giant Spider'],
        'medium': ['Wraith', 'Wight', 'Mummy', 'Gargoyle', 'Cursed Knight'],
        'hard': ['Lich', 'Ancient Vampire', 'Death Knight', 'Dracolich', 'Demilich']
    },
    'hell': {
        'easy': ['Imp', 'Lemure', 'Hell Hound', 'Magma Mephit', 'Fire Snake'],
        'medium': ['Bearded Devil', 'Barbed Devil', 'Hellhound Pack', 'Salamander', 'Fire Elemental'],
        'hard': ['Balor', 'Demon Lord', 'Pit Fiend', 'Arch-Devil', 'Fire Giant Lord']
    },
    'boss': {
        'legendary': ['Ancient Red Dragon', 'Lich King', 'Demon Lord', 'Elder Beholder',
                     'Tarrasque', 'Arch-Devil', 'Dracolich', 'Kraken', 'Vampire Lord', 
                     'Death Tyrant', 'Empyrean', 'Solar Dragon']
    }
}

# Legacy support - combined list for backward compatibility
MONSTERS = {
    'easy': ['Goblin', 'Wolf', 'Giant Rat', 'Skeleton', 'Zombie',
             'Kobold', 'Giant Spider', 'Bandit', 'Wild Boar', 'Slime'],
    'medium': ['Orc Warrior', 'Troll', 'Ogre', 'Wyvern', 'Dark Elf',
               'Wraith', 'Gargoyle', 'Minotaur', 'Vampire Spawn', 'Hellhound'],
    'hard': ['Fire Giant', 'Stone Golem', 'Chimera', 'Basilisk', 'Mind Flayer',
             'Death Knight', 'Balor', 'Ancient Vampire', 'Aboleth', 'Storm Giant'],
    'boss': ['Ancient Red Dragon', 'Lich King', 'Demon Lord', 'Elder Beholder',
             'Tarrasque', 'Arch-Devil', 'Dracolich', 'Kraken']
}

def create_monster(difficulty: str, level: int, location: str = None) -> Monster:
    """Create a random monster based on difficulty and location
    
    Args:
        difficulty: 'easy', 'medium', 'hard', or 'boss'
        level: Player level for scaling
        location: Optional location ('forest', 'dungeon', 'mountains', etc.)
    """
    is_boss = difficulty == 'boss'
    
    # Select monster based on location if provided
    if location and location in MONSTERS_BY_LOCATION:
        if is_boss and 'legendary' in MONSTERS_BY_LOCATION['boss']:
            monster_name = random.choice(MONSTERS_BY_LOCATION['boss']['legendary'])
        elif difficulty in MONSTERS_BY_LOCATION[location]:
            monster_name = random.choice(MONSTERS_BY_LOCATION[location][difficulty])
        else:
            # Fallback to general pool
            monster_name = random.choice(MONSTERS[difficulty])
    else:
        # Use general pool
        monster_name = random.choice(MONSTERS[difficulty])
    
    return Monster(monster_name, level, is_boss)

def get_difficulty_for_level(level: int) -> str:
    """Determine appropriate monster difficulty based on player level"""
    if level <= 2:
        return 'easy'
    elif level <= 5:
        return random.choice(['easy', 'medium'])
    elif level <= 8:
        return random.choice(['medium', 'medium', 'hard'])
    elif level <= 12:
        return random.choice(['hard', 'hard', 'boss']) if random.random() > 0.8 else 'hard'
    else:
        return random.choice(['hard', 'boss']) if random.random() > 0.5 else 'hard'

# ==================== DICE SYSTEM ====================

def roll_dice(num_dice: int, sides: int, modifier: int = 0) -> Tuple[int, List[int]]:
    """Roll dice and return total and individual rolls
    
    Args:
        num_dice: Number of dice to roll
        sides: Number of sides on each die
        modifier: Bonus to add to total
        
    Returns:
        Tuple of (total, list of individual rolls)
    """
    rolls = [random.randint(1, sides) for _ in range(num_dice)]
    total = sum(rolls) + modifier
    return total, rolls

def roll_d20_check(modifier: int = 0, advantage: bool = False, disadvantage: bool = False) -> Tuple[int, bool, bool]:
    """Roll a d20 check (attack, save, ability check)
    
    Args:
        modifier: Bonus to add
        advantage: Roll twice, take higher
        disadvantage: Roll twice, take lower
        
    Returns:
        Tuple of (total, is_critical_success, is_critical_failure)
    """
    if advantage and disadvantage:
        # Cancel out
        advantage = False
        disadvantage = False
    
    roll1 = random.randint(1, 20)
    
    if advantage or disadvantage:
        roll2 = random.randint(1, 20)
        if advantage:
            natural_roll = max(roll1, roll2)
            print(f"   🎲 Advantage! Rolled {roll1} and {roll2}, taking {natural_roll}")
        else:
            natural_roll = min(roll1, roll2)
            print(f"   🎲 Disadvantage! Rolled {roll1} and {roll2}, taking {natural_roll}")
    else:
        natural_roll = roll1
        print(f"   🎲 Rolled {natural_roll}")
    
    is_crit = natural_roll == 20
    is_fumble = natural_roll == 1
    total = natural_roll + modifier
    
    if is_crit:
        print(f"   💥 CRITICAL SUCCESS!")
    elif is_fumble:
        print(f"   💀 CRITICAL FAILURE!")
    
    return total, is_crit, is_fumble

def get_attack_options(player: Character, monster: Monster) -> List[Dict]:
    """Get available attack options based on player attributes
    
    Returns list of attack option dictionaries with name, damage, and modifiers
    """
    options = []
    
    # Basic attack (always available)
    options.append({
        'name': 'Basic Attack',
        'damage_dice': (1, 6),  # 1d6
        'modifier': player.attack // 2,
        'description': 'Standard melee attack',
        'advantage': False
    })
    
    # Class-specific attacks
    if player.char_class == 'Warrior':
        options.append({
            'name': 'Heavy Strike',
            'damage_dice': (2, 6),  # 2d6
            'modifier': player.attack // 2,
            'description': 'Powerful two-handed attack',
            'advantage': False
        })
        options.append({
            'name': 'Shield Bash',
            'damage_dice': (1, 4),
            'modifier': player.attack // 3,
            'description': 'Stun chance with shield',
            'advantage': False,
            'effect': 'stun'
        })
    
    elif player.char_class == 'Rogue':
        options.append({
            'name': 'Sneak Attack',
            'damage_dice': (3, 6),  # 3d6
            'modifier': player.attack // 2,
            'description': 'High damage from stealth',
            'advantage': True
        })
        options.append({
            'name': 'Precise Strike',
            'damage_dice': (1, 8),
            'modifier': player.attack,
            'description': 'Aimed at vital points',
            'advantage': True
        })
    
    elif player.char_class == 'Mage':
        options.append({
            'name': 'Magic Missile',
            'damage_dice': (3, 4),  # 3d4 (auto-hit)
            'modifier': 3,
            'description': 'Never misses',
            'advantage': False,
            'auto_hit': True
        })
        options.append({
            'name': 'Fire Bolt',
            'damage_dice': (2, 10),  # 2d10
            'modifier': player.attack // 3,
            'description': 'Powerful fire damage',
            'advantage': False
        })
    
    elif player.char_class == 'Cleric':
        options.append({
            'name': 'Sacred Flame',
            'damage_dice': (2, 8),
            'modifier': player.attack // 2,
            'description': 'Radiant damage',
            'advantage': False,
            'extra_vs_undead': True
        })
        options.append({
            'name': 'Mace Strike',
            'damage_dice': (1, 8),
            'modifier': player.attack // 2,
            'description': 'Blessed weapon attack',
            'advantage': False
        })
    
    # Racial bonuses
    # Note: In full implementation, check player.race attribute
    # For now, these are examples
    
    return options

# ==================== COMBAT SYSTEM ====================

def combat(player: Character, monster: Monster) -> bool:
    """Combat encounter - returns True if player wins"""
    print(f"\n{'='*60}")
    print(f"⚔️  COMBAT INITIATED!")
    print(f"{'='*60}")
    
    if monster.is_boss:
        print(f"🐲 A legendary {monster.name} appears!")
        print(f"💀 This is a BOSS fight!")
    else:
        print(f"👹 A wild {monster.name} appears!")
    
    print(f"Level {monster.level} | HP: {monster.hp}")
    
    # Intelligent monsters speak on encounter
    if monster.can_speak:
        intro_line = monster.speak('intro', player.name)
        if intro_line:
            print(f"\n💬 {monster.name}: \"{intro_line}\"")
            if monster.negotiable:
                print(f"   (This creature seems intelligent enough to negotiate with!)")
    
    print(f"{'='*60}\n")
    
    turn = 1
    
    while player.hp > 0 and monster.is_alive():
        print(f"\n--- Turn {turn} ---")
        print(f"Your HP: {player.hp}/{player.max_hp} | Mana: {player.mana}/{player.max_mana}")
        print(f"{monster.name} HP: {monster.hp}/{monster.max_hp}")
        
        # Player turn
        print("\nYour turn!")
        print("1. Attack")
        print("2. Use Ability")
        print("3. Use Item")
        print("4. Try to Flee")
        if monster.can_speak and monster.negotiable:
            print("5. Try to Negotiate")
        
        choice = input("\nWhat will you do? ").strip()
        
        if choice == '1':
            # Attack with options
            attack_options = get_attack_options(player, monster)
            
            print("\n⚔️  Choose your attack:")
            for i, option in enumerate(attack_options, 1):
                adv_text = " [ADVANTAGE]" if option.get('advantage') else ""
                auto_text = " [AUTO-HIT]" if option.get('auto_hit') else ""
                print(f"{i}. {option['name']}{adv_text}{auto_text}")
                print(f"   {option['description']}")
            
            attack_choice = input("\nChoose attack (or 'b' to go back): ").strip()
            
            if attack_choice == 'b':
                continue
            
            if attack_choice.isdigit() and 1 <= int(attack_choice) <= len(attack_options):
                attack = attack_options[int(attack_choice) - 1]
                
                # Roll to hit (unless auto-hit)
                if attack.get('auto_hit'):
                    print(f"\n✨ {attack['name']} - Never misses!")
                    num_dice, dice_sides = attack['damage_dice']
                    damage, rolls = roll_dice(num_dice, dice_sides, attack['modifier'])
                    print(f"   🎲 Damage: {num_dice}d{dice_sides} + {attack['modifier']}")
                    print(f"   Rolled: {rolls} = {damage} total damage")
                    actual_damage = monster.take_damage(damage)
                    print(f"   💥 Dealt {actual_damage} damage after defense!")
                else:
                    # Attack roll
                    to_hit_bonus = player.attack // 2
                    print(f"\n⚔️  {attack['name']}! Rolling to hit (AC ~{monster.defense + 10})...")
                    attack_roll, is_crit, is_fumble = roll_d20_check(
                        to_hit_bonus, 
                        advantage=attack.get('advantage', False)
                    )
                    
                    if is_fumble:
                        print(f"   ❌ Miss! Your attack goes wide!")
                        print(f"   You stumble, losing your balance...")
                    elif is_crit or attack_roll >= (monster.defense + 10):
                        # Hit!
                        num_dice, dice_sides = attack['damage_dice']
                        
                        # Critical hit doubles dice
                        if is_crit:
                            num_dice *= 2
                            print(f"   💥 CRITICAL HIT! Damage dice doubled!")
                        
                        damage, rolls = roll_dice(num_dice, dice_sides, attack['modifier'])
                        print(f"   🎲 Damage: {num_dice}d{dice_sides} + {attack['modifier']}")
                        print(f"   Rolled: {rolls} = {damage} total damage")
                        
                        # Extra damage vs undead for clerics
                        if attack.get('extra_vs_undead') and 'Undead' in monster.name or monster.name in ['Skeleton', 'Zombie', 'Wraith', 'Vampire Spawn', 'Lich King']:
                            extra, _ = roll_dice(1, 8)
                            print(f"   ✨ Extra radiant damage vs undead: +{extra}")
                            damage += extra
                        
                        actual_damage = monster.take_damage(damage)
                        print(f"   💥 Dealt {actual_damage} damage after defense!")
                        
                        # Special effects
                        if attack.get('effect') == 'stun' and random.random() > 0.5:
                            monster.stunned = True
                            print(f"   😵 {monster.name} is stunned!")
                    else:
                        print(f"   ❌ Miss! {attack_roll} doesn't beat AC {monster.defense + 10}")
            else:
                continue
            
            # Monster reacts to being hit
            if monster.can_speak and turn % 2 == 0:  # Speak every other turn
                combat_line = monster.speak('combat')
                if combat_line:
                    print(f"💬 {monster.name}: \"{combat_line}\"")
            
        elif choice == '2':
            # Use ability
            print("\nAvailable Abilities:")
            for i, ability in enumerate(player.abilities, 1):
                cooldown = player.ability_cooldowns.get(ability['name'], 0)
                status = f"(Cooldown: {cooldown})" if cooldown > 0 else f"(Mana: {ability['mana_cost']})"
                print(f"{i}. {ability['name']} {status}")
            
            ability_choice = input("\nChoose ability (or 'b' to go back): ").strip()
            
            if ability_choice.isdigit() and 1 <= int(ability_choice) <= len(player.abilities):
                ability = player.abilities[int(ability_choice) - 1]
                success, message = player.use_ability(ability['name'], monster)
                print(f"\n{message}")
                if not success:
                    continue  # Don't count as a turn
            else:
                continue
                
        elif choice == '3':
            # Use item
            if not player.inventory:
                print("\n❌ Your inventory is empty!")
                continue
            
            print("\nInventory:")
            for i, item in enumerate(player.inventory, 1):
                print(f"{i}. {item}")
            
            item_choice = input("\nChoose item (or 'b' to go back): ").strip()
            
            if item_choice.isdigit() and 1 <= int(item_choice) <= len(player.inventory):
                use_item(player, player.inventory[int(item_choice) - 1])
                player.inventory.pop(int(item_choice) - 1)
            else:
                continue
                
        elif choice == '4':
            # Try to flee
            if monster.is_boss:
                print("\n❌ You cannot flee from a boss fight!")
                if monster.can_speak:
                    print(f"💬 {monster.name}: \"Coward! You cannot escape your fate!\"")
                continue
            
            flee_chance = 0.4
            if random.random() < flee_chance:
                print("\n💨 You successfully fled from combat!")
                if monster.can_speak:
                    flee_taunt = [
                        "Run! Run like the coward you are!",
                        "This isn't over!",
                        "You'll regret this!",
                        "Ha! Knew you didn't have the spine!"
                    ]
                    print(f"💬 {monster.name}: \"{random.choice(flee_taunt)}\"")
                return False
            else:
                print("\n❌ You failed to escape!")
                if monster.can_speak:
                    print(f"💬 {monster.name}: \"Going somewhere? I don't think so!\"")
        
        elif choice == '5' and monster.can_speak and monster.negotiable:
            # Try to negotiate
            print(f"\n💬 You attempt to negotiate with the {monster.name}...")
            print(f"   (Negotiation difficulty: {monster.negotiation_difficulty})")
            
            # Roll for negotiation (d20 + charisma bonus)
            roll = random.randint(1, 20)
            # Simple charisma bonus based on class
            charisma_bonus = 2 if player.char_class in ['Bard', 'Paladin', 'Warlock'] else 0
            total = roll + charisma_bonus
            
            print(f"   🎲 You rolled {roll} + {charisma_bonus} = {total}")
            
            if total >= monster.negotiation_difficulty:
                # Successful negotiation
                print(f"\n✅ Success! The {monster.name} is willing to talk!")
                
                if monster.personality == 'cowardly_aggressive':
                    print(f"💬 {monster.name}: \"Okay okay! You spare me, I tell you things! I know secret passage! Take gold too!\"")
                    negotiation_gold = monster.gold_reward * 2
                    player.gold += negotiation_gold
                    print(f"💰 You gained {negotiation_gold} gold and valuable information!")
                    print("   The creature scurries away, leaving you unharmed.")
                    return True
                    
                elif monster.personality == 'honorable_warrior':
                    print(f"💬 {monster.name}: \"You speak with honor. I respect strength AND wisdom.\"")
                    print(f"   \"Tell you what - you prove yourself in single combat, three strikes each. Winner takes glory, loser leaves.\"")
                    print("\n   The combat continues, but with newfound mutual respect...")
                    # Give player bonus
                    player.defense += 3
                    print("   Your defense increased by 3 for this honorable duel!")
                    
                elif monster.personality in ['ancient_calculating', 'coldly_intellectual']:
                    print(f"💬 {monster.name}: \"Interesting. You show wisdom beyond your years.\"")
                    print(f"   \"Very well. I shall grant you passage... for a price.\"")
                    cost = int(player.gold * 0.4)
                    if player.gold >= cost:
                        print(f"   💰 Pay {cost} gold? (y/n)")
                        pay = input().strip().lower()
                        if pay == 'y':
                            player.gold -= cost
                            print(f"   The {monster.name} accepts your tribute and lets you pass.")
                            return True
                    print("   The negotiation has failed. Combat continues...")
                    
                elif monster.personality in ['supremely_arrogant', 'wrathful_tempter']:
                    print(f"💬 {monster.name}: \"You dare negotiate? Amusing. Very well - entertain me.\"")
                    print(f"   \"Answer my riddle correctly, and I shall let you live. Fail, and die screaming.\"")
                    print("\n   (The creature poses an ancient riddle...)")
                    # Simple riddle system
                    riddles = [
                        ("I speak without a mouth and hear without ears. I have no body, but come alive with wind. What am I?", ["echo", "an echo"]),
                        ("The more you take, the more you leave behind. What am I?", ["footsteps", "steps"]),
                        ("I have cities, but no houses. I have mountains, but no trees. I have water, but no fish. What am I?", ["map", "a map"])
                    ]
                    riddle, answers = random.choice(riddles)
                    print(f"\n   {riddle}")
                    answer = input("   Your answer: ").strip().lower()
                    
                    if answer in answers:
                        print(f"\n💬 {monster.name}: \"...Correct. You have wisdom. Leave. Now.\"")
                        print("   You have successfully negotiated your way out of certain death!")
                        # Bonus reward
                        bonus_exp = monster.exp_reward // 2
                        player.gain_experience(bonus_exp)
                        return True
                    else:
                        print(f"\n💬 {monster.name}: \"WRONG! Your foolishness will be your doom!\"")
                        print("   The creature attacks with renewed fury!")
                        monster.attack += 3
                
            else:
                # Failed negotiation
                print(f"\n❌ Failed! The {monster.name} isn't convinced!")
                if monster.intelligence >= 4:
                    print(f"💬 {monster.name}: \"You insult me with your pathetic words. Now you die!\"")
                    monster.attack += 2
                    print("   The monster is angrier now! Its attack increased by 2!")
                else:
                    print(f"💬 {monster.name}: \"Talk no work! Fight!\"")
        
        else:
            print("\n❌ Invalid choice!")
            continue
        
        # Check if monster is defeated
        if not monster.is_alive():
            break
        
        # Check if monster is at low health (below 30%)
        if monster.can_speak and monster.hp < monster.max_hp * 0.3 and monster.hp > 0:
            low_health_line = monster.speak('low_health', player.name)
            if low_health_line and turn > 1:  # Don't repeat every turn
                print(f"💬 {monster.name}: \"{low_health_line}\"")
        
        # Apply poison damage to monster
        poison_damage = monster.apply_poison()
        if poison_damage > 0:
            print(f"☠️ {monster.name} takes {poison_damage} poison damage!")
            if not monster.is_alive():
                break
        
        # Monster turn
        time.sleep(0.5)
        attack_message = monster.attack_player(player)
        print(f"\n{attack_message}")
        
        # Reduce cooldowns
        player.reduce_cooldowns()
        
        turn += 1
        
        time.sleep(1)
    
    # Combat resolution
    print(f"\n{'='*60}")
    if player.hp > 0:
        print("🎉 VICTORY!")
        print(f"{'='*60}")
        print(f"You defeated the {monster.name}!")
        
        # Monster speaks before dying (if intelligent)
        if monster.can_speak:
            final_words = monster.speak('low_health', player.name)
            if final_words:
                print(f"\n💬 {monster.name} (dying): \"{final_words}\"")
        
        player.gain_experience(monster.exp_reward)
        player.gold += monster.gold_reward
        print(f"💰 You received {monster.gold_reward} gold!")
        
        # Random item drop
        if random.random() < 0.3 or monster.is_boss:
            item = get_random_loot(monster.level, monster.is_boss)
            player.inventory.append(item)
            print(f"🎁 You found: {item}!")
        
        return True
    else:
        print("💀 DEFEAT!")
        print(f"{'='*60}")
        
        # Monster speaks after victory
        if monster.can_speak:
            victory_line = monster.speak('victory', player.name)
            if victory_line:
                print(f"💬 {monster.name}: \"{victory_line}\"")
            else:
                generic_victory = [
                    "Pathetic. I expected more.",
                    "Another victory. How boring.",
                    "You fought well. For a weakling."
                ]
                print(f"💬 {monster.name}: \"{random.choice(generic_victory)}\"")
        
        print(f"You were defeated by the {monster.name}...")
        return False

# ==================== ITEMS & LOOT ====================

ITEMS = {
    'potions': [
        'Health Potion', 'Mana Potion', 'Super Health Potion', 'Elixir of Life'
    ],
    'weapons': [
        'Iron Sword', 'Steel Axe', 'Enchanted Dagger', 'Flaming Sword',
        'Ice Spear', 'Lightning Staff', 'Legendary Blade'
    ],
    'armor': [
        'Leather Armor', 'Chainmail', 'Plate Armor', 'Dragon Scale Armor',
        'Mystic Robes', 'Shadow Cloak'
    ],
    'accessories': [
        'Ring of Power', 'Amulet of Protection', 'Boots of Speed',
        'Gauntlets of Strength', 'Crown of Wisdom'
    ]
}

def get_random_loot(level: int, is_boss: bool) -> str:
    """Generate random loot"""
    if is_boss:
        category = random.choice(['weapons', 'armor', 'accessories'])
        item = random.choice(ITEMS[category])
        return f"Legendary {item}"
    elif level > 5:
        category = random.choice(['weapons', 'armor', 'accessories', 'potions'])
        return random.choice(ITEMS[category])
    else:
        return random.choice(ITEMS['potions'])

def use_item(player: Character, item: str):
    """Use an item from inventory"""
    if 'Health Potion' in item:
        heal_amount = 40 if 'Super' not in item else 80
        player.heal(heal_amount)
        print(f"\n💚 You used {item} and restored {heal_amount} HP!")
    elif 'Mana Potion' in item:
        player.restore_mana(30)
        print(f"\n🔮 You used {item} and restored 30 mana!")
    elif 'Elixir of Life' in item:
        player.heal(player.max_hp)
        print(f"\n✨ You used {item} and fully restored your HP!")
    else:
        print(f"\n❌ You can't use {item} right now!")

# ==================== GAME STORY & QUESTS ====================

class Quest:
    """Quest system"""
    def __init__(self, title: str, description: str, objective: str, reward_gold: int, reward_exp: int):
        self.title = title
        self.description = description
        self.objective = objective
        self.reward_gold = reward_gold
        self.reward_exp = reward_exp
        self.completed = False

QUESTS = [
    Quest(
        "The Goblin Menace",
        "Goblins have been raiding nearby villages. Clear out their camp.",
        "Defeat 3 goblins",
        100, 150
    ),
    Quest(
        "The Corrupted Woods",
        "Dark magic has corrupted the forest creatures. Investigate the source.",
        "Defeat the corrupted beast",
        200, 300
    ),
    Quest(
        "The Haunted Crypt",
        "Undead have risen in the old crypt. Put them to rest.",
        "Clear the crypt of undead",
        300, 500
    ),
    Quest(
        "Dragon's Lair",
        "An ancient dragon terrorizes the kingdom. Only the bravest dare challenge it.",
        "Defeat the ancient dragon",
        1000, 2000
    )
]

# ==================== GAME LOCATIONS ====================

def explore_tavern(player: Character):
    """Tavern location"""
    print(f"\n🍺 {'='*50}")
    print("THE RUSTY DRAGON TAVERN")
    print(f"{'='*50}")
    print("A warm fire crackles in the hearth. Adventurers share tales of glory.")
    print("\n1. Rest and recover (50 gold)")
    print("2. Buy items from merchant")
    print("3. Talk to quest giver")
    print("4. Listen to rumors")
    print("5. Leave tavern")
    
    choice = input("\nWhat will you do? ").strip()
    
    if choice == '1':
        if player.gold >= 50:
            player.gold -= 50
            player.hp = player.max_hp
            player.mana = player.max_mana
            print("\n✨ You rest and recover fully! HP and Mana restored!")
        else:
            print("\n❌ Not enough gold!")
    
    elif choice == '2':
        shop(player)
    
    elif choice == '3':
        print("\n👤 Quest Giver: 'Ah, an adventurer! I have tasks that need doing...'")
        # Quest system would go here
        
    elif choice == '4':
        rumors = [
            "I heard there's treasure in the old ruins to the north...",
            "A powerful lich has been spotted in the cemetery!",
            "The king is offering a huge reward for slaying the dragon!",
            "Strange creatures have been seen near the dark forest..."
        ]
        print(f"\n💬 Rumor: {random.choice(rumors)}")

def shop(player: Character):
    """Shopping system"""
    print(f"\n🏪 {'='*50}")
    print("MERCHANT'S SHOP")
    print(f"{'='*50}")
    print(f"Your gold: {player.gold}")
    print("\n1. Health Potion - 30 gold")
    print("2. Mana Potion - 25 gold")
    print("3. Super Health Potion - 60 gold")
    print("4. Elixir of Life - 100 gold")
    print("5. Leave shop")
    
    choice = input("\nWhat will you buy? ").strip()
    
    items_for_sale = {
        '1': ('Health Potion', 30),
        '2': ('Mana Potion', 25),
        '3': ('Super Health Potion', 60),
        '4': ('Elixir of Life', 100)
    }
    
    if choice in items_for_sale:
        item_name, price = items_for_sale[choice]
        if player.gold >= price:
            player.gold -= price
            player.inventory.append(item_name)
            print(f"\n✅ You purchased {item_name}!")
        else:
            print("\n❌ Not enough gold!")

def explore_wilderness(player: Character):
    """Random wilderness encounter"""
    encounters = [
        ('easy', 0.5),
        ('medium', 0.3),
        ('hard', 0.15),
        ('treasure', 0.05)
    ]
    
    roll = random.random()
    cumulative = 0
    
    for encounter_type, chance in encounters:
        cumulative += chance
        if roll <= cumulative:
            if encounter_type == 'treasure':
                print("\n💎 You found a treasure chest!")
                gold_found = random.randint(50, 200)
                player.gold += gold_found
                print(f"💰 You gained {gold_found} gold!")
                
                if random.random() < 0.5:
                    item = get_random_loot(player.level, False)
                    player.inventory.append(item)
                    print(f"🎁 You found: {item}!")
            else:
                monster = create_monster(encounter_type, player.level)
                return combat(player, monster)
            break
    
    return True

def explore_dungeon(player: Character) -> bool:
    """Dungeon exploration with multiple encounters"""
    print(f"\n🏰 {'='*50}")
    print("ANCIENT DUNGEON")
    print(f"{'='*50}")
    print("You enter a dark, foreboding dungeon...")
    
    floors = random.randint(3, 5)
    
    for floor in range(1, floors + 1):
        print(f"\n--- Floor {floor} of {floors} ---")
        
        if floor < floors:
            difficulty = 'medium' if floor <= 2 else 'hard'
            monster = create_monster(difficulty, player.level + floor - 1)
            
            if not combat(player, monster):
                return False
            
            if player.hp < player.max_hp * 0.3:
                print("\nYou find a healing shrine...")
                heal_amount = int(player.max_hp * 0.5)
                player.heal(heal_amount)
                print(f"💚 You healed {heal_amount} HP!")
        else:
            # Boss floor
            print("\n🔥 You've reached the boss chamber!")
            boss = create_monster('boss', player.level + 2)
            return combat(player, boss)
    
    return True

# ==================== MAIN GAME ====================

def print_slowly(text: str, delay: float = 0.03):
    """Print text with a typewriter effect"""
    for char in text:
        sys.stdout.write(char)
        sys.stdout.flush()
        time.sleep(delay)
    print()

def game_intro():
    """Game introduction"""
    print("\n" + "="*60)
    print_slowly("⚔️  WELCOME TO THE EPIC D&D ADVENTURE! ⚔️", 0.05)
    print("="*60 + "\n")
    
    time.sleep(0.5)
    
    print_slowly("The kingdom is in peril! Dark forces gather in the shadows...", 0.04)
    print_slowly("Ancient evils stir in their slumber...", 0.04)
    print_slowly("The realm needs a hero. Will you answer the call?\n", 0.04)
    
    time.sleep(1)

def character_creation() -> Character:
    """Character creation process"""
    print("\n" + "="*60)
    print("CHARACTER CREATION")
    print("="*60 + "\n")
    
    name = input("Enter your character's name: ").strip() or "Hero"
    
    print("\nChoose your class:")
    print("\n1. ⚔️  WARRIOR - High HP and defense, powerful melee attacks")
    print("   Abilities: Power Strike, Shield Bash, Battle Cry")
    
    print("\n2. 🔮 MAGE - High damage spells, low HP but high mana")
    print("   Abilities: Fireball, Ice Shard, Arcane Shield")
    
    print("\n3. 🗡️  ROGUE - Critical strikes, stealth, and poison")
    print("   Abilities: Backstab, Poison Strike, Dodge")
    
    print("\n4. ✨ CLERIC - Balanced fighter with healing abilities")
    print("   Abilities: Holy Smite, Heal, Divine Blessing")
    
    while True:
        choice = input("\nChoose your class (1-4): ").strip()
        
        if choice == '1':
            player = create_warrior(name)
            break
        elif choice == '2':
            player = create_mage(name)
            break
        elif choice == '3':
            player = create_rogue(name)
            break
        elif choice == '4':
            player = create_cleric(name)
            break
        else:
            print("Invalid choice! Please choose 1-4.")
    
    print(f"\n🎉 Welcome, {player.name} the {player.char_class}!")
    time.sleep(1)
    player.show_stats()
    
    return player

def game_menu(player: Character):
    """Main game menu"""
    while player.hp > 0:
        print(f"\n{'='*60}")
        print("🗺️  ADVENTURE MENU")
        print(f"{'='*60}")
        print(f"Level {player.level} {player.char_class} | HP: {player.hp}/{player.max_hp} | Gold: {player.gold}")
        print("\n1. 🌲 Explore the Wilderness")
        print("2. 🏰 Enter a Dungeon")
        print("3. 🍺 Visit the Tavern")
        print("4. 📊 View Character Stats")
        print("5. 🎒 Check Inventory")
        print("6. 💤 Rest (Restore HP & Mana)")
        print("7. 🚪 Quit Game")
        
        choice = input("\nWhat will you do? ").strip()
        
        if choice == '1':
            if not explore_wilderness(player):
                break
                
        elif choice == '2':
            if not explore_dungeon(player):
                break
                
        elif choice == '3':
            explore_tavern(player)
            
        elif choice == '4':
            player.show_stats()
            
        elif choice == '5':
            print(f"\n🎒 {'='*50}")
            print("INVENTORY")
            print(f"{'='*50}")
            if player.inventory:
                for i, item in enumerate(player.inventory, 1):
                    print(f"{i}. {item}")
            else:
                print("Your inventory is empty!")
            print(f"{'='*50}")
            
        elif choice == '6':
            player.hp = player.max_hp
            player.mana = player.max_mana
            print("\n💤 You rest and recover fully!")
            
        elif choice == '7':
            print("\n👋 Thanks for playing! May your adventures continue...")
            break
            
        else:
            print("\n❌ Invalid choice!")
        
        time.sleep(0.5)
    
    if player.hp <= 0:
        print("\n" + "="*60)
        print("💀 GAME OVER")
        print("="*60)
        print(f"\n{player.name} the {player.char_class} has fallen...")
        print(f"Final Level: {player.level}")
        print(f"Gold Earned: {player.gold}")
        print("\nBut legends never truly die! Try again, brave adventurer!")

def main():
    """Main game function"""
    game_intro()
    player = character_creation()
    
    # Give starting items
    player.inventory = ['Health Potion', 'Mana Potion']
    
    print("\n🎁 You received starter items: Health Potion, Mana Potion")
    
    input("\nPress Enter to begin your adventure...")
    
    game_menu(player)

if __name__ == "__main__":
    main()
