"""
Class 23-Nov-2026 — Instructor Example: Palindrome Check
Reverses a string using a backwards range loop and compares with the original.
"""


def check_palindrome(word):
    final = ""
    for i in range(len(word) - 1, -1, -1):
        final += word[i]

    if word == final:
        print(f"{word!r} -> Yes, palindrome")
    else:
        print(f"{word!r} -> Not a palindrome")


check_palindrome("madam")
check_palindrome("hello")
check_palindrome("racecar")
