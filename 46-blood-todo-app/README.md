# Build a To Do App for the Terminal in Blood

The code for the post [Build a To Do App for the Terminal in Blood](https://blog.petehouston.com/posts/blood-todo-app). It belongs to the series [Learn Blood Programming for Beginners](https://blog.petehouston.com/series/learn-blood-programming-for-beginners) on [my blog](https://blog.petehouston.com).

Build a to do list for the terminal in Blood, with commands, due dates, a JSON file that survives crashes, clear errors, and tests for every part.

> [!WARNING]
> Blood is early pre-alpha and will change a lot, with no backward compatibility before 1.0. The ownership checker has known gaps. The cryptography and TLS are unaudited. Do not use them in production.

## Get the code

```bash
git clone https://github.com/petehouston/learn-blood-programming-for-beginners.git
cd learn-blood-programming-for-beginners/46-blood-todo-app
```

You need Blood 0.0.25. If you don't have it yet, see [How to Install Blood and Run Your First Program](https://blog.petehouston.com/posts/install-blood-first-program). A newer version may need small changes in the code.

## Run the examples

### Build and use the tool

Folder: [`todo`](todo)

```bash
cd todo
blood build -o todo
./todo add "Bake a cake"
./todo add "Buy tea" --due 2027-01-05
./todo done 1
./todo list --all
cd ..
```

Output:

```text
ok: built todo.main -> todo
Added task 1.
Added task 2.
Done: Bake a cake
[ ] 2. Buy tea (due 2027-01-05)
[x] 1. Bake a cake
```

### Run the tests

Folder: [`todo`](todo)

```bash
cd todo
blood test
cd ..
```

Output:

```text
ok listed=0 picked=4 executed=4 passed=4 failed=0 skipped=0 refused=0
```

## Read the post

[Build a To Do App for the Terminal in Blood](https://blog.petehouston.com/posts/blood-todo-app) explains each example step by step.

- Previous: [Build a Word Frequency Counter in Blood](../45-blood-word-frequency-counter)
- Next: [How to Build a REST API in Blood](../47-blood-rest-api)
- All posts: [Learn Blood Programming for Beginners](../README.md)
