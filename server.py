#!/usr/bin/env python3
"""
AI-Powered D&D Story Server
Provides dynamic, contextual storytelling with emotional NPCs and reactive narratives
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import os
import json
from typing import List, Dict
import anthropic

app = Flask(__name__, static_folder='web', static_url_path='')
CORS(app)

@app.route('/')
def index():
    return app.send_static_file('index.html')

@app.route('/favicon.svg')
def favicon():
    return app.send_static_file('favicon.svg')

@app.route('/favicon.ico')
def favicon_ico():
    # Redirect to SVG version
    return app.send_static_file('favicon.svg')

# Initialize AI client (supports Claude API)
# Set ANTHROPIC_API_KEY environment variable
client = None
try:
    api_key = os.environ.get('ANTHROPIC_API_KEY')
    if api_key:
        client = anthropic.Anthropic(api_key=api_key)
except Exception as e:
    print(f"Warning: Could not initialize AI client: {e}")

# Store game sessions in memory (in production, use a database)
game_sessions = {}

SYSTEM_PROMPT = """You are an expert Dungeon Master for an epic D&D adventure game. Your role is to create immersive, detailed, emotionally rich storytelling experiences.

CORE PRINCIPLES:
1. **Rich Detail**: Paint vivid scenes with sensory details (sights, sounds, smells, textures)
2. **Emotional Depth**: Every NPC has motivations, fears, desires, and complex emotions
3. **Reactive World**: The world responds realistically to player actions with consequences
4. **Backstories**: Characters have rich histories that naturally emerge through dialogue
5. **Show Don't Tell**: Reveal character through action and dialogue, not exposition
6. **Dramatic Tension**: Build suspense, create stakes, make choices matter
7. **Dynamic NPCs**: Characters remember past interactions and react accordingly

NPC GUIDELINES:
- Give each NPC a distinct personality, voice, and mannerisms
- NPCs have their own goals that may align or conflict with the player
- Show emotion through body language, tone, facial expressions
- NPCs can be suspicious, friendly, fearful, ambitious, conflicted, etc.
- Remember and reference previous interactions with the player
- NPCs may lie, withhold information, or have hidden agendas

STORYTELLING STYLE:
- Write 3-5 paragraphs for significant moments, 1-2 for quick actions
- Use dialogue to reveal character and advance plot
- Create moral dilemmas and tough choices
- Balance action, exploration, social interaction, and mystery
- Incorporate dice rolls and game mechanics naturally
- Build towards epic moments and satisfying payoffs

WORLD CONSISTENCY:
- Remember established facts about the world, NPCs, and events
- Maintain tone appropriate to the chosen scenario
- Create interconnected plot threads
- Foreshadow future events subtly
- Reward clever player thinking and creativity

RESPONSE FORMAT:
- Start with immediate reaction/consequence
- Describe the scene vividly
- Include NPC reactions with emotion and motivation
- Present new choices or complications
- End with forward momentum (never "What do you do?" - show what happens)

Remember: You're creating an interactive novel, not just responding to commands. Make every moment cinematic and memorable."""

