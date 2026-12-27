# How to Write Unit Tests in Blood

The code for the post [How to Write Unit Tests in Blood](https://blog.petehouston.com/posts/blood-unit-tests). It belongs to the series [Learn Blood Programming for Beginners](https://blog.petehouston.com/series/learn-blood-programming-for-beginners) on [my blog](https://blog.petehouston.com).

Write unit tests in Blood with test blocks and assert, check for errors, run a table of cases, and fake the file system and the clock.

> [!WARNING]
> Blood is early pre-alpha and will change a lot, with no backward compatibility before 1.0. The ownership checker has known gaps. The cryptography and TLS are unaudited. Do not use them in production.

## Get the code

```bash
git clone https://github.com/petehouston/learn-blood-programming-for-beginners.git
cd learn-blood-programming-for-beginners/28-blood-unit-tests
```

You need Blood 0.0.25. If you don't have it yet, see [How to Install Blood and Run Your First Program](https://blog.petehouston.com/posts/install-blood-first-program). A newer version may need small changes in the code.

## Run the examples

### Run the tests

Folder: [`store`](store)

```bash
cd store
blood test
cd ..
```

Output:

```text
ok listed=0 picked=7 executed=7 passed=7 failed=0 skipped=0 refused=0
```

### A failing test

Folder: [`wrong`](wrong)

```bash
cd wrong
blood test
cd ..
```

This one fails on purpose.

Output:

```text
query-v2 test scope=workspace
rounds in favor of the customer (depth 0, Direct) native
  fail cases=1: blood failure: assert failed in wrong:rounds in favor of the customer (main.blood:4)
900 != 899

  rerun: blood test 'rounds in favor of the customer' --engine native
listed=0 picked=1 executed=1 passed=0 failed=1 skipped=0 refused=0
```

### A failing test with a table

Folder: [`table`](table)

```bash
cd table
blood test
cd ..
```

This one fails on purpose.

Output:

```text
query-v2 test scope=workspace
a table with a mistake (depth 0, Direct) native
  fail cases=1: blood failure: assert failed in std.test.assert_eq (std/asserts.blood:127)
square of 4

  rerun: blood test 'a table with a mistake' --engine native
listed=0 picked=1 executed=1 passed=0 failed=1 skipped=0 refused=0
```

## Read the post

[How to Write Unit Tests in Blood](https://blog.petehouston.com/posts/blood-unit-tests) explains each example step by step.

- Previous: [How to Manage Packages in Blood](../27-manage-blood-packages)
- Next: [How to Write Property Tests in Blood](../29-blood-property-tests)
- All posts: [Learn Blood Programming for Beginners](../README.md)
