# 🎭 AI Dungeon Master - Technical Documentation

## Overview

This D&D game features an AI-powered Dungeon Master that creates rich, emotional storytelling experiences. NPCs have depth, backstories emerge naturally, and the world reacts dynamically to player choices.

## Architecture

```
┌─────────────────┐         ┌──────────────────┐         ┌─────────────────┐
│   Web Browser   │ ◄────── │   Flask Server   │ ◄────── │  Claude AI API  │
│  (JavaScript)   │   HTTP  │    (Python)      │   API   │   (Optional)    │
└─────────────────┘         └──────────────────┘         └─────────────────┘
        │
        └─► Local Storage (Session Management)
```

## Components

### 1. Frontend (`web/`)

**index.html** - Main game interface
- Character creation
- Scenario selection
- Story display area
- Input system

**game.js** - Game logic
- Session management
- API communication
- Dynamic UI updates
- Story rendering

**style.css** - Visual design
- Dark fantasy theme
- Responsive layout
- Animations

### 2. Backend (`server.py`)

**Flask REST API Server**

Endpoints:
- `POST /api/generate-story` - Generate AI responses to player actions
- `POST /api/start-scenario` - Initialize scenarios with rich intros
- `GET /api/health` - Server status check

**Session Management:**
- Tracks conversation history per player
- Maintains NPC relationships
- Records key events
- Context-aware generation

**AI Integration:**
- Primary: Anthropic Claude API (contextual, emotional storytelling)
- Fallback: Enhanced algorithmic generation (works without API key)

### 3. Story System

**System Prompt:** Instructs AI to act as expert DM
- Rich sensory detail (3-5 paragraphs for major events)
- Emotional NPCs with motivations
- Reactive world with consequences
- Character-driven storytelling

**Scenario Contexts:** Detailed setups for each adventure
- Key NPCs with backstories
- World state and tensions
- Plot threads and mysteries
- Moral dilemmas

**Session History:** Maintains continuity
- Last 10 exchanges stored in context
- NPC encounters tracked
- Key events remembered
- Dynamic world state

## How It Works

### Story Generation Flow

1. **Player Action** → Frontend captures input
2. **Context Building** → Gathers game state, history, scenario info
3. **AI Request** → Sends to backend with full context
4. **Story Generation** → AI creates detailed, emotional response
5. **Rendering** → Displays with typing animation
6. **State Update** → Stores in session history

### Context System

Each request includes:
```python
{
    "session_id": "unique_session",
    "action": "player's action",
    "player_name": "character name",
    "scenario": "adventure type",
    "game_context": {
        "level": 1,
        "hp": 100,
        "in_combat": false,
        "location": "current area"
    }
}
```

Plus:
- Last 10 conversation exchanges
- Scenario-specific lore and NPCs
- Player history (NPCs met, key events)

### NPC System

NPCs are defined with:
- **Name & Role**
- **Personality** (motivations, fears, goals)
- **Emotional State** (current feelings)
- **Backstory** (tragic/interesting history)
- **Relationship to Player** (evolves dynamically)
- **Secrets** (information they hide/reveal)

Example NPC Structure:
```python
"Captain Mira Stormwind": {
    "role": "Bitter warrior leading survivors",
    "motivation": "Revenge vs protecting innocents",
    "backstory": "Lost family to dragon Valdrath",
    "emotional_state": "Torn between vengeance and duty",
    "secrets": "Knows dragon was betrayed by humans",
    "relationship": "Starts suspicious, can become ally"
}
```

### Fallback System

If AI unavailable (no API key or connection issue):

**Enhanced Algorithmic Generation:**
- Context-aware responses based on action keywords
- Pre-written emotional scenarios
- Dynamic NPC reactions
- Maintains story quality

Benefits:
- No API costs for basic gameplay
- Always available
- Faster response time
- Still creates engaging stories

## Configuration

### Environment Variables

```bash
# Optional - enables full AI mode
export ANTHROPIC_API_KEY='your-key-here'

# Optional - change server port
export PORT=5000
```

### Customizing AI Behavior

Edit `SYSTEM_PROMPT` in `server.py`:
- Response length (paragraphs)
- Storytelling style (epic, horror, comedy)
- Detail level (cinematic vs concise)
- Tone (dark, heroic, mysterious)

### Adding New Scenarios

