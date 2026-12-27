# How to Use Strings in Blood

The code for the post [How to Use Strings in Blood](https://blog.petehouston.com/posts/blood-strings). It belongs to the series [Learn Blood Programming for Beginners](https://blog.petehouston.com/series/learn-blood-programming-for-beginners) on [my blog](https://blog.petehouston.com).

Learn how to join, search, split, trim and format strings in Blood, how text is stored as UTF-8, and why a length in bytes can surprise you.

> [!WARNING]
> Blood is early pre-alpha and will change a lot, with no backward compatibility before 1.0. The ownership checker has known gaps. The cryptography and TLS are unaudited. Do not use them in production.

## Get the code

```bash
git clone https://github.com/petehouston/learn-blood-programming-for-beginners.git
cd learn-blood-programming-for-beginners/06-blood-strings
```

You need Blood 0.0.25. If you don't have it yet, see [How to Install Blood and Run Your First Program](https://blog.petehouston.com/posts/install-blood-first-program). A newer version may need small changes in the code.

## Run the examples

### Put values into a text

File: [`01-interpolation.blood`](01-interpolation.blood)

```bash
blood run 01-interpolation.blood
```

Output:

```text
Ana has 3 items, the first costs 12 dollars
```

### Join texts

File: [`02-join-texts.blood`](02-join-texts.blood)

```bash
blood run 02-join-texts.blood
```

Output:

```text
Ada Lovelace
Rome, Oslo, Lima
----------------
```

### Search and cut

File: [`03-search.blood`](03-search.blood)

```bash
blood run 03-search.blood
```

Output:

```text
true false
true false
3 times the letter o
the dash is at position 7
holiday and photo.jpg
holiday_photo.jpg
holiday-photo
```

### Split a text into parts

File: [`04-split.blood`](04-split.blood)

```bash
blood run 04-split.blood
```

Output:

```text
[Rome] [Rome]
[ 2873000 ] [2873000]
[Italy] [Italy]
Rome | 2873000 | Italy
3 words, the last is three
color is dark=blue
```

### Bytes and characters

File: [`05-characters.blood`](05-characters.blood)

```bash
blood run 05-characters.blood
```

Output:

```text
5 bytes, 4 characters
c is number 99
a is number 97
f is number 102
é is number 233
first byte: 99
```

### Cut a character in half

File: [`06-cut-a-character.blood`](06-cut-a-character.blood)

```bash
blood run 06-cut-a-character.blood
```

This one crashes, on purpose. The output is:

```text
caf
blood trap: utf8_boundary in script:script.main at main.blood:4
hint: slice at a character boundary (`s.get_view`, `s.is_char_boundary`, `s.floor_char_boundary`, `s.chars()`, `s.char_indices()`), or validate raw UTF-8 bytes from buffers/FFI with `std.bytes.validate_utf8`
```

### Change the case

File: [`07-upper-lower.blood`](07-upper-lower.blood)

```bash
blood run 07-upper-lower.blood
```

Output:

```text
CRÈME BRÛLÉE
crème brûlée
CRèME BRûLéE
true
```

### A table with columns

File: [`08-table.blood`](08-table.blood)

```bash
blood run 08-table.blood
```

Output:

```text
Coffee      ..3.50
Sandwich    ..7.25
Juice       .12.00
```

### Build a report

File: [`09-builder.blood`](09-builder.blood)

```bash
blood run 09-builder.blood
```

Output:

```text
Visitors
day 1: 40
day 2: 80
day 3: 120
```

## Read the post

[How to Use Strings in Blood](https://blog.petehouston.com/posts/blood-strings) explains each example step by step.

- Previous: [How to Use Operators in Blood](../05-blood-operators)
- Next: [How to Use Conditionals in Blood](../07-blood-conditionals)
- All posts: [Learn Blood Programming for Beginners](../README.md)
