# How to Use Loops in Blood

The code for the post [How to Use Loops in Blood](https://blog.petehouston.com/posts/blood-loops). It belongs to the series [Learn Blood Programming for Beginners](https://blog.petehouston.com/series/learn-blood-programming-for-beginners) on [my blog](https://blog.petehouston.com).

Repeat work in Blood with for, while and loop, count with ranges, change list items in place, and leave a loop with break or a result.

> [!WARNING]
> Blood is early pre-alpha and will change a lot, with no backward compatibility before 1.0. The ownership checker has known gaps. The cryptography and TLS are unaudited. Do not use them in production.

## Get the code

```bash
git clone https://github.com/petehouston/learn-blood-programming-for-beginners.git
cd learn-blood-programming-for-beginners/08-blood-loops
```

You need Blood 0.0.25. If you don't have it yet, see [How to Install Blood and Run Your First Program](https://blog.petehouston.com/posts/install-blood-first-program). A newer version may need small changes in the code.

## Run the examples

### Go through a list and a range

File: [`01-for.blood`](01-for.blood)

```bash
blood run 01-for.blood
```

Output:

```text
Welcome, Ana
Welcome, Leo
Welcome, Mia
1 squared is 1
2 squared is 4
3 squared is 9
```

### Go through a list with numbers

File: [`02-numbered-list.blood`](02-numbered-list.blood)

```bash
blood run 02-numbered-list.blood
```

Output:

```text
1. Ana
2. Leo
3. Mia
```

### Count down and in steps

File: [`03-count-down.blood`](03-count-down.blood)

```bash
blood run 03-count-down.blood
```

Output:

```text
3...
2...
1...
Go!
0 minutes
5 minutes
10 minutes
15 minutes
```

### Sum, maximum and average

File: [`04-sum.blood`](04-sum.blood)

```bash
blood run 04-sum.blood
```

Output:

```text
sum 74, highest 30
average 18.5
```

### Make a list from a list

File: [`05-comprehension.blood`](05-comprehension.blood)

```bash
blood run 05-comprehension.blood
```

Output:

```text
[24, 60, 14, 50]
```

### Change items in place

File: [`06-change-items.blood`](06-change-items.blood)

```bash
blood run 06-change-items.blood
```

Output:

```text
[13, 31, 8]
```

### Add to a list during the loop

File: [`07-change-while-looping.blood`](07-change-while-looping.blood)

```bash
blood run 07-change-while-looping.blood
```

This one doesn't compile, on purpose. The message is:

```text
[access] rejected aliased_loop_source: cannot mutate `numbers` while iterating over it (borrowed at expr 6) — collect edits or iterate over a `.clone()` (script:script.main) at 07-change-while-looping.blood:4:21 (expr 12)
 --> 07-change-while-looping.blood:4:21
  |
4 |         if n == 2 { numbers.push(20) }
 at 07-change-while-looping.blood:3:5 (expr 6): borrows `numbers` here
 --> 07-change-while-looping.blood:3:5
  |
3 |     for n in numbers {
4 |         if n == 2 { numbers.push(20) }
5 |     }
error: 1 definition(s) refused
```

### Repeat while something is true

File: [`08-while.blood`](08-while.blood)

```bash
blood run 08-while.blood
```

Output:

```text
9 years
fold
dry
wash
```

### Skip and stop

File: [`09-break-continue.blood`](09-break-continue.blood)

```bash
blood run 09-break-continue.blood
```

Output:

```text
name: Ana
city: Oslo
```

### Leave two loops at once

File: [`10-nested-loops.blood`](10-nested-loops.blood)

```bash
blood run 10-nested-loops.blood
```

Output:

```text
row 1, column 1
```

### Search with for and else

File: [`11-for-else.blood`](11-for-else.blood)

```bash
blood run 11-for-else.blood
```

Output:

```text
150
0
```

### Loop until a break

File: [`12-loop.blood`](12-loop.blood)

```bash
blood run 12-loop.blood
```

Output:

```text
111 steps
```

### A loop with its own state

File: [`13-loop-with-state.blood`](13-loop-with-state.blood)

```bash
blood run 13-loop-with-state.blood
```

Output:

```text
1024 81
```

## Read the post

[How to Use Loops in Blood](https://blog.petehouston.com/posts/blood-loops) explains each example step by step.

- Previous: [How to Use Conditionals in Blood](../07-blood-conditionals)
- Next: [How to Write Functions in Blood](../09-blood-functions)
- All posts: [Learn Blood Programming for Beginners](../README.md)
