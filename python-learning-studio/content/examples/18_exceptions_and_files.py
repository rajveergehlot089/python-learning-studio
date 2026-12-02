"""Scene 17: Exception Handling & File/JSON Handling (Class 30-Nov-2026)."""

import json
import tempfile
from pathlib import Path

for raw in ["abc", "0", "5"]:
    try:
        num = int(raw)
        print(f"10 / {num} =", 10 / num)
    except ValueError:
        print(f"ValueError: '{raw}' is not an integer")
    except ZeroDivisionError:
        print("ZeroDivisionError: Cannot divide by zero")

with tempfile.TemporaryDirectory() as tmp:
    txt_path = Path(tmp) / "data.txt"
    with open(txt_path, "w", encoding="utf-8") as f:
        f.write("Welcome to the class\n")
    with open(txt_path, "a", encoding="utf-8") as f:
        f.write("Python File Handling\n")
    with open(txt_path, "r", encoding="utf-8") as f:
        print("Text file:\n" + f.read().strip())

    json_path = Path(tmp) / "student.json"
    students = [{"name": "Aman", "age": 20}]
    with open(json_path, "w", encoding="utf-8") as f:
        json.dump(students, f, indent=4)
    with open(json_path, "r", encoding="utf-8") as f:
        loaded = json.load(f)
        print("Loaded JSON:", loaded)
