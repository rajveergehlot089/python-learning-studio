# Class 19-Nov-2026 — Loops (`for`, `range()`, `while`), `break`/`continue`, `loop...else` & Prime Check

**Course:** WSB-215 Full Stack Development Cohort-09  
**Module:** Milestone 07 | Programming with Python — Week 1 Module 13  
**Video:** `Class 19-Nov-2026 (222)` (52:58)

---

## 1. Loops in Python (`for` & `while`)
Python has two main loop constructs:
- **`for` loop:** Used when you know how many times to repeat or when iterating over a sequence.
- **`while` loop:** Used when repeating as long as a condition remains `True`.

---

## 2. The `for` Loop & `range()`
- **`range(stop)`:** Generates `0` up to `stop - 1`.
- **`range(start, stop)`:** Generates `start` up to `stop - 1`.
- **`range(start, stop, step)`:** Increments by `step` (default `1`).
  - **Reverse loop:** `range(10, 0, -1)` prints `10` down to `1`.

```python
total = 0
for i in range(1, 6):
    total += i
print("Sum:", total)  # 15
```

---

## 3. The `while` Loop & Factorial Exercise
- Python has **no `++` operator** — always update your counter with `count += 1`.
- **Factorial example:**
  ```python
  num = int(input("Enter a number: "))
  fact = 1
  count = 1
  while count <= num:
      fact *= count
      count += 1
  print("Factorial:", fact)
  ```

---

## 4. `break`, `continue` & `loop ... else`
- **`break`:** Exits the loop immediately.
- **`continue`:** Skips the rest of the current iteration and moves to the next.
  - **Gotcha in `while` loops:** Putting `continue` *before* `count += 1` skips the increment and creates an infinite loop!
- **`for ... else` / `while ... else`:** The `else` block runs **only if the loop completes normally without hitting `break`**.

### Prime Number Check (Using `for ... else`)
```python
num = int(input("Enter a number: "))
if num <= 1:
    print(num, "is not a prime number")
elif num == 2:
    print(num, "is a prime number")
else:
    for d in range(2, num):
        if num % d == 0:
            print(num, "is not a prime number")
            break
    else:
        print(num, "is a prime number")
```
