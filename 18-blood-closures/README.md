# How to Use Closures in Blood

The code for the post [How to Use Closures in Blood](https://blog.petehouston.com/posts/blood-closures). It belongs to the series [Learn Blood Programming for Beginners](https://blog.petehouston.com/series/learn-blood-programming-for-beginners) on [my blog](https://blog.petehouston.com).

Pass small functions around with closures in Blood. Learn the brace syntax, how they use outside variables, how to accept one, and their limits.

> [!WARNING]
> Blood is early pre-alpha and will change a lot, with no backward compatibility before 1.0. The ownership checker has known gaps. The cryptography and TLS are unaudited. Do not use them in production.

## Get the code

```bash
git clone https://github.com/petehouston/learn-blood-programming-for-beginners.git
cd learn-blood-programming-for-beginners/18-blood-closures
```

You need Blood 0.0.25. If you don't have it yet, see [How to Install Blood and Run Your First Program](https://blog.petehouston.com/posts/install-blood-first-program). A newer version may need small changes in the code.

## Run the examples

### Sort, filter and map

File: [`01-first-closures.blood`](01-first-closures.blood)

```bash
blood run 01-first-closures.blood
```

Output:

```text
Dune, Ulysses
```

### Different ways to pass a function

File: [`02-syntax.blood`](02-syntax.blood)

```bash
blood run 02-syntax.blood
```

Output:

```text
[2, 4, 6]
[2, 4, 6]
[2, 4, 6]
[4, 7, 10]
```

### A closure in a condition

File: [`03-in-a-condition.blood`](03-in-a-condition.blood)

```bash
blood run 03-in-a-condition.blood
```

Output:

```text
a child is with them
2 adults
```

### Read and change outside variables

File: [`04-captures.blood`](04-captures.blood)

```bash
blood run 04-captures.blood
```

Output:

```text
2 are affordable
12 + 30 + 7 + 25 = 74
```

### A function with a closure as parameter

File: [`05-own-function.blood`](05-own-function.blood)

```bash
blood run 05-own-function.blood
```

Output:

```text
2 days with frost, 3 mild days
12
```

### Do something before and after

File: [`06-around.blood`](06-around.blood)

```bash
blood run 06-around.blood
```

Output:

```text
== Guests ==
Ana and Leo

== Menu ==
soup
cake
```

### Pass a failure through

File: [`07-failing-closure.blood`](07-failing-closure.blood)

```bash
blood run 07-failing-closure.blood
```

Output:

```text
round 1
round 2
round 3
```

### A list of commands

File: [`08-stored-functions.blood`](08-stored-functions.blood)

```bash
blood run 08-stored-functions.blood
```

Output:

```text
upper: BLOOD
reverse: doolb
double: bloodblood
```

### Store a closure that captures something

File: [`09-stored-capture.blood`](09-stored-capture.blood)

```bash
blood run 09-stored-capture.blood
```

This one doesn't compile, on purpose. The message is:

```text
[check] unsupported closure: a closure or function can be stored or returned only as a `fn(T) -> R`, and only if it captures nothing: `let f: fn(u64) -> u64 = { x => x + 1 }`. A closure that captures goes straight into a call whose parameter is written `f: T -> R`, without `move` or `mut`. If it moves a captured value, let it move a `.clone()`, or move the value outside the closure. Wrap a generic function: `{ x => my_fn(x) }` (script.main) at 09-stored-capture.blood:3:40 (expr 4)
 --> 09-stored-capture.blood:3:40
  |
3 |     let scale: fn(u64) -> u64 = { n => n * factor }
error: 1 definition(s) refused
```

### A struct instead of a stored closure

File: [`10-instead.blood`](10-instead.blood)

```bash
blood run 10-instead.blood
```

Output:

```text
15
50
```

## Read the post

[How to Use Closures in Blood](https://blog.petehouston.com/posts/blood-closures) explains each example step by step.

- Previous: [Memory Management in Blood](../17-blood-memory-management)
- Next: [How to Use Traits in Blood](../19-blood-traits)
- All posts: [Learn Blood Programming for Beginners](../README.md)
