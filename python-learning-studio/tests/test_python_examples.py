from __future__ import annotations

import subprocess
from pathlib import Path

import pytest

ROOT_DIR = Path(__file__).resolve().parent.parent
PYTHON_EXE = ROOT_DIR / ".venv" / "Scripts" / "python.exe"
EXAMPLES_DIR = ROOT_DIR / "content" / "examples"

EXAMPLE_CASES: list[tuple[str, list[str]]] = [
    (
        "01_strings_basics.py",
        ["Concatenation: Hello World", "Multiplication: hihihi", "word[0:4]: hell"],
    ),
    (
        "02_string_methods.py",
        ["upper(): PYTHON PROGRAMMING", "strip(): 'hello Python World'"],
    ),
    (
        "03_palindrome_check.py",
        ["'madam' -> Yes, palindrome", "'hello' -> Not a palindrome", "'racecar' -> Yes, palindrome"],
    ),
    (
        "04_aadhaar_validation.py",
        ["'234567890123' -> Valid Aadhaar Number", "'012345678901' -> Invalid Aadhaar Number"],
    ),
    (
        "05_lists_basics.py",
        ["Initial list: [10, 20, 30, 'hello', True]", "After append('WSCube'):"],
    ),
    (
        "06_list_exercises.py",
        [
            "Problem 1 - Sum: 100",
            "Problem 4 - Max: 353 | Second Max: 200",
            "Problem 6 - Common values: [30, 40]",
        ],
    ),
    (
        "07_homework_max_length_string.py",
        ["Longest string: javascript (length: 10)"],
    ),
    (
        "08_list_methods_aggregation.py",
        ["After extend([40, 50]): [10, 20, 30, 40, 50]", "After clear(): []"],
    ),
    (
        "09_loop_output_quizzes.py",
        ["Quiz 1 (x1.upper() without reassign): hello", "Quiz 4 (while...else): else block executed normally!"],
    ),
    (
        "10_dictionaries_basics.py",
        ["Name: Rahul", "After adding address: {'name': 'Aman'"],
    ),
    (
        "11_dict_pop_and_tuples.py",
        ["Popped age: 22", "type((5)): <class 'int'>", "type((5,)): <class 'tuple'>"],
    ),
    (
        "12_sets_and_operations.py",
        ["Unique set:", "type({}): <class 'dict'>", "type(set()): <class 'set'>"],
    ),
    (
        "13_product_manager.py",
        ["--- Product Manager ---", "Enter product name: Laptop"],
    ),
    (
        "14_builtin_modules.py",
        ["math.sqrt(16): 4.0", "math.factorial(5): 120", "math.pi: 3.14159"],
    ),
    (
        "15_rock_paper_scissors.py",
        ["--- Round 1 ---", "Bot chose:"],
    ),
    (
        "16_functions_and_arguments.py",
        ["Returned tuple: ('Aman', 20, 'Jaipur')", "Kwargs dict:"],
    ),
    (
        "17_advanced_functions.py",
        ["Lambda sum: 30", "Map doubled: [2, 4, 6, 8, 10]", "Filter evens: [2, 4]"],
    ),
    (
        "18_exceptions_and_files.py",
        ["ValueError:", "ZeroDivisionError:", "Loaded JSON:"],
    ),
    (
        "19_json_product_manager_and_oops.py",
        ["Persisted JSON:", "Hello from Car!", "Car name: Swift"],
    ),
]


def test_all_19_examples_present() -> None:
    files = sorted(p.name for p in EXAMPLES_DIR.glob("*.py"))
    assert len(files) == 19
    assert files == [name for name, _ in EXAMPLE_CASES]


@pytest.mark.parametrize(("filename", "expected_substrings"), EXAMPLE_CASES)
def test_python_example_execution(filename: str, expected_substrings: list[str]) -> None:
    script_path = EXAMPLES_DIR / filename
    assert script_path.exists(), f"Missing example script: {script_path}"
    assert PYTHON_EXE.exists(), f"Missing venv python: {PYTHON_EXE}"

    proc = subprocess.run(
        [str(PYTHON_EXE), str(script_path)],
        cwd=str(ROOT_DIR),
        input="",
        capture_output=True,
        text=True,
        timeout=20,
    )

    assert proc.returncode == 0, (
        f"{filename} exited with {proc.returncode}\n"
        f"STDOUT:\n{proc.stdout}\nSTDERR:\n{proc.stderr}"
    )
    for expected in expected_substrings:
        assert expected in proc.stdout, (
            f"Expected {expected!r} in stdout of {filename}.\nActual STDOUT:\n{proc.stdout}"
        )
