# Class 28-Nov-2026 — Python Functions, Argument Types & Advanced Functions

**Course:** WSB-215 Full Stack Development Cohort-09  
**Module:** Milestone 07 | Programming with Python — Week 1 Module 13  
**Video:** `GMT20261128-123441_Recording_1920x1080` (48:57)

---

## 1. Introduction to Functions
- **Built-in functions:** Pre-defined in Python (e.g., `print()`, `input()`, `int()`, `float()`).
- **User-defined functions:** Reusable blocks of code created with the **`def`** keyword (similar to `function` in JavaScript).
- **Important rule:** Unlike JavaScript function declarations (which are hoisted), in Python a function **must be defined before it is called**, otherwise Python raises a `NameError`.

```python
def greet():
    print("Hello")

greet()  # Must be called after definition
```

---

## 2. Parameters & Return Values
- **Parameters / Positional Arguments:** Values passed during the function call map in order to the parameter variables. Passing too few or too many arguments raises a `TypeError`.
- **`return` statement:**
  - Sends a value back to the caller (must be printed or stored in a variable to be seen).
  - Immediately **terminates** the function — any code after `return` inside the same block will not execute.
  - Returning multiple values (`return a, b, c`) automatically packs them into a **tuple**.

```python
def get_info():
    return "Aman", 20, "Jaipur"

result = get_info()
print(result)  # ('Aman', 20, 'Jaipur')
```

---

## 3. Five Types of Function Arguments
1. **Positional Arguments:** Matched strictly by order (`user_details("Adnan", "a@gmail.com")`).
2. **Default Arguments:** Provide a fallback value if the caller omits an argument:
   ```python
   def user_details(name, gmail="Not found"):
       print(name, gmail)
   ```
3. **Keyword Arguments:** Pass arguments using `parameter_name=value`, allowing any order:
   ```python
   user_details(gmail="mohit@gmail.com", name="Mohit")
   ```
4. **Arbitrary Positional Arguments (`*args`):** Prefixing a parameter with `*` (e.g., `*data`) collects any number of positional arguments into a **tuple**.
5. **Arbitrary Keyword Arguments (`**kwargs`):** Prefixing a parameter with `**` (e.g., `**data`) collects any number of keyword arguments into a **dictionary**.

---

## 4. In-Class Assignment: Function-Based Product Manager
Upgrade the Product Manager CLI using separate functions for each feature (storing products as dictionaries inside a list):
1. Add product
2. Update product
3. Remove product
4. View all products
5. Search product by name
6. Calculate total price
7. Exit

---

## 5. Advanced Functions Overview
- **`lambda`:** An inline, single-line anonymous function (`lambda x, y: x + y`).
- **`map(func, iterable)`:** Applies `func` to every element of an iterable; returns a map object (convert with `list(...)` or `tuple(...)`).
- **`filter(func, iterable)`:** Keeps elements for which `func` returns `True`; returns a filter object (convert with `list(...)`).
- **`zip(iter1, iter2)`:** Pairs/merges elements from two or more iterables together.
