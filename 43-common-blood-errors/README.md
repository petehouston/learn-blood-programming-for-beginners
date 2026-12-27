# Common Blood Errors and How to Fix Them

The code for the post [Common Blood Errors and How to Fix Them](https://blog.petehouston.com/posts/common-blood-errors). It belongs to the series [Learn Blood Programming for Beginners](https://blog.petehouston.com/series/learn-blood-programming-for-beginners) on [my blog](https://blog.petehouston.com).

What the most frequent messages of the Blood compiler mean, with a small example of each mistake and the change that makes it go away.

> [!WARNING]
> Blood is early pre-alpha and will change a lot, with no backward compatibility before 1.0. The ownership checker has known gaps. The cryptography and TLS are unaudited. Do not use them in production.

## Get the code

```bash
git clone https://github.com/petehouston/learn-blood-programming-for-beginners.git
cd learn-blood-programming-for-beginners/43-common-blood-errors
```

You need Blood 0.0.25. If you don't have it yet, see [How to Install Blood and Run Your First Program](https://blog.petehouston.com/posts/install-blood-first-program). A newer version may need small changes in the code.

## Run the examples

### A typo in a name

File: [`01-unbound.blood`](01-unbound.blood)

```bash
blood run 01-unbound.blood
```

This one doesn't compile, on purpose. The message is:

```text
[load] rejected unbound_name: prise is not bound; did you mean price? (01-unbound.blood) at 01-unbound.blood:3:31
 --> 01-unbound.blood:3:31
  |
3 |     std.sys.Stdio.eprintln("${prise * 2}")
```

### A text instead of a number

File: [`02-mismatch.blood`](02-mismatch.blood)

```bash
blood run 02-mismatch.blood
```

This one doesn't compile, on purpose. The message is:

```text
[check] rejected type_mismatch: expected `u64`, found `str` (script.main) at 02-mismatch.blood:5:38 (expr 9)
 --> 02-mismatch.blood:5:38
  |
5 |     std.sys.Stdio.eprintln("${double(text)}")
error: 1 definition(s) refused
```

### Numbers without a type

File: [`03-untyped.blood`](03-untyped.blood)

```bash
blood run 03-untyped.blood
```

This one doesn't compile, on purpose. The message is:

```text
[check] rejected type_mismatch: found `?0`; this expression's type is still open — annotate the binding or the argument (script.main) at 03-untyped.blood:2:19 (expr 3)
 --> 03-untyped.blood:2:19
  |
2 |     let cases = [(100, 90), (5, 3)]
error: 1 definition(s) refused
```

### Join texts with a plus

File: [`04-plus.blood`](04-plus.blood)

```bash
blood run 04-plus.blood
```

This one doesn't compile, on purpose. The message is:

```text
[check] rejected invalid_operator: found `str`; `str` has no `+`: interpolate, `"${a}${b}"` or `"${a}y"`, or append to an owned copy, `let s = a.clone(); s.push(b)` (script.main) at 04-plus.blood:3:20 (expr 3)
 --> 04-plus.blood:3:20
  |
3 |     let greeting = "Hello, " + name
error: 1 definition(s) refused
```

### Use a value after giving it away

File: [`05-moved.blood`](05-moved.blood)

```bash
blood run 05-moved.blood
```

This one doesn't compile, on purpose. The message is:

```text
[access] rejected use_after_move: use of moved value `letter` (moved at expr 6) — `.clone()` `letter` before moving it (script:script.main) at 05-moved.blood:6:52 (expr 19)
 --> 05-moved.blood:6:52
  |
6 |     std.sys.Stdio.eprintln("$lines lines, first: ${letter[0]}")
 at 05-moved.blood:5:27 (expr 6): `letter` moved here
 --> 05-moved.blood:5:27
  |
5 |     let lines = send(move letter)
error: 1 definition(s) refused
```

### Return a part of a list

File: [`06-view.blood`](06-view.blood)

```bash
blood run 06-view.blood
```

This one doesn't compile, on purpose. The message is:

```text
[access] rejected view_escapes: borrowed view (borrowed at expr 0) (script:script.first) at 06-view.blood:1:36 (expr 0)
 --> 06-view.blood:1:36
  |
1 | fn first(names: Vec<str>) -> str { names[0] }
 at 06-view.blood:1:36 (expr 0): borrows `names` here
 --> 06-view.blood:1:36
  |
1 | fn first(names: Vec<str>) -> str { names[0] }
  hint: the view borrows `names` past its lender: return `-> view T from { names }` to hand it back, write `.clone()` where the view is kept, take `move` if the caller can give it up, or declare `from {}` on the service or trait op when its result owns what it returns
error: 1 definition(s) refused
```

### Change a parameter without mut

File: [`07-not-mut.blood`](07-not-mut.blood)

```bash
blood run 07-not-mut.blood
```

This one doesn't compile, on purpose. The message is:

```text
[check] rejected cannot_mutate_immutable_borrow: this parameter is a read borrow, so it cannot be written through: declare it `mut` in the signature (`mut x: T`) and pass `mut x` at every call site, or mutate an owned `x.clone()` (script.add_tax) at 07-not-mut.blood:2:32 (expr 6)
 --> 07-not-mut.blood:2:32
  |
2 |     for i in 0..prices.len() { prices[i] += prices[i] / 5 }
error: 1 definition(s) refused
```

### An error that nobody handles

File: [`08-unhandled.blood`](08-unhandled.blood)

```bash
blood run 08-unhandled.blood
```

This one doesn't compile, on purpose. The message is:

```text
[check] rejected unhandled_failure: `std.text.parse_u64` raises `std.Overflow`, `std.Malformed`, which are not handled here — write `try ...`, or handle them with `catch` (script.read_age) at 08-unhandled.blood:2:5 (expr 0)
 --> 08-unhandled.blood:2:5
  |
2 |     std.text.parse_u64(text)
  hint: propagate it with `expr?` (adding `fails { std.Overflow, std.Malformed }` to the signature), or handle it here: `try { expr? } catch { std.Overflow { .. } => ... }` (or `expr ?? fallback` for a default). Inside a `test "..." { ... }` block no `fails` row is needed: a `?` there fails the test with that error
error: 1 definition(s) refused
```

### A function prints without saying so

File: [`09-service.blood`](09-service.blood)

```bash
blood run 09-service.blood
```

This one doesn't compile, on purpose. The message is:

```text
[check] rejected service_wiring: this call needs `std.sys.Stdio`, which the enclosing definition does not hold — write `needs { std.sys.Stdio }` on it, or provide it at the root (script.log) at 09-service.blood:2:5 (expr 0)
 --> 09-service.blood:2:5
  |
2 |     std.sys.Stdio.eprintln("log: $text")
  hint: add `needs { std.sys.Stdio }` after the return type (`fn f(...) -> R needs { std.sys.Stdio }`), or at `main` or `test` provide a layer (`provide { MyLayer } { ... }`) or an `extern service` directly
error: 1 definition(s) refused
```

### A case is missing

File: [`10-match-gap.blood`](10-match-gap.blood)

```bash
blood run 10-match-gap.blood
```

This one doesn't compile, on purpose. The message is:

```text
[check] rejected non_exhaustive_match: no arm matches `Yellow`; add an arm for each, or a `_ =>` arm (script.action) at 10-match-gap.blood:4:5 (expr 0)
 --> 10-match-gap.blood:4:5
  |
4 |     match light {
5 |         .Red => "stop",
6 |         .Green => "go",
7 |     }
error: 1 definition(s) refused
```

### Print a struct without Show

File: [`11-no-show.blood`](11-no-show.blood)

```bash
blood run 11-no-show.blood
```

This one doesn't compile, on purpose. The message is:

```text
[check] rejected trait_impl: no impl of `std.Show` for `script.Point` (script.main) at 11-no-show.blood:5:29 (expr 9)
 --> 11-no-show.blood:5:29
  |
5 |     std.sys.Stdio.eprintln("$p")
  hint: add `@derive(std.Show)` on `script.Point`, or write `impl std.Show for script.Point { ... }`
error: 1 definition(s) refused
```

### A file that's never closed

File: [`12-linear.blood`](12-linear.blood)

```bash
blood run 12-linear.blood
```

This one doesn't compile, on purpose. The message is:

```text
[access] rejected linear_not_consumed: linear value `file` must be consumed before scope exit (script:script.main) at 12-linear.blood:3:5 (expr 7)
 --> 12-linear.blood:3:5
  |
3 |     std.sys.Fs.write_all(file, "one more line\n")?
 at 12-linear.blood:2:16 (expr 2): `file` bound here
 --> 12-linear.blood:2:16
  |
2 |     let file = std.sys.Fs.open("notes.txt", std.sys.OpenHow.Append)?
  hint: consume `file` on every exit path (e.g. `close(move file)` or return it)
error: 1 definition(s) refused
```

### An item that doesn't exist

File: [`13-bounds.blood`](13-bounds.blood)

```bash
blood run 13-bounds.blood
```

This one crashes, on purpose. The output is:

```text
blood trap: bounds_check in script:script.third at main.blood:1: index 2 out of bounds for len 2
```

### Less than zero

File: [`14-overflow.blood`](14-overflow.blood)

```bash
blood run 14-overflow.blood
```

This one crashes, on purpose. The output is:

```text
blood trap: integer_overflow in script:script.left at main.blood:1
```

## Read the post

[Common Blood Errors and How to Fix Them](https://blog.petehouston.com/posts/common-blood-errors) explains each example step by step.

- Previous: [How to Compile Blood to WebAssembly](../42-blood-webassembly)
- Next: [How to Build a Number Guessing Game in Blood](../44-blood-number-guessing-game)
- All posts: [Learn Blood Programming for Beginners](../README.md)