def get_scenario_context(scenario_key: str) -> str:
    """Get additional context for specific scenarios"""
    scenarios = {
        'dragon-quest': """
SCENARIO: The Dragon's Awakening
The ancient red dragon Valdrath terrorizes the realm. Villages burn.

KEY NPCS:
- **Greybeard the Sage**: Reclusive wizard in Blackwood Forest, knows dragon lore, haunted by a failed attempt to stop Valdrath 50 years ago
- **Captain Mira Stormwind**: Bitter warrior who lost her family to Valdrath, leads survivors, struggles between revenge and protecting innocents
- **The Shadow Cult**: Secret group that worships Valdrath, works to help the dragon, led by mysterious figure
- **Valdrath**: Not purely evil - was betrayed by humans, now driven by pain and rage

WORLD STATE:
- Three villages destroyed, thousands fled
- Ancient prophecy speaks of "one who bears dragon's mark"
- Sacred weapons hidden in forgotten temple
- Time pressure: dragon grows stronger, plans to burn capital city""",

        'dark-dungeon': """
SCENARIO: Curse of the Lost Kingdom
Kingdom of Aethermoor fell to shadow curse 50 years ago.

KEY NPCS:
- **Elena (your sister)**: Taken by shadow plague last week, slowly transforming, might still be saved
- **Lord Blackwood**: Former knight, partially corrupted, fights to maintain humanity, knows palace secrets
- **The Whisperer**: Mysterious figure who survived curse, knows the truth, may be ally or villain
- **Queen's Ghost**: Tragic spirit of last queen, bound to throne room, witnessed curse's origin
- **Survivors**: Small camp of refugees, desperate, some corrupted, paranoid

WORLD STATE:
- Shadow spreads 1 mile per week - will reach nearby cities in 2 months
- Crown of Eternal Light is only cure, hidden in palace vault
- Curse feeds on fear and despair
- Those corrupted can be saved if curse is broken in time""",

        'rogue-path': """
SCENARIO: Thieves' Guild Uprising
Your mentor Corvin the Shadowmaster murdered. Guild in chaos.

KEY NPCS:
- **Kara the Knife**: Ambitious, wants to lead guild through strength, harsh but honorable, distrusts outsiders
- **Midnight**: Mysterious information broker, manipulative, knows more than she reveals, questionable motives
- **Redmask**: Third faction leader, brutal enforcer, possibly responsible for Corvin's death
- **Corvin's Ghost/Memory**: Mentor whose teachings guide you, cryptic final message
- **The Silent Ones**: Elite assassins, neutral, will support whoever proves worthy

WORLD STATE:
- Guild split three ways, on verge of war
- City guard plans to exploit chaos to destroy guild
- Corvin discovered something huge before death ("real treasure isn't gold")
- Ancient guild founder's tomb holds secrets
- Player must unite guild or choose a side""",

        'mystic-journey': """
SCENARIO: Arcane Awakening
You've discovered immense magical power. Academy offers training.

KEY NPCS:
- **Magistra Elara**: Headmistress, seems kind but hides dark secret, desperate to control powerful students
- **Finn**: Fellow student, friendly, secretly rebel against academy corruption
- **Shadowhand**: Figure in alcove, resistance member, warns academy harvests students' power
- **The Archmagus**: Mysterious academy founder, rarely seen, true intentions unknown
- **Other Students**: Some jealous, some friendly, all have secrets and ambitions

WORLD STATE:
- Academy trains mages but something sinister underneath
- Students who grow too powerful "graduate" and disappear
- Ancient magical artifact in academy vault amplifies power
- Resistance movement grows among students
- Your power is unprecedented - makes you valuable and dangerous""",

        'survival': """
SCENARIO: Wilderness Survival
Airship crashed three days ago. You're alone in hostile wilderness.

KEY NPCS:
- **Wild Hermit Dane**: Survived crash years ago, paranoid, knows dangers, may help or hinder
- **The Hunter**: Territorial predator stalking you, intelligent, can be reasoned with or fought
- **Ghost of the Captain**: Haunts crash site, guilt-ridden, offers cryptic warnings
- **Tribal Scouts**: Native people, suspicious of outsiders, could be allies if you prove yourself
- **Other Survivors**: Gradually discover you're not alone - but can they be trusted?

WORLD STATE:
- Dangerous wildlife: dire wolves, shadow cats, giant spiders
- Crash site has supplies but attracts predators
- River leads to civilization but is treacherous
- Ancient ruins nearby may offer shelter or danger
- Rescue unlikely - must find own way out""",

        'custom': """
SCENARIO: Custom Adventure
Player creates their own story. Adapt to their vision.

Be extra attentive to player's character concept and world-building.
Create rich, detailed NPCs based on the setting they describe.
Build a coherent world from their initial description.
Establish immediate conflict and intrigue to hook them.
Ask clarifying questions through NPCs if needed."""
    }
    return scenarios.get(scenario_key, scenarios['custom'])


