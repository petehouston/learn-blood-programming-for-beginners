# How to Install Blood and Run Your First Program

The code for the post [How to Install Blood and Run Your First Program](https://blog.petehouston.com/posts/install-blood-first-program). It belongs to the series [Learn Blood Programming for Beginners](https://blog.petehouston.com/series/learn-blood-programming-for-beginners) on [my blog](https://blog.petehouston.com).

Install Blood on Linux or an Apple silicon Mac, create a project with blood new, run it, test it, and build a program that starts without Blood.

> [!WARNING]
> Blood is early pre-alpha and will change a lot, with no backward compatibility before 1.0. The ownership checker has known gaps. The cryptography and TLS are unaudited. Do not use them in production.

## Get the code

```bash
git clone https://github.com/petehouston/learn-blood-programming-for-beginners.git
cd learn-blood-programming-for-beginners/01-install-blood-first-program
```

You need Blood 0.0.25. If you don't have it yet, see [How to Install Blood and Run Your First Program](https://blog.petehouston.com/posts/install-blood-first-program). A newer version may need small changes in the code.

## Run the examples

### A single file

File: [`01-single-file.blood`](01-single-file.blood)

```bash
blood run 01-single-file.blood
```

Output:

```text
Hello from 2026
```

### A missing quote

File: [`02-missing-quote.blood`](02-missing-quote.blood)

```bash
blood run 02-missing-quote.blood
```

This one doesn't compile, on purpose. The message is:

```text
[load] rejected unterminated_string: unterminated string (02-missing-quote.blood) at 02-missing-quote.blood:2:29
 --> 02-missing-quote.blood:2:29
  |
2 |     std.sys.Stdio.write_out("Hello)?
```

### Run the project

Folder: [`hello`](hello)

```bash
cd hello
blood run
cd ..
```

Output:

```text
Hello, Ana!
Hello, Leo!
```

### Run the tests

Folder: [`hello`](hello)

```bash
cd hello
blood test
cd ..
```

Output:

```text
ok listed=0 picked=1 executed=1 passed=1 failed=0 skipped=0 refused=0
```

### Build a program and start it

Folder: [`hello`](hello)

```bash
cd hello
blood build -o greeter
./greeter
cd ..
```

Output:

```text
ok: built hello.main -> greeter
Hello, Ana!
Hello, Leo!
```

### A test that fails on purpose

Folder: [`wrong`](wrong)

```bash
cd wrong
blood test
cd ..
```

Output:

```text
query-v2 test scope=workspace
hello.greets by name (depth 0, Direct) native
  fail cases=1: blood failure: assert failed in hello:hello.greets by name (main.blood:12)
"Hello, Ana!
" != "Hello, Anna!
"

  rerun: blood test 'hello.greets by name' --engine native
listed=0 picked=1 executed=1 passed=0 failed=1 skipped=0 refused=0
```

## Read the post

[How to Install Blood and Run Your First Program](https://blog.petehouston.com/posts/install-blood-first-program) explains each example step by step.

- Next: [Basic Syntax of Blood](../02-blood-basic-syntax)
- All posts: [Learn Blood Programming for Beginners](../README.md)
