# Class 30-Nov-2026 — Exception Handling & File Handling (Text & JSON)

**Course:** WSB-215 Full Stack Development Cohort-09  
**Module:** Milestone 07 | Programming with Python — Week 1 Module 13  
**Video:** `GMT20261130-123845_Recording_1920x1080` (45:32)

---

## 1. Exception Handling (`try` / `except`)
- **Purpose:** Prevent the program from crashing when a runtime error occurs (similar to `try / catch` in JavaScript).
- **Note:** `SyntaxError` cannot be caught with `try / except`, only runtime exceptions (`ValueError`, `ZeroDivisionError`, `FileNotFoundError`, etc.).

### Basic `try / except`
```python
try:
    num = int(input("Enter a number: "))
    print(10 / num)
except:
    print("An error occurred!")
```

### Catching Specific Exceptions & Error Messages
```python
try:
    num = int(input("Enter a number: "))
    print(10 / num)
except ValueError:
    print("Invalid value! Please enter a valid integer.")
except ZeroDivisionError:
    print("Cannot divide by zero.")
except Exception as e:
    print("Error:", e)
```

---

## 2. Text File Handling (`open`, Modes & `with`)
- **`open(filepath, mode)`** opens a file; **`file.close()`** closes it after operations.
- **Common Modes:**
  | Mode | Name | Behavior |
  | :--- | :--- | :--- |
  | `'w'` | Write | Creates file if it doesn't exist; **overwrites** existing content |
  | `'a'` | Append | Creates file if it doesn't exist; **adds** to the end of existing content |
  | `'r'` | Read | Reads file content (`file.read()`); raises `FileNotFoundError` if missing |

### Write, Append & Read Examples
```python
# Write (creates or overwrites)
f = open("data.txt", "w")
f.write("Welcome to the class\n")
f.close()

# Append (adds to the end)
f = open("data.txt", "a")
f.write("Hi\n")
f.close()

# Read (safe with try/except)
try:
    f = open("data.txt", "r")
    print(f.read())
    f.close()
except FileNotFoundError:
    print("File does not exist.")
```

### `with open(...)` Context Manager (Recommended Shortcut)
Automatically closes the file when the block finishes:
```python
with open("data.txt", "r") as file:
    print(file.read())
```

---

## 3. JSON File Handling (`json` Module)
- Import Python's built-in `json` module to read/write structured data (lists of dictionaries).
- **`json.dump(data, file, indent=4)`:** Writes Python data into a `.json` file with readable 4-space indentation.
- **`json.load(file)`:** Reads JSON data from a file back into Python objects.
- **Updating JSON:** Instead of appending directly to a JSON file, load the existing data with `json.load()`, modify the Python list/dict in memory, and write it back with `json.dump()`.

```python
import json

students = [{"name": "Aman", "age": 20}]

# Save JSON
with open("student.json", "w") as file:
    json.dump(students, file, indent=4)

# Load JSON
with open("student.json", "r") as file:
    loaded = json.load(file)
    print(loaded)
```

---

## 4. Mini-Project: Persistent Product Manager (JSON + `try/except`)
- Combines the `while True` menu loop (`Add`, `View`, `Exit`) with `json.load()` and `json.dump()` so added products persist across program restarts, using `try/except` to handle the case where the `.json` file does not yet exist.