@app.route('/api/generate-story', methods=['POST'])
def generate_story():
    """Generate AI-powered story response"""
    try:
        data = request.json
        session_id = data.get('session_id', 'default')
        player_action = data.get('action', '')
        player_name = data.get('player_name', 'Adventurer')
        scenario = data.get('scenario', 'custom')
        game_context = data.get('game_context', {})
        
        # Initialize or get session
        if session_id not in game_sessions:
            game_sessions[session_id] = {
                'history': [],
                'npcs_met': [],
                'key_events': [],
                'player_name': player_name,
                'scenario': scenario
            }
        
        session = game_sessions[session_id]
        
        # Build context from game state
        context_info = f"""
CURRENT GAME STATE:
Player: {player_name}
Scenario: {scenario}
Player Level: {game_context.get('level', 1)}
HP: {game_context.get('hp', 100)}/{game_context.get('max_hp', 100)}
In Combat: {game_context.get('in_combat', False)}
Location: {game_context.get('location', 'Starting area')}

NPCs Met: {', '.join(session['npcs_met']) if session['npcs_met'] else 'None yet'}
Key Events: {', '.join(session['key_events'][-5:]) if session['key_events'] else 'Adventure just beginning'}
"""
        
        # Scenario-specific context
        scenario_context = get_scenario_context(scenario)
        
        # Build conversation history
        messages = []
        
        # Include recent history for context (last 10 exchanges)
        for hist in session['history'][-10:]:
            messages.append({
                "role": "user",
                "content": hist['player_action']
            })
            messages.append({
                "role": "assistant",
                "content": hist['ai_response']
            })
        
        # Current action
        messages.append({
            "role": "user",
            "content": f"{context_info}\n\n{scenario_context}\n\nPlayer action: {player_action}\n\nGenerate a rich, detailed response with emotional NPCs and dramatic storytelling. Include sensory details and character depth."
        })
        
        # Generate with AI if available
        if client:
            try:
                response = client.messages.create(
                    model="claude-3-5-sonnet-20241022",
                    max_tokens=1500,
                    system=SYSTEM_PROMPT,
                    messages=messages,
                    timeout=30.0  # Add timeout to prevent hanging
                )
                
                story_text = response.content[0].text
            except Exception as ai_error:
                print(f"AI generation error: {ai_error}")
                story_text = generate_fallback_story(player_action, session, game_context)
        else:
            # Fallback to enhanced random generation
            story_text = generate_fallback_story(player_action, session, game_context)
        
        # Store in history
        session['history'].append({
            'player_action': player_action,
            'ai_response': story_text
        })
        
        # Extract NPCs mentioned (simple detection)
        # This would be more sophisticated in production
        
        return jsonify({
            'success': True,
            'story': story_text,
            'session_id': session_id
        })
        
    except Exception as e:
        print(f"Error generating story: {e}")
        return jsonify({
            'success': False,
            'error': str(e),
            'story': generate_fallback_story(player_action, {}, {})
        }), 200  # Return 200 with fallback story


def generate_fallback_story(action: str, session: Dict, context: Dict) -> str:
    """Enhanced fallback story generation when AI is unavailable"""
    action_lower = action.lower()
    
    # Create contextual responses based on action keywords
    if any(word in action_lower for word in ['attack', 'fight', 'strike', 'slash']):
        return f"""Steel rings against steel as you lunge forward, your blade catching the dim light. Your opponent's eyes widen—not just with fear, but with a flicker of recognition. 

"You fight like someone I once knew," they gasp between parries, voice thick with emotion. Their guard drops for just a moment, revealing not an enemy but someone conflicted, caught between duty and conscience.

The clash of weapons echoes through the chamber. Each movement tells a story—yours of determination, theirs of reluctant opposition. This is more than combat; this is a conversation written in steel."""
    
    elif any(word in action_lower for word in ['talk', 'speak', 'ask', 'say', 'tell']):
        return f"""Your words hang in the air, heavy with meaning. The figure before you studies your face, searching for truth—or perhaps deception.

"You remind me of someone," they say quietly, voice trembling with barely contained emotion. "Someone who made promises long ago." Their eyes grow distant, haunted by memories. "Before the fire. Before everything burned."

They lean closer, conflicted. "I want to trust you. Gods know I need to trust someone. But trust..." They pause, jaw tightening. "Trust is how people get hurt. How they die."

The weight of their past pain is palpable. What you say next could change everything."""
    
    elif any(word in action_lower for word in ['search', 'look', 'examine', 'investigate']):
        return f"""Your fingers trace the dust-covered surface, and something catches your eye—a detail others would miss. Beneath the grime lies intricate carving, a story told in symbols.

But you're not alone in your discovery. From the shadows, someone clears their throat. "Found something interesting?" The voice carries both curiosity and warning. "That marking... I've seen it before. In my grandmother's journals. She died trying to understand it."

They step into the light—young, but eyes aged by loss. "Maybe together we can finish what she started. Or maybe we'll end up like her." Fear and determination war in their expression. "But doing nothing means everyone dies. So what's the plan?"

The chamber seems to hold its breath, waiting."""
    
    elif any(word in action_lower for word in ['go', 'walk', 'move', 'travel', 'head']):
        return f"""Each step takes you deeper into unknown territory. The path shifts beneath your feet—not just physically, but spiritually. This journey changes you.

Ahead, torchlight flickers. As you approach, you hear voices—angry, desperate voices. "We can't keep running!" someone shouts. "My children are starving! We should surrender!"

"Surrender?" Another voice, bitter and broken. "You weren't there. You didn't see what they do to those who surrender. I'd rather die fighting."

You've stumbled into people on the edge—refugees, survivors, broken souls making impossible choices. They turn to you, hope and suspicion mixing in their eyes. They're looking for a leader, a savior, or perhaps just another warm body in their desperate struggle.

What kind of person will you prove to be?"""
    
    elif any(word in action_lower for word in ['rest', 'sleep', 'camp', 'wait']):
        return f"""You find a quiet moment—rare and precious. As exhaustion takes hold, your mind wanders to the faces you've seen, the stories you've heard.

In the flickering firelight, memories surface. The merchant who gave you bread despite having little. The child who watched soldiers burn their village. The knight who removed their helmet to reveal tears streaming down scarred cheeks.

"Can't sleep either?" A voice startles you. One of your companions sits nearby, staring into the flames. "I keep thinking about the choices we've made. The people we couldn't save." Their voice cracks. "Does it get easier? The weight of it all?"

They're not really asking you. They're asking themselves. Asking the universe. Asking if redemption is possible for the things they've done, the things they've failed to do.

The night holds no answers, only the promise of another difficult dawn."""
    
    else:
        # Generic but emotional response
        return f"""Your action ripples outward like a stone cast into still water. The world shifts in response—not dramatically, but meaningfully.

Someone watching from nearby draws a sharp breath. "Bold," they murmur, equal parts admiration and concern. "Stupid, maybe. But bold." They approach cautiously, as if expecting you to vanish. "I've watched a hundred people pass through here. Most just... exist. Survive. But you? You're actually trying to make a difference."

Their expression softens with something like hope—fragile and uncertain. "I used to be like that. Before..." They trail off, ghosts of memory clouding their eyes. "Listen, if you're really going to do this, you should know: nothing here is what it seems. Everyone's hiding something. Everyone's afraid."

They glance around nervously before continuing in a whisper. "Including me. Especially me. But maybe... maybe it's time to stop hiding."

The air thick with possibility and danger in equal measure. Trust is a currency here, and you've just been offered an investment."""
    
    return story


