"""Scene 16: Advanced Functions — lambda, map, filter, zip (Class 28-Nov-2026)."""

add = lambda x, y: x + y
print("Lambda sum:", add(10, 20))

nums = [1, 2, 3, 4, 5]
doubled = list(map(lambda n: n * 2, nums))
print("Map doubled:", doubled)

evens = list(filter(lambda n: n % 2 == 0, nums))
print("Filter evens:", evens)

names = ["Aman", "Mohit", "Adnan"]
scores = [85, 92, 78]
paired = list(zip(names, scores))
print("Zipped pairs:", paired)
