"""
Class 26-Nov-2026 — Python Sets & Set Operations
"""

# 1. Sets store unique values (duplicates removed automatically)
s = {10, 20, 20, 30, 10}
print("Unique set:", s)

# 2. Unordered: no indexing supported
try:
    print(s[0])
except TypeError as err:
    print("Set indexing error:", err)

print("Convert to list for indexing:", list(s)[0])

# 3. Empty dict {} vs empty set set()
empty_dict = {}
empty_set = set()
print("type({}):", type(empty_dict))
print("type(set()):", type(empty_set))

# 4. Set methods: add, remove, clear
colors = {"red", "green"}
colors.add("blue")
print("After add('blue'):", colors)
colors.remove("green")
print("After remove('green'):", colors)
colors.clear()
print("After clear():", colors)

# 5. Four Set Operations
A = {1, 2, 3, 4, 5}
B = {4, 5, 6, 7, 8}

print("Union (A | B):", A | B)
print("Intersection (A & B):", A & B)
print("Difference (A - B):", A - B)
print("Symmetric Difference (A ^ B):", A ^ B)
