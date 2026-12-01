# Source Coverage Matrix — Classes 23–27

This document verifies 100% coverage of all topics from the 5 source note files in `video-notes/` and documents any adjustments made to ensure every Python example is standalone and runnable.

## Coverage Matrix

| Source Note | Source Section / Topic | Course Chapter | Video Scene(s) | Verified Example File |
| :--- | :--- | :--- | :--- | :--- |
| `Class-23-Nov-2026.txt` | 1. Intro to Data Structures & Strings (quotes) | Chapter 1 | Scene 01, 02 | `01_strings_basics.py` |
| `Class-23-Nov-2026.txt` | 2A–E. `+`, `*`, Indexing, Slicing, Immutability, Iterability | Chapter 1 | Scene 02 | `01_strings_basics.py` |
| `Class-23-Nov-2026.txt` | 3. Practice Problem: Palindrome Check | Chapter 1 | Scene 04 | `03_palindrome_check.py` |
| `Class-23-Nov-2026.txt` | 4. String Methods (`upper`..`isupper`, `dir(str)`) | Chapter 1 | Scene 03 | `02_string_methods.py` |
| `Class-23-Nov-2026.txt` | 5. In-Class Exercise: Aadhaar Number Validation | Chapter 1 | Scene 04 | `04_aadhaar_validation.py` |
| `Class-24-Nov-2026.md` | 1–3. Lists Intro, Properties, `.append()` | Chapter 2 | Scene 05 | `05_lists_basics.py` |
| `Class-24-Nov-2026.md` | 4. Problems 1–6 (Sum, Even/Odd, Max/Min, 2nd Max, Unique, Common) | Chapter 2 | Scene 06 | `06_list_exercises.py` |
| `Class-25-Nov-2026.md` | 1. Recap & Homework (Max-length string) | Chapter 3 | Scene 06 | `07_homework_max_length_string.py` |
| `Class-25-Nov-2026.md` | 2–3. List Methods & Aggregation (`sum`, `min`, `max`) | Chapter 3 | Scene 07 | `08_list_methods_aggregation.py` |
| `Class-25-Nov-2026.md` | 4. Loop Output-Prediction Quizzes (6 takeaways) | Chapter 3 | Scene 08 | `09_loop_output_quizzes.py` |
| `Class-25-Nov-2026.md` | 5. Introduction to Dictionaries (`dict`) | Chapter 3 | Scene 09 | `10_dictionaries_basics.py` |
| `Class-26-Nov-2026.md` | 1. Dictionary `.pop()` Method | Chapter 4 | Scene 09 | `11_dict_pop_and_tuples.py` |
| `Class-26-Nov-2026.md` | 2. Tuples (properties, `(5,)`, methods, packing/unpacking) | Chapter 4 | Scene 10 | `11_dict_pop_and_tuples.py` |
| `Class-26-Nov-2026.md` | 3. Sets (`set()` vs `{}`, methods, 4 set operations) | Chapter 4 | Scene 11 | `12_sets_and_operations.py` |
| `Class-26-Nov-2026.md` | 4. Mini-Project: Menu-Driven Product Manager | Chapter 4 | Scene 12 | `13_product_manager.py` |
| `Class-27-Nov-2026.md` | 1–4. Built-in Modules (`math`, `time`, `random`) | Chapter 5 | Scene 13 | `14_builtin_modules.py` |
| `Class-27-Nov-2026.md` | 5. Mini-Project: Rock, Paper, Scissors (3-Round Game) | Chapter 5 | Scene 14 | `15_rock_paper_scissors.py` |

## Formatting, Indentation & Runnability Fixes

1. **Interactive `input()` scripts (`04_aadhaar_validation.py`, `13_product_manager.py`, `15_rock_paper_scissors.py`):** Preserved full interactive `input()` behavior when `sys.stdin.isatty()` is `True`, and added deterministic non-TTY demo inputs so automated verification runs cleanly without blocking or raising `EOFError`.
2. **Error demonstrations (`01_strings_basics.py`, `09_loop_output_quizzes.py`, `11_dict_pop_and_tuples.py`, `12_sets_and_operations.py`):** Wrapped intentional `TypeError` / `NameError` demonstrations in `try ... except` blocks so the scripts display the exact Python error message while continuing to run to completion.
3. **Infinite-loop quiz (`09_loop_output_quizzes.py`):** Added a 5-step safety guard on the "append while iterating" example so it proves the infinite-growth behavior without hanging execution.
4. **`time.sleep()` duration (`14_builtin_modules.py`):** Used `time.sleep(0.1)` in the automated script with a clear comment noting the instructor's `time.sleep(3)` example so verification completes in under a second.
5. **Problem 6 (`06_list_exercises.py`):** Added `and item not in common` when finding common values between two lists so duplicate common elements are not repeated in the output.
