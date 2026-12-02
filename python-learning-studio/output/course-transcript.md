# Python Learning Studio — Complete Python Masterclass (Classes 23 Nov – 01 Dec 2026)

- **Voice:** `en-IN-PrabhatNeural` (rate `-4%`)
- **Total Scenes:** 19
- **Total Audio Runtime:** 1977.74s (32.96 min)
- **Total Video Timeline (with 1.2s scene padding):** 2000.80s (33.35 min)

---

## Scene 01: Cinematic Introduction
*Classes 23–27 Overview | Start: `00:00:00.000` | Audio Duration: `121.680s` | Frames: `3687`*

Namaste and welcome to Python Learning Studio! In our WSB-215 Cohort-09 journey, we have already mastered variables, conditions, loops, and nested loop patterns. Today, we take a massive leap forward into the heart of Python programming: Data Structures and Built-in Modules. Over the next five chapters, we are going to cover everything from Class 23 through Class 27 in a crystal-clear, beginner-first way. Think of data structures as different types of containers in a kitchen or a warehouse. You wouldn't store water in a paper bag, and you wouldn't store a single phone number the same way you store an entire catalog of products. That is why Python gives us five core data structures: Strings for text, Lists for ordered and changeable collections, Dictionaries for labeled key-value records, Tuples for locked and unchangeable data, and Sets for unique collections without duplicates. By the end of this masterclass, you won't just memorize syntax — you will solve classic coding problems like Palindrome checks, Aadhaar number validation, finding the second-largest number in a list, and predicting tricky loop outputs. Even better, we will build two complete command-line mini-projects together: a Menu-Driven Product Manager using a list of dictionaries, and a three-round Rock-Paper-Scissors game powered by Python's random module. Every single line of code we show is verified in Python 3, and we will highlight the exact mistakes beginners make in interviews and real projects. Grab a notebook, keep your focus sharp, and let's dive right into Chapter 1: Python Strings!

```python
# 5 Core Data Structures in Python
text = "hello"                 # str
items = [10, 20, "hi", True]   # list
user = {"name": "Rahul"}       # dict
coords = (26.9, 75.8)          # tuple
unique_ids = {101, 102, 103}   # set
```

**Key Takeaways:**
- Python has 5 core data structures: str, list, dict, tuple, set.
- Each structure solves a specific real-world storage problem.
- Includes 2 full CLI mini-projects: Product Manager & Rock-Paper-Scissors.

**Common Mistake:** Trying to use one data structure (like a list) for every problem instead of choosing the right tool for the job.

---

## Scene 02: Python Strings
*Class 23-Nov-2026 | Start: `00:02:02.900` | Audio Duration: `124.752s` | Frames: `3779`*

Let's start with Strings in Class 23. A string is simply a sequence of characters stored in a fixed order — imagine a row of letter tiles glued onto a wooden board. In Python, you can define a string using single quotes, double quotes, or triple quotes. You can also use two operators directly on strings: the plus operator for concatenation, which joins two strings together, and the star operator for multiplication, so 'hi' times 3 gives 'hihihi'. Because strings are ordered, every character has a fixed index. Positive indexing starts at 0 from the left, so in 'hello', word[0] is 'h' and word[2] is 'l'. Negative indexing starts at -1 from the right, so word[-1] gives 'o' and word[-2] gives 'l'. Need a piece of a string? That's called slicing, and it uses word[start:end:step], working just like range(). Remember, start is inclusive, but end is always exclusive — so word[0:4] gives indices 0, 1, 2, and 3, which is 'hell', and word[0:5:2] skips every second character to give 'hlo'. Now here is a golden rule: strings are immutable. Once created, those letter tiles are glued down. If you try word[0] = 'x', Python immediately throws a TypeError saying 'str' object does not support item assignment. Finally, strings are iterable. You can check their length with len(word), loop with an index using range(len(word)), or loop directly over characters with 'for ch in word'.

```python
word = "hello"
print(word[0], word[-1])
print(word[0:4])
print(word[0:5:2])
print("hi" * 3)
```

**Key Takeaways:**
- Positive indexing starts at 0; negative indexing starts at -1.
- Slicing [start:end:step] has an exclusive end index.
- Strings are immutable: item assignment raises TypeError.

**Common Mistake:** Expecting word[0:4] to include index 4, or trying to change a character in place with word[0] = 'H'.

