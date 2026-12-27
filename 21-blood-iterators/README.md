# How to Use Iterators in Blood

The code for the post [How to Use Iterators in Blood](https://blog.petehouston.com/posts/blood-iterators). It belongs to the series [Learn Blood Programming for Beginners](https://blog.petehouston.com/series/learn-blood-programming-for-beginners) on [my blog](https://blog.petehouston.com).

Go through lists, texts, ranges and your own data in Blood, chain filter, map and fold, and write an iterator that works in a for loop.

> [!WARNING]
> Blood is early pre-alpha and will change a lot, with no backward compatibility before 1.0. The ownership checker has known gaps. The cryptography and TLS are unaudited. Do not use them in production.

## Get the code

```bash
git clone https://github.com/petehouston/learn-blood-programming-for-beginners.git
cd learn-blood-programming-for-beginners/21-blood-iterators
```

You need Blood 0.0.25. If you don't have it yet, see [How to Install Blood and Run Your First Program](https://blog.petehouston.com/posts/install-blood-first-program). A newer version may need small changes in the code.

## Run the examples

### Things you can go through

File: [`01-sources.blood`](01-sources.blood)

```bash
blood run 01-sources.blood
```

Output:

```text
Rome
Oslo
number 1
number 2
byte 0: n
byte 1: é
byte 3: !
Ana: 34
Leo: 41
```

### Pick, change and add up

File: [`02-filter-map-fold.blood`](02-filter-map-fold.blood)

```bash
blood run 02-filter-map-fold.blood
```

Output:

```text
[Ana, Mia] paid 12500 cents
```

### A chain of steps

File: [`03-chain.blood`](03-chain.blood)

```bash
blood run 03-chain.blood
```

Output:

```text
56
```

### The same as a loop

File: [`04-same-as-loop.blood`](04-same-as-loop.blood)

```bash
blood run 04-same-as-loop.blood
```

Output:

```text
56
```

### Ask for the next item

File: [`05-next-by-hand.blood`](05-next-by-hand.blood)

```bash
blood run 05-next-by-hand.blood
```

Output:

```text
1
2
then 3
true
```

### An iterator that counts down

File: [`06-countdown.blood`](06-countdown.blood)

```bash
blood run 06-countdown.blood
```

Output:

```text
3 ...
2 ...
1 ...
Go!
```

### Fibonacci numbers up to 100

File: [`07-fibonacci.blood`](07-fibonacci.blood)

```bash
blood run 07-fibonacci.blood
```

Output:

```text
[0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89]
```

### Blocks of lines

File: [`08-blocks.blood`](08-blocks.blood)

```bash
blood run 08-blocks.blood
```

Output:

```text
2 lines: Ana, Oslo
3 lines: Leo, Rome, Italy
1 lines: Mia
```

### Add up any sequence of numbers

File: [`09-any-iterator.blood`](09-any-iterator.blood)

```bash
blood run 09-any-iterator.blood
```

Output:

```text
10 10
[100, 3, 2, 1]
```

## Read the post

[How to Use Iterators in Blood](https://blog.petehouston.com/posts/blood-iterators) explains each example step by step.

- Previous: [How to Use Generics in Blood](../20-blood-generics)
- Next: [How to Use Derive in Blood](../22-blood-derive)
- All posts: [Learn Blood Programming for Beginners](../README.md)
