# How to Use Derive in Blood

The code for the post [How to Use Derive in Blood](https://blog.petehouston.com/posts/blood-derive). It belongs to the series [Learn Blood Programming for Beginners](https://blog.petehouston.com/series/learn-blood-programming-for-beginners) on [my blog](https://blog.petehouston.com).

Let the compiler write code for your types in Blood with derive. Print and compare values, sort them, use them as map keys and copy them freely.

> [!WARNING]
> Blood is early pre-alpha and will change a lot, with no backward compatibility before 1.0. The ownership checker has known gaps. The cryptography and TLS are unaudited. Do not use them in production.

## Get the code

```bash
git clone https://github.com/petehouston/learn-blood-programming-for-beginners.git
cd learn-blood-programming-for-beginners/22-blood-derive
```

You need Blood 0.0.25. If you don't have it yet, see [How to Install Blood and Run Your First Program](https://blog.petehouston.com/posts/install-blood-first-program). A newer version may need small changes in the code.

## Run the examples

### Four abilities with one line

File: [`01-four-derives.blood`](01-four-derives.blood)

```bash
blood run 01-four-derives.blood
```

Output:

```text
Version { major: 1, minor: 9, patch: 4 }
equal: false, older: true
true false
```

### Print a struct with everything in it

File: [`02-show.blood`](02-show.blood)

```bash
blood run 02-show.blood
```

Output:

```text
Order { id: 7, status: Status.Paid { cents: 4500 }, items: [mug, pen] }
```

### A field that can't be printed

File: [`03-missing-inside.blood`](03-missing-inside.blood)

```bash
blood run 03-missing-inside.blood
```

This one doesn't compile, on purpose. The message is:

```text
[expand] rejected derive_attr: status: `Status` has no `Show` impl; derive it or write one (Show_for_Order) (in 03-missing-inside.blood:3:1)
  hint: from `@derive` on `script.Order`
error: 1 definition(s) refused
```

### Don't print the password

File: [`04-hide-a-field.blood`](04-hide-a-field.blood)

```bash
blood run 04-hide-a-field.blood
```

Output:

```text
Login { user: ana, password: (hidden) }
```

### Sort tasks by priority

File: [`05-ord.blood`](05-ord.blood)

```bash
blood run 05-ord.blood
```

Output:

```text
Priority.Low wash the car
Priority.High call Leo
Priority.High pay the rent
Priority.Normal
```

### A board with cells as keys

File: [`06-hash.blood`](06-hash.blood)

```bash
blood run 06-hash.blood
```

Output:

```text
..O
.X.
...
```

### A value to start with

File: [`07-default.blood`](07-default.blood)

```bash
blood run 07-default.blood
```

Output:

```text
Settings { theme: light, volume: 0, muted: false, recent: [] }
```

### Copy a type with a text in it

File: [`08-copy-with-text.blood`](08-copy-with-text.blood)

```bash
blood run 08-copy-with-text.blood
```

This one doesn't compile, on purpose. The message is:

```text
[contract] rejected invalid_copy: field `name` holds text, which never copies: drop `Copy` from the type's `@derive(...)`, or change the field (Tag) (in 08-copy-with-text.blood:1:1)
error: 1 definition(s) refused
```

## Read the post

[How to Use Derive in Blood](https://blog.petehouston.com/posts/blood-derive) explains each example step by step.

- Previous: [How to Use Iterators in Blood](../21-blood-iterators)
- Next: [How to Use Contracts in Blood](../23-blood-contracts)
- All posts: [Learn Blood Programming for Beginners](../README.md)