---

## Scene 03: String Methods
*Class 23-Nov-2026 | Start: `00:04:08.867` | Audio Duration: `109.128s` | Frames: `3310`*

Now that we know strings are immutable, let's look at String Methods. Because a string cannot be changed in place, every string method returns a brand-new copy while leaving the original variable untouched. First, let's look at the five case conversion methods. .upper() turns everything into capital letters, .lower() turns everything lowercase, .title() capitalizes the first letter of every word, .capitalize() capitalizes only the very first letter of the whole string, and .swapcase() flips uppercase to lowercase and vice versa. Next, for cleaning and editing text, .strip() removes extra spaces from the beginning and the end of a string while keeping middle spaces intact — super useful when users accidentally type spaces in a form! And .replace(old, new) swaps out matching text. Need to search? .index(sub) returns the index of the first occurrence. Python also gives us validation methods that return True or False: .isalpha() checks if every character is a letter (notice that spaces make it False!), .isdigit() checks if every character is a digit, and .isupper() checks if all cased letters are uppercase. And here is a pro tip from class: you never need to memorize all 47 string methods. Just run dir(str) or dir(word) in Python, and it prints the entire list of available methods for you!

```python
sample = "python Programming"
print(sample.upper())
print(sample.title())
print("  hello  ".strip())
print("12345".isdigit())
print("Hello World".isalpha())
```

**Key Takeaways:**
- String methods return a new copy; the original string stays unchanged.
- .strip() removes leading/trailing spaces only.
- Use dir(str) to discover all string methods anytime.

**Common Mistake:** Thinking 'Hello World'.isalpha() is True — the space character is not an alphabet, so it returns False.

---

## Scene 04: Palindrome and Aadhaar Validation
*Class 23-Nov-2026 | Start: `00:05:59.200` | Audio Duration: `106.656s` | Frames: `3236`*

Let's put our string skills into action with two classic Class 23 problems! First, the Palindrome Check. A palindrome is a word like 'madam' or 'racecar' that reads the exact same forwards and backwards. How do we reverse a string using a loop? We start a backwards range loop at len(word) - 1, which is the last valid index, stop at -1 (exclusive, so index 0 is included), and step by -1. Inside the loop, we append each character word[i] to an empty string called final. After the loop finishes, we simply compare word == final. If they match, we print 'Yes, palindrome'; otherwise, 'Not a palindrome'. Second, let's build our Aadhaar Number Validator. In India, a valid Aadhaar number has three strict rules: first, it must be exactly 12 characters long, checked with len(aadhaar) == 12. Second, it must contain only digits, checked with aadhaar.isdigit(). Third, a real Aadhaar number never starts with '0' or '1', so we check aadhaar[0] not in ['0', '1']. Combining all three with 'and' gives us a clean, rock-solid validator. Notice how combining indexing, len(), .isdigit(), and the 'not in' operator solves a real-world validation problem in just three lines of Python!

```python
word = "madam"
final = ""
for i in range(len(word) - 1, -1, -1):
    final += word[i]
print("Yes, palindrome" if word == final else "Not a palindrome")

aadhaar = "234567890123"
print(len(aadhaar) == 12 and aadhaar.isdigit() and aadhaar[0] not in ["0", "1"])
```

**Key Takeaways:**
- Reverse a string with range(len(word) - 1, -1, -1).
- Aadhaar validation checks length 12, .isdigit(), and first digit not in ['0', '1'].
- The 'not in' operator cleanly checks membership.

**Common Mistake:** Using range(len(word), 0, -1) for palindrome reversal — that causes an IndexError on the first step and misses index 0.

---

## Scene 05: Python Lists
*Class 24-Nov-2026 | Start: `00:07:47.067` | Audio Duration: `98.232s` | Frames: `2983`*

Welcome to Class 24: Python Lists! If you have used JavaScript before, a Python list is similar to a JS array, though internally Python lists are super flexible and can hold mixed data types in the same variable — numbers, strings, and booleans together inside square brackets. Just watch out for one syntax detail: in Python, True and False are always capitalized! Think of a list like a row of numbered train cars. Just like strings, lists are ordered, so positive indexing starts at 0 and negative indexing starts at -1. Slicing works identically too: li[2:-1] starts at index 2 and stops right before the last element because -1 is exclusive. Now here is the big difference between strings and lists: lists are mutable! You can open any train car and replace its cargo directly, like li[2] = 'hello'. You can also add a new item to the end of the list using li.append('WSCube'), which works just like .push() in JavaScript. Finally, lists are iterable. You can loop directly over values with 'for v in li:', or loop with indices using 'for i in range(len(li)):' whenever you need both the position and the value.

