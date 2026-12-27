# How to Use Enums in Blood

The code for the post [How to Use Enums in Blood](https://blog.petehouston.com/posts/blood-enums). It belongs to the series [Learn Blood Programming for Beginners](https://blog.petehouston.com/series/learn-blood-programming-for-beginners) on [my blog](https://blog.petehouston.com).

Describe a value that can be one of several things with enums in Blood, attach data to each variant, and work with the built-in Option and Result.

> [!WARNING]
> Blood is early pre-alpha and will change a lot, with no backward compatibility before 1.0. The ownership checker has known gaps. The cryptography and TLS are unaudited. Do not use them in production.

## Get the code

```bash
git clone https://github.com/petehouston/learn-blood-programming-for-beginners.git
cd learn-blood-programming-for-beginners/12-blood-enums
```

You need Blood 0.0.25. If you don't have it yet, see [How to Install Blood and Run Your First Program](https://blog.petehouston.com/posts/install-blood-first-program). A newer version may need small changes in the code.

## Run the examples

### The status of an order

File: [`01-first-enum.blood`](01-first-enum.blood)

```bash
blood run 01-first-enum.blood
```

Output:

```text
Status.Open
Status.Paid, paid: true
```

### A new variant that nobody handles

File: [`02-forgotten-variant.blood`](02-forgotten-variant.blood)

```bash
blood run 02-forgotten-variant.blood
```

This one doesn't compile, on purpose. The message is:

```text
[check] rejected non_exhaustive_match: no arm matches `Canceled`; add an arm for each, or a `_ =>` arm (script.describe) at 02-forgotten-variant.blood:9:5 (expr 0)
  --> 02-forgotten-variant.blood:9:5
   |
 9 |     match s {
10 |         .Open => "waiting for the money",
11 |         .Paid => "will be packed soon",
12 |         .Shipped => "on its way",
13 |     }
error: 1 definition(s) refused
```

### Three ways to pay

File: [`03-variants-with-data.blood`](03-variants-with-data.blood)

```bash
blood run 03-variants-with-data.blood
```

Output:

```text
cash
card ending in 1234
transfer from First Bank, number 5512
```

### A traffic light

File: [`04-enum-methods.blood`](04-enum-methods.blood)

```bash
blood run 04-enum-methods.blood
```

Output:

```text
Light.Red for 30 seconds
Light.Green for 30 seconds
Light.Yellow for 3 seconds
Light.Red for 30 seconds
```

### Search for a user

File: [`05-option.blood`](05-option.blood)

```bash
blood run 05-option.blood
```

Output:

```text
Ana: ana@example.com
Leo: no address
no user Tom
```

### Stop at the first missing value

File: [`06-option-question-mark.blood`](06-option-question-mark.blood)

```bash
blood run 06-option-question-mark.blood
```

Output:

```text
AL
?
```

### A value or a reason

File: [`07-result.blood`](07-result.blood)

```bash
blood run 07-result.blood
```

Output:

```text
age 34
problem: 'abc' is not a number
problem: 200 is too old
```

## Read the post

[How to Use Enums in Blood](https://blog.petehouston.com/posts/blood-enums) explains each example step by step.

- Previous: [How to Use Structs in Blood](../11-blood-structs)
- Next: [Pattern Matching in Blood](../13-blood-pattern-matching)
- All posts: [Learn Blood Programming for Beginners](../README.md)
