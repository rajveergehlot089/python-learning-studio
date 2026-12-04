# Class 2-Dec-2026: Constructors (`__init__`), Python Modules & ATM Project Setup

**Module:** Milestone 07 | Module 13 — Getting started with Python and its fundamentals  
**Duration:** 49:44 (`class-2-dec-2026`)

## Key Topics Covered
1. **OOP Recap & `ShoppingCart` Solution:**
   - Reviewed classes (blueprints), objects (instances), and `self`.
   - Built `ShoppingCart` with `items = []`, `add_item(name, price)`, `remove_item(serial)`, and `get_total()`.
2. **Constructors (`__init__`) & `self` Scope:**
   - `__init__(self, ...)` runs automatically when an object is instantiated (`s1 = Student("Ravi")`).
   - Assigning `self.name = name` attaches data to the instance so all methods can access it, and keeps `s1` and `s2` completely independent.
   - `self` is passed implicitly at position `0`; explicit arguments start at position `1`.
3. **Built-in vs. User-Defined Modules:**
   - Contrasted built-in modules (`time`, `random`, `math`) with custom `.py` modules (`operations.py`).
   - Used full imports (`import operations`), selective imports (`from operations import greet`), and nested package imports (`from data.operations import show`), noting Python creates `__pycache__` and resolves paths relative to the entry-point script (`main.py`).
4. **ATM Mini-Project Architecture:**
   - Planned an OOP + JSON file-handling ATM app (`main.py`, `classes/UserConfig.py`, `classes/ATMConfig.py`, `data/accounts.json`, `data/transactions.json`) with registration, auto-incremented account numbers, `time` timestamps, login, deposit/withdraw, and transaction history.

## Code Examples
```python
class Student:
    def __init__(self, name):
        self.name = name

    def show(self):
        print(f"Student Name: {self.name}")

s1 = Student("Aarav")
s2 = Student("Mohit Kumar")
s1.show()
s2.show()
```

```python
# Importing custom modules
import operations
from operations import greet
from data.operations import show
```

## Practice Task
- Create the ATM project folder structure (`main.py`, `classes/`, `data/accounts.json`, `data/transactions.json`) and start implementing `register` and `login` in `ATM`.
