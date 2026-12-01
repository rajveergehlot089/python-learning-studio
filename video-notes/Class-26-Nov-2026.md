# Class 26-Nov-2026 — Dictionary `.pop()`, Tuples, Sets & CLI Product Manager

**Course:** WSB-215 Full Stack Development Cohort-09  
**Module:** Milestone 07 | Programming with Python — Week 1 Module 13  
**Video:** `GMT20261126-123507_Recording_1920x1080` (54:00)

---

## 1. Dictionary `.pop()` Method
- Just like `list.pop()`, dictionaries have a `.pop(key)` method to remove a key–value pair.
- **Important difference:** In a dictionary, you **must** pass the key name (`data.pop("age")`). Calling `data.pop()` with no arguments raises a `TypeError`.

---

## 2. Tuples (`tuple`)
- A **tuple** stores multiple values in a fixed order, defined with parentheses `(...)` (or even just comma-separated values).
- **Key Properties:**
  - **Ordered:** Supports positive and negative indexing (`t[0]`, `t[-1]`).
  - **Immutable:** Cannot be changed after creation (`t[0] = 99` raises `TypeError: 'tuple' object does not support item assignment`).
  - **Heterogeneous:** Can store mixed data types.
  - **Iterable:** Works with `for v in t:`.
  - **Hashable (if elements are immutable):** Can be used as dictionary keys.
- **Why Python uses tuples:** When Python functions return multiple values, they are often returned as a tuple so the data stays secure and cannot be accidentally modified.

### Single-Element Tuple Gotcha
- `(5)` is treated as an `int` inside parentheses, **not** a tuple.
- You **must** add a trailing comma to create a 1-element tuple:
  ```python
  t = (5,)
  print(type(t))  # <class 'tuple'>
  ```

### Tuple Methods (Only 2, because tuples are immutable)
| Method | Behavior |
| :--- | :--- |
| `.count(val)` | Returns how many times `val` appears in the tuple |
| `.index(val)` | Returns the index of the first occurrence of `val` |

### Packing & Unpacking
- Similar to destructuring in JavaScript:
  ```python
  t = (10, 20, 30)  # Packing
  a, b, c = t       # Unpacking
  ```

---

## 3. Sets (`set`)
- A **set** stores multiple **unique** values inside curly braces `{...}`. Any duplicate values are automatically removed.
- **Key Properties:**
  - **Unique:** No duplicates allowed.
  - **Unordered:** Does **not** support indexing (`s[0]` is invalid). Convert to a `list` if you need index access.
  - **Iterable:** Supports `for v in s:`.
  - **Order instability:** Adding or removing elements can unpredictably change the display/iteration order.

### Empty Set vs Empty Dictionary
- `{}` creates an **empty dictionary**, not a set.
- Use `set()` to create an empty set (and `tuple()` for an empty tuple).

### Set Methods
| Method | Behavior |
| :--- | :--- |
| `.add(val)` | Adds a single element to the set |
| `.remove(val)` | Removes `val` from the set |
| `.clear()` | Empties the set |

### Set Operations
Given `A = {1, 2, 3, 4, 5}` and `B = {4, 5, 6, 7, 8}`:

| Operation | Operator | Method | Result |
| :--- | :--- | :--- | :--- |
| **Union** (all unique elements) | `A \| B` | `A.union(B)` | `{1, 2, 3, 4, 5, 6, 7, 8}` |
| **Intersection** (common elements) | `A & B` | `A.intersection(B)` | `{4, 5}` |
| **Difference** (in A, not in B) | `A - B` | `A.difference(B)` | `{1, 2, 3}` |
| **Symmetric Difference** (in A or B, not both) | `A ^ B` | `A.symmetric_difference(B)` | `{1, 2, 3, 6, 7, 8}` |

---

## 4. Mini-Project: Menu-Driven Product Manager (List of Dictionaries)
A CLI app using `while True:` that lets the user manage products until they choose Exit:

- **Data structure:** A list `li = []` storing product dictionaries `{"name": name, "price": price}`.
- **Menu options:**
  1. **Add (`1`):** Prompt for `name` and `price`, build a dictionary, and `li.append(data)`.
  2. **View (`2`):** Loop with `for i in range(len(li)):` and print 1-based serial numbers using f-strings (`i + 1`, `li[i]["name"]`, `li[i]["price"]`).
  3. **Remove (`3`):** Prompt for an integer `serial_number`, validate it is in range (`1` to `len(li)`), and remove the item at `serial_number - 1` (e.g., `li.pop(serial_number - 1)`).
  4. **Exit (`4`):** `break` out of the `while True` loop.
  5. **Else:** Print an invalid choice message.
