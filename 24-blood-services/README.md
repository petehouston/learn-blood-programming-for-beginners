# How Services Work in Blood

The code for the post [How Services Work in Blood](https://blog.petehouston.com/posts/blood-services). It belongs to the series [Learn Blood Programming for Beginners](https://blog.petehouston.com/series/learn-blood-programming-for-beginners) on [my blog](https://blog.petehouston.com).

Learn what needs means in Blood, how services keep a function's contact with the outside visible, and how to swap a layer for a fake one in a test.

> [!WARNING]
> Blood is early pre-alpha and will change a lot, with no backward compatibility before 1.0. The ownership checker has known gaps. The cryptography and TLS are unaudited. Do not use them in production.

## Get the code

```bash
git clone https://github.com/petehouston/learn-blood-programming-for-beginners.git
cd learn-blood-programming-for-beginners/24-blood-services
```

You need Blood 0.0.25. If you don't have it yet, see [How to Install Blood and Run Your First Program](https://blog.petehouston.com/posts/install-blood-first-program). A newer version may need small changes in the code.

## Run the examples

### A greeting that looks at the clock

File: [`01-clock.blood`](01-clock.blood)

```bash
blood run 01-clock.blood
```

Output:

```text
true
```

### A clock that you can set

File: [`02-fake-clock.blood`](02-fake-clock.blood)

```bash
blood run 02-fake-clock.blood
```

Output:

```text
Good morning, Ana
Good day, Ana
```

### An environment made for the test

File: [`03-fake-env.blood`](03-fake-env.blood)

```bash
blood run 03-fake-env.blood
```

Output:

```text
Hello, stranger
Hello, Leo
```

### A service for messages

File: [`04-own-service.blood`](04-own-service.blood)

```bash
blood run 04-own-service.blood
```

Output:

```text
to ana@example.com: Your order is ready.
to leo@example.com: Your order is ready.
2 sent
2 not really sent
```

### A layer with a table of prices

File: [`05-layer-with-data.blood`](05-layer-with-data.blood)

```bash
blood run 05-layer-with-data.blood
```

Output:

```text
11
```

### A layer that counts

File: [`06-layer-with-state.blood`](06-layer-with-state.blood)

```bash
blood run 06-layer-with-state.blood
```

Output:

```text
home, visit 1
shop, visit 2
```

### A layer that logs every question

File: [`07-layers-on-layers.blood`](07-layers-on-layers.blood)

```bash
blood run 07-layers-on-layers.blood
```

Output:

```text
asked for tea: 3
asked for cake: 4
7
```

## Read the post

[How Services Work in Blood](https://blog.petehouston.com/posts/blood-services) explains each example step by step.

- Previous: [How to Use Contracts in Blood](../23-blood-contracts)
- Next: [How to Work With Bytes in Blood](../25-blood-bytes)
- All posts: [Learn Blood Programming for Beginners](../README.md)
