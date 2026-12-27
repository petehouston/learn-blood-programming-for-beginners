# How to Use Contracts in Blood

The code for the post [How to Use Contracts in Blood](https://blog.petehouston.com/posts/blood-contracts). It belongs to the series [Learn Blood Programming for Beginners](https://blog.petehouston.com/series/learn-blood-programming-for-beginners) on [my blog](https://blog.petehouston.com).

State what a function expects and what it promises in Blood with requires and ensures, make types with rules built in, and find mistakes early.

> [!WARNING]
> Blood is early pre-alpha and will change a lot, with no backward compatibility before 1.0. The ownership checker has known gaps. The cryptography and TLS are unaudited. Do not use them in production.

## Get the code

```bash
git clone https://github.com/petehouston/learn-blood-programming-for-beginners.git
cd learn-blood-programming-for-beginners/23-blood-contracts
```

You need Blood 0.0.25. If you don't have it yet, see [How to Install Blood and Run Your First Program](https://blog.petehouston.com/posts/install-blood-first-program). A newer version may need small changes in the code.

## Run the examples

### A function that needs at least one number

File: [`01-requires.blood`](01-requires.blood)

```bash
blood run 01-requires.blood
```

This one crashes, on purpose. The output is:

```text
7.0
blood blame: caller script:script.main (expr 20)
blood trap: requires_violation in script:script.average at main.blood:2
```

### Two rules for a progress bar

File: [`02-several-rules.blood`](02-several-rules.blood)

```bash
blood run 02-several-rules.blood
```

Output:

```text
[######--------------]
[####################]
```

### A rule that is always broken

File: [`03-broken-at-compile-time.blood`](03-broken-at-compile-time.blood)

```bash
blood run 03-broken-at-compile-time.blood
```

This one doesn't compile, on purpose. The message is:

```text
[check] rejected contract_violation_static: the arguments here always break a `requires` of the function called: pass values that meet it, or correct the rule (script.main) at 03-broken-at-compile-time.blood:8:31 (expr 6)
 --> 03-broken-at-compile-time.blood:8:31
  |
8 |     std.sys.Stdio.eprintln("${share(12, 0)}")
error: 1 definition(s) refused
```

### A promise about the result

File: [`04-ensures.blood`](04-ensures.blood)

```bash
blood run 04-ensures.blood
```

Output:

```text
200
100
```

### A promise that isn't kept

File: [`05-broken-promise.blood`](05-broken-promise.blood)

```bash
blood run 05-broken-promise.blood
```

This one crashes, on purpose. The output is:

```text
100
blood blame: callee script:script.clamp_percent (expr 0)
blood trap: ensures_violation in script:script.clamp_percent at main.blood:2
```

### Check yourself in between

File: [`06-assert.blood`](06-assert.blood)

```bash
blood run 06-assert.blood
```

Output:

```text
[[Ana, Mia, Eva], [Leo, Tom]]
```

### A percentage as a type

File: [`07-type-with-rule.blood`](07-type-with-rule.blood)

```bash
blood run 07-type-with-rule.blood
```

Output:

```text
in progress
done
250 is not a percentage
```

### A check that the compiler understands

File: [`08-guarded.blood`](08-guarded.blood)

```bash
blood run 08-guarded.blood
```

Output:

```text
#######
too much
```

## Read the post

[How to Use Contracts in Blood](https://blog.petehouston.com/posts/blood-contracts) explains each example step by step.

- Previous: [How to Use Derive in Blood](../22-blood-derive)
- Next: [How Services Work in Blood](../24-blood-services)
- All posts: [Learn Blood Programming for Beginners](../README.md)
