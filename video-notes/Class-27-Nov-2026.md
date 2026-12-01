# Class 27-Nov-2026 — Built-in Modules (`math`, `time`, `random`) & Rock-Paper-Scissors

**Course:** WSB-215 Full Stack Development Cohort-09  
**Module:** Milestone 07 | Programming with Python — Week 1 Module 13  
**Video:** `GMT20261127-123913_Recording_1920x1080` (52:13)

---

## 1. Built-in Modules Overview
- Python ships with built-in standard library modules that can be imported directly without installing external packages.
- Import syntax:
  ```python
  import math
  import time, random
  ```
- Use `dir(module_name)` to inspect all available functions and constants in a module.

---

## 2. The `math` Module
| Function / Constant | Behavior | Example |
| :--- | :--- | :--- |
| `math.sqrt(x)` | Square root of `x` | `math.sqrt(16)` → `4.0` |
| `math.pow(base, exp)` | `base` raised to `exp` | `math.pow(2, 3)` → `8.0` |
| `math.ceil(x)` | Rounds **up** to the nearest integer | `math.ceil(4.3)` → `5` |
| `math.floor(x)` | Rounds **down** to the nearest integer | `math.floor(4.3)` → `4` |
| `math.fabs(x)` | Absolute value (converts negative to positive) | `math.fabs(-10)` → `10.0` |
| `math.factorial(x)` | Factorial of `x` | `math.factorial(5)` → `120` |
| `math.pi` | Value of $\pi$ (`3.14159...`) | `math.pi` |

---

## 3. The `time` Module
| Function | Behavior |
| :--- | :--- |
| `time.time()` | Returns current timestamp (numeric epoch time) |
| `time.ctime()` | Returns current date & time in a human-readable string |
| `time.sleep(secs)` | Pauses program execution for `secs` seconds |
| `time.localtime()` | Returns a structured time tuple (access `.tm_year`, `.tm_mon`, `.tm_mday`, etc.) |
| `time.strptime(date_str, fmt)` | Parses/validates a date string against a format (e.g., `"%d-%m-%Y"` for `"23-03-2026"`). Raises an error if the format does not match |

### Example: Pausing a Loop with `time.sleep()`
```python
import time

for v in range(10):
    if v == 5:
        time.sleep(3)  # Pauses for 3 seconds when v reaches 5
    print(v)
```

---

## 4. The `random` Module
| Function | Behavior |
| :--- | :--- |
| `random.randint(a, b)` | Random integer between `a` and `b` (**both `a` and `b` are inclusive**) |
| `random.random()` | Random float in `[0.0, 1.0)` |
| `random.uniform(a, b)` | Random float between `a` and `b` (combine with `round(val, 2)` to limit decimals) |
| `random.choice(seq)` | Picks one random element from a list/sequence |

```python
import random

print(random.randint(1, 100))
print(round(random.uniform(20, 100), 2))
print(random.choice(["A", "B", "C"]))
```

---

## 5. Mini-Project: Rock, Paper, Scissors (3-Round Game)
- **Setup:** Track `user_point = 0` and `bot_point = 0`.
- **Loop:** Run 3 rounds with `for r in range(1, 4):`.
- **Inputs:**
  - `user_choice = input("Enter your choice (rock/paper/scissor): ")`
  - `bot_choice = random.choice(["rock", "paper", "scissor"])`
- **Round Logic:**
  - **Draw:** `if user_choice == bot_choice:` → no points added.
  - **User wins:** `(user == "rock" and bot == "scissor") or (user == "scissor" and bot == "paper") or (user == "paper" and bot == "rock")` → `user_point += 1`.
  - **Bot wins:** `else:` → `bot_point += 1`.
- **Final Result:** After the loop ends, print both scores and compare `user_point` vs `bot_point` to announce the winner (or tie).
