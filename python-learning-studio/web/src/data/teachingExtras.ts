export interface ChapterTeachingExtra {
  analogyTitle: string;
  analogyText: string;
  hintFallback: string;
  quickRevision: string[];
}

export const CHAPTER_TEACHING_EXTRAS: Record<string, ChapterTeachingExtra> = {
  'ch-23': {
    analogyTitle: 'Relatable Analogy — Numbered Train Cars',
    analogyText:
      'Think of a Python string like a sealed train of lettered cars: each character sits in a numbered seat (0, 1, 2... from the front, or -1, -2... from the back). You can look through any window (indexing/slicing), but you cannot swap a passenger in place—you have to build a new train (immutability).',
    hintFallback: 'Remember: start index is inclusive, end index is exclusive, and string methods return a new string.',
    quickRevision: [
      'Strings are ordered and immutable sequences of characters.',
      'Positive indexing starts at 0; negative indexing starts at -1.',
      'Slicing syntax word[start:end:step] includes start and excludes end.',
      'Methods like .upper(), .strip(), and .replace() return a new copy.'
    ]
  },
  'ch-24': {
    analogyTitle: 'Relatable Analogy — Editable Shopping Cart',
    analogyText:
      'A Python list is like a shopping cart where you can drop any mix of items (numbers, text, booleans), check item #0 or the last item (-1), and swap or add items anytime because lists are mutable.',
    hintFallback: 'Initialize tracking variables like total = 0 or max_num = li[0] before the loop, then update inside.',
    quickRevision: [
      'Lists use square brackets [...] and can store mixed data types.',
      'Lists are ordered, indexable, sliceable, and mutable.',
      'Use .append(val) to add to the end and "not in" to filter duplicates.',
      'For second-maximum, handle both v > max_num and elif v < max_num and v > second_max.'
    ]
  },
  'ch-25': {
    analogyTitle: 'Relatable Analogy — Labeled Lockers vs Numbered Row',
    analogyText:
      'A list is a numbered row of lockers (great for multiple students), while a dictionary is a single locker with labeled compartments like "name" and "phone" (great for one student\'s details).',
    hintFallback: 'Remember: append() adds 1 item, extend() unpacks a list, and dict[key] accesses or updates a value.',
    quickRevision: [
      'append() adds one element; extend() adds all elements from another list; insert(i, v) shifts items right.',
      'remove(v) deletes by value; pop(i) removes and returns by index.',
      'Never append to the same list you are iterating over in a for loop.',
      'Dictionaries store key-value pairs inside {...} and iterate over keys by default.'
    ]
  },
  'ch-26': {
    analogyTitle: 'Relatable Analogy — Locked Display Case & Unique Guest List',
    analogyText:
      'A tuple is a locked glass display case—ordered and readable, but unchangeable. A set is a VIP guest list—every name appears only once, and there are no seat numbers (unordered).',
    hintFallback: 'Use (5,) for a 1-element tuple, set() for an empty set, and li.pop(serial_number - 1) for 1-based removal.',
    quickRevision: [
      'Tuples (...) are ordered and immutable; a 1-element tuple requires a trailing comma: (5,).',
      '{} creates an empty dictionary; use set() for an empty set.',
      'Sets support Union (|), Intersection (&), Difference (-), and Symmetric Difference (^).',
      'Menu-driven apps combine while True, a list of dictionaries, and break to exit.'
    ]
  },
  'ch-27': {
    analogyTitle: 'Relatable Analogy — Built-in Toolbox',
    analogyText:
      'Built-in modules (math, time, random) are ready-made toolboxes Python ships with—just import the toolbox and use its tools instead of building calculators or timers from scratch.',
    hintFallback: 'random.randint(a, b) is inclusive of both a and b; random.choice(seq) picks one item from a list.',
    quickRevision: [
      'Import standard library modules directly with import math, time, random.',
      'math provides sqrt, pow, ceil, floor, fabs, factorial, and pi.',
      'time provides time(), ctime(), sleep(), localtime(), and strptime().',
      'Rock-Paper-Scissors combines random.choice(), a 3-round for loop, and score counters.'
    ]
  }
};
