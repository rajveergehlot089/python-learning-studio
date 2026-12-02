"""Scene 18: Persistent JSON Product Manager & OOPs Fundamentals (Class 01-Dec-2026)."""

import json
import tempfile
from pathlib import Path


def load_data(filepath):
    try:
        with open(filepath, "r", encoding="utf-8") as file:
            return json.load(file)
    except FileNotFoundError:
        return []


def save_data(filepath, data):
    with open(filepath, "w", encoding="utf-8") as file:
        json.dump(data, file, indent=4)


with tempfile.TemporaryDirectory() as tmp:
    db_file = Path(tmp) / "products.json"
    products = load_data(db_file)
    products.append({"name": "Keyboard", "price": 1500})
    save_data(db_file, products)
    print("Persisted JSON:", load_data(db_file))


class Car:
    name = "Swift"

    def greet(self):
        print("Hello from Car!")

    def show(self):
        self.greet()
        print("Car name:", self.name)


obj = Car()
print("Attribute:", obj.name)
obj.show()
