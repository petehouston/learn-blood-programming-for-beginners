# Build a Desktop App in Blood

The code for the post [Build a Desktop App in Blood](https://blog.petehouston.com/posts/blood-desktop-app). It belongs to the series [Learn Blood Programming for Beginners](https://blog.petehouston.com/series/learn-blood-programming-for-beginners) on [my blog](https://blog.petehouston.com).

Build a tea timer with a real window in Blood, using the ui package for layout, buttons, messages and a countdown, plus tests without a window.

> [!WARNING]
> Blood is early pre-alpha and will change a lot, with no backward compatibility before 1.0. The ownership checker has known gaps. The cryptography and TLS are unaudited. Do not use them in production.

## Get the code

```bash
git clone https://github.com/petehouston/learn-blood-programming-for-beginners.git
cd learn-blood-programming-for-beginners/48-blood-desktop-app
```

You need Blood 0.0.25. If you don't have it yet, see [How to Install Blood and Run Your First Program](https://blog.petehouston.com/posts/install-blood-first-program). A newer version may need small changes in the code.

The package `ui` needs a few more things on your computer, especially on Linux. The post has the list.

## Run the examples

### A window with a counter

Folder: [`counter`](counter)

```bash
cd counter
blood run
cd ..
```

### The tea timer

Folder: [`tea`](tea)

```bash
cd tea
blood run
cd ..
```

### Run the tests

Folder: [`tea`](tea)

```bash
cd tea
blood test
cd ..
```

Output:

```text
ok listed=0 picked=3 executed=3 passed=3 failed=0 skipped=0 refused=0
```

## Read the post

[Build a Desktop App in Blood](https://blog.petehouston.com/posts/blood-desktop-app) explains each example step by step.

- Previous: [How to Build a REST API in Blood](../47-blood-rest-api)
- All posts: [Learn Blood Programming for Beginners](../README.md)
