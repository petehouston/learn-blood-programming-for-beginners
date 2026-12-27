# How to Organize Blood Code With Namespaces

The code for the post [How to Organize Blood Code With Namespaces](https://blog.petehouston.com/posts/blood-namespaces). It belongs to the series [Learn Blood Programming for Beginners](https://blog.petehouston.com/series/learn-blood-programming-for-beginners) on [my blog](https://blog.petehouston.com).

Split a Blood program into several files with namespaces, choose what's public with pub and priv, and build more than one program from a package.

> [!WARNING]
> Blood is early pre-alpha and will change a lot, with no backward compatibility before 1.0. The ownership checker has known gaps. The cryptography and TLS are unaudited. Do not use them in production.

## Get the code

```bash
git clone https://github.com/petehouston/learn-blood-programming-for-beginners.git
cd learn-blood-programming-for-beginners/26-blood-namespaces
```

You need Blood 0.0.25. If you don't have it yet, see [How to Install Blood and Run Your First Program](https://blog.petehouston.com/posts/install-blood-first-program). A newer version may need small changes in the code.

## Run the examples

### There is no use

File: [`01-no-use.blood`](01-no-use.blood)

```bash
blood run 01-no-use.blood
```

This one doesn't compile, on purpose. The message is:

```text
[load] rejected syntax_error: Blood has no `use`: write a name's full path where you use it (`std.text.trim(s)`), and list other packages under `deps` in `package.blood` (01-no-use.blood) at 01-no-use.blood:1:1
 --> 01-no-use.blood:1:1
  |
1 | use shop.prices
```

### Run the shop

Folder: [`shop`](shop)

```bash
cd shop
blood run
cd ..
```

Output:

```text
12.00
10.80
```

### Run another main function

Folder: [`shop`](shop)

```bash
cd shop
blood run shop.tools.list
cd ..
```

Output:

```text
tea: 3.00
cake: 5.04
juice: 3.66
```

### Something that is private

Folder: [`closed`](closed)

```bash
cd closed
blood check
cd ..
```

This one fails on purpose.

Output:

```text
[load] rejected unbound_name: `shop.prices.add_tax` is `priv` in `prices.blood`: visible only in its own file or same-namespace sibling files — make it `pub` to use it from another namespace (main.blood) at main.blood:4:31
 --> main.blood:4:31
  |
4 |     std.sys.Stdio.eprintln("${shop.prices.add_tax(100)}")
```

### A wrong name

Folder: [`typo`](typo)

```bash
cd typo
blood check
cd ..
```

This one fails on purpose.

Output:

```text
[load] rejected unbound_name: shop.price.text is not bound; did you mean shop.prices.text or std.Uuid.text or std.sys.IpAddr.text? (main.blood) at main.blood:4:28
 --> main.blood:4:28
  |
4 |     std.sys.Stdio.eprintln(shop.price.text(500))
```

## Read the post

[How to Organize Blood Code With Namespaces](https://blog.petehouston.com/posts/blood-namespaces) explains each example step by step.

- Previous: [How to Work With Bytes in Blood](../25-blood-bytes)
- Next: [How to Manage Packages in Blood](../27-manage-blood-packages)
- All posts: [Learn Blood Programming for Beginners](../README.md)
