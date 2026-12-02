"""Class 20-Nov-2026: while...else Login, Nested Loops & Star Patterns."""

attempts_inputs = ["0000", "1111", "1234"]
password = "1234"
attempts = 3
for entered in attempts_inputs:
    if entered == password:
        print("Login successfully")
        break
    attempts -= 1
    print("Incorrect! Remaining:", attempts)
else:
    print("Account disabled")

print("\nPyramid (4 rows):")
for r in range(1, 5):
    print(" " * (4 - r) + "*" * (2 * r - 1))

print("\nHollow Square (4x4):")
for r in range(1, 5):
    for c in range(1, 5):
        print("*" if r in (1, 4) or c in (1, 4) else " ", end=" ")
    print()
