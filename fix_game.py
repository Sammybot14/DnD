#!/usr/bin/env python3
"""Fix the game.js file by properly escaping multi-line strings"""

# Read the file
with open('/workspaces/DnD/web/game.js', 'r', encoding='utf-8') as f:
    lines = f.readlines()

# We need to fix lines where a string breaks across multiple lines
# The pattern is: a line ending with a comma inside a string,
# followed by a line that should be part of that string

i = 0
while i < len(lines):
    line = lines[i]
    
    # Check if this line has an unterminated string (line 25 - index 25)
    if i == 25 and '{ riddle: "' in line and 'rest,' in line:
        # This line is broken - merge with next line
        if i + 1 < len(lines):
            # Remove the newline from current line and add escaped newline
            lines[i] = line.rstrip() + '\\n'
            # Add next line content
            lines[i] += lines[i + 1]
            # Remove the next line
            del lines[i + 1]
    
    # Check line 33 (index 33)
    if i == 33 and '{ riddle: "' in line and 'blade nor bow,' in line:
        # This line is broken - merge with next line
        if i + 1 < len(lines):
            # Remove the newline from current line and add escaped newline
            lines[i] = line.rstrip() + '\\n'
            # Add next line content
            lines[i] += lines[i + 1]
            # Remove the next line
            del lines[i + 1]
    
    i += 1

# Write back
with open('/workspaces/DnD/web/game.js', 'w', encoding='utf-8') as f:
    f.writelines(lines)

print("Fixed game.js")
