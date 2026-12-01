"""
Class 25-Nov-2026 — List Methods & Aggregation Functions
"""

# 1. Adding Elements: append, extend, insert
li = [10, 20, 30]
li.append([40, 50])       # Adds as a nested list
print("After append([40, 50]):", li)

li = [10, 20, 30]
li.extend([40, 50])       # Appends each element individually
print("After extend([40, 50]):", li)

li.insert(1, 15)          # Inserts 15 at index 1
print("After insert(1, 15):", li)

# 2. Removing Elements: remove, pop, pop(index), clear
li.remove(15)             # Removes first occurrence of 15
print("After remove(15):", li)

last = li.pop()           # Removes and returns last element
print("pop() returned:", last, "| List:", li)

at_idx = li.pop(1)        # Removes and returns element at index 1
print("pop(1) returned:", at_idx, "| List:", li)

temp = [1, 2, 3]
temp.clear()
print("After clear():", temp)

# 3. Counting, Sorting & Reversing
nums = [5, 2, 8, 2, 9, 1]
print("count(2):", nums.count(2))

nums.sort()
print("sort() ascending:", nums)

nums.sort(reverse=True)
print("sort(reverse=True) descending:", nums)

nums.reverse()
print("reverse():", nums)

# 4. Built-in Aggregation Functions
scores = [10, 20, 30, 40, 50]
print("sum(scores):", sum(scores))
print("min(scores):", min(scores))
print("max(scores):", max(scores))
