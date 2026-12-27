# How to Manage Packages in Blood

The code for the post [How to Manage Packages in Blood](https://blog.petehouston.com/posts/manage-blood-packages). It belongs to the series [Learn Blood Programming for Beginners](https://blog.petehouston.com/series/learn-blood-programming-for-beginners) on [my blog](https://blog.petehouston.com).

Add a package to a Blood project, pin its version with the lock file, limit what it may access, and share your own code in a workspace.

> [!WARNING]
> Blood is early pre-alpha and will change a lot, with no backward compatibility before 1.0. The ownership checker has known gaps. The cryptography and TLS are unaudited. Do not use them in production.

## Get the code

```bash
git clone https://github.com/petehouston/learn-blood-programming-for-beginners.git
cd learn-blood-programming-for-beginners/27-manage-blood-packages
```

You need Blood 0.0.25. If you don't have it yet, see [How to Install Blood and Run Your First Program](https://blog.petehouston.com/posts/install-blood-first-program). A newer version may need small changes in the code.

## Run the examples

### A program with a package

Folder: [`bill`](bill)

```bash
cd bill
blood run
cd ..
```

Output:

```text
[33.34, 33.33, 33.33]
[0.02, 0.01, 0.01, 0.01]
can't share a lot
```

### Why is this package here?

Folder: [`bill`](bill)

```bash
cd bill
blood pkg why decimal
cd ..
```

Output:

```text
decimal 0.1.0
  source: https://github.com/anomalyco/blood.git, tag=v0.0.25, rev=427981f4d5a5, path=pkg/decimal, blake3:918f0356d5f8815f6728cfc382a3557830a76ac40cb9e5f049c0be0b02c6ac98
  caps: []
  allow_ffi: false
  chains:
    bill -> decimal
```

### A workspace with two packages

Folder: [`desk`](desk)

```bash
cd desk
blood run app.main
cd ..
```

Output:

```text
Stop! has 5 letters
```

## Read the post

[How to Manage Packages in Blood](https://blog.petehouston.com/posts/manage-blood-packages) explains each example step by step.

- Previous: [How to Organize Blood Code With Namespaces](../26-blood-namespaces)
- Next: [How to Write Unit Tests in Blood](../28-blood-unit-tests)
- All posts: [Learn Blood Programming for Beginners](../README.md)
