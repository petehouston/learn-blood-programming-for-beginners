# Variables and Data Types in Blood

The code for the post [Variables and Data Types in Blood](https://blog.petehouston.com/posts/blood-variables-data-types). It belongs to the series [Learn Blood Programming for Beginners](https://blog.petehouston.com/series/learn-blood-programming-for-beginners) on [my blog](https://blog.petehouston.com).

Create variables in Blood with let, change them, and learn type inference, numbers, booleans, text, tuples, constants, scope and shadowing.

> [!WARNING]
> Blood is early pre-alpha and will change a lot, with no backward compatibility before 1.0. The ownership checker has known gaps. The cryptography and TLS are unaudited. Do not use them in production.

## Get the code

```bash
git clone https://github.com/petehouston/learn-blood-programming-for-beginners.git
cd learn-blood-programming-for-beginners/03-blood-variables-data-types
```

You need Blood 0.0.25. If you don't have it yet, see [How to Install Blood and Run Your First Program](https://blog.petehouston.com/posts/install-blood-first-program). A newer version may need small changes in the code.

## Run the examples

### Create and change variables

File: [`01-let-and-change.blood`](01-let-and-change.blood)

```bash
blood run 01-let-and-change.blood
```

Output:

```text
Ana has 10 points
Ana has 30 points
```

### A text for a number

File: [`02-change-the-type.blood`](02-change-the-type.blood)

```bash
blood run 02-change-the-type.blood
```

This one doesn't compile, on purpose. The message is:

```text
[check] rejected type_mismatch: expected `u64`, found `str` (script.main) at 02-change-the-type.blood:3:14 (expr 5)
 --> 02-change-the-type.blood:3:14
  |
3 |     points = "ten"
error: 1 definition(s) refused
```

### A number without a type

File: [`03-untyped-number.blood`](03-untyped-number.blood)

```bash
blood run 03-untyped-number.blood
```

This one doesn't compile, on purpose. The message is:

```text
[check] rejected untyped_literal: type variable ?1 is still open here; its type came from the parameter 0: annotate that type (script.main) at 03-untyped-number.blood:2:15 (expr 1)
 --> 03-untyped-number.blood:2:15
  |
2 |     let age = 34
error: 1 definition(s) refused
```

### Four ways to settle a type

File: [`04-ways-to-give-a-type.blood`](04-ways-to-give-a-type.blood)

```bash
blood run 04-ways-to-give-a-type.blood
```

Output:

```text
-5 34 35 -5
```

### Booleans

File: [`05-booleans.blood`](05-booleans.blood)

```bash
blood run 05-booleans.blood
```

Output:

```text
adult: true, member: false
free entry: false
```

### Tuples

File: [`06-tuples.blood`](06-tuples.blood)

```bash
blood run 06-tuples.blood
```

Output:

```text
Leo is 41
Leo is 42
from 4 to 9
```

### An array and a list

File: [`07-lists.blood`](07-lists.blood)

```bash
blood run 07-lists.blood
```

Output:

```text
2 and 7
3 guests, the last one is Mia
```

### Copy a number and a text

File: [`08-copies.blood`](08-copies.blood)

```bash
blood run 08-copies.blood
```

Output:

```text
a is 1, b is 11
Ana and Ana Lee
```

### Constants

File: [`09-constants.blood`](09-constants.blood)

```bash
blood run 09-constants.blood
```

Output:

```text
3 days are 259200 seconds
the first day is Mon
```

### A variable that is out of scope

File: [`10-out-of-scope.blood`](10-out-of-scope.blood)

```bash
blood run 10-out-of-scope.blood
```

This one doesn't compile, on purpose. The message is:

```text
[load] rejected unbound_name: `$discount` in a string interpolates `discount`: write `$$` for a literal `$` (10-out-of-scope.blood) at 10-out-of-scope.blood:7:57
 --> 10-out-of-scope.blood:7:57
  |
7 |     std.sys.Stdio.write_out("$price after a discount of $discount\n")?
```

### Use a name twice

File: [`11-shadowing.blood`](11-shadowing.blood)

```bash
blood run 11-shadowing.blood
```

Output:

```text
240
hidden
120
```

## Read the post

[Variables and Data Types in Blood](https://blog.petehouston.com/posts/blood-variables-data-types) explains each example step by step.

- Previous: [Basic Syntax of Blood](../02-blood-basic-syntax)
- Next: [How to Use Numbers in Blood](../04-blood-numbers)
- All posts: [Learn Blood Programming for Beginners](../README.md)
