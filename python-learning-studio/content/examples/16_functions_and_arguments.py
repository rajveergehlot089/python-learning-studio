"""Scene 15: Python Functions, Return Values & 5 Argument Types (Class 28-Nov-2026)."""


def greet():
    print("Hello")


greet()


def get_info():
    return "Aman", 20, "Jaipur"


info = get_info()
print("Returned tuple:", info)


def user_details(name, gmail="Not found"):
    print(f"Name: {name} | Gmail: {gmail}")


user_details("Adnan", "adnan@gmail.com")
user_details("Rahul")
user_details(gmail="mohit@gmail.com", name="Mohit")


def collect_items(*data):
    print("Args tuple:", data)


collect_items("Aman", 20, "Jaipur")


def build_profile(**data):
    print("Kwargs dict:", data)


build_profile(name="Mohit", gmail="mohit@gmail.com", age=22)
