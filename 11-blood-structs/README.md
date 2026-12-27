# How to Use Structs in Blood

The code for the post [How to Use Structs in Blood](https://blog.petehouston.com/posts/blood-structs). It belongs to the series [Learn Blood Programming for Beginners](https://blog.petehouston.com/series/learn-blood-programming-for-beginners) on [my blog](https://blog.petehouston.com).

Group values into your own types with structs in Blood. Add default values and methods, copy with changes, nest structs, and keep fields private.

> [!WARNING]
> Blood is early pre-alpha and will change a lot, with no backward compatibility before 1.0. The ownership checker has known gaps. The cryptography and TLS are unaudited. Do not use them in production.

## Get the code

```bash
git clone https://github.com/petehouston/learn-blood-programming-for-beginners.git
cd learn-blood-programming-for-beginners/11-blood-structs
```

You need Blood 0.0.25. If you don't have it yet, see [How to Install Blood and Run Your First Program](https://blog.petehouston.com/posts/install-blood-first-program). A newer version may need small changes in the code.

## Run the examples

### A product with three fields

File: [`01-first-struct.blood`](01-first-struct.blood)

```bash
blood run 01-first-struct.blood
```

Output:

```text
Mug: 9 dollars, 25 left
Shirt: 19 dollars, 0 left
```

### A forgotten field

File: [`02-missing-field.blood`](02-missing-field.blood)

```bash
blood run 02-missing-field.blood
```

This one doesn't compile, on purpose. The message is:

```text
[check] rejected missing_struct_field: price (script.main) at 02-missing-field.blood:4:15 (expr 1)
 --> 02-missing-field.blood:4:15
  |
4 |     let mug = Product { name: "Mug" }
error: 1 definition(s) refused
```

### Methods for a product

File: [`03-methods.blood`](03-methods.blood)

```bash
blood run 03-methods.blood
```

Output:

```text
30 mugs are worth 240 dollars
```

### Take over the other fields

File: [`04-update-syntax.blood`](04-update-syntax.blood)

```bash
blood run 04-update-syntax.blood
```

Output:

```text
light 14 true
dark 14 true
dark 20 true
```

### Print a struct

File: [`05-print-a-struct.blood`](05-print-a-struct.blood)

```bash
blood run 05-print-a-struct.blood
```

This one doesn't compile, on purpose. The message is:

```text
[check] rejected trait_impl: no impl of `std.Show` for `script.Point` (script.main) at 05-print-a-struct.blood:5:30 (expr 10)
 --> 05-print-a-struct.blood:5:30
  |
5 |     std.sys.Stdio.write_out("$p\n")?
  hint: add `@derive(std.Show)` on `script.Point`, or write `impl std.Show for script.Point { ... }`
error: 1 definition(s) refused
```

### Print and compare points

File: [`06-derive-show-eq.blood`](06-derive-show-eq.blood)

```bash
blood run 06-derive-show-eq.blood
```

Output:

```text
Point { x: 3, y: 4 }
true false
```

### A customer with an address and orders

File: [`07-nested.blood`](07-nested.blood)

```bash
blood run 07-nested.blood
```

Output:

```text
Ana from Bergen: 65
```

### Sort and search a list of products

File: [`08-list-of-structs.blood`](08-list-of-structs.blood)

```bash
blood run 08-list-of-structs.blood
```

Output:

```text
Mug 9
Poster 13
Shirt 20
2 products under 15 dollars
a mug costs 9
```

### Get the fields as variables

File: [`09-destructure.blood`](09-destructure.blood)

```bash
blood run 09-destructure.blood
```

Output:

```text
5.0
```

### A private field used from another file

Folder: [`bank`](bank)

```bash
cd bank
blood check
cd ..
```

This one fails on purpose.

Output:

```text
[check] rejected sealed_field_write: balance is sealed to its own package and namespace: call a function from there that does this (app.main) at main.blood:6:5 (expr 8)
 --> main.blood:6:5
  |
6 |     account.balance = 1000000
error: 1 definition(s) refused
```

## Read the post

[How to Use Structs in Blood](https://blog.petehouston.com/posts/blood-structs) explains each example step by step.

- Previous: [How to Use Lists and Maps in Blood](../10-blood-lists-maps)
- Next: [How to Use Enums in Blood](../12-blood-enums)
- All posts: [Learn Blood Programming for Beginners](../README.md)
