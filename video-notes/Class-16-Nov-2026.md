# Class 16-Nov-2026 — Python Setup, Data Types, Type Conversion & `input()`

**Course:** WSB-215 Full Stack Development Cohort-09  
**Module:** Milestone 07 | Programming with Python — Week 1 Module 13  
**Video:** `Class 16-Nov-2026` (35:39)

---

## 1. Where Python Is Used & Setup
- **Use cases:** Data Analytics (analyzing past sales/revenue), Data Science (preparing data & training AI models), and Web Backends (similar to Node.js/Express.js in JavaScript).
- **Installation:** Download from `python.org`, check **"Add python.exe to PATH"**, and verify in Command Prompt with `python --version`.
- **VS Code Setup:** Install the **Python** and **Python Debugger** extensions, create `.py` files (e.g., `index.py`), and run them in the terminal (`cls` clears the terminal, `Ctrl+/` toggles `#` comments).

---

## 2. `print()`, Indentation & Core Data Types
- **`print()`** displays output in the terminal.
- **Indentation:** Python uses indentation instead of `{}` to define blocks. Unnecessary leading spaces raise `IndentationError`.
- **Core Data Types:**
  - **Numbers:** `int` (integers) and `float` (decimals).
  - **Strings (`str`):** Single `'...'`, double `"..."`, or triple `'''...'''` quotes (triple quotes allow multi-line strings).
  - **Booleans (`bool`):** Capitalized `True` (`1`) and `False` (`0`).

### String vs Number Behavior (Python vs JavaScript)
```python
print("hi" + " there")  # Concatenation -> "hi there"
print("hi" * 3)         # Repetition    -> "hihihi"
# print("hi" + 5)       # TypeError in Python (unlike JS!)
```

---

## 3. `type()` & Type Conversion (`int()`, `str()`, `bool()`)
- **`type(val)`** checks the data type (equivalent to `typeof` in JavaScript), returning `<class 'str'>`, `<class 'int'>`, etc.
- **Conversions:**
  - `int("24")` → `24` (`int("abc")` raises `ValueError`; `int(True)` → `1`, `int(False)` → `0`).
  - `str(24)` → `"24"`.
  - `bool(val)` → `0` and `""` (empty string) evaluate to `False` (**falsy**); any non-zero number (even `-5`) or non-empty string (even `"False"`) evaluates to `True`.

---

## 4. Variables & `input()` Calculator
- Python has **no `let`, `var`, or `const`** keywords — assign directly (`name = "Aman"`), and variables can be reassigned.
- **Naming rules:** Cannot start with a number, no spaces (underscores allowed).
- **`input(prompt)`** always returns a **string (`str`)**. To perform math, wrap it in `int(input(...))`:

```python
num1 = int(input("Enter first number: "))
num2 = int(input("Enter second number: "))
print("Sum:", num1 + num2)
```
