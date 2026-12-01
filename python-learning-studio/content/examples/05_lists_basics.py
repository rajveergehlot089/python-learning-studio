"""
Class 24-Nov-2026 — Python Lists: Properties, Indexing, Slicing, Mutability & Iteration
"""

# 1. Mixed data types in a list (True/False are capitalized in Python)
li = [10, 20, 30, "hello", True]
print("Initial list:", li)

# 2. Ordered & Indexing (positive and negative)
print("li[0]:", li[0])
print("li[-1]:", li[-1])
print("li[-2]:", li[-2])

# 3. Slicing (end is exclusive)
print("li[2:-1]:", li[2:-1])  # ['30', 'hello']

# 4. Mutability: modify element at index 2
li[2] = "hello"
print("After li[2] = 'hello':", li)

# 5. Adding an element with .append()
li.append("WSCube")
print("After append('WSCube'):", li)

# 6. Direct iteration
print("Direct iteration:")
for v in li:
    print(" ", v)

# 7. Index-based iteration
print("Index-based iteration:")
for i in range(len(li)):
    print(f"  {i} -> {li[i]}")
