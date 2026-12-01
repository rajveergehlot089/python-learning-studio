# Class 24-Nov-2026 — Python Lists: Properties, Iteration & Problem Solving

**Course:** WSB-215 Full Stack Development Cohort-09  
**Module:** Milestone 07 | Programming with Python — Week 1 Module 13  
**Video:** `GMT20261124-123430_Recording_1920x1080` (55:34)

---

## 1. Introduction to Lists
- A **list** is Python's equivalent of JavaScript arrays (though internally Python lists and arrays differ, e.g., arrays are faster for homogeneous data).
- A list stores **multiple values** in a single variable using square brackets `[...]`, separated by commas.
- Unlike strict homogeneous arrays, Python lists can hold **mixed data types** (numbers, strings, booleans, etc.). Note: `True` / `False` are capitalized in Python.

```python
li = [10, 20, 30, "hello", True]
print(li)
```

---

## 2. Core Properties of Lists

### A. Ordered & Indexing
- Lists are **ordered**, so elements can be accessed by index starting at `0`.
- **Negative indexing** works from the end (`-1` is the last element, `-2` second-to-last, etc.).

### B. Slicing
- Works the exact same way as string slicing: `li[start : end : step]`.
- `start` is inclusive; `end` is **exclusive** (stops one step before `end`).
- Example: `li[2 : -1]` starts at index `2` and stops right before the last element (`-1`).

### C. Mutable
- Unlike strings, lists are **mutable** — you can modify elements after creation using index assignment:

```python
li = [10, 20, 30, "hello", True]
li[2] = "hello"
print(li)  # [10, 20, 'hello', 'hello', True]
```

### D. Iterable (Looping Over Lists)
- **Direct iteration:**
  ```python
  for v in li:
      print(v)
  ```
- **Index-based iteration (using `range` and `len`):**
  ```python
  for i in range(len(li)):
      print(i, li[i])
  ```

---

## 3. Adding Elements: `.append()`
- `.append(value)` adds an element to the **end** of the list (similar to `.push()` in JavaScript).

```python
li.append("WSCube")
```

---

## 4. In-Class Coding Problems

### Problem 1: Sum of All Elements in a List
```python
li = [10, 20, 30, 40]
total = 0

for v in li:
    total += v

print("Sum:", total)
```

### Problem 2: Separate Even and Odd Numbers into Two Lists
```python
li = [1, 2, 3, 4, 5, 6]
even_li = []
odd_li = []

for v in li:
    if v % 2 == 0:
        even_li.append(v)
    else:
        odd_li.append(v)

print("Even:", even_li)
print("Odd:", odd_li)
```

### Problem 3: Find Maximum and Minimum Number
- Initialize `max_num = li[0]` (assume the first element is the max).
- Loop through each element `v` in `li`; if `v > max_num`, update `max_num = v`.
- For minimum, reverse the comparison (`v < min_num`).

```python
li = [1, 2, 3, 87, 353, 45]
max_num = li[0]

for v in li:
    if v > max_num:
        max_num = v

print("Max:", max_num)
```

### Problem 4: Find the Second Maximum Number
- **Key insight:** Whenever a new `max_num` is found, the *previous* `max_num` becomes `second_max`.
- **Edge case:** What if the second-largest number appears *after* the largest number in the list?
  - Add an `elif` branch: if `v < max_num and v > second_max`, update `second_max = v`.

```python
li = [1, 2, 3, 87, 353, 200]
max_num = li[0]
second_max = li[0]

for v in li:
    if v > max_num:
        second_max = max_num
        max_num = v
    elif v < max_num and v > second_max:
        second_max = v

print("Max:", max_num)
print("Second Max:", second_max)
```

### Problem 5: Remove Duplicates (Get Unique Elements)
- Use an empty `unique` list and the **`not in`** membership operator (analogous to `!arr.includes(v)` in JavaScript).

```python
li = [1, 2, 3, 1, 2, 5]
unique = []

for n in li:
    if n not in unique:
        unique.append(n)

print("Unique:", unique)  # [1, 2, 3, 5]
```

### Problem 6: Find Common Values Between Two Lists
- Discussed as a follow-up exercise using membership checking (`in`) between two lists.
