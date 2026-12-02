# Class 18-Nov-2026 — Conditional Statements (`if`, `elif`, `else`, Nested `if` & `pass`)

**Course:** WSB-215 Full Stack Development Cohort-09  
**Module:** Milestone 07 | Programming with Python — Week 1 Module 13  
**Video:** `Class 18-Nov (222)` (46:32)

---

## 1. Conditional Statements Overview
- Used to execute a block of code only when a condition is `True`.
- Python uses **`if`**, **`elif`** (instead of `else if` in JS), and **`else`**.
- **Block Syntax:** End the condition line with `:` and indent every line inside the block consistently. Removing indentation ends the block; mismatched spaces raise `IndentationError`.

### Example 1: Login Check (`if / else`)
```python
email = "admin@gmail.com"
password = "1234"  # Keep as str to match input()

user_gmail = input("Enter the Gmail: ")
user_pass = input("Enter the password: ")

if user_gmail == email and user_pass == password:
    print("Login successfully")
else:
    print("Invalid credentials")
```

### Example 2: `if / elif / else` (Temperature)
```python
temp = float(input("Enter the temperature: "))

if temp >= 45:
    print("Hot")
elif temp >= 25:
    print("Moderate")
else:
    print("Cold")
```

---

## 2. Nested `if` & the `pass` Keyword
- **Nested `if`:** Place an `if / else` inside another `if` block (e.g., verify email first, then verify password).
- **`pass`:** A no-op placeholder when you want to leave an `if`, loop, or function block empty without raising an indentation error. (Note: `continue` is only for loops, not `if` blocks.)

---

## 3. In-Class Exercises
1. **5-Subject Percentage & Grade Calculator:** Validate each mark is between `0` and `100`, calculate `total` and `percentage`, and assign grades (`A`, `B`, `C`, etc.) using `if / elif / else`.
2. **Greatest of 3 Numbers:** Compare three user-entered numbers to print the largest.
3. **URL Validator:** Check `"http" in url`, `".com" in url`, and `" " not in url`.
4. **CLI Calculator:** Input `num1`, `num2`, and an `operator` (`+`, `-`, `*`, `/`) and compute the result with `if / elif / else`.
