import rawCourseData from './course-data.json';
import rawScenesData from './scenes.json';
import type { CourseData, PlaygroundExample, ScenesData, VisualizerId } from '../types/course';

export const courseData: CourseData = rawCourseData as CourseData;
export const scenesData: ScenesData = rawScenesData as ScenesData;

export const CHAPTER_VISUALIZERS: Record<string, { id: VisualizerId; label: string }[]> = {
  'chapter-1': [{ id: 'strings', label: 'Strings & Slicing Lab' }],
  'chapter-2': [{ id: 'lists', label: 'Lists & Operations Lab' }],
  'chapter-3': [
    { id: 'lists', label: 'List Methods Lab' },
    { id: 'dictionaries', label: 'Dictionaries Locker Lab' },
  ],
  'chapter-4': [
    { id: 'tuples', label: 'Tuples & Unpacking Lab' },
    { id: 'sets', label: 'Sets Venn Diagram Lab' },
    { id: 'product-manager', label: 'Product Manager CLI Sim' },
  ],
  'chapter-5': [
    { id: 'modules', label: 'math / time / random Lab' },
    { id: 'rps', label: 'Rock-Paper-Scissors Arena' },
  ],
  'chapter-6': [{ id: 'functions', label: 'Functions & Lambdas Lab' }],
  'chapter-7': [{ id: 'files-exceptions', label: 'Exceptions & File Modes Lab' }],
  'chapter-8': [
    { id: 'product-manager', label: 'Product Manager CLI Sim' },
    { id: 'oops', label: 'OOPs Class & Object Lab' },
  ],
};

export const PLAYGROUND_EXAMPLES: PlaygroundExample[] = scenesData.scenes.map((scene) => {
  if (scene.number === 12) {
    return {
      id: scene.id,
      number: scene.number,
      title: `${scene.number}. ${scene.title} (Interactive CLI)`,
      classRef: scene.classRef,
      code: `# Menu-Driven Product Manager (Class 26 Mini-Project)
li = [{"name": "Laptop", "price": "55000"}, {"name": "Mouse", "price": "800"}]

while True:
    print("\\n1. Add Product  2. View Products  3. Remove Product  4. Exit")
    choice = input("Enter choice (1-4): ")
    if choice == "1":
        name = input("Product name: ")
        price = input("Product price: ")
        li.append({"name": name, "price": price})
        print(f"Added {name}!")
    elif choice == "2":
        for i in range(len(li)):
            print(f"{i + 1}. {li[i]['name']} - Rs. {li[i]['price']}")
    elif choice == "3":
        serial = int(input("Enter serial number to remove: "))
        if 1 <= serial <= len(li):
            removed = li.pop(serial - 1)
            print("Removed:", removed["name"])
        else:
            print("Invalid serial number")
    elif choice == "4":
        print("Goodbye!")
        break
    else:
        print("Invalid choice")`,
      expectedOutput: scene.expectedOutput,
      sampleInput: '2\n1\nKeyboard\n1500\n2\n3\n1\n2\n4',
    };
  }

  if (scene.number === 14) {
    return {
      id: scene.id,
      number: scene.number,
      title: `${scene.number}. ${scene.title} (Interactive 3-Round)`,
      classRef: scene.classRef,
      code: `import random

random.seed(10)
user_point = 0
bot_point = 0
choices = ["rock", "paper", "scissor"]

for r in range(1, 4):
    user_choice = input(f"Round {r} (rock/paper/scissor): ").strip().lower()
    bot_choice = random.choice(choices)
    print(f"Bot chose: {bot_choice}")
    if user_choice == bot_choice:
        print("Result: Draw")
    elif (
        (user_choice == "rock" and bot_choice == "scissor")
        or (user_choice == "scissor" and bot_choice == "paper")
        or (user_choice == "paper" and bot_choice == "rock")
    ):
        print("Result: You win this round!")
        user_point += 1
    else:
        print("Result: Bot wins this round!")
        bot_point += 1

print(f"\\nFinal Score -> You: {user_point} | Bot: {bot_point}")`,
      expectedOutput: scene.expectedOutput,
      sampleInput: 'rock\npaper\nscissor',
    };
  }

  return {
    id: scene.id,
    number: scene.number,
    title: `${scene.number}. ${scene.title}`,
    classRef: scene.classRef,
    code: scene.codeSnippet,
    expectedOutput: scene.expectedOutput,
  };
});
