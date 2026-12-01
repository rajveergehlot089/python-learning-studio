# Class 25-Nov-2026 — List Methods, Aggregation, Loop Quizzes & Dictionaries Intro

**Course:** WSB-215 Full Stack Development Cohort-09  
**Module:** Milestone 07 | Programming with Python — Week 1 Module 13  
**Video:** `GMT20261125-123616_Recording_1920x1080` (46:24)

---

## 1. Recap & Homework
- **List properties:** Ordered, Mutable, Iterable, supports Slicing.
- **Homework task:** Given a list of strings, find the string with the maximum length.

---

## 2. List Methods

### Adding Elements
| Method | Behavior |
| :--- | :--- |
| `.append(val)` | Adds a single element to the end of the list. (Passing a list adds it as a nested list.) |
| `.extend(li2)` | Appends all elements from `li2` individually to the end of `li`. |
| `.insert(index, val)` | Inserts `val` at `index` and shifts existing elements to the right. |

### Removing Elements
| Method | Behavior |
| :--- | :--- |
| `.remove(val)` | Removes the **first occurrence** of `val`. |
| `.pop()` | Removes and returns the **last** element. |
| `.pop(index)` | Removes and returns the element at `index`. |
| `.clear()` | Removes all elements, leaving an empty list `[]`. |

### Counting, Sorting & Reversing
| Method | Behavior |
| :--- | :--- |
| `.count(val)` | Returns the number of times `val` appears in the list. |
| `.sort()` | Sorts the list in place in **ascending** order. |
| `.sort(reverse=True)` | Sorts the list in place in **descending** order. |
| `.reverse()` | Reverses the order of elements in place. |

---

## 3. Aggregation Functions
- **Aggregation** means reducing multiple values into a single summary output (e.g., sum, min, max, count, average, median).
- Built-in Python aggregation functions for lists:
  - `sum(li)` — sum of all numeric elements
  - `min(li)` — smallest element
  - `max(li)` — largest element
- (Other aggregations like average/median are provided by libraries.)

---

## 4. Key Takeaways from Output-Prediction Quizzes
1. **String immutability with `.upper()`:** Calling `x.upper()` without reassigning does **not** change `x`; it only returns an uppercase copy.
2. **Mutating a list while iterating:** Appending to a list inside a `for` loop over that same list (`x.append(...)`) grows the list on every iteration, causing an **infinite loop**.
3. **`while False:`** never executes because the condition is immediately `False`.
4. **`while ... else:`** runs the `else` block once the `while` condition becomes `False` normally (i.e., without hitting `break`).
5. **`while i in x:` vs `for i in x:`:** `for` automatically declares the loop variable `i`, whereas `while i in x:` raises an error if `i` was never defined.
6. **Slicing inside `while` loops:** Shrinking a string from the end (`x[:-1]`) vs from the front (`x[1:]`) determines whether a membership condition like `'a' in x` stays true (infinite loop) or becomes false (terminates).

---

## 5. Introduction to Dictionaries (`dict`)
- A **dictionary** is Python's equivalent of JavaScript **objects**, storing data as **key–value pairs** inside `{...}`.
- Keys in Python dictionaries must be quoted if they are strings (e.g., `"name": "Raj"`), though other immutable types (like `True`) are also valid keys.

### List vs Dictionary (Interview Concept)
- **List:** Used to store **multiple records** (e.g., a list of students).
- **Dictionary:** Used to store **details of a single entity/object** (e.g., one student's `name`, `roll_no`, `age`).

### Basic Operations
```python
data = {
    "name": "Rahul",
    "phone": 9876543210,
    True: "active"
}

# Access using square brackets
print(data["name"])

# Update an existing key (dictionaries are mutable)
data["name"] = "Aman"

# Add a new key-value pair
data["address"] = "Jaipur"

# Loop over a dictionary (iterates over keys)
for k in data:
    print(k, "->", data[k])
```
