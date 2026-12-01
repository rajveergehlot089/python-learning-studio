"""
Class 25-Nov-2026 — Homework Solution:
Given a list of strings, find the string with the maximum length.
"""

words = ["python", "java", "javascript", "c", "sql"]
longest = words[0]

for w in words:
    if len(w) > len(longest):
        longest = w

print("Words:", words)
print("Longest string:", longest, f"(length: {len(longest)})")
