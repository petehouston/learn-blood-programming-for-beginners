# How to Read Command Line Arguments in Blood

The code for the post [How to Read Command Line Arguments in Blood](https://blog.petehouston.com/posts/blood-command-line-arguments). It belongs to the series [Learn Blood Programming for Beginners](https://blog.petehouston.com/series/learn-blood-programming-for-beginners) on [my blog](https://blog.petehouston.com).

Read arguments and options in a Blood program, get help texts and error messages from a derived parser, add subcommands, and return exit codes.

> [!WARNING]
> Blood is early pre-alpha and will change a lot, with no backward compatibility before 1.0. The ownership checker has known gaps. The cryptography and TLS are unaudited. Do not use them in production.

## Get the code

```bash
git clone https://github.com/petehouston/learn-blood-programming-for-beginners.git
cd learn-blood-programming-for-beginners/36-blood-command-line-arguments
```

You need Blood 0.0.25. If you don't have it yet, see [How to Install Blood and Run Your First Program](https://blog.petehouston.com/posts/install-blood-first-program). A newer version may need small changes in the code.

## Run the examples

### Print the arguments

File: [`01-raw.blood`](01-raw.blood)

```bash
blood run 01-raw.blood -- photos "my trip" --size 3
```

Output:

```text
4 arguments
- photos
- my trip
- --size
- 3
```

### Greet with options

File: [`02-derive.blood`](02-derive.blood)

```bash
blood run 02-derive.blood -- -n 2 Ana --loud
```

Output:

```text
HELLO, ANA
HELLO, ANA
```

### The help text

File: [`03-help.blood`](03-help.blood)

```bash
blood run 03-help.blood -- --help
```

Output:

```text
Greet people in the terminal

Usage: greet [OPTIONS] [NAMES]...

Arguments:
  [NAMES]...  Who to greet

Options:
  -n, --count <COUNT>  How many times [default: 1]
  -l, --loud           Use capital letters
  -h, --help           Print help
  -V, --version        Print version
```

### A wrong option

File: [`04-typo.blood`](04-typo.blood)

```bash
blood run 04-typo.blood -- --cout 2 Ana
```

Output:

```text
error: unexpected argument '--cout' found

  tip: a similar argument exists: '--count'

Usage: greet [OPTIONS] [NAMES]...

For more information, try '--help'.
```

### Check if files exist

File: [`05-exit-code.blood`](05-exit-code.blood)

```bash
blood run 05-exit-code.blood -- notes.txt
```

Output:

```text
notes.txt is missing
```

### A tool with commands

File: [`06-subcommands.blood`](06-subcommands.blood)

```bash
blood run 06-subcommands.blood -- add "buy milk"
```

Output:

```text
adding 'buy milk'
```

### Help with commands

File: [`07-sub-help.blood`](07-sub-help.blood)

```bash
blood run 07-sub-help.blood -- --help
```

Output:

```text
Keep a list of tasks

Usage: todo <COMMAND>

Commands:
  add   Add a task
  list  Show the tasks
  done  Finish a task

Options:
  -h, --help  Print help
```

## Read the post

[How to Read Command Line Arguments in Blood](https://blog.petehouston.com/posts/blood-command-line-arguments) explains each example step by step.

- Previous: [How to Read and Write Files in Blood](../35-blood-read-write-files)
- Next: [How to Read and Write JSON in Blood](../37-blood-json)
- All posts: [Learn Blood Programming for Beginners](../README.md)
