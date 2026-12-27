# Basic Syntax of Blood

The code for the post [Basic Syntax of Blood](https://blog.petehouston.com/posts/blood-basic-syntax). It belongs to the series [Learn Blood Programming for Beginners](https://blog.petehouston.com/series/learn-blood-programming-for-beginners) on [my blog](https://blog.petehouston.com).

Learn the basic syntax of Blood, from main and printing to comments, namespaces, blocks, naming rules and the way a function returns its result.

> [!WARNING]
> Blood is early pre-alpha and will change a lot, with no backward compatibility before 1.0. The ownership checker has known gaps. The cryptography and TLS are unaudited. Do not use them in production.

## Get the code

```bash
git clone https://github.com/petehouston/learn-blood-programming-for-beginners.git
cd learn-blood-programming-for-beginners/02-blood-basic-syntax
```

You need Blood 0.0.25. If you don't have it yet, see [How to Install Blood and Run Your First Program](https://blog.petehouston.com/posts/install-blood-first-program). A newer version may need small changes in the code.

## Run the examples

### A program with a constant and a function

File: [`01-first-look.blood`](01-first-look.blood)

```bash
blood run 01-first-look.blood
```

Output:

```text
You pay 1620 cents
```

### A main without needs

File: [`02-missing-needs.blood`](02-missing-needs.blood)

```bash
blood run 02-missing-needs.blood
```

This one doesn't compile, on purpose. The message is:

```text
[check] rejected service_wiring: this call needs `std.sys.Stdio`, which the enclosing definition does not hold — write `needs { std.sys.Stdio }` on it, or provide it at the root (script.main) at 02-missing-needs.blood:2:5 (expr 0)
 --> 02-missing-needs.blood:2:5
  |
2 |     std.sys.Stdio.write_out("Hello\n")
  hint: add `needs { std.sys.Stdio }` after the return type (`fn f(...) -> R needs { std.sys.Stdio }`), or at `main` or `test` provide a layer (`provide { MyLayer } { ... }`) or an `extern service` directly
error: 1 definition(s) refused
```

### Return an exit code

File: [`03-exit-code.blood`](03-exit-code.blood)

```bash
blood run 03-exit-code.blood
```

The message goes to the standard error output, and the exit code is 2.

Output:

```text
the config file is missing
```

### Print text

File: [`04-printing.blood`](04-printing.blood)

```bash
blood run 04-printing.blood
```

Output:

```text
one line
a tab:	and a "quote"
it costs $5
```

### A helper for printing

File: [`05-say-helper.blood`](05-say-helper.blood)

```bash
blood run 05-say-helper.blood
```

Output:

```text
first line
second line
```

### A forgotten question mark

File: [`06-missing-question-mark.blood`](06-missing-question-mark.blood)

```bash
blood run 06-missing-question-mark.blood
```

This one doesn't compile, on purpose. The message is:

```text
[check] rejected unhandled_failure: `std.sys.Stdio.write_out` raises `std.sys.IoError`, which is not handled here — write `try ...`, or handle them with `catch` (script.main) at 06-missing-question-mark.blood:2:5 (expr 0)
 --> 06-missing-question-mark.blood:2:5
  |
2 |     std.sys.Stdio.write_out("Hello\n")
  hint: propagate it with `expr?` (adding `fails { std.sys.IoError }` to the signature), or handle it here: `try { expr? } catch { std.sys.IoError { .. } => ... }` (or `expr ?? fallback` for a default). Inside a `test "..." { ... }` block no `fails` row is needed: a `?` there fails the test with that error
error: 1 definition(s) refused
```

### A text over several lines

File: [`07-long-text.blood`](07-long-text.blood)

```bash
blood run 07-long-text.blood
```

Output:

```text
Usage: tickets [command]
  list    show all tickets
  buy     buy a ticket
```

### Comments and documentation

File: [`08-comments.blood`](08-comments.blood)

```bash
blood run 08-comments.blood
```

Output:

```text
70.7
```

### Long lines and a block with a value

File: [`09-lines-and-blocks.blood`](09-lines-and-blocks.blood)

```bash
blood run 09-lines-and-blocks.blood
```

Output:

```text
9015 seconds are 150 minutes
```

### A namespace

File: [`10-namespaces.blood`](10-namespaces.blood)

```bash
blood run 10-namespaces.blood
```

Output:

```text
8 10
```

### A type and two functions

File: [`11-definitions.blood`](11-definitions.blood)

```bash
blood run 11-definitions.blood
```

Output:

```text
seat B12 for 35 dollars
```

### A misspelled name

File: [`12-misspelled-name.blood`](12-misspelled-name.blood)

```bash
blood run 12-misspelled-name.blood
```

This one doesn't compile, on purpose. The message is:

```text
[load] rejected unbound_name: cuont is not bound; did you mean count?; `$cuont` in a string interpolates `cuont`: write `$$` for a literal `$` (12-misspelled-name.blood) at 12-misspelled-name.blood:3:30
 --> 12-misspelled-name.blood:3:30
  |
3 |     std.sys.Stdio.write_out("$cuont\n")?
```

## Read the post

[Basic Syntax of Blood](https://blog.petehouston.com/posts/blood-basic-syntax) explains each example step by step.

- Previous: [How to Install Blood and Run Your First Program](../01-install-blood-first-program)
- Next: [Variables and Data Types in Blood](../03-blood-variables-data-types)
- All posts: [Learn Blood Programming for Beginners](../README.md)
