"""
Class 27-Nov-2026 — Built-in Modules: math, time, random
"""

import math
import time
import random

# 1. math module
print("--- math module ---")
print("math.sqrt(16):", math.sqrt(16))
print("math.pow(2, 3):", math.pow(2, 3))
print("math.ceil(4.3):", math.ceil(4.3))
print("math.floor(4.3):", math.floor(4.3))
print("math.fabs(-10):", math.fabs(-10))
print("math.factorial(5):", math.factorial(5))
print("math.pi:", round(math.pi, 5))

# 2. time module
print("\n--- time module ---")
print("time.time() (epoch):", round(time.time(), 2))
print("time.ctime():", time.ctime())

lt = time.localtime()
print(f"time.localtime(): {lt.tm_year}-{lt.tm_mon:02d}-{lt.tm_mday:02d}")

parsed = time.strptime("23-03-2026", "%d-%m-%Y")
print("time.strptime('23-03-2026', '%d-%m-%Y'):", parsed.tm_year, parsed.tm_mon, parsed.tm_mday)

print("Loop with time.sleep() (0.1s demo; class used 3s):")
for v in range(6):
    if v == 5:
        time.sleep(0.1)
    print(" ", v)

# 3. random module
print("\n--- random module ---")
random.seed(42)
print("random.randint(1, 100) [inclusive]:", random.randint(1, 100))
print("random.random() [0.0, 1.0):", round(random.random(), 4))
print("round(random.uniform(20, 100), 2):", round(random.uniform(20, 100), 2))
print("random.choice(['A', 'B', 'C']):", random.choice(["A", "B", "C"]))
