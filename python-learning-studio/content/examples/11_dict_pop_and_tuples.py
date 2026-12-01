"""
Class 26-Nov-2026 — Dictionary .pop() & Python Tuples
"""

# 1. Dictionary .pop(key) vs .pop() without arguments
student = {"name": "Aman", "age": 22, "city": "Jaipur"}
removed_age = student.pop("age")
print("Popped age:", removed_age, "| Remaining dict:", student)

try:
    student.pop()  # Missing key argument raises TypeError
except TypeError as err:
    print("dict.pop() without key error:", err)

# 2. Tuple creation & core properties
t = (10, 20, "hello", True)
print("Tuple:", t)
print("t[0]:", t[0], "| t[-1]:", t[-1])

# Immutability
try:
    t[0] = 99
except TypeError as err:
    print("Tuple immutability error:", err)

# Hashable tuple used as dictionary key
locations = {(26.9, 75.8): "Jaipur"}
print("Tuple as dict key:", locations[(26.9, 75.8)])

# 3. Single-element tuple gotcha
not_a_tuple = (5)
single_tuple = (5,)
print("type((5)):", type(not_a_tuple))
print("type((5,)):", type(single_tuple))

# 4. Tuple methods: .count() and .index()
nums = (1, 2, 2, 3, 2)
print("nums.count(2):", nums.count(2))
print("nums.index(3):", nums.index(3))

# 5. Packing & Unpacking
packed = (10, 20, 30)
a, b, c = packed
print("Unpacked:", a, b, c)


# 6. Returning multiple values from a function (returned as a tuple)
def get_min_max(values):
    return min(values), max(values)


result = get_min_max([4, 1, 9, 2])
print("Function return type:", type(result), "| Value:", result)
