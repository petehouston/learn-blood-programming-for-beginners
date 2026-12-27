# How to Build a Number Guessing Game in Blood

The code for the post [How to Build a Number Guessing Game in Blood](https://blog.petehouston.com/posts/blood-number-guessing-game). It belongs to the series [Learn Blood Programming for Beginners](https://blog.petehouston.com/series/learn-blood-programming-for-beginners) on [my blog](https://blog.petehouston.com).

Build a guessing game in Blood step by step, with a random number, checked input, hints, a list of best results in a file, and tests.

> [!WARNING]
> Blood is early pre-alpha and will change a lot, with no backward compatibility before 1.0. The ownership checker has known gaps. The cryptography and TLS are unaudited. Do not use them in production.

## Get the code

```bash
git clone https://github.com/petehouston/learn-blood-programming-for-beginners.git
cd learn-blood-programming-for-beginners/44-blood-number-guessing-game
```

You need Blood 0.0.25. If you don't have it yet, see [How to Install Blood and Run Your First Program](https://blog.petehouston.com/posts/install-blood-first-program). A newer version may need small changes in the code.

## Run the examples

### Play the game

Folder: [`guess`](guess)

```bash
cd guess
blood run
cd ..
```

### Run the tests

Folder: [`guess`](guess)

```bash
cd guess
blood test
cd ..
```

Output:

```text
ok listed=0 picked=6 executed=6 passed=6 failed=0 skipped=0 refused=0
```

## Read the post

[How to Build a Number Guessing Game in Blood](https://blog.petehouston.com/posts/blood-number-guessing-game) explains each example step by step.

- Previous: [Common Blood Errors and How to Fix Them](../43-common-blood-errors)
- Next: [Build a Word Frequency Counter in Blood](../45-blood-word-frequency-counter)
- All posts: [Learn Blood Programming for Beginners](../README.md)
