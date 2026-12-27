# How to Use Operators in Blood

The code for the post [How to Use Operators in Blood](https://blog.petehouston.com/posts/blood-operators). It belongs to the series [Learn Blood Programming for Beginners](https://blog.petehouston.com/series/learn-blood-programming-for-beginners) on [my blog](https://blog.petehouston.com).

Learn all the operators of Blood, for calculating, comparing, combining conditions, working with bits, handling missing values and building ranges.

> [!WARNING]
> Blood is early pre-alpha and will change a lot, with no backward compatibility before 1.0. The ownership checker has known gaps. The cryptography and TLS are unaudited. Do not use them in production.

## Get the code

```bash
git clone https://github.com/petehouston/learn-blood-programming-for-beginners.git
cd learn-blood-programming-for-beginners/05-blood-operators
```

You need Blood 0.0.25. If you don't have it yet, see [How to Install Blood and Run Your First Program](https://blog.petehouston.com/posts/install-blood-first-program). A newer version may need small changes in the code.

## Run the examples

### Calculate

File: [`01-arithmetic.blood`](01-arithmetic.blood)

```bash
blood run 01-arithmetic.blood
```

Output:

```text
22 12 85 3 2 -17
3.4 2.0
```

### Update a variable

File: [`02-update.blood`](02-update.blood)

```bash
blood run 02-update.blood
```

Output:

```text
3
```

### Swap two variables

File: [`03-swap.blood`](03-swap.blood)

```bash
blood run 03-swap.blood
```

Output:

```text
left is 2, right is 1
```

### Compare values

File: [`04-compare.blood`](04-compare.blood)

```bash
blood run 04-compare.blood
```

Output:

```text
true false false
true false true
true true
```

### A chained comparison

File: [`05-chained-comparison.blood`](05-chained-comparison.blood)

```bash
blood run 05-chained-comparison.blood
```

This one doesn't compile, on purpose. The message is:

```text
[check] rejected type_mismatch: expected `bool`, found `u64` (script.main) at 05-chained-comparison.blood:3:21 (expr 7)
 --> 05-chained-comparison.blood:3:21
  |
3 |     if 18 <= age <= 65 {
error: 1 definition(s) refused
```

### Compare two lists

File: [`06-compare-lists.blood`](06-compare-lists.blood)

```bash
blood run 06-compare-lists.blood
```

Output:

```text
false
true
```

### And, or, not

File: [`07-logic.blood`](07-logic.blood)

```bash
blood run 07-logic.blood
```

Output:

```text
checking the door
open: false
checking the smoke
alarm: true, quiet: false
```

### A value in case of failure

File: [`08-default-value.blood`](08-default-value.blood)

```bash
blood run 08-default-value.blood
```

Output:

```text
8080 nobody no nickname
```

### Pass a failure on

File: [`09-pass-it-on.blood`](09-pass-it-on.blood)

```bash
blood run 09-pass-it-on.blood
```

Output:

```text
42
0
```

### Try one after the other

File: [`10-chain.blood`](10-chain.blood)

```bash
blood run 10-chain.blood
```

Output:

```text
dark serif
```

### Check the shape of a value

File: [`11-is-operator.blood`](11-is-operator.blood)

```bash
blood run 11-is-operator.blood
```

Output:

```text
true
found 7
```

### Work with bits

File: [`12-bits.blood`](12-bits.blood)

```bash
blood run 12-bits.blood
```

Output:

```text
rights: 5
may write: false
may delete: true
after the switch: 1
16 25 255
```

### With and without parentheses

File: [`13-precedence.blood`](13-precedence.blood)

```bash
blood run 13-precedence.blood
```

Output:

```text
14 20
-6 3
5 6
1 1
```

### Join texts with plus

File: [`14-plus-for-text.blood`](14-plus-for-text.blood)

```bash
blood run 14-plus-for-text.blood
```

This one doesn't compile, on purpose. The message is:

```text
[check] rejected invalid_operator: found `str`; `str` has no `+`: interpolate, `"${a}${b}"` or `"${a}y"`, or append to an owned copy, `let s = a.clone(); s.push(b)` (script.main) at 14-plus-for-text.blood:3:16 (expr 3)
 --> 14-plus-for-text.blood:3:16
  |
3 |     let full = first + " Lee"
error: 1 definition(s) refused
```

## Read the post

[How to Use Operators in Blood](https://blog.petehouston.com/posts/blood-operators) explains each example step by step.

- Previous: [How to Use Numbers in Blood](../04-blood-numbers)
- Next: [How to Use Strings in Blood](../06-blood-strings)
- All posts: [Learn Blood Programming for Beginners](../README.md)
