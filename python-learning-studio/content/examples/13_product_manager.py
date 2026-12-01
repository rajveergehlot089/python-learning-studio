"""
Class 26-Nov-2026 — Mini-Project: Menu-Driven Product Manager (List of Dictionaries)
Interactive when run in a terminal; runs a scripted demo when stdin is not a TTY.
"""

import sys


def run_product_manager(demo_inputs=None):
    li = []
    idx = 0

    def ask(prompt):
        nonlocal idx
        if demo_inputs is not None:
            val = demo_inputs[idx]
            idx += 1
            print(f"{prompt}{val}")
            return val
        return input(prompt)

    while True:
        print("\n--- Product Manager ---")
        print("1. Add Product")
        print("2. View Products")
        print("3. Remove Product")
        print("4. Exit")

        choice = ask("Enter your choice (1-4): ").strip()

        if choice == "1":
            name = ask("Enter product name: ").strip()
            price = ask("Enter product price: ").strip()
            data = {"name": name, "price": price}
            li.append(data)
            print(f"Added '{name}' successfully.")
        elif choice == "2":
            if len(li) == 0:
                print("No products available.")
            else:
                print("\nProduct List:")
                for i in range(len(li)):
                    print(f"  {i + 1}. {li[i]['name']} - Rs. {li[i]['price']}")
        elif choice == "3":
            if len(li) == 0:
                print("No products to remove.")
            else:
                serial_number = int(ask("Enter serial number to remove: ").strip())
                if 1 <= serial_number <= len(li):
                    removed = li.pop(serial_number - 1)
                    print(f"Removed '{removed['name']}'.")
                else:
                    print("Invalid serial number.")
        elif choice == "4":
            print("Exiting Product Manager. Goodbye!")
            break
        else:
            print("Invalid choice. Please select 1-4.")


if __name__ == "__main__":
    if sys.stdin.isatty():
        run_product_manager()
    else:
        scripted = [
            "1", "Laptop", "55000",
            "1", "Mouse", "800",
            "2",
            "3", "1",
            "2",
            "4",
        ]
        run_product_manager(demo_inputs=scripted)
