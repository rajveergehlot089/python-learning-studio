"""Class 19-Nov-2026: Loops (for, range, while), break/continue & Prime Check."""

print("Reverse 5..1:", list(range(5, 0, -1)))

fact = 1
c = 1
while c <= 5:
    fact *= c
    c += 1
print("Factorial 5:", fact)

num = 7
for d in range(2, num):
    if num % d == 0:
        print(num, "is not prime")
        break
else:
    print(num, "is prime")
