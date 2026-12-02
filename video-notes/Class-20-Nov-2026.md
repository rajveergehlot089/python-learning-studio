# Class 20-Nov-2026 — 3-Attempt Login (`while ... else`), Nested Loops & Star Patterns

**Course:** WSB-215 Full Stack Development Cohort-09  
**Module:** Milestone 07 | Programming with Python — Week 1 Module 13  
**Video:** `Class 20-Nov (222)` (53:28)

---

## 1. Mini-Project: 3-Attempt Login System (`while ... else`)
- Uses `attempts = 3` and `while attempts > 0:`.
- If the entered password matches, print `"Login successfully"` and **`break`**.
- Otherwise decrement `attempts -= 1` and print remaining attempts.
- The **`else:`** block runs **only if all 3 attempts run out** without hitting `break`, printing `"Your account is disabled / blocked"`.

```python
password = "1234"
attempts = 3

while attempts > 0:
    user_pass = input("Enter the password: ")
    if user_pass == password:
        print("Login successfully")
        break
    else:
        attempts -= 1
        print("Incorrect password. Remaining attempts:", attempts)
else:
    print("Your account is disabled!")
```

---

## 2. Nested Loops & `print(..., end="")`
- A **nested loop** is a loop inside another loop (outer loop = **rows**, inner loop = **columns**).
- By default, `print()` ends with a newline (`\n`). Passing **`end=""`** (or `end=" "`) keeps output on the same line; calling a bare `print()` moves to the next line.

---

## 3. Star Pattern Exercises
1. **Rectangle (`3 x 6`):** Outer `range(3)`, inner `range(6)`.
2. **Half Pyramid (Left-Aligned):** Inner loop runs `range(r)` for `r` in `1..5`.
3. **Right-Aligned Triangle:** Three loops — row `r`, leading spaces `rows - r`, stars `r`.
4. **Centered Pyramid:** Leading spaces `rows - r`, stars `2 * r - 1` (and reverse pyramid by looping `r` downwards).
5. **Hollow Square (`6 x 6`):** Print `*` when on the border (`r == 1 or r == 6 or c == 1 or c == 6`), else print a space:

```python
for r in range(1, 7):
    for c in range(1, 7):
        if r == 1 or r == 6 or c == 1 or c == 6:
            print("*", end=" ")
        else:
            print(" ", end=" ")
    print()
```
