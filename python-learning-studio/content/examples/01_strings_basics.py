"""
Class 23-Nov-2026 — Python Strings: Basics, Indexing, Slicing, Immutability & Iteration
"""

# 1. Defining strings with single, double, and triple quotes
s1 = 'hello'
s2 = "hello"
s3 = '''hello'''
print("Quotes:", s1, s2, s3)

# 2. Concatenation (+) and Multiplication (*)
greeting = "Hello" + " " + "World"
repeated = "hi" * 3
print("Concatenation:", greeting)
print("Multiplication:", repeated)

# 3. Ordered & Indexing (Positive and Negative)
word = "hello"
print("word[0]:", word[0])    # 'h'
print("word[2]:", word[2])    # 'l'
print("word[-1]:", word[-1])  # 'o'
print("word[-2]:", word[-2])  # 'l'

# 4. Slicing: word[start : end : step] (end is exclusive)
print("word[0:4]:", word[0:4])      # 'hell'
print("word[0:5]:", word[0:5])      # 'hello'
print("word[0:5:2]:", word[0:5:2])  # 'hlo'

# 5. Immutability: cannot change characters in place
try:
    word[0] = "x"
except TypeError as err:
    print("Immutability error:", err)

# 6. Iterability: len(), index-based loop, and direct iteration
print("Length of word:", len(word))

print("Index-based loop:")
for i in range(len(word)):
    print(f"  index {i} -> {word[i]}")

print("Direct iteration:")
for ch in word:
    print(f"  char -> {ch}")