```python
li = [10, 20, 30, "hello", True]
print(li[2:-1])
li[2] = "hello"
li.append("WSCube")
print(li)
```

**Key Takeaways:**
- Lists use [...] and can store mixed data types.
- Booleans in Python are capitalized: True and False.
- Lists are mutable: elements can be updated via index and added via .append().

**Common Mistake:** Writing lowercase true/false from JavaScript, or expecting li[2:-1] to include the last element.

---

## Scene 06: List Problem Solving
*Class 24-Nov-2026 & Homework | Start: `00:09:26.500` | Audio Duration: `115.512s` | Frames: `3502`*

In Class 24, we solved six essential list problems plus a homework challenge. Let's walk through the logic of each one. Problem 1: Sum of all elements — start with total = 0 and add each v in the loop. Problem 2: Separate even and odd numbers — check v % 2 == 0 and append to even_li or odd_li. Problem 3: Find maximum and minimum — initialize max_num = li[0] and update whenever v > max_num (and reverse for min_num). Problem 4: Find the Second Maximum — this is a favorite interview question! Whenever a new max_num is found, the old max_num becomes second_max. But what if the second-largest number appears AFTER the largest number, like 200 after 353? That is why we add an elif branch: 'elif v < max_num and v > second_max: second_max = v'. Problem 5: Remove duplicates — create an empty unique list and use 'if n not in unique: unique.append(n)'. Problem 6: Find common values between two lists — loop through list_a and check 'if item in list_b and item not in common:'. And finally, our Homework task: given a list of strings, find the string with the maximum length by comparing len(w) > len(longest). Mastering these seven patterns gives you the foundation for almost any list interview problem!

```python
li = [1, 2, 3, 87, 353, 200]
max_num = second_max = li[0]
for v in li:
    if v > max_num:
        second_max = max_num
        max_num = v
    elif v < max_num and v > second_max:
        second_max = v
print("Max:", max_num, "Second:", second_max)
```

**Key Takeaways:**
- Second Max requires an elif branch when the 2nd largest appears after the largest.
- Use 'not in' to filter out duplicates into a new list.
- Compare len(w) to find the longest string in a list.

**Common Mistake:** Omitting the elif branch in Second Maximum, which fails whenever the largest number is not at the end of the list.

---

## Scene 07: List Methods
*Class 25-Nov-2026 | Start: `00:11:23.233` | Audio Duration: `106.920s` | Frames: `3244`*

Moving to Class 25, let's explore Python's built-in List Methods and Aggregation Functions. First, adding elements: .append(val) adds a single item to the end — notice that if you pass a list like [40, 50] to .append(), it adds it as a nested list! If you want to add each item individually, use .extend([40, 50]). And to insert at a specific position, use .insert(index, val), which shifts existing items to the right. Next, removing elements: .remove(val) deletes the first occurrence of that value. .pop() removes and returns the last element, while .pop(index) removes and returns the item at that index. Need to wipe the list clean? .clear() empties it to []. For organizing data: .count(val) tells you how many times a value appears, .sort() sorts in ascending order in place, .sort(reverse=True) sorts descending, and .reverse() flips the current order in place. Finally, Python gives us three built-in aggregation functions — aggregation simply means reducing many values down to one summary value. Those are sum(li), min(li), and max(li). Remember, methods like .sort() and .reverse() modify the list directly and return None, so don't write li = li.sort()!

```python
li = [10, 20, 30]
li.extend([40, 50])
li.insert(1, 15)
li.remove(15)
popped = li.pop(1)
print("Popped:", popped, "List:", li)
print("Sum:", sum(li), "Max:", max(li))
```

**Key Takeaways:**
- append([40, 50]) nests the list; extend([40, 50]) flattens it into the list.
- pop() removes by index and returns the value; remove() deletes by value.
- sum(), min(), max() are built-in aggregation functions.

