#!/usr/bin/env python3
"""
Interactive demo showing monster dialog in action
"""

import sys
sys.path.insert(0, '/workspaces/DnD')

from dnd_adventure import Monster

def print_separator():
    print("\n" + "="*70 + "\n")

def demo_encounter(monster_name, level, is_boss, player_name="Adventurer"):
    """Demonstrate a monster encounter with dialog"""
    print_separator()
    print(f"🎭 ENCOUNTER DEMONSTRATION: {monster_name}")
    print_separator()
    
    monster = Monster(monster_name, level, is_boss)
    
    print(f"⚔️  A {'legendary ' if is_boss else ''}{monster_name} appears!")
    print(f"📊 Level {level} | Intelligence: {monster.intelligence}/5")
    print(f"💬 Can Speak: {'Yes' if monster.can_speak else 'No'}")
    
    if monster.can_speak:
        print(f"🎭 Personality: {monster.personality}")
        print(f"🤝 Negotiable: {'Yes' if monster.negotiable else 'No'}")
        if monster.negotiable:
            print(f"🎯 Negotiation DC: {monster.negotiation_difficulty}")
        
        print("\n" + "-"*70)
        
        # Show intro
        intro = monster.speak('intro', player_name)
        if intro:
            print(f"\n💬 {monster_name}: \"{intro}\"")
        
        # Show combat dialog
        print("\n[⚔️ COMBAT BEGINS...]")
        for i in range(2):
            combat = monster.speak('combat')
            if combat:
                print(f"💬 {monster_name}: \"{combat}\"")
        
        # Show low health
        print("\n[💔 Monster HP drops below 30%...]")
        low_health = monster.speak('low_health', player_name)
        if low_health:
            print(f"💬 {monster_name}: \"{low_health}\"")
    else:
        print("\n🔇 This creature cannot speak - it attacks mindlessly!")
        print("   No negotiation possible.")
    
    print_separator()

# Run demonstrations
print("""
╔══════════════════════════════════════════════════════════════════╗
║                    MONSTER DIALOG SYSTEM DEMO                     ║
║                                                                    ║
║  Watch how different monsters behave based on intelligence!       ║
╚══════════════════════════════════════════════════════════════════╝
""")

# Demo 1: Mindless creature
demo_encounter("Zombie", 1, False, "Brave Hero")
input("Press Enter to continue...")

# Demo 2: Basic sentience
demo_encounter("Goblin", 3, False, "Brave Hero")
input("Press Enter to continue...")

# Demo 3: Honorable warrior
demo_encounter("Orc Warrior", 5, False, "Brave Hero")
input("Press Enter to continue...")

# Demo 4: Intelligent enemy
demo_encounter("Dark Elf", 6, False, "Brave Hero")
input("Press Enter to continue...")

# Demo 5: Mind Flayer
demo_encounter("Mind Flayer", 8, False, "Brave Hero")
input("Press Enter to continue...")

# Demo 6: Boss - Ancient Dragon
demo_encounter("Ancient Red Dragon", 15, True, "Legendary Hero")
input("Press Enter to continue...")

# Demo 7: Boss - Lich King
demo_encounter("Lich King", 18, True, "Chosen One")
input("Press Enter to continue...")

# Demo 8: Tragic creature
demo_encounter("Corrupted Knight", 7, False, "Noble Warrior")

print("""
╔══════════════════════════════════════════════════════════════════╗
║                         DEMO COMPLETE                             ║
║                                                                    ║
║  Notice how:                                                       ║
║  - Mindless creatures don't speak                                 ║
║  - Goblins are cowardly but talk tough                           ║
║  - Orcs show honor and respect                                    ║
║  - Dark Elves are arrogant and strategic                         ║
║  - Mind Flayers are coldly intellectual                          ║
║  - Dragons are supremely confident                               ║
║  - Each has a unique personality and voice!                      ║
╚══════════════════════════════════════════════════════════════════╝
""")