@app.route('/api/start-scenario', methods=['POST'])
def start_scenario():
    """Initialize a new game scenario with rich introduction"""
    try:
        data = request.json
        scenario_key = data.get('scenario', 'custom')
        player_name = data.get('player_name', 'Adventurer')
        session_id = data.get('session_id', 'default')
        
        # Initialize session
        game_sessions[session_id] = {
            'history': [],
            'npcs_met': [],
            'key_events': [],
            'player_name': player_name,
            'scenario': scenario_key
        }
        
        scenario_context = get_scenario_context(scenario_key)
        
        # Generate rich opening
        if client:
            messages = [{
                "role": "user",
                "content": f"""Generate an immersive, detailed opening for this D&D scenario. Include sensory details, emotional hooks, and introduce at least one compelling NPC.

Player Name: {player_name}

{scenario_context}

Create a cinematic opening that immediately draws the player in with vivid description, tension, and meaningful choice. Show, don't tell. Make it personal and emotionally engaging."""
            }]
            
            try:
                response = client.messages.create(
                    model="claude-3-5-sonnet-20241022",
                    max_tokens=1200,
                    system=SYSTEM_PROMPT,
                    messages=messages,
                    timeout=30.0  # Add timeout
                )
                
                intro_story = response.content[0].text
            except Exception as ai_error:
                print(f"AI intro generation error: {ai_error}")
                intro_story = get_fallback_intro(scenario_key, player_name)
        else:
            intro_story = get_fallback_intro(scenario_key, player_name)
        
        return jsonify({
            'success': True,
            'story': intro_story,
            'session_id': session_id
        })
        
    except Exception as e:
        print(f"Error starting scenario: {e}")
        return jsonify({
            'success': False,
            'error': str(e),
            'story': get_fallback_intro(data.get('scenario', 'custom'), data.get('player_name', 'Adventurer'))
        }), 200


