# Build a Word Frequency Counter in Blood

The code for the post [Build a Word Frequency Counter in Blood](https://blog.petehouston.com/posts/blood-word-frequency-counter). It belongs to the series [Learn Blood Programming for Beginners](https://blog.petehouston.com/series/learn-blood-programming-for-beginners) on [my blog](https://blog.petehouston.com).

Build a command line tool in Blood that counts the words in text files, with maps, sorting, options, a bar chart, and several files in parallel.

> [!WARNING]
> Blood is early pre-alpha and will change a lot, with no backward compatibility before 1.0. The ownership checker has known gaps. The cryptography and TLS are unaudited. Do not use them in production.

## Get the code

```bash
git clone https://github.com/petehouston/learn-blood-programming-for-beginners.git
cd learn-blood-programming-for-beginners/45-blood-word-frequency-counter
```

You need Blood 0.0.25. If you don't have it yet, see [How to Install Blood and Run Your First Program](https://blog.petehouston.com/posts/install-blood-first-program). A newer version may need small changes in the code.

## Run the examples

### Count the words of a story

Folder: [`words`](words)

```bash
cd words
blood run -- --top 5 story.txt
cd ..
```

Output:

```text
the   ############################## 7
and   ##################### 5
cake  ################# 4
tea   ################# 4
had   ############ 3
```

### Leave out short words

Folder: [`words`](words)

```bash
cd words
blood run -- --min 4 --top 4 story.txt
cd ..
```

Output:

```text
cake    ############################## 4
bird    ############### 2
wanted  ############### 2
don't   ####### 1
```

### Run the tests

Folder: [`words`](words)

```bash
cd words
blood test
cd ..
```

Output:

```text
ok listed=0 picked=4 executed=4 passed=4 failed=0 skipped=0 refused=0
```

## Read the post

[Build a Word Frequency Counter in Blood](https://blog.petehouston.com/posts/blood-word-frequency-counter) explains each example step by step.

- Previous: [How to Build a Number Guessing Game in Blood](../44-blood-number-guessing-game)
- Next: [Build a To Do App for the Terminal in Blood](../46-blood-todo-app)
- All posts: [Learn Blood Programming for Beginners](../README.md)
