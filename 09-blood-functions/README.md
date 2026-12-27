# How to Write Functions in Blood

The code for the post [How to Write Functions in Blood](https://blog.petehouston.com/posts/blood-functions). It belongs to the series [Learn Blood Programming for Beginners](https://blog.petehouston.com/series/learn-blood-programming-for-beginners) on [my blog](https://blog.petehouston.com).

Define functions in Blood with parameters and results, let them change or take over a value, return early, and declare what they need and how they fail.

> [!WARNING]
> Blood is early pre-alpha and will change a lot, with no backward compatibility before 1.0. The ownership checker has known gaps. The cryptography and TLS are unaudited. Do not use them in production.

## Get the code

```bash
git clone https://github.com/petehouston/learn-blood-programming-for-beginners.git
cd learn-blood-programming-for-beginners/09-blood-functions
```

You need Blood 0.0.25. If you don't have it yet, see [How to Install Blood and Run Your First Program](https://blog.petehouston.com/posts/install-blood-first-program). A newer version may need small changes in the code.

## Run the examples

### A function with two parameters

File: [`01-first-function.blood`](01-first-function.blood)

```bash
blood run 01-first-function.blood
```

Output:

```text
12 and 12, together 24
```

### A function without a result, and one with early returns

File: [`02-results.blood`](02-results.blood)

```bash
blood run 02-results.blood
```

Output:

```text
============
91: A, 62: C
============
```

### Change a parameter

File: [`03-change-a-parameter.blood`](03-change-a-parameter.blood)

```bash
blood run 03-change-a-parameter.blood
```

This one doesn't compile, on purpose. The message is:

```text
[check] rejected cannot_mutate_immutable_borrow: this parameter is a read borrow, so it cannot be written through: declare it `mut` in the signature (`mut x: T`) and pass `mut x` at every call site, or mutate an owned `x.clone()` (script.add_bonus) at 03-change-a-parameter.blood:2:5 (expr 1)
 --> 03-change-a-parameter.blood:2:5
  |
2 |     points += 10
error: 1 definition(s) refused
```

### Change a value of the caller

File: [`04-mut-parameter.blood`](04-mut-parameter.blood)

```bash
blood run 04-mut-parameter.blood
```

Output:

```text
60
2 guests
```

### Take over a value

File: [`05-move-parameter.blood`](05-move-parameter.blood)

```bash
blood run 05-move-parameter.blood
```

Output:

```text
[Ana, Leo, Mia]
```

### Separate calculating from printing

File: [`06-calculate-and-print.blood`](06-calculate-and-print.blood)

```bash
blood run 06-calculate-and-print.blood
```

Output:

```text
total: 49
```

### A function that can fail

File: [`07-failing.blood`](07-failing.blood)

```bash
blood run 07-failing.blood
```

Output:

```text
70
30 dollars are missing
100
```

### Settings with default values

File: [`08-default-settings.blood`](08-default-settings.blood)

```bash
blood run 08-default-settings.blood
```

Output:

```text
........menu........
********menu********
```

### Recursion

File: [`09-recursion.blood`](09-recursion.blood)

```bash
blood run 09-recursion.blood
```

Output:

```text
120 2432902008176640000
12
```

## Read the post

[How to Write Functions in Blood](https://blog.petehouston.com/posts/blood-functions) explains each example step by step.

- Previous: [How to Use Loops in Blood](../08-blood-loops)
- Next: [How to Use Lists and Maps in Blood](../10-blood-lists-maps)
- All posts: [Learn Blood Programming for Beginners](../README.md)
