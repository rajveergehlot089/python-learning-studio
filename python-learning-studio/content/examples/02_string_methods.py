"""
Class 23-Nov-2026 — Python String Methods & dir(str)
Strings are immutable, so methods return a new copy without modifying the original.
"""

text = "  hello Python World  "
print("Original:", repr(text))

# Case conversion methods
sample = "python Programming"
print("upper():", sample.upper())
print("lower():", sample.lower())
print("title():", sample.title())
print("capitalize():", sample.capitalize())
print("swapcase():", sample.swapcase())
print("Original unchanged:", sample)

# Whitespace & Replacement
print("strip():", repr(text.strip()))
print("replace():", "hello world".replace("world", "Python"))

# Searching
word = "hello"
print("index('l'):", word.index("l"))  # First occurrence at index 2

# Validation / Check methods (return True or False)
print("'Hello'.isalpha():", "Hello".isalpha())
print("'Hello World'.isalpha():", "Hello World".isalpha())  # False due to space
print("'12345'.isdigit():", "12345".isdigit())
print("'123 45'.isdigit():", "123 45".isdigit())            # False due to space
print("'HELLO'.isupper():", "HELLO".isupper())
print("'Hello'.isupper():", "Hello".isupper())

# Discovering all string methods using dir(str)
public_methods = [m for m in dir(str) if not m.startswith("_")]
print("Total public str methods:", len(public_methods))
print("First 10 methods:", public_methods[:10])
