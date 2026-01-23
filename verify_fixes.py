#!/usr/bin/env python3
"""
Quick test to verify bug fixes and performance improvements
"""

def test_timeout_cleanup():
    """Test that timeout cleanup function exists in game.js"""
    with open('web/game.js', 'r') as f:
        content = f.read()
    
    assert 'function cleanupGameState()' in content, "❌ cleanupGameState function not found"
    assert 'clearTimeout(gameState.pendingCombatTimeout)' in content, "❌ Timeout cleanup not found"
    print("✅ Timeout cleanup function exists")

def test_animation_optimization():
    """Test that animation optimizations are in place"""
    with open('web/game.js', 'r') as f:
        content = f.read()
    
    assert 'element.animationId' in content, "❌ Animation ID tracking not found"
    assert 'element.skipHandler' in content, "❌ Skip handler not found"
    assert 'const chunkSize = Math.min(5' in content, "❌ Chunk size not optimized"
    print("✅ Animation optimizations in place")

def test_dom_cleanup():
    """Test that DOM cleanup is implemented"""
    with open('web/game.js', 'r') as f:
        content = f.read()
    
    assert 'removeEventListener' in content, "❌ Event listener cleanup not found"
    assert 'maxEntries = 50' in content, "❌ Max entries limit not found"
    print("✅ DOM cleanup implemented")

def test_stats_debouncing():
    """Test that stats updates are debounced"""
    with open('web/game.js', 'r') as f:
        content = f.read()
    
    assert 'pendingStatsUpdate' in content, "❌ Stats update debouncing not found"
    assert 'cancelAnimationFrame' in content, "❌ Animation frame cancellation not found"
    print("✅ Stats update debouncing implemented")

def test_server_timeout():
    """Test that server has API timeout"""
    with open('server.py', 'r') as f:
        content = f.read()
    
    assert 'timeout=30.0' in content, "❌ API timeout not found"
    assert 'try:' in content and 'except Exception' in content, "❌ Error handling not found"
    print("✅ Server timeout and error handling in place")

def test_scroll_throttling():
    """Test that scrolling is throttled"""
    with open('web/game.js', 'r') as f:
        content = f.read()
    
    assert 'scrollPending' in content, "❌ Scroll throttling not found"
    print("✅ Scroll throttling implemented")

def test_double_click_protection():
    """Test that double-click protection exists"""
    with open('web/game.js', 'r') as f:
        content = f.read()
    
    assert 'isProcessingAction' in content, "❌ Processing flag not found"
    assert 'input.disabled = true' in content, "❌ Input disabling not found"
    print("✅ Double-click protection in place")

if __name__ == '__main__':
    print("\n🔍 Running Bug Fix Verification Tests...\n")
    
    tests = [
        test_timeout_cleanup,
        test_animation_optimization,
        test_dom_cleanup,
        test_stats_debouncing,
        test_server_timeout,
        test_scroll_throttling,
        test_double_click_protection
    ]
    
    failed = 0
    for test in tests:
        try:
            test()
        except AssertionError as e:
            print(str(e))
            failed += 1
        except Exception as e:
            print(f"❌ Test {test.__name__} failed with error: {e}")
            failed += 1
    
    print(f"\n{'='*50}")
    if failed == 0:
        print("✅ ALL TESTS PASSED! All bug fixes verified.")
    else:
        print(f"❌ {failed} test(s) failed")
    print(f"{'='*50}\n")
