// ==================== GAME STATE ====================
let gameState = {
    player: null,
    scenario: null,
    storyHistory: [],
    currentContext: '',
    inCombat: false,
    enemy: null,
    turnCount: 0
};

// ==================== CHARACTER CLASS ====================
class Character {
    constructor(name, scenario) {
        this.name = name;
        this.scenario = scenario;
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
        this.inventory = ['Health Potion', 'Traveler\'s Map'];
        this.skills = [];
        this.traits = [];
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
        
        updateStats();
    }
}

// More code continues...