**Common Mistake:** Writing li = li.sort() — .sort() modifies the list in place and returns None, wiping out your variable!

---

## Scene 08: Loop Output Prediction
*Class 25-Nov-2026 | Start: `00:13:11.367` | Audio Duration: `102.600s` | Frames: `3114`*

In Class 25, we tested our understanding with six tricky output-prediction quizzes. Let's break down every single one so you never get caught in an exam or interview! Quiz 1: Calling x.upper() without reassigning it. Because strings are immutable, x remains unchanged in lowercase. Quiz 2: Appending to a list while looping over that same list with 'for item in x: x.append(item)'. Every iteration makes the list longer, so the loop never ends — an infinite loop! Quiz 3: 'while False:' — the condition is immediately False, so the loop body runs zero times. Quiz 4: 'while ... else:' — many learners think 'else' means 'if the loop never ran', but in Python, the else block runs once the while condition becomes False normally, as long as you didn't exit via break. Quiz 5: 'while i in x:' vs 'for i in x:' — a for loop automatically creates the variable i, whereas a while loop does not, so 'while i in x:' raises a NameError if i wasn't defined beforehand. Quiz 6: Slicing inside a while loop! If you check "while 'a' in x:" and slice from the front with x = x[1:], 'a' gets removed and the loop terminates. Knowing these six behaviors separates confident Python developers from beginners!

```python
x = "hello"
x.upper()
print("1:", x)

n = 1
while n <= 2:
    n += 1
else:
    print("4: while-else ran!")

s = "ab"
while "a" in s:
    s = s[1:]
print("6:", repr(s))
```

**Key Takeaways:**
- Calling .upper() without reassignment does not mutate the string.
- Appending to a list while iterating over it causes an infinite loop.
- while...else runs when the loop finishes normally without break.

**Common Mistake:** Assuming x.upper() modifies x in place, or forgetting that while i in x requires i to be defined first.

---

## Scene 09: Dictionaries
*Class 25 & Class 26-Nov-2026 | Start: `00:14:55.167` | Audio Duration: `99.504s` | Frames: `3022`*

