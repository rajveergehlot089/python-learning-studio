"""Class 18-Nov-2026: Conditional Statements (if, elif, else, nested if, pass)."""

temp = 32.0
if temp >= 45:
    print("Hot")
elif temp >= 25:
    print("Moderate")
else:
    print("Cold")

marks = [82, 76, 90, 68, 84]
total = sum(marks)
pct = total / len(marks)
grade = "A" if pct >= 75 else "B" if pct >= 60 else "C"
print(f"Total: {total}, Percentage: {pct:.1f}%, Grade: {grade}")

url = "https://example.com"
print("Valid URL:", "http" in url and ".com" in url and " " not in url)
