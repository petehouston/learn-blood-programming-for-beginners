# Memory Management in Blood

The code for the post [Memory Management in Blood](https://blog.petehouston.com/posts/blood-memory-management). It belongs to the series [Learn Blood Programming for Beginners](https://blog.petehouston.com/series/learn-blood-programming-for-beginners) on [my blog](https://blog.petehouston.com).

See where Blood stores your values, what a clone or a growing list costs, how trees and boxes work, and how an arena frees many values at once.

> [!WARNING]
> Blood is early pre-alpha and will change a lot, with no backward compatibility before 1.0. The ownership checker has known gaps. The cryptography and TLS are unaudited. Do not use them in production.

## Get the code

```bash
git clone https://github.com/petehouston/learn-blood-programming-for-beginners.git
cd learn-blood-programming-for-beginners/17-blood-memory-management
```

You need Blood 0.0.25. If you don't have it yet, see [How to Install Blood and Run Your First Program](https://blog.petehouston.com/posts/install-blood-first-program). A newer version may need small changes in the code.

## Run the examples

### The size of some types in bytes

File: [`01-sizes.blood`](01-sizes.blood)

```bash
blood run 01-sizes.blood
```

Output:

```text
bool   1
u64    8
Point  16
str    24
list   24
```

### Count allocations

File: [`02-count-allocations.blood`](02-count-allocations.blood)

```bash
blood run 02-count-allocations.blood
```

Output:

```text
make a list: 1
clone it: 1
a short text: 0
a long text: 1
3 12 120
```

### A growing list and a planned one

File: [`03-capacity.blood`](03-capacity.blood)

```bash
blood run 03-capacity.blood
```

Output:

```text
grown: 9 allocations, room for 1024
planned: 1 allocation, room for 1000
```

### A struct inside of itself

File: [`04-infinite-size.blood`](04-infinite-size.blood)

```bash
blood run 04-infinite-size.blood
```

This one doesn't compile, on purpose. The message is:

```text
[contract] rejected unsupported_type: it holds itself by value, so its size is infinite; put the recursion behind a variant of a recursive enum or a buffer (Folder) at 04-infinite-size.blood:1:28
 --> 04-infinite-size.blood:1:28
  |
1 | struct Folder { name: str, parent: Folder }
error: 1 definition(s) refused
```

### A tree of folders

File: [`05-tree.blood`](05-tree.blood)

```bash
blood run 05-tree.blood
```

Output:

```text
home
  music
  pictures
    2025
    2026
5 folders
```

### Prime numbers with an arena

File: [`06-arena.blood`](06-arena.blood)

```bash
blood run 06-arena.blood
```

Output:

```text
25 below 100
78498 below a million
```

### A value with two holders

File: [`07-shared.blood`](07-shared.blood)

```bash
blood run 07-shared.blood
```

Output:

```text
10 letters, 2 holders
```

## Read the post

[Memory Management in Blood](https://blog.petehouston.com/posts/blood-memory-management) explains each example step by step.

- Previous: [How Ownership Works in Blood](../16-blood-ownership)
- Next: [How to Use Closures in Blood](../18-blood-closures)
- All posts: [Learn Blood Programming for Beginners](../README.md)
