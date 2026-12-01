"""
Class 25-Nov-2026 — Loop Output-Prediction Quizzes (All 6 Key Takeaways)
Demonstrates each quiz safely so the script terminates cleanly.
"""

# Quiz 1: String immutability with .upper() without reassigning
x1 = "hello"
x1.upper()
print("Quiz 1 (x1.upper() without reassign):", x1)  # Still 'hello'

# Quiz 2: Appending to a list while iterating over it (bounded demo of infinite loop)
x2 = [1, 2]
steps = 0
for item in x2:
    x2.append(item)
    steps += 1
    if steps >= 5:
        print("Quiz 2 (append while iterating - stopped at 5 steps):", x2, "... (would loop infinitely!)")
        break

# Quiz 3: while False never executes
count = 0
while False:
    count += 1
print("Quiz 3 (while False):", f"Loop body ran {count} times")

# Quiz 4: while ... else runs else when condition becomes False normally
n = 1
while n <= 3:
    print("  Quiz 4 loop n =", n)
    n += 1
else:
    print("Quiz 4 (while...else): else block executed normally!")

# Quiz 5: while i in x vs for i in x (NameError if i is undefined)
text = "abc"
print("Quiz 5 (for i in text):", end=" ")
for i in text:
    print(i, end=" ")
print()

try:
    del i  # Ensure 'i' is not defined
    while i in text:  # noqa: F821
        break
except NameError as err:
    print("Quiz 5 (while i in text without defining i):", err)

# Quiz 6: Slicing inside while loops: x[:-1] vs x[1:]
# Case A: x = 'ab', while 'a' in x: x = x[1:] -> removes 'a', terminates!
s_front = "ab"
while "a" in s_front:
    s_front = s_front[1:]
print("Quiz 6A (s_front = s_front[1:]):", repr(s_front), "(terminated)")

# Case B: x = 'ab', while 'a' in x: x = x[:-1] -> removes 'b', 'a' remains until empty!
# Wait: 'ab'[:-1] -> 'a', then 'a'[:-1] -> '', which terminates!
# Whereas if x = 'ba' and x = x[1:] -> 'a', then '' (terminates).
# If x = 'ab', x[:-1] becomes 'a', then ''. What if x = 'a' + ... or x isn't shortened past 'a'?
# Let's show both x[:-1] and x[1:] step-by-step on "abc":
s_end = "abc"
trace_end = []
while "a" in s_end:
    trace_end.append(s_end)
    s_end = s_end[:-1]
print("Quiz 6B (s_end = s_end[:-1] trace):", trace_end, "-> final:", repr(s_end))