Now let's talk about Dictionaries — Python's equivalent of JavaScript objects! Think of a dictionary as a row of labeled lockers inside curly braces {...}. Instead of accessing data by numeric position like 0 or 1, you store and fetch data using meaningful key-value pairs, such as 'name': 'Rahul' and 'phone': 9876543210. Remember to put quotes around string keys, though immutable values like True can also be keys. Here is an important interview question: when should you use a List versus a Dictionary? Use a List to store multiple records (like a list of 50 students), and use a Dictionary to store the details of a single entity (like one student's name, roll number, and age). Dictionaries are mutable: access a value with data['name'], update an existing key with data['name'] = 'Aman', or add a brand-new key with data['address'] = 'Jaipur'. When you loop with 'for k in data:', Python iterates over the keys, and you fetch each value with data[k]. Finally, from Class 26, how do you remove a key? Using data.pop(key). Watch out: unlike list.pop(), calling data.pop() with no arguments raises a TypeError because a dictionary needs to know which key to remove!

```python
data = {"name": "Rahul", "phone": 9876543210, True: "active"}
data["name"] = "Aman"
data["address"] = "Jaipur"
removed = data.pop("phone")
for k in data:
    print(k, "->", data[k])
```

**Key Takeaways:**
- Lists store multiple records; Dictionaries store details of a single entity.
- Dictionaries are mutable key-value pairs accessed via data[key].
- dict.pop(key) requires a key argument (unlike list.pop()).

**Common Mistake:** Calling data.pop() without passing a key name, which raises a TypeError.

---

## Scene 10: Tuples
*Class 26-Nov-2026 | Start: `00:16:35.900` | Audio Duration: `100.032s` | Frames: `3037`*

Welcome to Class 26, where we meet Tuples! Think of a tuple as a locked glass display case using parentheses (...). Like a list, a tuple is ordered, supports positive and negative indexing, can hold mixed data types, and works in a for loop. But unlike a list, a tuple is completely immutable — once created, you cannot change, add, or remove any item. Trying t[0] = 99 raises a TypeError. Why does Python have tuples if we already have lists? Because immutability makes data safe! When a Python function returns multiple values, it packs them into a tuple so they cannot be accidentally modified. Also, if a tuple contains only immutable items, it is hashable, meaning you can even use a tuple as a dictionary key! Because tuples cannot change, they only have two methods: .count(val) and .index(val). Now, watch out for the classic single-element tuple gotcha: writing (5) does NOT create a tuple — Python sees it as the integer 5 inside math parentheses! You must add a trailing comma: (5,) to get <class 'tuple'>. Finally, tuples support packing and unpacking (just like destructuring in JavaScript): a, b, c = (10, 20, 30).

```python
t = (5,)
print(type(t))

packed = (10, 20, 30)
a, b, c = packed
print("Unpacked:", a, b, c)
print("Count 20:", packed.count(20))
```

**Key Takeaways:**
- Tuples are ordered, immutable, heterogeneous, iterable, and hashable.
- Single-element tuples require a trailing comma: (5,).
- Tuples only have 2 methods: .count() and .index().

**Common Mistake:** Writing t = (5) without a comma and wondering why type(t) is int instead of tuple.

---

## Scene 11: Sets
*Class 26-Nov-2026 | Start: `00:18:17.133` | Audio Duration: `95.424s` | Frames: `2899`*

Next in Class 26 is the Set! Imagine a VIP guest list at an event: no person can be listed twice, and the order on the clipboard doesn't matter. In Python, a set uses curly braces {...} and automatically removes any duplicate values. Because sets are unordered, they do NOT support indexing — trying s[0] raises a TypeError. If you ever need index access, convert it to a list first with list(s). Also, adding or removing elements can unpredictably shift the display order. Here is a huge gotcha: how do you create an empty set? Never write {}, because Python reserves {} for an empty dictionary! Always write set() for an empty set. Sets give us handy methods like .add(val), .remove(val), and .clear(). Where sets truly shine is in the four mathematical set operations between two sets A and B. Union (A | B or A.union(B)) combines all unique elements from both sets. Intersection (A & B) keeps only elements common to both. Difference (A - B) keeps elements in A that are not in B. And Symmetric Difference (A ^ B) keeps elements in A or B, excluding the ones in both!

```python
print(type({}), type(set()))
A = {1, 2, 3, 4, 5}
B = {4, 5, 6, 7, 8}
print("Union:", A | B)
print("Intersection:", A & B)
print("Difference:", A - B)
print("Sym Diff:", A ^ B)
```

**Key Takeaways:**
- Sets store unique, unordered values with no indexing.
- Use set() for an empty set; {} creates an empty dict.
- Master the 4 operations: | (union), & (intersection), - (difference), ^ (symmetric difference).

**Common Mistake:** Using {} to initialize an empty set, which actually creates a dictionary and fails when you call .add().

---

## Scene 12: Product Manager Project
*Class 26-Nov-2026 | Start: `00:19:53.767` | Audio Duration: `100.464s` | Frames: `3050`*

Now let's combine Lists, Dictionaries, and Loops into our first real CLI Mini-Project from Class 26: a Menu-Driven Product Manager! Remember our interview rule: a List stores multiple records, and a Dictionary stores details of a single entity. So our database is simply li = [], where each item is a dictionary like {'name': name, 'price': price}. To keep the menu running until the user decides to quit, we wrap everything in a 'while True:' loop. Inside, we display four options. Option 1 (Add): ask for name and price, create the dictionary, and call li.append(data). Option 2 (View): loop with 'for i in range(len(li)):' and print each product using an f-string. Notice we print i + 1 as the serial number because humans count from 1, not 0! Option 3 (Remove): ask the user for the integer serial_number, validate that it's between 1 and len(li), and then remove it using li.pop(serial_number - 1). Why minus 1? Because serial number 1 lives at index 0! Option 4 (Exit): execute 'break' to exit the while True loop cleanly. And an else branch catches any invalid menu choice. Clean, practical, and 100% real-world!

```python
li = [{"name": "Laptop", "price": "55000"}, {"name": "Mouse", "price": "800"}]
for i in range(len(li)):
    print(f"{i + 1}. {li[i]['name']} - Rs. {li[i]['price']}")

serial_number = 1
removed = li.pop(serial_number - 1)
print("Removed:", removed["name"])
```

**Key Takeaways:**
- A list of dictionaries models real-world collections of records.
- while True + break powers menu-driven CLI applications.
- Convert 1-based user serial numbers to 0-based indices with serial_number - 1.

**Common Mistake:** Passing serial_number directly to li.pop(serial_number) without subtracting 1, removing the wrong item or causing IndexError.

---

## Scene 13: Built-in Modules
*Class 27-Nov-2026 | Start: `00:21:35.433` | Audio Duration: `128.592s` | Frames: `3894`*

Welcome to Class 27! Today we explore Python's Built-in Modules — pre-written toolboxes in the Standard Library that you can import directly without installing anything. You can import one module with 'import math' or multiple with 'import time, random', and remember you can always inspect any module with dir(module_name). First, the math module: math.sqrt(16) returns 4.0, math.pow(2, 3) returns 8.0, math.ceil(4.3) always rounds UP to 5, math.floor(4.3) always rounds DOWN to 4, math.fabs(-10) gives 10.0, math.factorial(5) gives 120, and math.pi gives pi. Second, the time module: time.time() gives the numeric epoch timestamp, time.ctime() gives a human-readable date string, time.sleep(secs) pauses execution for that many seconds, time.localtime() gives structured fields like .tm_year, and time.strptime('23-03-2026', '%d-%m-%Y') validates and parses a date string (raising an error if the format doesn't match). Third, the random module: random.randint(1, 100) picks a random integer where BOTH 1 and 100 are inclusive! random.random() gives a float in [0.0, 1.0), random.uniform(20, 100) gives a float in that range (combine with round(val, 2) for clean decimals), and random.choice(seq) picks one random element from a sequence.

