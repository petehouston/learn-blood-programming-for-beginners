# How to Use Traits in Blood

The code for the post [How to Use Traits in Blood](https://blog.petehouston.com/posts/blood-traits). It belongs to the series [Learn Blood Programming for Beginners](https://blog.petehouston.com/series/learn-blood-programming-for-beginners) on [my blog](https://blog.petehouston.com).

Describe what a type can do with traits in Blood, implement them for your own types, add default methods, and write functions for all of them.

> [!WARNING]
> Blood is early pre-alpha and will change a lot, with no backward compatibility before 1.0. The ownership checker has known gaps. The cryptography and TLS are unaudited. Do not use them in production.

## Get the code

```bash
git clone https://github.com/petehouston/learn-blood-programming-for-beginners.git
cd learn-blood-programming-for-beginners/19-blood-traits
```

You need Blood 0.0.25. If you don't have it yet, see [How to Install Blood and Run Your First Program](https://blog.petehouston.com/posts/install-blood-first-program). A newer version may need small changes in the code.

## Run the examples

### Two types, one ability

File: [`01-first-trait.blood`](01-first-trait.blood)

```bash
blood run 01-first-trait.blood
```

Output:

```text
Rex, 4 years old
invoice 17 over 450 dollars
```

### A function for every shape

File: [`02-trait-bound.blood`](02-trait-bound.blood)

```bash
blood run 02-trait-bound.blood
```

Output:

```text
circle with an area of 12.6
rectangle with an area of 13.5
22.0 in total
```

### A type without the trait

File: [`03-missing-impl.blood`](03-missing-impl.blood)

```bash
blood run 03-missing-impl.blood
```

This one doesn't compile, on purpose. The message is:

```text
[check] rejected trait_impl: no impl of `script.Shape` for `script.Triangle` (script.main) at 03-missing-impl.blood:14:31 (expr 10)
  --> 03-missing-impl.blood:14:31
   |
14 |     std.sys.Stdio.eprintln("${double_area(t)}")
  hint: write `impl script.Shape for script.Triangle { ... }`
error: 1 definition(s) refused
```

### Methods that come with the trait

File: [`04-default-methods.blood`](04-default-methods.blood)

```bash
blood run 04-default-methods.blood
```

Output:

```text
Hello, I'm Ana. HELLO, I'M ANA.
Beep. unit 7 is online. BEEP. UNIT 7 IS ONLINE.
```

### Decide how a type is printed

File: [`05-show.blood`](05-show.blood)

```bash
blood run 05-show.blood
```

Output:

```text
The bike costs 12.05 dollars.
0.99 dollars
3.50 dollars
```

### New methods for numbers and texts

File: [`06-foreign-types.blood`](06-foreign-types.blood)

```bash
blood run 06-foreign-types.blood
```

Output:

```text
**** ******
```

### A mixed list with an enum

File: [`07-enum-instead.blood`](07-enum-instead.blood)

```bash
blood run 07-enum-instead.blood
```

Output:

```text
9.14
```

## Read the post

[How to Use Traits in Blood](https://blog.petehouston.com/posts/blood-traits) explains each example step by step.

- Previous: [How to Use Closures in Blood](../18-blood-closures)
- Next: [How to Use Generics in Blood](../20-blood-generics)
- All posts: [Learn Blood Programming for Beginners](../README.md)