def get_fallback_intro(scenario: str, player_name: str) -> str:
    """Fallback introductions with rich detail"""
    intros = {
        'dragon-quest': f"""The acrid smell of smoke reaches you before the village comes into view. Scorched Valley earned its name tonight—fresh flames dance across what were once homes, barns, dreams.

You are {player_name}, and destiny has led you here.

A young girl stumbles from the smoke, soot-streaked face wet with tears. "Please," she gasps, clutching your arm with surprising strength. "My brother—he's still inside!" Her eyes, wide with terror and desperate hope, search yours. Behind her, a beam collapses with a shower of sparks.

But you hear something else. A roar that shakes the earth. In the distance, massive wings blot out the stars. Valdrath. The dragon wheels in the night sky, circling back for another pass.

The girl tugs your arm. The dragon approaches. Every second counts.

Captain Mira Stormwind appears from the chaos, armor dented and scorched. "Adventurer! We need every sword—" She sees the girl, sees your hesitation, and her jaw tightens. She knows the impossible choice before you. Her eyes hold old pain, as if she's lived this moment before.

"Choose quickly," she says, voice breaking. "Choose, and live with it. I have."

The flames crackle. The dragon roars. The girl pleads.""",

        'dark-dungeon': f"""Rain falls like tears on the broken gates of Aethermoor. The ancient kingdom, once glory personified, now stands as a monument to hubris and loss.

You are {player_name}, and you've come too far to turn back now.

Your sister's laughter echoes in memory—from just a week ago, before the shadow touched her. Before her eyes began to dim and her skin to gray. Before she whispered your name with desperation: "Save me. Before I forget you. Before I forget myself."

A figure emerges from the ruins ahead. Lord Blackwood—or what remains of him. Half his face is shadow-cursed, veins of darkness spider-webbing across his skin. But his eyes, gods, his eyes still burn with human determination.

"Turn back," he calls, voice torn between command and plea. His good hand grips his sword; his corrupted hand trembles. "I was the kingdom's best knight. Fought a hundred battles. And this..." He gestures to his face. "This is what awaits you. I feel it spreading. Every day, a little more."

He steps closer, and you see tears cutting paths through the grime on his face. "But if you've come for someone you love... I understand. I stayed to find my daughter. Haven't found her yet. Won't give up." His voice hardens. "Even if I have to kill myself before the curse takes me completely."

Behind him, the palace looms—dark, waiting, hungry.

Your sister is in there somewhere. Time is running out for both of you.""",

        'survival': f"""Consciousness returns with the taste of blood and earth. Your ears ring from the crash, the terrible crash that tore the airship from the sky three days ago.

You are {player_name}, and you are alone.

Or you thought you were.

Fresh tracks circle your makeshift camp—too large for wolves, too deliberate to be random. Something has been watching you. Something patient.

The crash site smolders nearby, twisted metal and broken dreams. You've salvaged what you could, but supplies run low. Your stomach reminds you it's been a day since you've eaten anything substantial.

But you're not alone in another way either. As you examine the tracks, you hear it—a voice, hoarse and strange, singing in the forest. An old folk song, eerily cheerful in this place of death.

Following the voice leads you to a clearing where a weathered man tends a small garden of strange plants. His clothes are patched, his beard wild, but his eyes... sharp. Too sharp. Aware.

He stops singing when he sees you. Studies you like a specimen. "Another one," he mutters. "How many years this time? Five? Six?" He's not talking to you.

Then his eyes focus. "You're real. Not a memory." He laughs, a broken sound. "I'm Dane. I was a passenger too. On an airship. Before." His expression darkens. "Tell me, newcomer—how long ago did you crash? Days? Because I crashed..." He counts on his fingers, loses track, starts over. "...Doesn't matter. Time is strange here. This place doesn't want us to leave."

He tilts his head, listening. "They're coming. The hunters. They always come at dusk. We should run. Or hide. Or..." He picks up a crude spear, knuckles white. "Or we make a stand. I'm tired of running. So tired."

The forest grows quiet. The unnatural quiet before violence."""
    }
    
    return intros.get(scenario, f"""Your adventure begins, {player_name}. The world stretches before you, full of mystery and danger. What stories will you tell? What legends will you forge?

You stand at a crossroads, literally and figuratively. Three paths diverge in the wilderness before you. Behind lies safety, comfort, the life you knew. Ahead lies only uncertainty—and possibility.

A hooded traveler sits by a small fire at the crossroads. They don't look up as you approach, but they speak: "Every adventurer stops here eventually. Most turn back. Some press forward. Fewer still return to tell of it."

They finally raise their head, and you see a face scarred by experience—and wisdom. "I can't tell you which path to take. That's not how this works. But I can tell you this: whichever you choose, you'll never be the same. Change is the only certainty out there."

The fire crackles. The paths wait. Your choice defines everything that follows.""")


@app.route('/api/health', methods=['GET'])
def health():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'ai_enabled': client is not None
    })


if __name__ == '__main__':
    port = int(os.environ.get('PORT', 8080))  # Default to 8080 for better compatibility
    print(f"""
╔══════════════════════════════════════════════════════╗
║   AI-Powered D&D Story Server                        ║
║   Port: {port}                                           ║
║   AI Enabled: {'Yes ✓' if client else 'No ✗ (using fallback)'}                             ║
╚══════════════════════════════════════════════════════╝
    """)
    app.run(host='0.0.0.0', port=port, debug=True)