```python
import math, time, random
random.seed(42)
print(math.ceil(4.3), math.floor(4.3), math.factorial(5))
print(random.randint(1, 100))
print(round(random.uniform(20, 100), 2))
print(random.choice(["A", "B", "C"]))
```

**Key Takeaways:**
- Standard library modules (math, time, random) need no external installation.
- random.randint(a, b) is inclusive of BOTH a and b.
- time.strptime() validates date strings against a format pattern.

**Common Mistake:** Assuming random.randint(1, 10) excludes 10 like range(1, 10) does — randint includes both endpoints.

---

## Scene 14: Rock-Paper-Scissors
*Class 27-Nov-2026 | Start: `00:23:45.233` | Audio Duration: `114.984s` | Frames: `3486`*

Now let's build our second mini-project from Class 27: a 3-round Rock, Paper, Scissors game against the computer! First, we set up two score variables: user_point = 0 and bot_point = 0. Next, we create a 3-round loop using 'for r in range(1, 4):' — remember 4 is exclusive, so this runs rounds 1, 2, and 3. Inside each round, we ask the user for their choice ('rock', 'paper', or 'scissor') using input(), and we generate the computer's move with bot_choice = random.choice(['rock', 'paper', 'scissor']). Now comes the round logic. First, check for a draw: if user_choice == bot_choice, print Draw and add zero points. Second, check the three ways the user can win using 'elif': (user == 'rock' and bot == 'scissor') or (user == 'scissor' and bot == 'paper') or (user == 'paper' and bot == 'rock'). If any of those are True, increment user_point += 1. Third, in the 'else' branch, the bot wins, so increment bot_point += 1. Once all 3 rounds finish, we print both scores and compare user_point vs bot_point to announce the final winner or a tie. Simple, fun, and a great demonstration of loops, conditionals, and random.choice!

```python
import random
random.seed(10)
user_point = bot_point = 0
for r in range(1, 4):
    u = ["rock", "paper", "scissor"][r - 1]
    b = random.choice(["rock", "paper", "scissor"])
    if u == b: pass
    elif (u == "rock" and b == "scissor") or (u == "scissor" and b == "paper") or (u == "paper" and b == "rock"):
        user_point += 1
    else:
        bot_point += 1
print(f"You: {user_point} | Bot: {bot_point}")
```

**Key Takeaways:**
- range(1, 4) runs exactly 3 rounds (1, 2, 3).
- random.choice() selects the bot's move from the options list.
- Separate draw, user-win, and else (bot-win) branches keep scoring clean.

**Common Mistake:** Using range(1, 3) which only runs 2 rounds, or spelling 'scissors' in one place and 'scissor' in another.

---

## Scene 15: Python Functions & 5 Argument Types
*Class 28-Nov-2026 | Start: `00:25:41.433` | Audio Duration: `104.064s` | Frames: `3158`*

