# How Ownership Works in Blood

The code for the post [How Ownership Works in Blood](https://blog.petehouston.com/posts/blood-ownership). It belongs to the series [Learn Blood Programming for Beginners](https://blog.petehouston.com/series/learn-blood-programming-for-beginners) on [my blog](https://blog.petehouston.com).

Understand ownership in Blood, how values are borrowed, changed with mut and handed over with move, what views are, and when you need a clone.

> [!WARNING]
> Blood is early pre-alpha and will change a lot, with no backward compatibility before 1.0. The ownership checker has known gaps. The cryptography and TLS are unaudited. Do not use them in production.

## Get the code

```bash
git clone https://github.com/petehouston/learn-blood-programming-for-beginners.git
cd learn-blood-programming-for-beginners/16-blood-ownership
```

You need Blood 0.0.25. If you don't have it yet, see [How to Install Blood and Run Your First Program](https://blog.petehouston.com/posts/install-blood-first-program). A newer version may need small changes in the code.

## Run the examples

### A list lives as long as its owner

File: [`01-scope.blood`](01-scope.blood)

```bash
blood run 01-scope.blood
```

Output:

```text
3 numbers
2 names
```

### Lend a list to a function

File: [`02-borrow.blood`](02-borrow.blood)

```bash
blood run 02-borrow.blood
```

Output:

```text
3 prices, sum 49
```

### Let a function change the list

File: [`03-mut.blood`](03-mut.blood)

```bash
blood run 03-mut.blood
```

Output:

```text
108 216
```

### Use a list that was given away

File: [`04-use-after-move.blood`](04-use-after-move.blood)

```bash
blood run 04-use-after-move.blood
```

This one doesn't compile, on purpose. The message is:

```text
[access] rejected use_after_move: use of moved value `people` (moved at expr 7) — `.clone()` `people` before moving it (script:script.main) at 04-use-after-move.blood:10:49 (expr 22)
  --> 04-use-after-move.blood:10:49
   |
10 |     std.sys.Stdio.write_out("${team.name} has ${people.len()} members\n")?
 at 04-use-after-move.blood:9:37 (expr 7): `people` moved here
 --> 04-use-after-move.blood:9:37
  |
9 |     let team = Team.new("Red", move people)
error: 1 definition(s) refused
```

### Make a copy

File: [`05-clone.blood`](05-clone.blood)

```bash
blood run 05-clone.blood
```

Output:

```text
2 in the team, 3 people
```

### Change a list while looking at it

File: [`06-live-view.blood`](06-live-view.blood)

```bash
blood run 06-live-view.blood
```

This one doesn't compile, on purpose. The message is:

```text
[access] rejected live_view: cannot mutate or move `names` while view `first` borrows it (borrowed at expr 5) — finish using `first` first or `.clone()` it (script:script.main) at 06-live-view.blood:4:5 (expr 9)
 --> 06-live-view.blood:4:5
  |
4 |     names.push("Mia")
 at 06-live-view.blood:3:17 (expr 5): `first` borrows `names` here
 --> 06-live-view.blood:3:17
  |
3 |     let first = names[0]
error: 1 definition(s) refused
```

### Return a view of the longest word

File: [`07-return-view.blood`](07-return-view.blood)

```bash
blood run 07-return-view.blood
```

Output:

```text
thunder
```

### Return a view of a local text

File: [`08-view-of-a-local.blood`](08-view-of-a-local.blood)

```bash
blood run 08-view-of-a-local.blood
```

This one doesn't compile, on purpose. The message is:

```text
[access] rejected view_escapes: borrowed view (borrowed at expr 1) (script:script.line) at 08-view-of-a-local.blood:3:5 (expr 4)
 --> 08-view-of-a-local.blood:3:5
  |
3 |     text
 at 08-view-of-a-local.blood:2:16 (expr 1): borrowed here
 --> 08-view-of-a-local.blood:2:16
  |
2 |     let text = "-".repeat(width)
  hint: `text` is a borrowed view kept past its lender: write `.clone()` where the view is kept (a store, a return or an argument), give the owner up with `move` if the caller can, return `-> view T from { <parameter> }` to hand that parameter back, or declare `from {}` on the service or trait op when its result owns what it returns
error: 1 definition(s) refused
```

## Read the post

[How Ownership Works in Blood](https://blog.petehouston.com/posts/blood-ownership) explains each example step by step.

- Previous: [How to Use Defer in Blood](../15-blood-defer)
- Next: [Memory Management in Blood](../17-blood-memory-management)
- All posts: [Learn Blood Programming for Beginners](../README.md)
