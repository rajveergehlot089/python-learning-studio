# Class 4-Dec-2026: Library Management System Project & Rental Expiry Logic

**Module:** Milestone 07 | Module 13 — Getting started with Python and its fundamentals  
**Duration:** 45:46 (`class-4-dec-2026`)

## Key Topics Covered
1. **Hands-On Lab Session & Project Brief:**
   - Guided practice session introducing the **Library Management System** mini-project using OOP + JSON file handling (building on the ATM architecture).
2. **Two-Role System Flow:**
   - **Admin Side:** Manage students (view/remove) and manage books (`add`, `remove`, `update`).
   - **Student Side:** `Login` / `Register`, rent/borrow books, and view or return rented books.
3. **Time-Based Rental Expiry Check:**
   - Store rental start and end timestamps (`rented_at`, `expires_at`) when a student borrows a book.
   - Compare `expires_at` against the current time (`time.time()` / `datetime.now()`) when loading rented books so expired rentals are automatically removed.

## Code Example (Rental Expiry Pattern)
```python
import time

def filter_active_rentals(rentals):
    now = time.time()
    active = [r for r in rentals if r["expires_at"] > now]
    return active

# Example rental record (7 days = 7 * 86400 seconds)
rental = {
    "book_id": "BK-101",
    "student_email": "aarav@example.com",
    "rented_at": time.time(),
    "expires_at": time.time() + (7 * 86400),
}
print("Active:", len(filter_active_rentals([rental])))
```

## Practice Task
- Build the complete **Library Management System** (`Admin` + `Student` flows + automatic rental expiry check using timestamps and JSON persistence).
