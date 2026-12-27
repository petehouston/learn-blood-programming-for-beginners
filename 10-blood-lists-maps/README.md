# How to Use Lists and Maps in Blood

The code for the post [How to Use Lists and Maps in Blood](https://blog.petehouston.com/posts/blood-lists-maps). It belongs to the series [Learn Blood Programming for Beginners](https://blog.petehouston.com/series/learn-blood-programming-for-beginners) on [my blog](https://blog.petehouston.com).

Store many values in Blood with Vec, arrays, Map and Set. Add, read, sort, filter and remove items, and count things with a map.

> [!WARNING]
> Blood is early pre-alpha and will change a lot, with no backward compatibility before 1.0. The ownership checker has known gaps. The cryptography and TLS are unaudited. Do not use them in production.

## Get the code

```bash
git clone https://github.com/petehouston/learn-blood-programming-for-beginners.git
cd learn-blood-programming-for-beginners/10-blood-lists-maps
```

You need Blood 0.0.25. If you don't have it yet, see [How to Install Blood and Run Your First Program](https://blog.petehouston.com/posts/install-blood-first-program). A newer version may need small changes in the code.

## Run the examples

### Work with a list

File: [`01-vec.blood`](01-vec.blood)

```bash
blood run 01-vec.blood
```

Output:

```text
4: coffee, milk, bread, eggs
2: oat milk, bread
removed eggs at the end
```

### Read items safely

File: [`02-read-items.blood`](02-read-items.blood)

```bash
blood run 02-read-items.blood
```

Output:

```text
Ana
Mia
nobody
second: Leo
true 2
```

### A position that doesn't exist

File: [`03-out-of-bounds.blood`](03-out-of-bounds.blood)

```bash
blood run 03-out-of-bounds.blood
```

This one crashes, on purpose. The output is:

```text
blood trap: bounds_check in script:script.main at main.blood:4: index 3 out of bounds for len 3
```

### Sort and filter a list

File: [`04-sort-and-filter.blood`](04-sort-and-filter.blood)

```bash
blood run 04-sort-and-filter.blood
```

Output:

```text
sorted: [40, 70, 88, 95, 95]
highest first: [95, 95, 88, 70, 40]
good ones: [95, 95, 88]
cleaned: [95, 88, 70]
true false
```

### Slices and arrays

File: [`05-slices.blood`](05-slices.blood)

```bash
blood run 05-slices.blood
```

Output:

```text
week 27
first three days 13
weekend 1
limits 35
```

### Work with a map

File: [`06-map.blood`](06-map.blood)

```bash
blood run 06-map.blood
```

Output:

```text
2 kinds of fruit
apples: 10
plums: 0, known: false
removed 5 pears
1 left
```

### Go through a map

File: [`07-go-through-a-map.blood`](07-go-through-a-map.blood)

```bash
blood run 07-go-through-a-map.blood
```

Output:

```text
Mia is 29
Ana is 34
Leo is 41
in order: Ana, Leo, Mia
```

### Count votes

File: [`08-count.blood`](08-count.blood)

```bash
blood run 08-count.blood
```

Output:

```text
tea: 3
coffee: 2
juice: 1
```

### Find duplicates with a set

File: [`09-set.blood`](09-set.blood)

```bash
blood run 09-set.blood
```

Output:

```text
Ana is back
Leo is back
3 different visitors
true false
```

## Read the post

[How to Use Lists and Maps in Blood](https://blog.petehouston.com/posts/blood-lists-maps) explains each example step by step.

- Previous: [How to Write Functions in Blood](../09-blood-functions)
- Next: [How to Use Structs in Blood](../11-blood-structs)
- All posts: [Learn Blood Programming for Beginners](../README.md)