Welcome to Class 28! Now that we can store data and use built-in modules, let's learn how to organize reusable code with Functions. Python has built-in functions like print(), input(), and int(), and user-defined functions that we create using the def keyword. One crucial difference from JavaScript: Python does NOT hoist functions — you must define a function before you call it, or you get a NameError. To send a result back, use the return keyword. Remember two things about return: it immediately exits the function so any code after it won't run, and returning multiple values like return 'Aman', 20, 'Jaipur' automatically packs them into a tuple. Next, let's master the five types of arguments in Python. First, Positional arguments match parameters strictly by order. Second, Default arguments like gmail='Not found' provide a fallback when the caller omits that value. Third, Keyword arguments let you pass values by name in any order, such as gmail='mohit@gmail.com', name='Mohit'. Fourth, Arbitrary positional arguments use a single star, *data, to collect any number of values into a tuple. Fifth, Arbitrary keyword arguments use double stars, **data, to collect key-value pairs directly into a dictionary!

```python
def user_details(name, gmail="Not found"):
    return name, gmail

print(user_details("Adnan", "a@gmail.com"))
print(user_details("Rahul"))
print(user_details(gmail="m@gmail.com", name="Mohit"))

def pack(*args, **kwargs):
    print("Tuple:", args, "| Dict:", kwargs)

pack(10, 20, role="admin")
```

**Key Takeaways:**
- Define functions with def before calling them (no hoisting in Python).
- return exits the function immediately and packs multiple values into a tuple.
- *args collects extra positional values as a tuple; **kwargs collects keyword pairs as a dict.

**Common Mistake:** Calling a function above its def block (NameError), or forgetting that **kwargs requires keyword=value pairs.

---

## Scene 16: Advanced Functions: lambda, map, filter & zip
*Class 28-Nov-2026 | Start: `00:27:26.700` | Audio Duration: `77.400s` | Frames: `2359`*

In the second half of Class 28, we explored four powerful functional tools: lambda, map, filter, and zip. First, a lambda function is a compact, single-line anonymous function written as lambda x, y: x + y — perfect for quick operations without writing a full def block. Second, map(func, iterable) applies a function to every element of a list, tuple, or string. Just like in JavaScript, it transforms each item, but in Python, map() returns a lazy map object, so we wrap it in list() or tuple() to see the results. Third, filter(func, iterable) tests each element against a True/False condition and keeps only the elements that pass — again wrapped in list(). Fourth, zip(iter1, iter2) pairs elements from two iterables side by side into tuples, like zipping student names with their scores. Together with our 7-option function-based Product Manager assignment, these four tools make your Python code concise and expressive!

```python
add = lambda x, y: x + y
print("Lambda:", add(10, 20))

nums = [1, 2, 3, 4, 5]
print("Map:", list(map(lambda n: n * 2, nums)))
print("Filter:", list(filter(lambda n: n % 2 == 0, nums)))

names = ["Aman", "Mohit"]
scores = [85, 92]
print("Zip:", list(zip(names, scores)))
```

**Key Takeaways:**
- lambda creates a one-line inline function without def.
- map() transforms every element; filter() keeps elements where the condition is True.
- Wrap map(), filter(), and zip() in list() to materialize the result.

**Common Mistake:** Printing map(...) or filter(...) directly and seeing a memory object instead of wrapping it with list().

---

## Scene 17: Exception Handling & File/JSON Handling
*Class 30-Nov-2026 | Start: `00:28:45.333` | Audio Duration: `89.784s` | Frames: `2730`*

Welcome to Class 30! Today we tackle two pillars of real-world software: Exception Handling and File Handling. Normally, when Python hits a runtime error like converting 'abc' with int() or dividing by zero, the whole program crashes. Using try and except — Python's version of try/catch — we catch errors gracefully. We can catch specific errors like ValueError and ZeroDivisionError, or catch any runtime error with 'except Exception as e:' to inspect the message. Remember, SyntaxError cannot be caught at runtime! Next, File Handling lets our scripts create, read, and update files on disk using open(path, mode) and close(). Use 'w' mode to write (it creates the file or overwrites existing content), 'a' mode to append to the end, and 'r' mode to read. Even better, use 'with open(...) as file:' so Python closes the file automatically! And when storing structured data like our product list, import the json module: json.dump(data, file, indent=4) saves formatted JSON, and json.load(file) reads it right back into Python lists and dictionaries.

