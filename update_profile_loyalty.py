import sys

path = '/workspace/app-bq45u0keznk1/src/pages/Profile.tsx'
with open(path, 'r') as f:
    content = f.read()

# Replace the hardcoded thresholds with dynamic
# First, find getTierInfo and add dynamic state fetching
# Actually, I'll just use a direct replace. Let's see what's in Profile.tsx

