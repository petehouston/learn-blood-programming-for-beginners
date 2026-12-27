# How to Work With Bytes in Blood

The code for the post [How to Work With Bytes in Blood](https://blog.petehouston.com/posts/blood-bytes). It belongs to the series [Learn Blood Programming for Beginners](https://blog.petehouston.com/series/learn-blood-programming-for-beginners) on [my blog](https://blog.petehouston.com).

Handle raw data in Blood with byte lists and slices, convert text to bytes and back, build a buffer, and read a binary file format step by step.

> [!WARNING]
> Blood is early pre-alpha and will change a lot, with no backward compatibility before 1.0. The ownership checker has known gaps. The cryptography and TLS are unaudited. Do not use them in production.

## Get the code

```bash
git clone https://github.com/petehouston/learn-blood-programming-for-beginners.git
cd learn-blood-programming-for-beginners/25-blood-bytes
```

You need Blood 0.0.25. If you don't have it yet, see [How to Install Blood and Run Your First Program](https://blog.petehouston.com/posts/install-blood-first-program). A newer version may need small changes in the code.

## Run the examples

### Three bytes in three forms

File: [`01-first-bytes.blood`](01-first-bytes.blood)

```bash
blood run 01-first-bytes.blood
```

Output:

```text
[72, 105, 33] true
Hi!
486921
```

### The bytes of a text

File: [`02-text-as-bytes.blood`](02-text-as-bytes.blood)

```bash
blood run 02-text-as-bytes.blood
```

Output:

```text
3 bytes: 116 101 97
4 bytes: 116 104 195 169
3 bytes: 0 255 10
```

### Turn bytes into a text

File: [`03-bytes-to-text.blood`](03-bytes-to-text.blood)

```bash
blood run 03-bytes-to-text.blood
```

Output:

```text
thé
not a text
true, 3 characters
```

### Build a small header

File: [`04-bytes-buffer.blood`](04-bytes-buffer.blood)

```bash
blood run 04-bytes-buffer.blood
```

Output:

```text
11 bytes
4c4f47310701f4f4010000
```

### The size of a PNG image

File: [`05-png-size.blood`](05-png-size.blood)

```bash
blood run 05-png-size.blood
```

Output:

```text
640 x 480
true
```

### Read one value after the other

File: [`06-reader.blood`](06-reader.blood)

```bash
blood run 06-reader.blood
```

Output:

```text
LOG1, version 7, 500 and 500, 2 bytes left
too short
```

### Scramble and restore a message

File: [`07-scramble.blood`](07-scramble.blood)

```bash
blood run 07-scramble.blood
```

Output:

```text
1e000606451916450206451a1c0a0d
meet me at noon
```

## Read the post

[How to Work With Bytes in Blood](https://blog.petehouston.com/posts/blood-bytes) explains each example step by step.

- Previous: [How Services Work in Blood](../24-blood-services)
- Next: [How to Organize Blood Code With Namespaces](../26-blood-namespaces)
- All posts: [Learn Blood Programming for Beginners](../README.md)
