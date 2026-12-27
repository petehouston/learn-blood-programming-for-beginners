# How to Debug a Blood Program

The code for the post [How to Debug a Blood Program](https://blog.petehouston.com/posts/debug-blood-programs). It belongs to the series [Learn Blood Programming for Beginners](https://blog.petehouston.com/series/learn-blood-programming-for-beginners) on [my blog](https://blog.petehouston.com).

Find mistakes in a Blood program by reading traps and backtraces, printing values with dbg, checking assumptions with assert, and stepping with gdb.

> [!WARNING]
> Blood is early pre-alpha and will change a lot, with no backward compatibility before 1.0. The ownership checker has known gaps. The cryptography and TLS are unaudited. Do not use them in production.

## Get the code

```bash
git clone https://github.com/petehouston/learn-blood-programming-for-beginners.git
cd learn-blood-programming-for-beginners/31-debug-blood-programs
```

You need Blood 0.0.25. If you don't have it yet, see [How to Install Blood and Run Your First Program](https://blog.petehouston.com/posts/install-blood-first-program). A newer version may need small changes in the code.

The debugger example needs `gdb`. On a Mac, use `lldb`.

## Run the examples

### Print values with dbg

File: [`01-dbg.blood`](01-dbg.blood)

```bash
blood run 01-dbg.blood
```

Output:

```text
main.blood:3: 250
main.blood:3: 2
main.blood:3: 420
main.blood:3: 0
total: 500
```

### An assumption that's wrong

File: [`02-assert.blood`](02-assert.blood)

```bash
blood run 02-assert.blood
```

This one crashes, on purpose. The output is:

```text
500
blood trap: assertion_failed in script:script.subtotal at main.blood:4
```

### A crash with a message

Folder: [`shop`](shop)

```bash
cd shop
blood run
cd ..
```

This one crashes on purpose.

Output:

```text
blood trap: integer_overflow in shop:shop.total at main.blood:10
backtrace:
  #0 shop_shop.total (0x562a1359cf09)
  #1 shop_shop.main (0x562a1359cd7f)
  #2 main (0x562a1359d869)
  #3 0x7f289e82a1c9
  #4 0x7f289e82a28a
  #5 _start (0x562a135991a4)
```

### Step through a program

Folder: [`steps`](steps)

```bash
cd steps
blood build --dev --symbols -o steps
gdb ./steps
cd ..
```

Follow the steps in the post inside the debugger.

## Read the post

[How to Debug a Blood Program](https://blog.petehouston.com/posts/debug-blood-programs) explains each example step by step.

- Previous: [How to Run Code Concurrently in Blood](../30-blood-concurrency)
- Next: [How to Lint and Profile Blood Code](../32-lint-profile-blood-code)
- All posts: [Learn Blood Programming for Beginners](../README.md)
