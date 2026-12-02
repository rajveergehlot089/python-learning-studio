# Class 1-Dec-2026 — Persistent JSON Product Manager & OOPs Fundamentals

**Course:** WSB-215 Full Stack Development Cohort-09  
**Module:** Milestone 07 | Programming with Python — Week 1 Module 13  
**Video:** `GMT20261201-123035_Recording_1920x1080` (55:00)

---

## 1. Completing the Persistent JSON Product Manager
Refactor file persistence into two reusable helper functions:
- **`load_data()`:** Opens `data.json` in `'r'` mode and returns `json.load(file)`. Wrapped in `try / except` so that if the file does not exist yet, it safely returns an empty list `[]`.
- **`save_data(data)`:** Opens `data.json` in `'w'` mode and writes `json.dump(data, file, indent=4)`.

```python
import json

def load_data():
    try:
        with open("data.json", "r") as file:
            return json.load(file)
    except:
        return []

def save_data(data):
    with open("data.json", "w") as file:
        json.dump(data, file, indent=4)
```

---

## 2. Introduction to OOPs (Object-Oriented Programming)
- **Why OOPs?** As applications grow (e.g., managing both Customers and Products), keeping all functions in one flat file becomes hard to maintain. OOPs groups related **data (attributes)** and **behavior (methods)** into self-contained **classes**.
- **Built-in vs User-Defined Classes:**
  - **Built-in classes:** `int`, `float`, `bool`, `str` (notice `type(10)` outputs `<class 'int'>`).
  - **User-defined classes:** Created using the `class` keyword.

### Class vs Object
- **Class:** A blueprint or template (e.g., `Car`).
- **Object:** A concrete instance created from a class (`obj = Car()`).

### Attributes, Methods & `self`
- **Attributes:** Variables defined inside a class (e.g., `name = "Swift"`).
- **Methods:** Functions defined inside a class (e.g., `def show(self):`).
- **`self`:** Represents the current instance/class inside a method.
  - Every instance method **must** include `self` as its first parameter; omitting it raises `TypeError: takes 0 positional arguments but 1 was given`.
  - Use `self.attribute` and `self.method()` to access other members of the same class.

```python
class Car:
    name = "Swift"

    def greet(self):
        print("Hello from Car!")

    def show(self):
        self.greet()
        print("Car name:", self.name)

obj = Car()
print(obj.name)  # Swift
obj.show()       # Hello from Car! \n Car name: Swift
```
