"""Class 17-Nov-2026: Arithmetic, Assignment, Relational, Logical & Membership Operators."""

print("Add:", 10 + 3, "Floor:", 20 // 3, "Mod:", 10 % 3, "Pow:", 2 ** 3)

num = 10
num += 5
print("After += 5:", num)

print("10 == '10':", 10 == "10", "| True == 1:", True == 1)
print("ord('a'):", ord("a"), "ord('Z'):", ord("Z"))

age, voter_id = 18, False
print("and:", age >= 18 and voter_id, "| or:", age >= 18 or voter_id)
print("in:", "e" in "Hello", "| case-sensitive 'O':", "O" in "Hello")
