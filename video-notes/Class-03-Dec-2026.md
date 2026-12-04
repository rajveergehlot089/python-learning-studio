# Class 3-Dec-2026: OOP + JSON File-Handling ATM System

**Module:** Milestone 07 | Module 13 — Getting started with Python and its fundamentals  
**Duration:** 49:20 (`class-3-dec-2026`)

## Key Topics Covered
1. **ATM Project Scaffolding & Main Menu Loop:**
   - Created `main.py`, `classes/ATMConfig.py` (`class ATM`), `classes/UserConfig.py` (`class User`), `data/accounts.json`, and `data/transactions.json`.
   - Wired `main.py` with a `while True` menu (`1. Login`, `2. Register`, `3. Exit`).
2. **JSON Read/Write Helpers:**
   - `load_data(self)` reads `data/accounts.json` inside `try/except`, returning `[]` if the file does not exist yet.
   - `save_data(self, data)` writes formatted JSON using `json.dump(data, file, indent=4)`.
3. **Registration & Auto-Incrementing Account Numbers:**
   - Collected `name`, `gmail.strip()`, `phone.strip()`, `password.strip()`, `balance`, and validated a 4-digit numeric PIN via `while True` (`len(pin) == 4 and pin.isdigit()`).
   - `generate_account_number(self)` starts at `1000000001` or increments `data[-1]['account_number'] + 1`; stored `created_at` with `time.strftime(...)`.
4. **Login & Active `User` Session:**
   - `login(self)` loops over `load_data()` with `for ... else` to catch invalid credentials.
   - On match, sets `self.user = User(record['name'], record['balance'], record['pin'], record['account_number'])`.
5. **Banking Menu & `save_changes` Persistence:**
   - Built `options()` (`1. Withdraw`, `2. Deposit`, `3. Check Balance / Change PIN`, `4. Back`).
   - `withdraw(self)` checks `0 < amount <= self.user.balance`, updates `self.user.balance`, and persists via `save_changes(self)`.

## Code Examples
```python
import json

def load_data(path="data/accounts.json"):
    try:
        with open(path, "r") as file:
            return json.load(file)
    except FileNotFoundError:
        return []

def save_data(data, path="data/accounts.json"):
    with open(path, "w") as file:
        json.dump(data, file, indent=4)
```

```python
# 4-digit PIN validation
while True:
    pin = input("Enter 4-digit PIN: ").strip()
    if len(pin) == 4 and pin.isdigit():
        break
    print("PIN must be exactly 4 digits.")
```

## Practice Task
- Complete `deposit`, `change_pin`, `check_balance`, and `back`, and add **Transaction Statement logging** (`data/transactions.json`) via a `save_transaction(self, type, amount)` method with a prefixed auto-incrementing transaction ID, `account_number`, `type`, `amount`, and `date/time`.