1. Add to `SCENARIOS` in `server.py`:

```python
'new-scenario': {
    "title": "Adventure Name",
    "intro": "Opening description",
    "actions": ["Initial", "Choice", "Options"]
}
```

2. Add scenario context in `get_scenario_context()`:

```python
'new-scenario': """
SCENARIO: Brief description

KEY NPCS:
- **Name**: Role, personality, secrets

WORLD STATE:
- Current situations
- Tensions and conflicts
- Time pressures
"""
```

3. Add to frontend `SCENARIOS` in `game.js`

4. Add card to `index.html` scenario selection

### Modifying NPC Behavior

NPCs react based on:
1. **System Prompt** - General personality guidelines
2. **Scenario Context** - Specific NPC definitions
3. **Session History** - Previous player interactions
4. **Current Action** - Immediate player choice

To make NPCs more emotional:
- Add trauma/loss to backstory
- Give conflicting motivations
- Include memory of past events
- Show internal struggle

Example:
```
"Shows fear through body language and  hesitation, 
but tries to appear strong. Voice cracks when 
discussing lost family."
```

## API Reference

### POST /api/generate-story

Generate story response to player action.

**Request:**
```json
{
  "session_id": "string",
  "action": "string",
  "player_name": "string",
  "scenario": "string",
  "game_context": {
    "level": 1,
    "hp": 100,
    "max_hp": 100,
    "in_combat": false,
    "location": "string"
  }
}
```

**Response:**
```json
{
  "success": true,
  "story": "Detailed narrative response...",
  "session_id": "string"
}
```

### POST /api/start-scenario

Initialize new adventure with rich opening.

**Request:**
```json
{
  "session_id": "string",
  "scenario": "dragon-quest",
  "player_name": "string"
}
```

**Response:**
```json
{
  "success": true,
  "story": "Epic opening narrative...",
  "session_id": "string"
}
```

### GET /api/health

Check server status and AI availability.

**Response:**
```json
{
  "status": "healthy",
  "ai_enabled": true
}
```

## Performance Optimization

### Token Management
- Uses last 10 exchanges (prevents context overflow)
- Scenario context loaded per-request (not stored)
- Session pruning after 1 hour inactivity

### Response Speed
- AI: 2-5 seconds (depends on complexity)
- Fallback: <100ms (instant)
- Frontend caching for repeated elements

### Scaling Considerations
- Current: In-memory sessions (single server)
- Production: Use Redis for session storage
- Load balancing: Multiple server instances
- Rate limiting: Prevent API abuse

## Troubleshooting

### "AI generation failed"
- Check `ANTHROPIC_API_KEY` is set correctly
- Verify API key has credits
- Check internet connection
- Game continues with fallback stories

### "Server offline"
- Ensure `python3 server.py` is running
- Check port 5000 isn't in use
- Verify dependencies installed

### Stories seem repetitive
- AI has limited context (last 10 exchanges)
- Try new session for fresh start
- Add more detail to actions

### CORS errors
- Ensure flask-cors is installed
- Server must allow origin from HTML file location
- Use `python -m http.server` to serve HTML

## Best Practices

### For Players
- Use specific, detailed actions
- Include emotion and character motivation
- Ask NPCs questions to reveal backstory
- Make morally interesting choices

### For Developers
- Test with and without API key
- Monitor session memory usage
- Log AI requests for debugging
- Handle API errors gracefully

### Story Quality
- System prompt is key to story quality
- Provide rich NPC definitions
- Include sensory details in scenarios
- Create moral dilemmas, not just combat

## Future Enhancements

**Potential Features:**
- [ ] Image generation for scenes/NPCs
- [ ] Voice narration of story text
- [ ] Save/load game sessions
- [ ] Multiplayer support
- [ ] Custom NPC creator
- [ ] Story branching visualization
- [ ] Achievement system
- [ ] Character portraits
- [ ] Background music/sounds
- [ ] Mobile app version

**AI Improvements:**
- [ ] Fine-tuned model for D&D
- [ ] Multi-modal (images + text)
- [ ] Longer context window
- [ ] Character voice consistency
- [ ] Dynamic difficulty adjustment

## License

MIT License - Modify and share freely!

## Support

Issues? Ideas? Contributions welcome!

---

*Created with ❤️ for immersive storytelling*
