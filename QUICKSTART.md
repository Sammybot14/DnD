# 🎯 Quick Start & Testing Guide

## Instant Setup (3 commands)

```bash
# 1. Install dependencies
pip install -r requirements.txt

# 2. Start server
python3 server.py &

# 3. Open game
cd web && python -m http.server 8000
# Then visit: http://localhost:8000
```

**Or use the one-liner:**
```bash
./start_game.sh
```

## Testing the AI System

### Test 1: Check Server Health
```bash
curl http://localhost:5000/api/health
```

**Expected Output:**
```json
{"status": "healthy", "ai_enabled": true}
```

### Test 2: Generate a Story
```bash
curl -X POST http://localhost:5000/api/generate-story \
  -H "Content-Type: application/json" \
  -d '{
    "session_id": "test",
    "action": "I draw my sword and face the dragon",
    "player_name": "TestHero",
    "scenario": "dragon-quest",
    "game_context": {"level": 1, "hp": 100, "max_hp": 100, "in_combat": false}
  }'
```

**Expected:** Rich, detailed story response

### Test 3: Visual API Tester
Open in browser:
```
file:///workspaces/DnD/test_api.html
```

Interactive testing interface with:
- ✅ Health check
- ✅ Story generation  
- ✅ Scenario initialization

## AI Modes

### Mode 1: Full AI (Requires API Key)
```bash
export ANTHROPIC_API_KEY='your-key-here'
python3 server.py
```

**Features:**
- ✅ Dynamic, contextual responses
- ✅ Deep NPC personalities
- ✅ Truly reactive world
- ✅ Infinite variety

### Mode 2: Enhanced Fallback (No API Key)
```bash
python3 server.py
```

**Features:**
- ✅ Pre-written emotional scenarios
- ✅ Context-aware responses
- ✅ NPC reactions
- ✅ Free to use

**Comparison:**

| Feature | Full AI | Fallback |
|---------|---------|----------|
| Speed | 2-5 sec | <100ms |
| Variety | Infinite | High |
| Cost | API fees | Free |
| Quality | Excellent | Good |
| Emotion Depth | Maximum | Enhanced |

## Quick Test Actions

Try these in the game to see emotional NPCs:

```
"I try to comfort the crying child and promise to help"
→ Tests emotional response

"I ask the scarred warrior about their past"
→ Tests backstory revelation

"I examine the ancient symbols carefully"
→ Tests detail and mystery

"I challenge the corrupted knight to single combat"
→ Tests dramatic confrontation

"I tell the truth even though lying would be easier"
→ Tests moral complexity
```

## Verifying Features

### ✅ Emotional NPCs
- [ ] NPCs show fear, anger, hope through body language
- [ ] NPCs have conflicted motivations
- [ ] NPCs remember past interactions
- [ ] NPCs react differently based on your choices

### ✅ Rich Backstories
- [ ] NPCs reveal tragic/interesting pasts naturally
- [ ] Backstory connects to current plot
- [ ] Details emerge through dialogue, not exposition
- [ ] Past trauma influences present behavior

### ✅ Reactive World
- [ ] Actions have consequences
- [ ] Choices remembered later
- [ ] NPCs talk about previous events
- [ ] World state changes based on decisions

### ✅ Detailed Descriptions
- [ ] Multiple paragraphs for significant moments
- [ ] Sensory details (sight, sound, smell)
- [ ] Character body language described
- [ ] Environment vividly painted

## Performance Check

```bash
# Monitor server
watch -n 1 "ps aux | grep server.py"

# Check memory usage
free -h

# Test response time
time curl -X POST http://localhost:5000/api/health
```

**Expected Times:**
- Health check: <50ms
- Story with AI: 2-5 seconds
- Story fallback: <100ms

## Common Issues & Fixes

### Issue: "Connection refused"
**Fix:**
```bash
ps aux | grep server.py  # Check if running
python3 server.py        # Restart server
```

### Issue: "AI stories are basic"
**Fix:**
```bash
echo $ANTHROPIC_API_KEY  # Check key is set
export ANTHROPIC_API_KEY='your-key'
```

### Issue: "CORS errors"
**Fix:**
Serve HTML files (don't open directly):
```bash
cd web && python -m http.server 8000
```

### Issue: "Stories feel repetitive"
**Fix:** Be more specific in actions
- ❌ "I attack"
- ✅ "I feint left then slash at the exposed ribs"

## Quick Quality Test

**Test Scenario:** Dragon's Awakening

1. **Start game** with character "TestHero"
2. **Take action:** "I approach the crying girl slowly, kneeling to her level. 'I'll help you,' I say gently. 'Tell me about your brother.'"
3. **Expected:** Detailed response with:
   - Girl's emotional reaction (body language, tears, voice)
   - Description of her brother
   - Environmental details (fire, smoke, chaos)
   - NPC (Captain Mira) reaction to scene
   - Emotional weight and urgency

If response has ALL of these → ✅ System working perfectly!

## Advanced Testing

### Session Persistence Test
```javascript
// In browser console
// Action 1
await fetch('http://localhost:5000/api/generate-story', {
  method: 'POST',
  headers: {'Content-Type': 'application/json'},
  body: JSON.stringify({
    session_id: 'persist_test',
    action: 'I tell the NPC my name is Bob',
    player_name: 'Bob',
    scenario: 'dragon-quest',
    game_context: {level: 1, hp: 100, max_hp: 100, in_combat: false}
  })
}).then(r => r.json()).then(d => console.log(d.story))

// Action 2 (should remember Bob)
await fetch('http://localhost:5000/api/generate-story', {
  method: 'POST',
  headers: {'Content-Type': 'application/json'},
  body: JSON.stringify({
    session_id: 'persist_test',
    action: 'I ask the NPC what my name is',
    player_name: 'Bob',
    scenario: 'dragon-quest',
    game_context: {level: 1, hp: 100, max_hp: 100, in_combat: false}
  })
}).then(r => r.json()).then(d => console.log(d.story))
```

**Expected:** NPC says "Bob" → ✅ Memory works

### Emotion Test Matrix

| Action | Expected NPC Emotion |
|--------|---------------------|
| "I threaten them" | Fear or anger |
| "I help them" | Gratitude or suspicion |
| "I betray them" | Betrayal, anger |
| "I empathize" | Trust building |
| "I ignore them" | Hurt or indifference |

## Benchmarks

**Good Performance:**
- Stories: 2-4 paragraphs
- Response time: <5 seconds
- NPC emotions: Explicitly described
- Memory: Remembers last 10 actions

**Excellent Performance:**
- Stories: 3-5 paragraphs with sensory details
- Response time: <3 seconds
- NPC emotions: Shown through body language
- Memory: References earlier events naturally
- Backstory: Emerges through dialogue
- Consequences: Choices affect later events

## Files to Check

```bash
# Verify all files created
ls -la /workspaces/DnD/
# Should see:
# server.py
# requirements.txt
# start_game.sh
# test_api.html
# TECHNICAL_DOCS.md
# PLAYERS_GUIDE.md
# README.md
# web/index.html
# web/game.js
# web/style.css
```

## Ready to Play!

Everything is set up. Your AI Dungeon Master is ready to create epic, emotional adventures!

**Start playing:**
```bash
./start_game.sh
```

Then open: http://localhost:8000

**Test the AI:**
Open: file:///workspaces/DnD/test_api.html

---

*May your rolls be high and your stories legendary!* 🎲✨
