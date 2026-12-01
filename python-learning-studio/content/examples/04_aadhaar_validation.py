"""
Class 23-Nov-2026 — In-Class Exercise: Aadhaar Number Validation
Rules:
1. Exactly 12 characters long: len(aadhaar) == 12
2. Only digits: aadhaar.isdigit()
3. First digit must not be '0' or '1': aadhaar[0] not in ['0', '1']
"""

import sys


def validate_aadhaar(aadhaar):
    if len(aadhaar) == 12 and aadhaar.isdigit() and aadhaar[0] not in ["0", "1"]:
        return True, "Valid Aadhaar Number"
    return False, "Invalid Aadhaar Number"


if __name__ == "__main__":
    if sys.stdin.isatty():
        user_aadhaar = input("Enter your 12-digit Aadhaar number: ").strip()
        _, message = validate_aadhaar(user_aadhaar)
        print(message)
    else:
        test_cases = [
            "234567890123",  # Valid
            "012345678901",  # Starts with 0
            "123456789012",  # Starts with 1
            "23456789",      # Too short
            "23456789abcd",  # Contains letters
        ]
        for num in test_cases:
            _, message = validate_aadhaar(num)
            print(f"{num!r} -> {message}")
