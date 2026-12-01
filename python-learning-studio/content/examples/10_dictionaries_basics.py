"""
Class 25-Nov-2026 — Introduction to Dictionaries (dict)
"""

data = {
    "name": "Rahul",
    "phone": 9876543210,
    True: "active",
}

# Access using square brackets
print("Name:", data["name"])
print("Status (True key):", data[True])

# Update an existing key (dictionaries are mutable)
data["name"] = "Aman"
print("After update:", data)

# Add a new key-value pair
data["address"] = "Jaipur"
print("After adding address:", data)

# Loop over a dictionary (iterates over keys)
print("Iterating over dictionary:")
for k in data:
    print(f"  {k} -> {data[k]}")
