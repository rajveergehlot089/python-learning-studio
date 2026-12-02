# Class 17-Nov-2026 — Python Operators (Arithmetic, Assignment, Relational, Logical & Membership)

**Course:** WSB-215 Full Stack Development Cohort-09  
**Module:** Milestone 07 | Programming with Python — Week 1 Module 13  
**Video:** `GMT20261117-114256_Recording_1920x1080` (47:27)

---

## 1. Arithmetic Operators
| Operator | Name | Example | Result |
| :--- | :--- | :--- | :--- |
| `+` | Addition | `10 + 3` | `13` |
| `-` | Subtraction | `10 - 3` | `7` |
| `*` | Multiplication | `10 * 3` | `30` |
| `/` | Division (float) | `10 / 3` | `3.333...` |
| `//` | Floor Division | `20 // 3` | `6` (rounds down) |
| `%` | Modulus (remainder) | `10 % 3` | `1` |
| `**` | Power / Exponent | `2 ** 3` | `8` |

---

## 2. Assignment Operators
Update a variable in place and save the result back into it:
- `+=`, `-=`, `*=`, `/=`, `//=`, `%=`, `**=`
- Example: `num = 10; num += 5` → `15`.

---

## 3. Relational / Comparison Operators
- **`==` (Equal to):** Checks **value and type** (unlike JavaScript's `==`, `"10" == 10` is `False` in Python).
  - Exception: `True == 1` and `False == 0` evaluate to `True` because `True`/`False` have numeric values `1`/`0`.
- **`!=` (Not equal to):** `True != 1` → `False`.
- **`>`, `<`, `>=`, `<=`:** Compare numbers or strings.
- **String comparison (`ord()`):** Strings compare character-by-character by **ASCII value** (e.g., `ord('a')` is `97`, `ord('b')` is `98`), **not** by string length.

---

## 4. Logical Operators (`and`, `or`, `not`)
Python uses English words instead of `&&`, `||`, `!`:
- **`and`:** `True` only if **all** conditions are `True`.
- **`or`:** `True` if **at least one** condition is `True`.
- **`not`:** Reverses `True` ↔ `False`.

```python
age = 18
voter_id = False
print(age >= 18 and voter_id)  # False
print(age >= 18 or voter_id)   # True
print(not (age >= 18))         # False
```

---

## 5. Membership Operators (`in`, `not in`)
- Similar to `.includes()` in JavaScript; **case-sensitive**.
- Checks whether a substring/element exists in a sequence:

```python
text = "Hello"
print("e" in text)      # True
print("O" in text)      # False (case-sensitive)
print("a" not in text)  # True
```