```python
try:
    num = int("abc")
    print(10 / num)
except ValueError:
    print("Invalid integer!")
except ZeroDivisionError:
    print("Cannot divide by zero!")

import json
data = [{"name": "Aman", "age": 20}]
text = json.dumps(data, indent=2)
print(json.loads(text))
```

**Key Takeaways:**
- try / except prevents runtime crashes from ValueError, ZeroDivisionError, or FileNotFoundError.
- 'w' overwrites, 'a' appends, and 'r' reads; 'with open()' auto-closes files.
- json.dump() writes structured Python data; json.load() reads it back.

**Common Mistake:** Opening an existing file in 'w' mode expecting to add lines — 'w' erases the old content; use 'a' to append.

---

## Scene 18: Persistent JSON & OOPs Fundamentals
*Class 01-Dec-2026 | Start: `00:30:16.333` | Audio Duration: `93.912s` | Frames: `2854`*

Welcome to Class 1st December! We begin by upgrading our Product Manager with persistent JSON storage using two clean functions: load_data() wraps json.load() inside try/except so if data.json doesn't exist yet, it safely returns an empty list [], and save_data(data) writes the updated list back using json.dump(data, file, indent=4). Then we enter one of the most important topics in all of software engineering: Object-Oriented Programming, or OOPs! As projects grow to manage Customers, Products, and Orders, keeping flat functions in one file gets messy. OOPs solves this by grouping related data and behavior inside a Class — a blueprint or template created with the class keyword. In fact, Python's int, float, bool, and str are all built-in classes! When we create obj = Car(), obj is an Object (an instance of the Car class). Inside a class, variables are called Attributes, and functions are called Methods. Every instance method must take 'self' as its first parameter — self represents the current instance, letting you access self.name or call self.greet() cleanly!

```python
class Car:
    name = "Swift"

    def greet(self):
        print("Hello from Car!")

    def show(self):
        self.greet()
        print("Car name:", self.name)

obj = Car()
obj.show()
```

**Key Takeaways:**
- load_data() + save_data() with try/except makes JSON storage crash-proof.
- A Class is a blueprint; an Object (obj = Car()) is a concrete instance.
- Every class method must accept self as its first parameter to access attributes and methods.

**Common Mistake:** Forgetting self in def show(self): — calling obj.show() then raises TypeError: takes 0 positional arguments but 1 was given.

---

## Scene 19: Final Recap & Course Completion
*Classes 23 Nov – 01 Dec Recap | Start: `00:31:51.467` | Audio Duration: `88.104s` | Frames: `2680`*

Congratulations! You have completed all eight classes of Module 13 — from Python Data Structures all the way to OOPs! Let's do a quick mental checklist of everything you now command. Strings are ordered and immutable; Lists are ordered and mutable with methods like append, extend, pop, and sort. Dictionaries store key-value pairs; Tuples lock ordered data; Sets enforce unique values with union, intersection, difference, and symmetric difference. Built-in modules math, time, and random power real logic like our 3-round Rock-Paper-Scissors game. Functions with def, return, *args, **kwargs, plus lambda, map, filter, and zip make your code modular and expressive. Exception handling with try/except and File/JSON handling with open(), json.load(), and json.dump() keep your apps crash-proof and persistent. And OOPs classes, objects, attributes, methods, and self prepare you for building scalable real-world applications. Head over to the interactive visualizers, Python playground, and Final Revision Test on the website to lock in your mastery!

```python
# 8-Class Mastery Summary
s = "madam"              # str: ordered, immutable
li = [1, 2, 3]           # list: ordered, mutable
d = {"a": 1}             # dict: key-value, mutable
t = (5,)                 # tuple: ordered, immutable
st = set()               # set: unique, unordered
fn = lambda x: x * 2     # functions & lambdas
class App: pass          # OOPs blueprint
```

**Key Takeaways:**
- Mastered all 5 core data structures + math, time, random modules.
- Mastered functions (*args/**kwargs/lambda/map/filter/zip) and try/except.
- Mastered Text/JSON file persistence and OOPs (class, object, self).

**Common Mistake:** Confusing {} (empty dict) with set() (empty set), or forgetting self in a class method.

---
