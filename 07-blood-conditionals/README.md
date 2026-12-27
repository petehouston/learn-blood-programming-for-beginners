# How to Use Conditionals in Blood

The code for the post [How to Use Conditionals in Blood](https://blog.petehouston.com/posts/blood-conditionals). It belongs to the series [Learn Blood Programming for Beginners](https://blog.petehouston.com/series/learn-blood-programming-for-beginners) on [my blog](https://blog.petehouston.com).

Make decisions in Blood with if, else and match, use if as a value, combine conditions, return early and check whether an option has a value.

> [!WARNING]
> Blood is early pre-alpha and will change a lot, with no backward compatibility before 1.0. The ownership checker has known gaps. The cryptography and TLS are unaudited. Do not use them in production.

## Get the code

```bash
git clone https://github.com/petehouston/learn-blood-programming-for-beginners.git
cd learn-blood-programming-for-beginners/07-blood-conditionals
```

You need Blood 0.0.25. If you don't have it yet, see [How to Install Blood and Run Your First Program](https://blog.petehouston.com/posts/install-blood-first-program). A newer version may need small changes in the code.

## Run the examples

### Three ways to go

File: [`01-shipping.blood`](01-shipping.blood)

```bash
blood run 01-shipping.blood
```

Output:

```text
Shipping is 3 dollars
```

### A number as a condition

File: [`02-not-a-bool.blood`](02-not-a-bool.blood)

```bash
blood run 02-not-a-bool.blood
```

This one doesn't compile, on purpose. The message is:

```text
[check] rejected type_mismatch: expected `bool`, found `u64` (script.main) at 02-not-a-bool.blood:3:8 (expr 3)
 --> 02-not-a-bool.blood:3:8
  |
3 |     if items {
error: 1 definition(s) refused
```

### Prices with rules

File: [`03-ticket-price.blood`](03-ticket-price.blood)

```bash
blood run 03-ticket-price.blood
```

Output:

```text
0
8
9
12
```

### Choose a value

File: [`04-if-as-value.blood`](04-if-as-value.blood)

```bash
blood run 04-if-as-value.blood
```

Output:

```text
Good evening, you have 1 message
```

### A value without an else

File: [`05-missing-else.blood`](05-missing-else.blood)

```bash
blood run 05-missing-else.blood
```

This one doesn't compile, on purpose. The message is:

```text
[check] rejected type_mismatch: expected `str`, found `()` (script.main) at 05-missing-else.blood:3:20 (expr 8)
 --> 05-missing-else.blood:3:20
  |
3 |     let greeting = if hour < 12 { "Good morning" }
error: 1 definition(s) refused
```

### Check an option

File: [`06-is-some.blood`](06-is-some.blood)

```bash
blood run 06-is-some.blood
```

Output:

```text
call Ana at 555-0134
no number for Leo
```

### Leave early without a value

File: [`07-let-else.blood`](07-let-else.blood)

```bash
blood run 07-let-else.blood
```

Output:

```text
HELLO
(empty)
```

### Compare with many values

File: [`08-match.blood`](08-match.blood)

```bash
blood run 08-match.blood
```

Output:

```text
200: all is well
302: it moved
404: not found
503: the server has a problem
418: something else
```

### A match with a missing case

File: [`09-missing-case.blood`](09-missing-case.blood)

```bash
blood run 09-missing-case.blood
```

This one doesn't compile, on purpose. The message is:

```text
[check] rejected non_exhaustive_match: the `match` has no arm for a case: name the missing variant (`.Some(v)`, `.None`, `.Ok(x)`, `.Err(e)`), and use `_` only as a last resort (script.describe) at 09-missing-case.blood:2:5 (expr 0)
 --> 09-missing-case.blood:2:5
  |
2 |     match code {
3 |         200 => "all is well",
4 |         404 => "not found",
5 |     }
error: 1 definition(s) refused
```

### Compare a text with many others

File: [`10-match-text.blood`](10-match-text.blood)

```bash
blood run 10-match-text.blood
```

Output:

```text
commands: help, version, quit
1.0
I don't know dance
```

## Read the post

[How to Use Conditionals in Blood](https://blog.petehouston.com/posts/blood-conditionals) explains each example step by step.

- Previous: [How to Use Strings in Blood](../06-blood-strings)
- Next: [How to Use Loops in Blood](../08-blood-loops)
- All posts: [Learn Blood Programming for Beginners](../README.md)
