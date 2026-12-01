"""
Class 27-Nov-2026 — Mini-Project: Rock, Paper, Scissors (3-Round Game)
Interactive when run in a terminal; runs a deterministic 3-round demo when stdin is not a TTY.
"""

import random
import sys


def play_game(demo_choices=None):
    user_point = 0
    bot_point = 0
    options = ["rock", "paper", "scissor"]

    for r in range(1, 4):
        print(f"\n--- Round {r} ---")
        if demo_choices is not None:
            user_choice = demo_choices[r - 1]
            print(f"Enter your choice (rock/paper/scissor): {user_choice}")
        else:
            user_choice = input("Enter your choice (rock/paper/scissor): ").strip().lower()

        bot_choice = random.choice(options)
        print("Bot chose:", bot_choice)

        if user_choice == bot_choice:
            print("Result: Draw!")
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

    print("\n=== Final Score ===")
    print(f"You: {user_point} | Bot: {bot_point}")
    if user_point > bot_point:
        print("Winner: You won the match!")
    elif bot_point > user_point:
        print("Winner: Bot won the match!")
    else:
        print("Winner: It's a tie!")


if __name__ == "__main__":
    if sys.stdin.isatty():
        play_game()
    else:
        random.seed(10)
        play_game(demo_choices=["rock", "paper", "scissor"])
