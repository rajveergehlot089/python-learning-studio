"""
Class 24-Nov-2026 — All 6 In-Class List Coding Problems
"""

# Problem 1: Sum of All Elements in a List
li1 = [10, 20, 30, 40]
total = 0
for v in li1:
    total += v
print("Problem 1 - Sum:", total)

# Problem 2: Separate Even and Odd Numbers into Two Lists
li2 = [1, 2, 3, 4, 5, 6]
even_li = []
odd_li = []
for v in li2:
    if v % 2 == 0:
        even_li.append(v)
    else:
        odd_li.append(v)
print("Problem 2 - Even:", even_li)
print("Problem 2 - Odd:", odd_li)

# Problem 3: Find Maximum and Minimum Number
li3 = [1, 2, 3, 87, 353, 45]
max_num = li3[0]
min_num = li3[0]
for v in li3:
    if v > max_num:
        max_num = v
    if v < min_num:
        min_num = v
print("Problem 3 - Max:", max_num, "| Min:", min_num)

# Problem 4: Find the Second Maximum Number (with elif edge-case fix)
li4 = [1, 2, 3, 87, 353, 200]
max_val = li4[0]
second_max = li4[0]
for v in li4:
    if v > max_val:
        second_max = max_val
        max_val = v
    elif v < max_val and v > second_max:
        second_max = v
print("Problem 4 - Max:", max_val, "| Second Max:", second_max)

# Problem 5: Remove Duplicates (Get Unique Elements)
li5 = [1, 2, 3, 1, 2, 5]
unique = []
for n in li5:
    if n not in unique:
        unique.append(n)
print("Problem 5 - Unique:", unique)

# Problem 6: Find Common Values Between Two Lists
list_a = [10, 20, 30, 40, 50]
list_b = [30, 40, 60, 70, 30]
common = []
for item in list_a:
    if item in list_b and item not in common:
        common.append(item)
print("Problem 6 - Common values:", common)
