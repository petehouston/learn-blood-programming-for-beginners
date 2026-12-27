# How to Use Defer in Blood

The code for the post [How to Use Defer in Blood](https://blog.petehouston.com/posts/blood-defer). It belongs to the series [Learn Blood Programming for Beginners](https://blog.petehouston.com/series/learn-blood-programming-for-beginners) on [my blog](https://blog.petehouston.com).

Use defer in Blood to close files and clean up on every way out of a function, and errdefer to undo half-finished work when something fails.

> [!WARNING]
> Blood is early pre-alpha and will change a lot, with no backward compatibility before 1.0. The ownership checker has known gaps. The cryptography and TLS are unaudited. Do not use them in production.

## Get the code

```bash
git clone https://github.com/petehouston/learn-blood-programming-for-beginners.git
cd learn-blood-programming-for-beginners/15-blood-defer
```

You need Blood 0.0.25. If you don't have it yet, see [How to Install Blood and Run Your First Program](https://blog.petehouston.com/posts/install-blood-first-program). A newer version may need small changes in the code.

## Run the examples

### The oven goes off in any case

File: [`01-first-defer.blood`](01-first-defer.blood)

```bash
blood run 01-first-defer.blood
```

Output:

```text
oven on
cooking pizza
oven off
oven on
no oven needed
oven off
```

### A defer in a loop

File: [`02-defer-in-loop.blood`](02-defer-in-loop.blood)

```bash
blood run 02-defer-in-loop.blood
```

Output:

```text
open the door for Ana
welcome, Ana
close the door
open the door for Leo
close the door
open the door for Mia
welcome, Mia
close the door
everybody is here
```

### Last in, first out

File: [`03-order.blood`](03-order.blood)

```bash
blood run 03-order.blood
```

Output:

```text
open the house
open the safe
take the money
lock the safe
lock the house
```

### Free the seat if the payment fails

File: [`04-errdefer.blood`](04-errdefer.blood)

```bash
blood run 04-errdefer.blood
```

Output:

```text
reserve A1
send the ticket for A1
reserve A2
free A2 again
A2 was not booked
```

### Close a file in any case

File: [`05-file.blood`](05-file.blood)

```bash
blood run 05-file.blood
```

Output:

```text
milk
bread
eggs
```

### A file that is never closed

File: [`06-forgotten-close.blood`](06-forgotten-close.blood)

```bash
blood run 06-forgotten-close.blood
```

This one doesn't compile, on purpose. The message is:

```text
[access] rejected linear_not_consumed: linear value `file` must be consumed before scope exit (script:script.write_line) at 06-forgotten-close.blood:3:5 (expr 7)
 --> 06-forgotten-close.blood:3:5
  |
3 |     std.sys.Fs.write_all(file, "hello\n")?
 at 06-forgotten-close.blood:2:16 (expr 2): `file` bound here
 --> 06-forgotten-close.blood:2:16
  |
2 |     let file = std.sys.Fs.open(path, std.sys.OpenHow.Truncate)?
  hint: consume `file` on every exit path (e.g. `close(move file)` or return it)
error: 1 definition(s) refused
```

### A value that must be used up

File: [`07-linear-struct.blood`](07-linear-struct.blood)

```bash
blood run 07-linear-struct.blood
```

Output:

```text
order 7 is done
```

## Read the post

[How to Use Defer in Blood](https://blog.petehouston.com/posts/blood-defer) explains each example step by step.

- Previous: [Error Handling in Blood](../14-blood-error-handling)
- Next: [How Ownership Works in Blood](../16-blood-ownership)
- All posts: [Learn Blood Programming for Beginners](../README.md)
