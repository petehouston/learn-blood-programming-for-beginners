# How to Use Generics in Blood

The code for the post [How to Use Generics in Blood](https://blog.petehouston.com/posts/blood-generics). It belongs to the series [Learn Blood Programming for Beginners](https://blog.petehouston.com/series/learn-blood-programming-for-beginners) on [my blog](https://blog.petehouston.com).

Write functions and types in Blood that work with any type, limit them with bounds, and build your own generic stack step by step.

> [!WARNING]
> Blood is early pre-alpha and will change a lot, with no backward compatibility before 1.0. The ownership checker has known gaps. The cryptography and TLS are unaudited. Do not use them in production.

## Get the code

```bash
git clone https://github.com/petehouston/learn-blood-programming-for-beginners.git
cd learn-blood-programming-for-beginners/20-blood-generics
```

You need Blood 0.0.25. If you don't have it yet, see [How to Install Blood and Run Your First Program](https://blog.petehouston.com/posts/install-blood-first-program). A newer version may need small changes in the code.

## Run the examples

### The largest item of any list

File: [`01-largest.blood`](01-largest.blood)

```bash
blood run 01-largest.blood
```

Output:

```text
71
Tom
-2
```

### Compare without a bound

File: [`02-missing-bound.blood`](02-missing-bound.blood)

```bash
blood run 02-missing-bound.blood
```

This one doesn't compile, on purpose. The message is:

```text
[check] rejected trait_impl: no impl of `std.Ord` for `T` (script.is_bigger) at 02-missing-bound.blood:2:5 (expr 0)
 --> 02-missing-bound.blood:2:5
  |
2 |     a > b
  hint: add a `T: std.Ord` bound on the type parameter
error: 1 definition(s) refused
```

### Turn a list into a map

File: [`03-two-parameters.blood`](03-two-parameters.blood)

```bash
blood run 03-two-parameters.blood
```

Output:

```text
9 is Leo
Ana is 7
```

### A stack for any type

File: [`04-stack.blood`](04-stack.blood)

```bash
blood run 04-stack.blood
```

Output:

```text
2
(a[1] + 2): true
(a[1)]: false
((1): false
```

### A pair that can be swapped

File: [`05-pair.blood`](05-pair.blood)

```bash
blood run 05-pair.blood
```

Output:

```text
Pair { first: width, second: 80 }
Pair { first: 80, second: width }
```

### Methods with their own bounds

File: [`06-extra-methods.blood`](06-extra-methods.blood)

```bash
blood run 06-extra-methods.blood
```

Output:

```text
max 9, sum 15
```

## Read the post

[How to Use Generics in Blood](https://blog.petehouston.com/posts/blood-generics) explains each example step by step.

- Previous: [How to Use Traits in Blood](../19-blood-traits)
- Next: [How to Use Iterators in Blood](../21-blood-iterators)
- All posts: [Learn Blood Programming for Beginners](../README.md)
