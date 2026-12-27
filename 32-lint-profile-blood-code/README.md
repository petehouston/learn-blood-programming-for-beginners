# How to Lint and Profile Blood Code

The code for the post [How to Lint and Profile Blood Code](https://blog.petehouston.com/posts/lint-profile-blood-code). It belongs to the series [Learn Blood Programming for Beginners](https://blog.petehouston.com/series/learn-blood-programming-for-beginners) on [my blog](https://blog.petehouston.com).

Clean up Blood code with blood lint, measure how fast it is with blood bench, and find out what uses memory with blood profile.

> [!WARNING]
> Blood is early pre-alpha and will change a lot, with no backward compatibility before 1.0. The ownership checker has known gaps. The cryptography and TLS are unaudited. Do not use them in production.

## Get the code

```bash
git clone https://github.com/petehouston/learn-blood-programming-for-beginners.git
cd learn-blood-programming-for-beginners/32-lint-profile-blood-code
```

You need Blood 0.0.25. If you don't have it yet, see [How to Install Blood and Run Your First Program](https://blog.petehouston.com/posts/install-blood-first-program). A newer version may need small changes in the code.

## Run the examples

### Check the code with the linter

Folder: [`words`](words)

```bash
cd words
blood lint
cd ..
```

Output:

```text
main.blood:11:1: advice lint[unused_needs] (words.main): `needs { std.sys.Fs }` is never used: no service op, call, closure or layer in `words.main` reaches it | fix: drop `std.sys.Fs` from the `needs` row so callers stop providing it, or allow `unused_needs` in blood-lint.json
main.blood:13:5: warning lint[unused_local] (words.main): local binding `limit` is never read | fix: remove the binding or prefix it with `_` (`_limit`) if intentionally discarded
```

### Run the program

Folder: [`join`](join)

```bash
cd join
blood run
cd ..
```

Output:

```text
100000 100000
```

### Run the benchmark

Folder: [`join`](join)

```bash
cd join
blood bench
cd ..
```

The times are different on every computer.

Output:

```text
name             median ns/iter  p95 ns/iter  peak RSS
------------------------------------------------------
join.bench_new           5785.5        36843   2.0 MiB
join.bench_push          1130.3        14188   2.0 MiB
bench: 2 benchmarks (-O3)
```

## Read the post

[How to Lint and Profile Blood Code](https://blog.petehouston.com/posts/lint-profile-blood-code) explains each example step by step.

- Previous: [How to Debug a Blood Program](../31-debug-blood-programs)
- Next: [How to Upgrade Blood to a New Version](../33-upgrade-blood)
- All posts: [Learn Blood Programming for Beginners](../README.md)
