# How to Use Numbers in Blood

The code for the post [How to Use Numbers in Blood](https://blog.petehouston.com/posts/blood-numbers). It belongs to the series [Learn Blood Programming for Beginners](https://blog.petehouston.com/series/learn-blood-programming-for-beginners) on [my blog](https://blog.petehouston.com).

Work with whole numbers and decimals in Blood, choose a type, avoid overflow, convert between types, round values and turn text into numbers.

> [!WARNING]
> Blood is early pre-alpha and will change a lot, with no backward compatibility before 1.0. The ownership checker has known gaps. The cryptography and TLS are unaudited. Do not use them in production.

## Get the code

```bash
git clone https://github.com/petehouston/learn-blood-programming-for-beginners.git
cd learn-blood-programming-for-beginners/04-blood-numbers
```

You need Blood 0.0.25. If you don't have it yet, see [How to Install Blood and Run Your First Program](https://blog.petehouston.com/posts/install-blood-first-program). A newer version may need small changes in the code.

## Run the examples

### A number that gets too big

File: [`01-overflow.blood`](01-overflow.blood)

```bash
blood run 01-overflow.blood
```

This one crashes, on purpose. The output is:

```text
before: 250
blood trap: integer_overflow in script:script.main at main.blood:4
```

### Limits and ways to write numbers

File: [`02-limits-and-notation.blood`](02-limits-and-notation.blood)

```bash
blood run 02-limits-and-notation.blood
```

Output:

```text
i32: -2147483648 to 2147483647
1000000 255 10 65
```

### Below zero with an unsigned number

File: [`03-below-zero.blood`](03-below-zero.blood)

```bash
blood run 03-below-zero.blood
```

This one crashes, on purpose. The output is:

```text
2
blood trap: integer_overflow in script:script.missing at main.blood:2
```

### Divide whole numbers

File: [`04-division.blood`](04-division.blood)

```bash
blood run 04-division.blood
```

Output:

```text
2 h 15 min
-3 and -1
-4 and 1
```

### Decide what happens on overflow

File: [`05-overflow-methods.blood`](05-overflow-methods.blood)

```bash
blood run 05-overflow-methods.blood
```

Output:

```text
255
4
0
253
0
```

### Numbers with a decimal point

File: [`06-decimals.blood`](06-decimals.blood)

```bash
blood run 06-decimals.blood
```

Output:

```text
area: 19.634954084936208
rounded: 19.63
7.0 8.0 8.0 7.0
4.0 1024.0
```

### Decimals are not exact

File: [`07-float-precision.blood`](07-float-precision.blood)

```bash
blood run 07-float-precision.blood
```

Output:

```text
0.30000000000000004
false
true
inf
```

### Two types in one calculation

File: [`08-mixed-types.blood`](08-mixed-types.blood)

```bash
blood run 08-mixed-types.blood
```

This one doesn't compile, on purpose. The message is:

```text
[check] rejected type_mismatch: expected `u64`, found `i64`: convert it with `.to_u64()` (script.main) at 08-mixed-types.blood:4:32 (expr 11)
 --> 08-mixed-types.blood:4:32
  |
4 |     std.sys.Stdio.write_out("${count + change}\n")?
error: 1 definition(s) refused
```

### Convert numbers

File: [`09-conversions.blood`](09-conversions.blood)

```bash
blood run 09-conversions.blood
```

Output:

```text
3
2.5
3
18446744073709551615
44
255
```

### Turn text into numbers

File: [`10-parse-numbers.blood`](10-parse-numbers.blood)

```bash
blood run 10-parse-numbers.blood
```

Output:

```text
'42': 42 and 42.0
' 42': 0 and 0.0
'4.2': 0 and 4.2
'-3': -3 and -3.0
'ten': 0 and 0.0
```

### Read a hexadecimal color

File: [`11-hex-color.blood`](11-hex-color.blood)

```bash
blood run 11-hex-color.blood
```

Output:

```text
255 136 0
```

### Minimum, distance and range

File: [`12-helpers.blood`](12-helpers.blood)

```bash
blood run 12-helpers.blood
```

Output:

```text
the best price is 199
15 degrees of difference
100 percent
```

### Split a bill

File: [`13-split-the-bill.blood`](13-split-the-bill.blood)

```bash
blood run 13-split-the-bill.blood
```

Output:

```text
tip $15.21, total $99.71
each pays $33.23, 2 cents are left
```

## Read the post

[How to Use Numbers in Blood](https://blog.petehouston.com/posts/blood-numbers) explains each example step by step.

- Previous: [Variables and Data Types in Blood](../03-blood-variables-data-types)
- Next: [How to Use Operators in Blood](../05-blood-operators)
- All posts: [Learn Blood Programming for Beginners](../README.md)
