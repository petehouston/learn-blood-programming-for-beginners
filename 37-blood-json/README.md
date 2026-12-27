# How to Read and Write JSON in Blood

The code for the post [How to Read and Write JSON in Blood](https://blog.petehouston.com/posts/blood-json). It belongs to the series [Learn Blood Programming for Beginners](https://blog.petehouston.com/series/learn-blood-programming-for-beginners) on [my blog](https://blog.petehouston.com).

Turn Blood structs into JSON and back with a derive, rename fields, handle missing and wrong data, and walk through JSON of unknown shape.

> [!WARNING]
> Blood is early pre-alpha and will change a lot, with no backward compatibility before 1.0. The ownership checker has known gaps. The cryptography and TLS are unaudited. Do not use them in production.

## Get the code

```bash
git clone https://github.com/petehouston/learn-blood-programming-for-beginners.git
cd learn-blood-programming-for-beginners/37-blood-json
```

You need Blood 0.0.25. If you don't have it yet, see [How to Install Blood and Run Your First Program](https://blog.petehouston.com/posts/install-blood-first-program). A newer version may need small changes in the code.

## Run the examples

### A struct as JSON and back

File: [`01-encode-decode.blood`](01-encode-decode.blood)

```bash
blood run 01-encode-decode.blood
```

Output:

```text
{"title":"The Long Walk","pages":320,"read":false}
The Long Walk, 320 pages
```

### Nested data

File: [`02-nested.blood`](02-nested.blood)

```bash
blood run 02-nested.blood
```

Output:

```text
{
  "title": "Two Cooks",
  "authors": [
    {
      "name": "Ana",
      "born": 1980
    },
    {
      "name": "Leo",
      "born": null
    }
  ],
  "tags": [
    "food",
    "travel"
  ]
}
{"tea":12,"cake":3}
```

### Other names in the JSON

File: [`03-rename.blood`](03-rename.blood)

```bash
blood run 03-rename.blood
```

Output:

```text
{"firstName":"Ana","lastLogin":1700,"type":"admin"}
```

### Good and bad JSON

File: [`04-errors.blood`](04-errors.blood)

```bash
blood run 04-errors.blood
```

Output:

```text
ok: Item { name: tea, price: 2.5, count: 3, note: Option.None }
ok: Item { name: tea, price: 2.5, count: 1, note: Option.None }
bad: field `price`: expected f64, found Token.Str at 1:26 (byte 25)
bad: field `name`: expected str, found Token.Missing at 1:1 (byte 0)
bad: expected str, found Token.End at 1:17 (byte 16)
```

### Different kinds of events

File: [`05-enums.blood`](05-enums.blood)

```bash
blood run 05-enums.blood
```

Output:

```text
{"type":"Login","user":"leo"}
ana is here
ana paid 250 cents
```

### Walk through unknown JSON

File: [`06-value.blood`](06-value.blood)

```bash
blood run 06-value.blood
```

Output:

```text
Oslo
0: -3
1: 999
```

### Settings in a JSON file

File: [`07-settings.blood`](07-settings.blood)

```bash
blood run 07-settings.blood
```

Output:

```text
light, 14
now dark
```

## Read the post

[How to Read and Write JSON in Blood](https://blog.petehouston.com/posts/blood-json) explains each example step by step.

- Previous: [How to Read Command Line Arguments in Blood](../36-blood-command-line-arguments)
- Next: [How to Work With Dates and Times in Blood](../38-blood-dates-times)
- All posts: [Learn Blood Programming for Beginners](../README.md)
