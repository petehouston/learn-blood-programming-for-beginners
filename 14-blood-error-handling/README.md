# Error Handling in Blood

The code for the post [Error Handling in Blood](https://blog.petehouston.com/posts/blood-error-handling). It belongs to the series [Learn Blood Programming for Beginners](https://blog.petehouston.com/series/learn-blood-programming-for-beginners) on [my blog](https://blog.petehouston.com).

Learn how functions fail in Blood and how to deal with it, using fails, the question mark, default values, catch, your own error types and Result.

> [!WARNING]
> Blood is early pre-alpha and will change a lot, with no backward compatibility before 1.0. The ownership checker has known gaps. The cryptography and TLS are unaudited. Do not use them in production.

## Get the code

```bash
git clone https://github.com/petehouston/learn-blood-programming-for-beginners.git
cd learn-blood-programming-for-beginners/14-blood-error-handling
```

You need Blood 0.0.25. If you don't have it yet, see [How to Install Blood and Run Your First Program](https://blog.petehouston.com/posts/install-blood-first-program). A newer version may need small changes in the code.

## Run the examples

### A withdrawal that can fail

File: [`01-first-failure.blood`](01-first-failure.blood)

```bash
blood run 01-first-failure.blood
```

Output:

```text
after the rent: 200
you need 4800 more
after the car: 200
```

### A failure that nobody handles

File: [`02-ignored-failure.blood`](02-ignored-failure.blood)

```bash
blood run 02-ignored-failure.blood
```

This one doesn't compile, on purpose. The message is:

```text
[check] rejected unhandled_failure: `script.withdraw` raises `script.NotEnough`, which is not handled here — write `try ...`, or handle them with `catch` (script.main) at 02-ignored-failure.blood:9:16 (expr 1)
 --> 02-ignored-failure.blood:9:16
  |
9 |     let rest = withdraw(100, 30)
  hint: propagate it with `expr?` (adding `fails { script.NotEnough }` to the signature), or handle it here: `try { expr? } catch { script.NotEnough { .. } => ... }` (or `expr ?? fallback` for a default). Inside a `test "..." { ... }` block no `fails` row is needed: a `?` there fails the test with that error
error: 1 definition(s) refused
```

### Replace a failure with a value

File: [`03-default.blood`](03-default.blood)

```bash
blood run 03-default.blood
```

Output:

```text
8080 nobody
```

### Read a time

File: [`04-pass-on.blood`](04-pass-on.blood)

```bash
blood run 04-pass-on.blood
```

Output:

```text
8:30 is minute 510 of the day
0830 has no colon
8:3x is not a time
```

### A failure that leaves main

File: [`05-uncaught.blood`](05-uncaught.blood)

```bash
blood run 05-uncaught.blood
```

This one crashes, on purpose. The output is:

```text
blood failure: script.NotReady
```

### One catch for several calls

File: [`06-try-block.blood`](06-try-block.blood)

```bash
blood run 06-try-block.blood
```

Output:

```text
5.75
that's not a number
```

### An error type for a form

File: [`07-error-enum.blood`](07-error-enum.blood)

```bash
blood run 07-error-enum.blood
```

Output:

```text
Welcome, Ana!
The name needs at least 3 letters.
That email address doesn't look right.
You are 12, and you have to be 16.
```

### Collect the good and the bad

File: [`08-collect.blood`](08-collect.blood)

```bash
blood run 08-collect.blood
```

Output:

```text
2 numbers, not read: x, --
```

## Read the post

[Error Handling in Blood](https://blog.petehouston.com/posts/blood-error-handling) explains each example step by step.

- Previous: [Pattern Matching in Blood](../13-blood-pattern-matching)
- Next: [How to Use Defer in Blood](../15-blood-defer)
- All posts: [Learn Blood Programming for Beginners](../README.md)
